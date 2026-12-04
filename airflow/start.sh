#!/bin/bash
# start.sh — start Airflow standalone for Stages 0-2 of this course.
#
# This script keeps Airflow self-contained inside the repo (.airflow/)
# and points the DAGs folder at exercises/ so Airflow picks up your
# edits automatically without any copying.
#
# Usage:
#   chmod +x start.sh   (first time only)
#   ./start.sh

set -e

REPO_ROOT="$(cd "$(dirname "$0")" && pwd)"

# Always use the project's own Airflow (3.x) from .venv, not a system install.
VENV_BIN="${REPO_ROOT}/.venv/bin"
PYTHON="${VENV_BIN}/python"

if [ ! -f "${VENV_BIN}/airflow" ]; then
    echo "ERROR: Airflow not found in .venv." >&2
    echo "       From the project root, run:" >&2
    echo "         uv sync" >&2
    echo "" >&2
    echo "       Then re-run ./start.sh. (Don't use bare 'pip install' —" >&2
    echo "       it can resolve to a pyenv shim and install into the wrong" >&2
    echo "       environment. uv sync always targets this project's .venv.)" >&2
    exit 1
fi

# Prepend .venv/bin so standalone's subprocesses (scheduler, triggerer, etc.)
# all resolve to the same Airflow 3.x binary, not a system install.
export PATH="${VENV_BIN}:${PATH}"

export AIRFLOW_HOME="${REPO_ROOT}/.airflow"
export AIRFLOW__CORE__DAGS_FOLDER="${REPO_ROOT}/exercises"
export AIRFLOW__CORE__LOAD_EXAMPLES=False
export AIRFLOW__WEBSERVER__WEB_SERVER_PORT=8090
export AIRFLOW__CORE__EXECUTION_API_SERVER_URL="http://localhost:8090/execution/"

# Pre-create the SimpleAuthManager password file with admin/admin so the
# verifier always knows the credentials. Standalone won't overwrite this file
# if it already exists — it only creates it on first run.
PW_FILE="${AIRFLOW_HOME}/simple_auth_manager_passwords.json.generated"
mkdir -p "${AIRFLOW_HOME}"
if [ ! -f "${PW_FILE}" ]; then
    echo '{"admin": "admin"}' > "${PW_FILE}"
    echo "   Created admin/admin credentials for verifier."
fi

echo "🌬️  Starting Airflow standalone"
echo "   AIRFLOW_HOME        = ${AIRFLOW_HOME}"
echo "   DAGS_FOLDER         = ${AIRFLOW__CORE__DAGS_FOLDER}"
echo "   UI                  = http://localhost:8090"
echo "   Credentials         = admin / admin"
echo ""
echo "   To stop: Ctrl+C"
echo ""

airflow standalone
