# Exercise: Trigger Rules
#
# Use trigger_rule="all_done" so a cleanup task runs even when upstream
# tasks fail. By default, a task is skipped when any upstream task fails.
# ALL_DONE overrides this — the task runs regardless of upstream state.
#
# Reference: https://www.astronomer.io/docs/learn/airflow-trigger-rules
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "trigger_rules"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - @task "task_a" raises ValueError("Intentional failure") — this will FAIL
#   - @task "task_b" prints "Task B succeeded" — this will succeed
#   - @task "cleanup" with trigger_rule="all_done"
#     prints "Cleanup runs regardless of upstream state"
#   - Wire: [task_a(), task_b()] >> cleanup()
#
# The overall DAG run will be marked failed (because task_a fails),
# but cleanup should still succeed. The verifier checks cleanup ran.
#
# Do not rename the function or the tasks.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def trigger_rules():

    @task
    def task_a():
        # TODO: raise ValueError("Intentional failure")
        raise NotImplementedError

    @task
    def task_b():
        # TODO: print("Task B succeeded")
        raise NotImplementedError

    @task  # TODO: @task(trigger_rule="all_done")
    def cleanup():
        # TODO: print("Cleanup runs regardless of upstream state")
        raise NotImplementedError

    # TODO: [task_a(), task_b()] >> cleanup()


trigger_rules()
