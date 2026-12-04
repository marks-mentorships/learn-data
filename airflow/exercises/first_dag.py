# Exercise: Define Your First DAG
#
# Before verifying: start Airflow with ./start.sh (not `airflow standalone`
# directly) — start.sh sets the DAGs folder to this exercises/ directory so
# Airflow picks up your edits automatically.
#
# Create a DAG named "first_dag" using the @dag decorator.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - The function must be named "first_dag" (becomes the dag_id)
#   - schedule: "@daily"
#   - catchup: False
#   - One @task named "hello" that prints "Hello from Airflow!"
#
# Do not rename the function.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,              # TODO: set to "@daily"
    start_date=datetime(2024, 1, 1),
    catchup=True,               # TODO: set to False
)
def first_dag():

    @task
    def hello():
        # TODO: print("Hello from Airflow!")
        raise NotImplementedError

    hello()


first_dag()
