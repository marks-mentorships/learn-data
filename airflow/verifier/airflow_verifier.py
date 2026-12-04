"""AirflowVerifier — one class for all Airflow REST API exercises.

Checks are defined in curriculum.yaml under `airflow_checks:` per exercise.
The verifier reads those checks and dispatches to _check_* helpers.

curriculum.yaml structure:
    - id: first_dag
      type: exercise
      verifier: airflow
      airflow_checks:
        dag_id: first_dag
        setup:                          # optional: run before the DAG
          - type: create_variable
            key: course_env
            value: learning
          - type: create_connection
            connection_id: http_example
            conn_type: http
            host: httpbin.org
            schema: https
        rules:
          - type: dag_exists
          - type: catchup_false
          - type: schedule
            value: "@daily"
          - type: run_success
          - type: all_tasks_success
          - type: task_count
            value: 3
          - type: task_log_contains
            task_id: hello
            value: "Hello from Airflow"
          - type: xcom_key_exists
            task_id: extract
            key: return_value
          - type: parse_time_under
            value: 2
"""

import os
import subprocess
import sys
import time
from pathlib import Path

import requests
import yaml

from verifier.base import BaseVerifier, TestResult, VerifyResult

_PORT = os.environ.get("AIRFLOW_PORT", "8090")
_BASE_URL = f"http://localhost:{_PORT}/api/v2"
_POLL_INTERVAL = 3
_TIMEOUT = 120
_ROOT = Path(__file__).parent.parent
_CURRICULUM_FILE = _ROOT / "curriculum.yaml"


# ---------------------------------------------------------------------------
# Auth — works for both standalone (SimpleAuthManager) and Docker (FAB)
# ---------------------------------------------------------------------------

def _get_credentials() -> tuple[str, str]:
    """Resolve plaintext credentials.

    Priority:
    1. AIRFLOW_ADMIN_USER / AIRFLOW_ADMIN_PASSWORD env vars (Docker Compose)
    2. simple_auth_manager_passwords.json.generated       (./start.sh standalone)
    3. Fallback: admin / admin
    """
    user = os.environ.get("AIRFLOW_ADMIN_USER", "admin")
    password = os.environ.get("AIRFLOW_ADMIN_PASSWORD", "")
    if password:
        return user, password

    airflow_home = Path(os.environ.get("AIRFLOW_HOME", _ROOT / ".airflow"))
    pw_file = airflow_home / "simple_auth_manager_passwords.json.generated"
    if pw_file.exists():
        try:
            import json
            passwords = json.loads(pw_file.read_text())
            if "admin" in passwords:
                return "admin", passwords["admin"]
        except Exception:
            pass

    return "admin", "admin"


_bearer_token: str | None = None


def _get_bearer_token() -> str | None:
    """Obtain a JWT token via POST /auth/token (Airflow 3.x SimpleAuthManager).

    Returns None if the endpoint does not exist (FAB/Docker) so callers can
    fall back to Basic Auth.
    """
    global _bearer_token
    if _bearer_token:
        return _bearer_token
    user, password = _get_credentials()
    _base = _BASE_URL.rsplit("/api/", 1)[0]  # strip /api/v2 → http://localhost:8090
    try:
        r = requests.post(
            f"{_base}/auth/token",
            json={"username": user, "password": password},
            timeout=10,
        )
        if r.status_code in (200, 201):
            _bearer_token = r.json().get("access_token")
            return _bearer_token
    except requests.ConnectionError:
        pass
    return None


def _auth_kwargs() -> dict:
    """Return the right auth arguments for requests — Bearer or Basic."""
    token = _get_bearer_token()
    if token:
        return {"headers": {"Authorization": f"Bearer {token}"}}
    return {"auth": _get_credentials()}


# ---------------------------------------------------------------------------
# HTTP helpers
# ---------------------------------------------------------------------------

def _get(path: str, **kwargs):
    auth = _auth_kwargs()
    if "headers" in auth and "headers" in kwargs:
        kwargs["headers"] = {**auth["headers"], **kwargs["headers"]}
        return requests.get(f"{_BASE_URL}{path}", timeout=10, **kwargs)
    return requests.get(f"{_BASE_URL}{path}", timeout=10, **auth, **kwargs)


def _post(path: str, **kwargs):
    return requests.post(f"{_BASE_URL}{path}", timeout=10, **_auth_kwargs(), **kwargs)


def _airflow_running() -> bool:
    try:
        return _get("/monitor/health").status_code == 200
    except requests.ConnectionError:
        return False


# ---------------------------------------------------------------------------
# Curriculum lookup
# ---------------------------------------------------------------------------

def _find_airflow_checks(exercise_path: str) -> dict | None:
    """Find the airflow_checks block for the given exercise file path."""
    with open(_CURRICULUM_FILE) as f:
        data = yaml.safe_load(f)

    norm = Path(exercise_path).resolve()
    for stage in data.get("stages", []):
        for item in stage.get("items", []):
            item_exercise = item.get("exercise", "")
            if item_exercise and (_ROOT / item_exercise).resolve() == norm:
                return item.get("airflow_checks")
    return None


# ---------------------------------------------------------------------------
# Setup actions (run before triggering the DAG)
# ---------------------------------------------------------------------------

def _run_setup(actions: list[dict], dag_id: str, checks: dict) -> list[TestResult]:
    tests = []
    for action in actions:
        t = action["type"]
        if t == "create_variable":
            r = _post("/variables", json={"key": action["key"], "value": action["value"]})
            # 409 = already exists, that's fine
            ok = r.status_code in (200, 201, 409)
            tests.append(TestResult(
                f"setup: variable '{action['key']}' exists",
                ok,
                "" if ok else f"could not create variable (HTTP {r.status_code})",
            ))
        elif t == "create_file":
            p = Path(action["path"])
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(action.get("content", ""))
            tests.append(TestResult(f"setup: file '{action['path']}' created", True, ""))
        elif t == "trigger_backfill":
            payload = {
                "dag_id": dag_id,
                "from_date": action["from_date"],
                "to_date": action["to_date"],
                "run_backwards": False,
            }
            r = _post("/backfills", json=payload)
            ok = r.status_code in (200, 201, 409)
            tests.append(TestResult(
                "setup: backfill triggered",
                ok,
                f"could not create backfill (HTTP {r.status_code}: {r.text[:200]})" if not ok else "",
            ))
            if ok:
                time.sleep(5)
        elif t == "trigger_with_conf":
            requests.patch(f"{_BASE_URL}/dags/{dag_id}", json={"is_paused": False},
                           timeout=10, **_auth_kwargs())
            r = _post(f"/dags/{dag_id}/dagRuns",
                      json={"logical_date": None, "conf": action.get("conf", {})})
            ok = r.status_code in (200, 201)
            if ok:
                run_id = r.json()["dag_run_id"]
                # store for later polling — attach to checks dict
                checks["_conf_run_id"] = run_id
            tests.append(TestResult(
                "setup: DAG triggered with conf",
                ok,
                f"trigger failed (HTTP {r.status_code})" if not ok else "",
            ))
        elif t == "trigger_dag":
            other_dag_id = action["dag_id"]
            requests.patch(f"{_BASE_URL}/dags/{other_dag_id}", json={"is_paused": False},
                           timeout=10, **_auth_kwargs())
            r = _post(f"/dags/{other_dag_id}/dagRuns", json={"logical_date": None})
            ok = r.status_code in (200, 201)
            tests.append(TestResult(
                f"setup: DAG '{other_dag_id}' triggered",
                ok,
                f"trigger failed (HTTP {r.status_code})" if not ok else "",
            ))
            if ok:
                time.sleep(10)  # give asset event time to propagate
        elif t == "find_recent_manual_run":
            # Find the most recent manual run that has completed.
            found_run = None
            try:
                r = _get(f"/dags/{dag_id}/dagRuns", params={"limit": 50, "order_by": "-logical_date"})
                if r.status_code == 200:
                    for run in r.json().get("dag_runs", []):
                        if run.get("run_type") == "manual" and run.get("state") in ("success", "failed"):
                            found_run = run
                            break
            except Exception:
                pass
            if found_run is None:
                ok = False
                msg = ("no completed manual run found — trigger the DAG from the UI, "
                       "wait for it to succeed, then press v")
            else:
                ok = True
                msg = ""
                checks["_conf_run_id"] = found_run["dag_run_id"]
                checks["_named_run_state"] = found_run["state"]
            tests.append(TestResult("manual run exists and completed", ok, msg))
        elif t == "trigger_multiple":
            count = action.get("count", 5)
            requests.patch(f"{_BASE_URL}/dags/{dag_id}", json={"is_paused": False},
                           timeout=10, **_auth_kwargs())
            triggered = 0
            for _ in range(count):
                r = _post(f"/dags/{dag_id}/dagRuns", json={"logical_date": None})
                if r.status_code in (200, 201):
                    triggered += 1
                time.sleep(0.5)
            ok = triggered == count
            tests.append(TestResult(
                f"triggered {count} DAG runs",
                ok,
                f"only {triggered}/{count} runs triggered" if not ok else "",
            ))
        elif t == "create_connection":
            payload = {
                "connection_id": action["connection_id"],
                "conn_type": action.get("conn_type", "http"),
                "host": action.get("host", ""),
                "schema": action.get("schema", ""),
                "port": action.get("port"),
                "login": action.get("login"),
                "password": action.get("password"),
                "extra": action.get("extra"),
            }
            r = _post("/connections", json={k: v for k, v in payload.items() if v is not None})
            ok = r.status_code in (200, 201, 409)
            tests.append(TestResult(
                f"setup: connection '{action['connection_id']}' exists",
                ok,
                "" if ok else f"could not create connection (HTTP {r.status_code})",
            ))
    return tests


# ---------------------------------------------------------------------------
# DAG trigger + poll
# ---------------------------------------------------------------------------

def _trigger_and_wait(dag_id: str) -> tuple[str | None, str]:
    try:
        # Unpause the DAG before triggering (Airflow creates DAGs paused by default)
        requests.patch(
            f"{_BASE_URL}/dags/{dag_id}",
            json={"is_paused": False},
            timeout=10,
            **_auth_kwargs(),
        )
        r = _post(f"/dags/{dag_id}/dagRuns", json={"logical_date": None})
        if r.status_code not in (200, 201):
            return None, "trigger_failed"
        dag_run_id = r.json()["dag_run_id"]
    except requests.ConnectionError:
        return None, "connection_error"

    deadline = time.time() + _TIMEOUT
    while time.time() < deadline:
        try:
            state = _get(f"/dags/{dag_id}/dagRuns/{dag_run_id}").json().get("state", "")
            if state in ("success", "failed"):
                return dag_run_id, state
        except requests.ConnectionError:
            pass
        time.sleep(_POLL_INTERVAL)

    return dag_run_id, "timeout"


def _get_task_instances(dag_id: str, dag_run_id: str) -> list[dict]:
    r = _get(f"/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances")
    if r.status_code != 200:
        return []
    tis = r.json().get("task_instances", [])
    # For mapped tasks the API returns a summary entry with map_index=-1.
    # Expand each mapped task by fetching its individual instances.
    expanded = []
    for ti in tis:
        if ti.get("map_index", 0) == -1:
            mr = _get(f"/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{ti['task_id']}/listMapped")
            if mr.status_code == 200:
                expanded.extend(mr.json().get("task_instances", []))
            else:
                expanded.append(ti)
        else:
            expanded.append(ti)
    return expanded


def _get_task_log(dag_id: str, dag_run_id: str, task_id: str, try_number: int = 1) -> str:
    """Fetch task log. Airflow 3.x uses ndjson; each line has an 'event' field."""
    r = _get(
        f"/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/logs/{try_number}",
        headers={"Accept": "application/x-ndjson"},
    )
    if r.status_code != 200:
        return ""
    lines = []
    for line in r.text.splitlines():
        try:
            import json as _json
            lines.append(_json.loads(line).get("event", ""))
        except Exception:
            lines.append(line)
    return "\n".join(lines)


# ---------------------------------------------------------------------------
# Check functions — one per rule type
# ---------------------------------------------------------------------------

def _get_dag(dag_id: str) -> dict | None:
    """Fetch DAG metadata once. Returns None on error or empty body."""
    try:
        r = _get(f"/dags/{dag_id}")
        if r.status_code == 200 and r.text.strip():
            return r.json()
    except (requests.ConnectionError, requests.JSONDecodeError):
        pass
    return None


def _check_dag_exists(dag_id: str, dag: dict | None) -> TestResult:
    if dag is None:
        try:
            r = _get(f"/dags/{dag_id}")
            if r.status_code != 200 or not r.text.strip():
                if _PORT == "8091":
                    hint = "DAG not found — make sure Docker is running (`docker compose up -d`) and wait ~30s for the scheduler to pick up the file"
                else:
                    hint = (
                        f"DAG not found (HTTP {r.status_code}) — make sure you started Airflow "
                        f"with ./start.sh (not `airflow standalone` directly) so the exercises/ "
                        f"folder is used as the DAGs folder"
                    )
                return TestResult(f"DAG '{dag_id}' registered", False, hint)
            dag = r.json()
        except requests.ConnectionError:
            if _PORT == "8091":
                hint = f"cannot reach Airflow at localhost:{_PORT} — run `docker compose up -d` and wait for containers to be healthy"
            else:
                hint = f"cannot reach Airflow at localhost:{_PORT} — start it with ./start.sh"
            return TestResult(f"DAG '{dag_id}' registered", False, hint)
    has_errors = dag.get("has_import_errors", False)
    if has_errors:
        return TestResult(
            f"DAG '{dag_id}' registered", False,
            "DAG has import errors — run `airflow dags list-import-errors` to see them",
        )
    return TestResult(f"DAG '{dag_id}' registered with no import errors", True)


def _check_catchup_false(exercise_path: str) -> TestResult:
    """Airflow 3.x dropped 'catchup' from the DAG API response — parse the source instead."""
    import ast
    try:
        tree = ast.parse(Path(exercise_path).read_text())
        for node in ast.walk(tree):
            if isinstance(node, ast.Call):
                for kw in node.keywords:
                    if kw.arg == "catchup":
                        val = ast.literal_eval(kw.value)
                        ok = val is False
                        return TestResult("catchup=False", ok, "set catchup=False in your @dag decorator")
        return TestResult("catchup=False", False, "catchup keyword not found — add catchup=False to your @dag decorator")
    except Exception:
        return TestResult("catchup=False", False, "could not parse exercise file")



_CRON_ALIASES = {
    "@daily":   "0 0 * * *",
    "@hourly":  "0 * * * *",
    "@weekly":  "0 0 * * 0",
    "@monthly": "0 0 1 * *",
    "@yearly":  "0 0 1 1 *",
    "@once":    "Once",
}

def _check_schedule(dag: dict, expected: str) -> TestResult:
    actual = dag.get("timetable_summary", "")
    # Airflow 3.x normalises presets to cron in timetable_summary
    ok = actual == expected or actual == _CRON_ALIASES.get(expected)
    return TestResult(
        f"schedule is '{expected}'",
        ok,
        f"got '{actual}'" if not ok else "",
    )


def _check_run_success(dag_id: str, dag_run_id: str, state: str) -> TestResult:
    ok = state == "success"
    return TestResult(
        "DAG run succeeded",
        ok,
        f"run ended with state: '{state}'" if not ok else "",
    )


def _check_all_tasks_success(dag_id: str, dag_run_id: str) -> TestResult:
    tis = _get_task_instances(dag_id, dag_run_id)
    states = {ti["task_id"]: ti["state"] for ti in tis}
    ok = all(s == "success" for s in states.values())
    return TestResult(
        "all tasks succeeded",
        ok,
        f"task states: {states}" if not ok else "",
    )


def _check_task_count(dag_id: str, dag_run_id: str, expected: int) -> TestResult:
    tis = _get_task_instances(dag_id, dag_run_id)
    ok = len(tis) == expected
    return TestResult(
        f"DAG has {expected} task(s)",
        ok,
        f"found {len(tis)} task(s)" if not ok else "",
    )


def _check_task_log_contains(dag_id: str, dag_run_id: str, task_id: str, value: str) -> TestResult:
    log = _get_task_log(dag_id, dag_run_id, task_id)
    ok = value in log
    return TestResult(
        f"task '{task_id}' log contains '{value}'",
        ok,
        f"value not found in log — make sure the task prints it" if not ok else "",
    )


def _check_xcom_key_exists(dag_id: str, dag_run_id: str, task_id: str, key: str) -> TestResult:
    r = _get(f"/dags/{dag_id}/dagRuns/{dag_run_id}/taskInstances/{task_id}/xcomEntries")
    xcoms = r.json().get("xcom_entries", []) if r.status_code == 200 else []
    keys = {x["key"] for x in xcoms}
    ok = key in keys or "return_value" in keys
    return TestResult(
        f"task '{task_id}' pushed XCom key '{key}'",
        ok,
        f"found keys: {keys}" if not ok else "",
    )


def _check_fan_in_order(dag_id: str, dag_run_id: str, task: str, after: list[str]) -> TestResult:
    tis = {ti["task_id"]: ti for ti in _get_task_instances(dag_id, dag_run_id)}
    target = tis.get(task, {})
    target_start = target.get("start_date", "")
    predecessors_end = [tis.get(p, {}).get("end_date", "") for p in after]
    ok = all(target_start >= e for e in predecessors_end if e)
    return TestResult(
        f"task '{task}' starts after {after} (fan-in respected)",
        ok,
        f"'{task}' started at {target_start}, predecessors ended at {predecessors_end}" if not ok else "",
    )


def _check_catchup_true(exercise_path: str) -> TestResult:
    import ast
    try:
        tree = ast.parse(Path(exercise_path).read_text())
        for node in ast.walk(tree):
            if isinstance(node, ast.Call):
                for kw in node.keywords:
                    if kw.arg == "catchup":
                        val = ast.literal_eval(kw.value)
                        ok = val is True
                        return TestResult("catchup=True", ok, "set catchup=True in your @dag decorator")
        return TestResult("catchup=True", False, "catchup keyword not found — add catchup=True to your @dag decorator")
    except Exception:
        return TestResult("catchup=True", False, "could not parse exercise file")


def _check_min_dag_runs(dag_id: str, min_count: int, check_dag_id: str | None = None, poll: bool = True) -> TestResult:
    target = check_dag_id or dag_id
    runs = []
    if poll:
        # Poll for up to 60s — catchup runs are scheduled asynchronously
        deadline = time.time() + 60
        while time.time() < deadline:
            try:
                r = _get(f"/dags/{target}/dagRuns", params={"limit": 100})
                runs = r.json().get("dag_runs", []) if r.status_code == 200 else []
                if len(runs) >= min_count:
                    break
            except Exception:
                pass
            time.sleep(5)
    else:
        try:
            r = _get(f"/dags/{target}/dagRuns", params={"limit": 100})
            runs = r.json().get("dag_runs", []) if r.status_code == 200 else []
        except Exception:
            pass
    ok = len(runs) >= min_count
    if not ok:
        msg = (f"found {len(runs)} run(s) — "
               + ("DAG runs did not appear in time — make sure the DAG is unpaused and Airflow is healthy" if poll
                  else f"trigger the DAG first, then press v"))
    else:
        msg = ""
    return TestResult(f"at least {min_count} DAG run(s) created for '{target}' (any state)", ok, msg)


def _check_latest_run_success(dag_id: str) -> TestResult:
    """Check that the most recent run of any DAG succeeded — single API call."""
    try:
        r = _get(f"/dags/{dag_id}/dagRuns", params={"limit": 1, "order_by": "-logical_date"})
        runs = r.json().get("dag_runs", []) if r.status_code == 200 else []
        if not runs:
            return TestResult(f"'{dag_id}' latest run succeeded", False,
                              f"no runs found for '{dag_id}'")
        state = runs[0].get("state", "")
        ok = state == "success"
        return TestResult(f"'{dag_id}' latest run succeeded", ok,
                          f"run state: '{state}'" if not ok else "")
    except Exception as e:
        return TestResult(f"'{dag_id}' latest run succeeded", False, str(e))


def _check_task_state(dag_id: str, dag_run_id: str, task_id: str, expected: str) -> TestResult:
    tis = _get_task_instances(dag_id, dag_run_id)
    state = next((ti["state"] for ti in tis if ti["task_id"] == task_id), None)
    ok = state == expected
    return TestResult(
        f"task '{task_id}' is '{expected}'",
        ok,
        f"task state: '{state}'" if not ok else "",
    )


def _check_task_min_try_number(dag_id: str, dag_run_id: str, task_id: str, min_try: int) -> TestResult:
    tis = _get_task_instances(dag_id, dag_run_id)
    ti = next((t for t in tis if t["task_id"] == task_id), None)
    if ti is None:
        return TestResult(f"task '{task_id}' attempted ≥{min_try} time(s)", False, "task instance not found")
    try_number = ti.get("try_number", 0)
    ok = try_number >= min_try
    return TestResult(
        f"task '{task_id}' attempted ≥{min_try} time(s)",
        ok,
        f"only {try_number} attempt(s) found — make sure retries={min_try - 1} is set" if not ok else "",
    )


def _check_task_exact_try_number(dag_id: str, dag_run_id: str, task_id: str, expected: int) -> TestResult:
    tis = _get_task_instances(dag_id, dag_run_id)
    ti = next((t for t in tis if t["task_id"] == task_id), None)
    if ti is None:
        return TestResult(f"task '{task_id}' attempted exactly {expected} time(s)", False, "task instance not found")
    try_number = ti.get("try_number", 0)
    ok = try_number == expected
    return TestResult(
        f"task '{task_id}' attempted exactly {expected} time(s)",
        ok,
        f"got {try_number} attempt(s) — set retries={expected - 1} so the task tries exactly {expected} time(s)" if not ok else "",
    )


def _check_task_succeeded(dag_id: str, dag_run_id: str | None, task_id: str) -> TestResult:
    """Check that a specific task succeeded — even if the overall run failed."""
    try:
        # Look across the most recent run if dag_run_id not provided
        if dag_run_id is None:
            r = _get(f"/dags/{dag_id}/dagRuns", params={"limit": 1, "order_by": "-logical_date"})
            runs = r.json().get("dag_runs", []) if r.status_code == 200 else []
            if not runs:
                return TestResult(f"task '{task_id}' succeeded", False, "no DAG runs found")
            dag_run_id = runs[0]["dag_run_id"]

        tis = _get_task_instances(dag_id, dag_run_id)
        state = next((ti["state"] for ti in tis if ti["task_id"] == task_id), None)
        ok = state == "success"
        return TestResult(
            f"task '{task_id}' succeeded",
            ok,
            f"task state: '{state}'" if not ok else "",
        )
    except Exception as e:
        return TestResult(f"task '{task_id}' succeeded", False, str(e))


def _check_min_task_count(dag_id: str, dag_run_id: str, min_count: int, task_id: str | None = None) -> TestResult:
    tis = _get_task_instances(dag_id, dag_run_id)
    if task_id:
        tis = [ti for ti in tis if ti["task_id"] == task_id]
    ok = len(tis) >= min_count
    label = f"task '{task_id}'" if task_id else "task instance(s)"
    return TestResult(
        f"at least {min_count} {label} instance(s) ran",
        ok,
        f"found {len(tis)} instance(s)" if not ok else "",
    )


def _check_task_priority_weight(dag_id: str, task_id: str, expected: int) -> TestResult:
    try:
        r = _get(f"/dags/{dag_id}/tasks/{task_id}")
        if r.status_code != 200:
            return TestResult(f"task '{task_id}' priority_weight={expected}", False,
                              f"could not fetch task definition (HTTP {r.status_code})")
        actual = r.json().get("priority_weight", None)
        ok = actual == expected
        return TestResult(
            f"task '{task_id}' priority_weight={expected}",
            ok,
            f"got priority_weight={actual} — set priority_weight={expected} in the @task decorator" if not ok else "",
        )
    except Exception as e:
        return TestResult(f"task '{task_id}' priority_weight={expected}", False, str(e))


def _check_tasks_in_pool(dag_id: str, dag_run_id: str, pool_name: str) -> TestResult:
    tis = _get_task_instances(dag_id, dag_run_id)
    wrong = [ti["task_id"] for ti in tis if ti.get("pool") != pool_name]
    ok = len(wrong) == 0
    return TestResult(
        f"all tasks run in pool '{pool_name}'",
        ok,
        f"tasks not using pool '{pool_name}': {wrong} — add pool=\"{pool_name}\" to each @task decorator" if not ok else "",
    )


def _check_pool_exists(pool_name: str, expected_slots: int | None = None) -> TestResult:
    try:
        r = _get(f"/pools/{pool_name}")
    except Exception as e:
        return TestResult(f"pool '{pool_name}' exists", False, str(e))
    if r.status_code == 404:
        return TestResult(
            f"pool '{pool_name}' exists",
            False,
            f"pool not found — go to Admin → Pools in the Airflow UI "
            f"and create '{pool_name}'" + (f" with {expected_slots} slots" if expected_slots else ""),
        )
    if expected_slots is not None:
        slots = r.json().get("slots", 0)
        ok = slots == expected_slots
        return TestResult(
            f"pool '{pool_name}' has {expected_slots} slot(s)",
            ok,
            f"pool has {slots} slot(s), expected {expected_slots}" if not ok else "",
        )
    return TestResult(f"pool '{pool_name}' exists", True, "")


def _check_artifact_contains(path: str, value: str) -> TestResult:
    p = Path(path)
    if not p.exists():
        return TestResult(
            f"artifact '{path}' exists and contains '{value}'",
            False,
            f"file not found: {path} — make sure the callback writes to this path",
        )
    content = p.read_text()
    ok = value in content
    return TestResult(
        f"artifact '{path}' contains '{value}'",
        ok,
        f"file exists but '{value}' not found — got: {content[:200]!r}" if not ok else "",
    )


def _check_k8s_pod_exists(pod_name_prefix: str, namespace: str = "default") -> TestResult:
    """Check that a Succeeded pod with the given name prefix exists in the cluster."""
    try:
        result = subprocess.run(
            [
                "kubectl", "get", "pods", "-n", namespace,
                "--field-selector=status.phase=Succeeded",
                "-o", "jsonpath={.items[*].metadata.name}",
            ],
            capture_output=True, text=True, timeout=15,
        )
        if result.returncode != 0:
            return TestResult(
                f"Kubernetes pod '{pod_name_prefix}-*' succeeded",
                False,
                f"kubectl error: {result.stderr.strip()} — is minikube running? (`minikube status`)",
            )
        pod_names = result.stdout.strip().split()
        matching = [n for n in pod_names if n.startswith(pod_name_prefix)]
        ok = len(matching) > 0
        return TestResult(
            f"Kubernetes pod '{pod_name_prefix}-*' succeeded in namespace '{namespace}'",
            ok,
            (f"no succeeded pods found with prefix '{pod_name_prefix}' in namespace '{namespace}' — "
             "trigger the DAG from the Airflow UI and check the minikube dashboard "
             "(`minikube dashboard`) under Workloads → Pods") if not ok else "",
        )
    except FileNotFoundError:
        return TestResult(
            f"Kubernetes pod '{pod_name_prefix}-*' succeeded",
            False,
            "kubectl not found — install it with `brew install kubectl`",
        )
    except subprocess.TimeoutExpired:
        return TestResult(
            f"Kubernetes pod '{pod_name_prefix}-*' succeeded",
            False,
            "kubectl timed out — is minikube running? (`minikube status`)",
        )


def _check_has_param(exercise_path: str, param: str) -> TestResult:
    import ast
    try:
        tree = ast.parse(Path(exercise_path).read_text())
        for node in ast.walk(tree):
            if isinstance(node, ast.Call):
                for kw in node.keywords:
                    if kw.arg == param:
                        return TestResult(f"task has '{param}' configured", True, "")
        return TestResult(
            f"task has '{param}' configured",
            False,
            f"'{param}' not found — add it to the @task(...) decorator",
        )
    except Exception:
        return TestResult(f"task has '{param}' configured", False, "could not parse exercise file")


def _check_parse_time_under(exercise_path: str, max_seconds: float) -> TestResult:
    start = time.time()
    subprocess.run(
        [sys.executable, exercise_path],
        capture_output=True,
        cwd=_ROOT,
    )
    elapsed = time.time() - start
    ok = elapsed < max_seconds
    return TestResult(
        f"DAG file loads in under {max_seconds}s (no top-level DB calls)",
        ok,
        f"took {elapsed:.1f}s — move Variable.get() or DB calls inside a @task" if not ok else "",
    )


# ---------------------------------------------------------------------------
# Dispatch table
# ---------------------------------------------------------------------------

def _run_rule(rule: dict, dag_id: str, dag: dict | None, dag_run_id: str | None,
              exercise_path: str) -> TestResult:
    t = rule["type"]
    if t == "dag_exists":
        target = rule.get("dag_id", dag_id)
        return _check_dag_exists(target, dag if target == dag_id else None)
    elif t == "catchup_false":
        return _check_catchup_false(exercise_path)
    elif t == "schedule":
        return _check_schedule(dag or {}, rule["value"])
    elif t == "run_success":
        return _check_run_success(dag_id, dag_run_id, rule.get("_state", ""))
    elif t == "all_tasks_success":
        return _check_all_tasks_success(dag_id, dag_run_id)
    elif t == "task_count":
        return _check_task_count(dag_id, dag_run_id, int(rule["value"]))
    elif t == "task_log_contains":
        return _check_task_log_contains(dag_id, dag_run_id, rule["task_id"], rule["value"])
    elif t == "xcom_key_exists":
        return _check_xcom_key_exists(dag_id, dag_run_id, rule["task_id"], rule.get("key", "return_value"))
    elif t == "fan_in_order":
        return _check_fan_in_order(dag_id, dag_run_id, rule["task"], rule["after"])
    elif t == "parse_time_under":
        return _check_parse_time_under(exercise_path, float(rule["value"]))
    elif t == "catchup_true":
        return _check_catchup_true(exercise_path)
    elif t == "min_dag_runs":
        return _check_min_dag_runs(dag_id, int(rule["value"]), rule.get("dag_id"), poll=rule.get("poll", True))
    elif t == "latest_run_success":
        return _check_latest_run_success(rule.get("dag_id", dag_id))
    elif t == "task_succeeded":
        return _check_task_succeeded(dag_id, dag_run_id, rule["task_id"])
    elif t == "min_task_count":
        return _check_min_task_count(dag_id, dag_run_id, int(rule["value"]), rule.get("task_id"))
    elif t == "task_state":
        return _check_task_state(dag_id, dag_run_id, rule["task_id"], rule["state"])
    elif t == "task_min_try_number":
        return _check_task_min_try_number(dag_id, dag_run_id, rule["task_id"], int(rule["value"]))
    elif t == "task_exact_try_number":
        return _check_task_exact_try_number(dag_id, dag_run_id, rule["task_id"], int(rule["value"]))
    elif t == "pool_exists":
        return _check_pool_exists(rule["pool"], rule.get("slots"))
    elif t == "tasks_in_pool":
        return _check_tasks_in_pool(dag_id, dag_run_id, rule["pool"])
    elif t == "task_priority_weight":
        return _check_task_priority_weight(dag_id, rule["task_id"], int(rule["value"]))
    elif t == "artifact_contains":
        return _check_artifact_contains(rule["path"], rule["value"])
    elif t == "has_param":
        return _check_has_param(exercise_path, rule["param"])
    elif t == "k8s_pod_exists":
        return _check_k8s_pod_exists(rule["pod_name_prefix"], rule.get("namespace", "default"))
    else:
        return TestResult(f"unknown rule type '{t}'", False, "check curriculum.yaml")




# ---------------------------------------------------------------------------
# Main verifier class
# ---------------------------------------------------------------------------

class AirflowVerifier(BaseVerifier):

    def verify(self, exercise_path: str) -> VerifyResult:
        # 1. syntax check
        result = subprocess.run(
            [sys.executable, "-m", "py_compile", exercise_path],
            capture_output=True, text=True,
        )
        if result.returncode != 0:
            return VerifyResult(
                exercise_path=exercise_path,
                syntax_ok=False,
                syntax_error=result.stderr.strip(),
            )

        # 2. load checks from curriculum.yaml
        checks = _find_airflow_checks(exercise_path)
        if checks is None:
            return VerifyResult(
                exercise_path=exercise_path,
                syntax_ok=True,
                tests=[TestResult(
                    "airflow_checks defined", False,
                    "add airflow_checks: to this exercise in curriculum.yaml",
                )],
            )

        dag_id = checks.get("dag_id", Path(exercise_path).stem)
        tests: list[TestResult] = []

        # override port/URL if the exercise specifies one (e.g. Stage 3 Docker on 8091)
        global _BASE_URL, _PORT, _bearer_token
        if "port" in checks:
            port = str(checks["port"])
            if port != _PORT:
                _PORT = port
                _BASE_URL = f"http://localhost:{port}/api/v2"
                _bearer_token = None  # force re-auth against new endpoint

        # 3. check Airflow is running
        if not _airflow_running():
            hint = (
                "run `docker compose up -d` and wait for services to be healthy"
                if _PORT == "8091"
                else "run ./start.sh first"
            )
            return VerifyResult(
                exercise_path=exercise_path,
                syntax_ok=True,
                tests=[TestResult(
                    "Airflow reachable", False,
                    f"cannot reach localhost:{_PORT} — {hint}",
                )],
            )

        # 4. run pre-run setup actions
        setup_actions = checks.get("setup", [])
        tests += _run_setup(setup_actions, dag_id, checks)

        # 5. fetch DAG metadata once — shared across all checks that need it
        dag = _get_dag(dag_id)

        # 6. separate rules into pre-run, post-run, and always-run
        pre_run_types = {
            "dag_exists", "catchup_false", "catchup_true", "schedule",
            "parse_time_under", "has_param", "min_dag_runs", "latest_run_success",
            "pool_exists", "task_priority_weight",
        }
        # these run after trigger but don't need a successful run
        always_post_types = {"artifact_contains", "task_succeeded", "task_state", "task_min_try_number"}
        pre_rules = [r for r in checks.get("rules", []) if r["type"] in pre_run_types]
        post_rules = [r for r in checks.get("rules", []) if r["type"] not in pre_run_types]

        # 7. unpause the DAG so catchup / scheduled runs can fire
        try:
            requests.patch(
                f"{_BASE_URL}/dags/{dag_id}",
                json={"is_paused": False},
                timeout=10,
                **_auth_kwargs(),
            )
        except Exception:
            pass

        # run pre-run rules (no DAG run needed)
        for rule in pre_rules:
            tests.append(_run_rule(rule, dag_id, dag, None, exercise_path))

        # stop early if any setup or dag_exists check failed
        if any(not t.passed for t in tests):
            return VerifyResult(exercise_path=exercise_path, syntax_ok=True, tests=tests)

        # artifact_contains and task_succeeded can run even after a failed run
        no_trigger_types = {"artifact_contains", "task_succeeded"}

        # 8. trigger run (if there are post-run rules)
        dag_run_id = None
        state = ""
        if post_rules:
            # If setup already found/triggered a run, use it directly
            if "_conf_run_id" in checks:
                dag_run_id = checks["_conf_run_id"]
                # find_named_run already waited — reuse stored state
                if "_named_run_state" in checks:
                    state = checks["_named_run_state"]
                else:
                    deadline = time.time() + _TIMEOUT
                    while time.time() < deadline:
                        try:
                            state = _get(f"/dags/{dag_id}/dagRuns/{dag_run_id}").json().get("state", "")
                            if state in ("success", "failed"):
                                break
                        except requests.ConnectionError:
                            pass
                        time.sleep(_POLL_INTERVAL)
                    else:
                        state = "timeout"
            else:
                dag_run_id, state = _trigger_and_wait(dag_id)
            if state in ("timeout", "trigger_failed", "connection_error"):
                tests.append(TestResult(
                    "DAG run triggered and completed", False,
                    f"run ended with: '{state}' — check task logs in the Airflow UI",
                ))
                # still run always_post rules (e.g. artifact_contains after a failed run)
                for rule in post_rules:
                    if rule["type"] in always_post_types:
                        tests.append(_run_rule(rule, dag_id, dag, dag_run_id, exercise_path))
                return VerifyResult(exercise_path=exercise_path, syntax_ok=True, tests=tests)

        # 9. run post-run rules
        for rule in post_rules:
            if rule["type"] == "run_success":
                rule = {**rule, "_state": state}
            tests.append(_run_rule(rule, dag_id, dag, dag_run_id, exercise_path))

        return VerifyResult(exercise_path=exercise_path, syntax_ok=True, tests=tests)
