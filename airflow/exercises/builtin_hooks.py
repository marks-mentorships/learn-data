# Exercise: Built-in Hooks
#
# Use HttpHook to call a public API using a Connection defined in the Airflow UI.
# Hooks manage connections — you never hardcode credentials in your task code.
#
# Before running the verifier, create a Connection in the Airflow UI:
#   Connection ID: http_example
#   Connection Type: HTTP
#   Host: httpbin.org
#   Schema: https
#
# (The verifier will create this Connection automatically for you.)
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "builtin_hooks"
#   - schedule: None
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - One @task named "fetch" that:
#       1. Creates an HttpHook using conn_id="http_example"
#       2. Calls GET /get on the connection
#       3. Prints the response status code and a snippet of the response text
#
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task
# TODO: from airflow.providers.http.hooks.http import HttpHook


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def builtin_hooks():

    @task
    def fetch():
        # TODO: hook = HttpHook(method="GET", http_conn_id="http_example")
        # TODO: response = hook.run("/get")
        # TODO: print(response.status_code, response.text[:200])
        raise NotImplementedError

    fetch()


builtin_hooks()
