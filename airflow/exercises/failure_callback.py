# Exercise: Failure Callback
#
# Use on_failure_callback to run cleanup logic when a task fails.
# The callback receives a context dict with task_instance, exception, and more.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "failure_callback"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - Define notify_failure(context) that writes to .airflow/failure.log:
#       f"Task {context['task_instance'].task_id} failed"
#     Use os.environ["AIRFLOW_HOME"] to get the path (auto-cleaned on reset).
#   - @task "fail_task" with on_failure_callback=notify_failure
#     that raises ValueError("Intentional failure to test callback")
#
# The verifier triggers this DAG (it will fail), then checks the log file exists
# and contains the expected content.
#
# Do not rename the function, the task, or the callback.

import os
from datetime import datetime
from pathlib import Path
from airflow.sdk import dag, task


def notify_failure(context):
    # TODO: task_id = context["task_instance"].task_id
    # TODO: Path(os.environ["AIRFLOW_HOME"]).joinpath("failure.log").write_text(f"Task {task_id} failed")
    raise NotImplementedError


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def failure_callback():

    @task  # TODO: @task(on_failure_callback=notify_failure)
    def fail_task():
        raise ValueError("Intentional failure to test callback")

    fail_task()


failure_callback()
