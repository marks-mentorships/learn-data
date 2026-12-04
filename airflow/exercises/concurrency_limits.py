# Exercise: Concurrency Limits
#
# max_active_runs on a DAG limits how many concurrent runs can execute at once.
# This prevents resource overload during backfills or repeated triggers.
#
# Note: pressing v will trigger this DAG 5 times automatically, then check the config.
#       Open http://localhost:8091 → DAG Runs view to observe:
#       only 2 runs will be "Running" at a time — the other 3 stay "Queued"
#       until a slot opens. The work task sleeps 15s so runs overlap long enough to see.
#
# Requirements:
#   - dag_id: "concurrency_limits"
#   - schedule: "@daily", start_date: datetime(2024, 1, 1), catchup: False
#   - max_active_runs=2 on the @dag decorator
#   - @task "work" that prints "Working..." and sleeps for 15 seconds
#
# Do not rename the function or the task.

import time
from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule="@daily",
    start_date=datetime(2024, 1, 1),
    catchup=False,
    # TODO: max_active_runs=2,
)
def concurrency_limits():

    @task
    def work():
        # TODO: print("Working...")
        # TODO: time.sleep(15)
        raise NotImplementedError

    work()


concurrency_limits()
