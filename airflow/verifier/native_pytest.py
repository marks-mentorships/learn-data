"""NativePytestVerifier — runs pytest directly on the host (no Docker exec).

Used for exercises where the test is pure Python with no Airflow runtime needed
(e.g. custom_hook, custom_operator via dag.test()).
"""

import subprocess
import sys
from pathlib import Path

from verifier.base import BaseVerifier, TestResult, VerifyResult


class NativePytestVerifier(BaseVerifier):
    def verify(self, exercise_path: str) -> VerifyResult:
        path = Path(exercise_path)

        # Syntax check
        result = subprocess.run(
            [sys.executable, "-m", "py_compile", str(path)],
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            return VerifyResult(
                exercise_path=exercise_path,
                syntax_ok=False,
                syntax_error=result.stderr.strip(),
            )

        # Prefer tests embedded in the exercise file (contains test_ functions),
        # otherwise fall back to tests/test_<name>.py
        test_file = Path("tests") / f"test_{path.stem}.py"
        if not test_file.exists():
            test_file = path  # tests embedded in the exercise file itself
        if not test_file.exists():
            return VerifyResult(
                exercise_path=exercise_path,
                syntax_ok=True,
                tests=[TestResult("test file", False, f"tests/test_{path.stem}.py not found")],
            )

        result = subprocess.run(
            [sys.executable, "-m", "pytest", str(test_file), "-v", "--tb=short"],
            capture_output=True,
            text=True,
            cwd=Path(__file__).parent.parent,
        )

        tests = _parse_pytest_output(result.stdout + result.stderr)
        return VerifyResult(
            exercise_path=exercise_path,
            syntax_ok=True,
            tests=tests,
            extra=None,
        )


def _parse_pytest_output(output: str) -> list[TestResult]:
    tests = []
    for line in output.splitlines():
        if " PASSED" in line:
            name = line.split("::")[1].split(" ")[0] if "::" in line else line
            tests.append(TestResult(name, True))
        elif " FAILED" in line or " ERROR" in line:
            name = line.split("::")[1].split(" ")[0] if "::" in line else line
            tests.append(TestResult(name, False, "see output above"))
    if not tests:
        tests.append(TestResult("pytest", False, "no tests collected or unexpected error"))
    return tests
