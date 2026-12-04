# Exercise: Variables and Connections
#
# Read an Airflow Variable inside a task (NOT at the top level of the file).
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "variables_connections"
#   - schedule: None
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - One task "read_config" that:
#       1. Reads the Airflow Variable named "course_env" inside the task body
#       2. Prints: f"Environment: {value}"
#
# The verifier will create the Variable "course_env" = "learning" before running.
#
# IMPORTANT: Do NOT call Variable.get() at the top level of this file.
# The scheduler parses this file every 30 seconds — top-level DB calls
# slow it down. All Variable access must be inside a @task function.
#
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def variables_connections():

    @task
    def read_config():
        # TODO: import Variable here (inside the task, not at top level)
        # from airflow.sdk import Variable
        # value = Variable.get("course_env")
        # print(f"Environment: {value}")
        raise NotImplementedError

    read_config()


variables_connections()
