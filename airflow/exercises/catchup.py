# Exercise: Catchup
#
# Enable catchup so Airflow auto-creates runs for all missed intervals
# between start_date and now.
#
# Steps:
#   1. Implement the DAG below (set start_date and catchup=True).
#   2. In the Airflow UI (http://localhost:8090), unpause the "catchup" DAG.
#   3. Watch the DAG Runs view — Airflow will automatically schedule one run
#      per missed daily interval going back from start_date to today.
#   4. Wait until at least 3 runs appear (succeeded or running), then press v.
#
# Requirements:
#   - dag_id: "catchup"
#   - schedule: "@daily"
#   - start_date: at least 3 days before today (e.g. datetime(2026, 4, 20))
#   - catchup: True
#
# ⚠️  Warning: the further back your start_date, the more runs Airflow
#     schedules. 3–5 days ago is enough; going back weeks will slow things down.
#
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule="@daily",
    start_date=datetime(2026, 4, 18),  # TODO: datetime(2026, 4, 20) — at least 3 days before today
    catchup=False,  # TODO: catchup=True
)
def catchup():

    @task
    def process():
        print("Processing interval...")

    process()


catchup()
