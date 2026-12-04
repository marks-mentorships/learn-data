# Exercise: Virtualenv Task
#
# Use @task.virtualenv to run a task inside an isolated Python environment
# with its own pinned dependencies — separate from the Airflow environment.
# This is useful when a task needs a library version that conflicts with Airflow.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8091 to observe the run in progress.
#
# Requirements:
#   - dag_id: "virtualenv_task"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - @task.virtualenv "compute" with requirements=["requests==2.31.0"]
#     Inside the task:
#       import requests
#       r = requests.get("https://httpbin.org/get")
#       print(f"Status: {r.status_code}")
#
# Tip: requirements accepts a list of packages OR a multi-line string (requirements.txt format):
#   requirements=["requests==2.31.0", "urllib3==2.0.0"]          # list form
#   requirements="requests==2.31.0\nurllib3==2.0.0"               # string form (file contents, not path)
#
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def virtualenv_task():

    @task  # TODO: @task.virtualenv(requirements=["requests==2.31.0"])
    def compute():
        # TODO: import requests
        # TODO: r = requests.get("https://httpbin.org/get")
        # TODO: print(f"Status: {r.status_code}")
        raise NotImplementedError

    compute()


virtualenv_task()
