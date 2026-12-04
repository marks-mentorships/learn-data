# Exercise: Retries and Timeouts
#
# Configure retries, retry_delay, retry_exponential_backoff, and execution_timeout
# on a task. These are the core failure-handling knobs in Airflow.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "retries"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - @task "flaky_task" with all four parameters configured:
#       retries=2
#       retry_delay=timedelta(seconds=5)
#       retry_exponential_backoff=True
#       execution_timeout=timedelta(minutes=5)
#     The task raises RuntimeError("simulated failure") — always fails so you
#     can observe Airflow retry it according to your configuration.
#
# Do not rename the function or the task.

from datetime import datetime, timedelta
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def retries():

    @task(
        # TODO: retries=2,
        # TODO: retry_delay=timedelta(seconds=5),
        # TODO: retry_exponential_backoff=True,
        # TODO: execution_timeout=timedelta(minutes=5),
    )
    def flaky_task():
        raise RuntimeError("simulated failure")

    flaky_task()


retries()
