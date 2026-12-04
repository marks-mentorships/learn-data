# Exercise: Backfill
#
# Use the Airflow UI to run a backfill that produces at least 3 DAG runs.
#
# Steps:
#   1. In the Airflow UI, unpause the "backfill" DAG (toggle the switch).
#      Backfill runs will not execute while the DAG is paused.
#   2. Click "Backfill" (under the Run menu) and pick a date range that
#      spans at least 3 days — e.g. 2026-04-14 to 2026-04-16.
#   3. Wait for the runs to complete, then press v to verify.
#
# Requirements:
#   - dag_id: "backfill"
#   - schedule: "@daily"
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - One @task named "process" that prints: "Processing backfill run..."
#
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule="@daily",
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def backfill():

    @task
    def process():
        print("Processing backfill run...")

    process()


backfill()
