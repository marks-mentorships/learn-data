# Exercise: Data Interval
#
# Access data_interval_start and data_interval_end inside a task.
# These define the time window the run is responsible for processing.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "data_interval"
#   - schedule: "@daily"
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - One @task named "process" that:
#       1. Declares data_interval_start=None, data_interval_end=None as parameters
#          (Airflow injects these automatically when declared in the signature)
#       2. Prints: f"Interval: {data_interval_start} to {data_interval_end}"
#
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule="@daily",
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def data_interval():

    @task
    def process(data_interval_start=None, data_interval_end=None):
        # TODO: print(f"Interval: {data_interval_start} to {data_interval_end}")
        #
        # In real pipelines, use these to scope your query to exactly one interval:
        #   query = f"""
        #       SELECT * FROM orders
        #       WHERE created_at >= '{data_interval_start}'
        #         AND created_at <  '{data_interval_end}'
        #   """
        raise NotImplementedError

    process()


data_interval()
