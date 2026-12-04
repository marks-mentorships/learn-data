# learn-airflow

![learn-airflow: from your first DAG to production](docs/img/readme_cover.png)

An interactive, rustlings-style CLI for learning Apache Airflow — from your first DAG to production-ready patterns with Airflow 3.2.x.

---

## Prerequisites

- **Python 3.10+**
- **Docker Desktop** (required for Stage 3 — CeleryExecutor)
- [`uv`](https://github.com/astral-sh/uv) — install with `curl -LsSf https://astral.sh/uv/install.sh | sh`
- A code editor (VS Code recommended)

---

## Setup

**0. Get the code**

```bash
git clone https://github.com/marks-mentorships/learn-data.git
cd learn-data/airflow
```

**1. Install dependencies**

```bash
uv sync
```

This creates `.venv/` from `pyproject.toml` and installs `apache-airflow>=3.0`, `pytest`, `requests`, and the `airflow-learn` CLI. No manual `venv` / `activate` / `pip install` needed — `uv sync` handles all of it.

> **Why uv (not pip)?** `uv sync` and `uv run` always resolve to the project's own `.venv`, even if you have `pyenv` or another Python environment active in your shell. This avoids the common "I activated the venv but `pip install` went somewhere else" trap.

**2. Run commands inside the project venv**

You have two options:

```bash
uv run airflow-learn        # preferred — no activation needed
```

or activate once per shell:

```bash
source .venv/bin/activate   # Windows: .venv\Scripts\activate
airflow-learn
```

If you activate, **always use `uv pip install …`** (not bare `pip`) so packages land in `.venv/`, not in some pyenv shim's site-packages.

**3. Point your editor to the local interpreter**

VS Code: Command Palette → `Python: Select Interpreter` → choose `.venv`.
This ensures `from airflow.sdk import dag, task` resolves in your editor.

**4. Start Airflow**

![Stages 0-2 run on ./start.sh, stage 3 runs on docker compose](docs/img/readme_stages.png)

Stages 0–2 use **Airflow standalone** — use `./start.sh`, not `airflow standalone` directly.
`start.sh` sets the DAGs folder to `exercises/` so Airflow picks up your edits automatically.

```bash
chmod +x start.sh   # first time only
./start.sh
```

> **Note:** If Airflow fails to start, behaves unexpectedly, or verification fails even though your solution looks correct — stop the script (`Ctrl+C`) and run `./start.sh` again. Do **not** delete the `.airflow/` directory; it holds the Airflow metadata database and removing it will wipe all DAG run history.

| Setting | Value |
|---------|-------|
| UI | **<http://localhost:8090>** |
| DAGs folder | `exercises/` |
| Admin password | `admin/admin` |

```
Note: From stage 3, we will operate on Airflow CeleryExecutor on a set of Docker containers.
```

---

## Start the excercises

```bash
airflow-learn
```

---

## Interactive session

![Keys: l lesson, v verify, h hint, n next, q quit](docs/img/readme_keys.png)

**Lessons:**

| Key | Action |
|-----|--------|
| `l` | Open the lesson in your browser |
| `n` | Advance to the next item |
| `p` | Go back to the previous item |
| `c` | Open the full curriculum in your browser |
| `r` | Reset progress only (start over from item 1; keeps your exercise files) |
| `q` | Quit |

**Exercises:**

| Key | Action |
|-----|--------|
| `l` | Open the associated lesson in your browser |
| `v` | Verify your solution (output shown inline) |
| `h` | Show progressive hints |
| `n` | Advance to the next item (must pass verification first) |
| `p` | Go back to the previous item |
| `c` | Open the full curriculum in your browser |
| `x` | Reset the current exercise file back to its scaffold |
| `r` | Reset progress only (start over from item 1; keeps your exercise files) |
| `q` | Quit |

---

## CLI commands

```bash
airflow-learn                 # start (or resume) the interactive session
airflow-learn --go 12         # jump to an item by position or id, then start the session
airflow-learn list            # list all stages and exercises with pass/fail status
airflow-learn curriculum      # open the full curriculum in your browser
airflow-learn quiz            # run the quiz for the current stage
airflow-learn reset-progress  # reset progress only — keeps your exercise files
airflow-learn reset           # reset all progress and restore all exercise scaffolds
```

---

## How exercises work

![Edit the exercise, press v to verify, press n when it passes](docs/img/readme_loop.png)

Each exercise is a Python file in `exercises/` — open it in your editor, read the task at the top, and implement the solution. Press `v` in the CLI to verify: the verifier hits the Airflow REST API, triggers a DAG run, and checks the results against the requirements. You must pass all checks before advancing with `n`. Progress is saved to `progress.txt`.

---

## Port reference

| Mode | Port |
|------|------|
| `./start.sh` (Stages 0–2) | **8090** |
| `docker compose up -d` (Stage 3) |

---

## Troubleshooting

**"cannot reach Airflow at localhost:8090"**
Run `./start.sh` in a separate terminal before pressing `v`. For Docker, run `docker compose up -d` and set `AIRFLOW_PORT=8091`.

> **Note:** If Airflow fails to start, behaves unexpectedly, or verification fails even though your solution looks correct — stop the script (`Ctrl+C`) and run `./start.sh` again. Do **not** delete the `.airflow/` directory; it holds the Airflow metadata database and removing it will wipe all DAG run history.

**"DAG not found"**
You must start Airflow with `./start.sh`, not `airflow standalone` directly. `start.sh` sets the DAGs folder to `exercises/` — without it, Airflow looks in `~/airflow/dags/` and won't see your files.

**DAG has import errors**
Run `airflow dags list-import-errors` to see the full traceback. Fix the error in your exercise file — the scheduler picks up changes within ~30 seconds.

**Editor shows import errors for `airflow.*`**
Make sure your editor is using the `.venv` interpreter. See Setup step 3.

**`./start.sh` says "Airflow not found in .venv"**
Your `.venv/` is missing or empty. Run `uv sync` from the project root to create it, then re-run `./start.sh`. If you've been using `pip install -e .` directly and your packages ended up in a different environment (e.g. a `pyenv` virtualenv), see the Setup section — `uv sync` and `uv pip` are the only commands that reliably target the project's own `.venv`.
