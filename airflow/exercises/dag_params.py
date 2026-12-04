# Exercise: DAG Parameters
#
# In the previous exercise you passed arbitrary JSON when triggering a DAG.
# Params take this further: they let you declare the expected inputs upfront —
# with types, defaults, and descriptions — so Airflow validates the caller's
# input before the run even starts, and renders a typed form in the trigger UI.
#
# Steps:
#   1. Implement the DAG below (see Requirements).
#   2. In the Airflow UI, unpause the "dag_params" DAG.
#   3. Click "Trigger DAG" — notice Airflow renders a form for the "env" param.
#   4. Set env to: staging
#   5. Wait for the run to succeed, then press v.
#
# Requirements:
#   - dag_id: "dag_params"
#   - schedule: None
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - params={"env": Param("dev", type="string", description="Environment name")}
#   - One @task named "show_env" that:
#       1. Declares **context as a parameter
#       2. Reads: env = context["params"]["env"]
#       3. Prints: f"Environment: {env}"
#
# Do not rename the function or the task.

from datetime import datetime
from airflow.sdk import dag, task, Param


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
    params={
        # TODO: "env": Param("dev", type="string", description="Environment name")
    },
)
def dag_params():

    @task
    def show_env(**context):
        # TODO: env = context["params"]["env"]
        # TODO: print(f"Environment: {env}")
        raise NotImplementedError

    show_env()


dag_params()
