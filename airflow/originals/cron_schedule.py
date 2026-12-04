# Exercise: Cron Schedule
#
# Set the correct cron expression so the DAG runs every day at 6 AM.
#
# A cron expression has 5 fields: minute hour day month weekday
#   Example: "0 6 * * *" = at minute 0 of hour 6, every day
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "cron_schedule"
#   - schedule: "0 6 * * *"   ← set this
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,  # TODO: set to "0 6 * * *"
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def cron_schedule():

    @task
    def report():
        print("Daily report running...")

    report()


cron_schedule()
