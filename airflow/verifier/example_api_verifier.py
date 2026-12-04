"""Example: API-based verifier for a course that requires a running service.

Copy this file, rename the class, and register it in cli/main.py:

    from verifier.my_verifier import MyVerifier

    VERIFIER_REGISTRY = {
        "local": LocalVerifier,
        "my_api": MyVerifier,   # ← matches `verifier: my_api` in curriculum.yaml
    }

This example shows how to verify an exercise by calling an external HTTP API
(e.g. Airflow REST API, dbt Cloud API, a local service).
"""

import os
import requests

from .base import BaseVerifier, TestResult, VerifyResult

# Point this at your service — set via env var or docker-compose environment block.
SERVICE_URL = os.environ.get("SERVICE_URL", "http://localhost:8080")


class ExampleApiVerifier(BaseVerifier):
    """Verify an exercise by inspecting a running external service."""

    def verify(self, exercise_path: str) -> VerifyResult:
        tests: list[TestResult] = []

        # --- Step 1: check the service is reachable ---
        try:
            resp = requests.get(f"{SERVICE_URL}/health", timeout=5)
            reachable = resp.status_code == 200
        except requests.ConnectionError:
            reachable = False

        tests.append(TestResult(
            name="service_reachable",
            passed=reachable,
            message="" if reachable else f"Cannot reach {SERVICE_URL} — is the service running?",
        ))

        if not reachable:
            return VerifyResult(exercise_path=exercise_path, syntax_ok=True, tests=tests)

        # --- Step 2: run your domain-specific checks ---
        # Example: check that a resource was created correctly.
        # Replace this with real validation logic for your course.
        try:
            data = requests.get(f"{SERVICE_URL}/api/v1/some_resource", timeout=10).json()
            found = any(item["name"] == "expected_name" for item in data.get("items", []))
        except Exception as e:
            found = False
            tests.append(TestResult(name="api_check", passed=False, message=str(e)))
        else:
            tests.append(TestResult(
                name="resource_created",
                passed=found,
                message="" if found else "Resource 'expected_name' not found — did you run the exercise?",
            ))

        return VerifyResult(exercise_path=exercise_path, syntax_ok=True, tests=tests)
