# Exercise: Manual Trigger
#
# Any DAG — regardless of its schedule — can be triggered manually from the
# Airflow UI, CLI, or REST API.
#
# Steps:
#   1. In the Airflow UI, unpause the "manual_trigger" DAG.
#   2. Click "Trigger DAG" and set Configuration JSON to:
#        {"env": "learning"}
#   3. Wait for the run to succeed, then press v.
#
# The verifier will find your most recent manual run and check
# that the task printed the configuration it received.
#
# The task is already implemented — just follow the steps above.
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def manual_trigger():

    @task
    def show_conf(dag_run=None):
        # dag_run.conf holds the Configuration JSON you entered in the trigger dialog —
        # this is how you pass external input into a DAG run at trigger time.
        print(f"Triggered with conf: {dag_run.conf}")

    show_conf()


manual_trigger()
