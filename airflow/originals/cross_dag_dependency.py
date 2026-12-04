# Exercise: Cross-DAG Dependency
#
# Use TriggerDagRunOperator to trigger another DAG from within a DAG.
# This is Airflow's cross-DAG dependency pattern — one pipeline kicks off another.
#
# Steps:
#   1. Implement both DAGs below.
#   2. In the Airflow UI, unpause both "cross_dag_dependency" and "trigger_target_dag".
#   3. Manually trigger "cross_dag_dependency" and watch it trigger "trigger_target_dag"
#      automatically via TriggerDagRunOperator.
#   4. Wait for both runs to succeed, then press v.
#
# Requirements — two DAGs in this file:
#
#   1. dag_id: "cross_dag_dependency" (the orchestrator)
#      - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#      - TriggerDagRunOperator(
#            task_id="trigger_target",
#            trigger_dag_id="trigger_target_dag",
#            wait_for_completion=True,
#        )
#
#   2. dag_id: "trigger_target_dag" (the target)
#      - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#      - One @task named "run" that prints "Triggered by another DAG!"
#
# Do not rename the functions or the tasks.

from datetime import datetime
from airflow.sdk import dag, task
from airflow.providers.standard.operators.trigger_dagrun import TriggerDagRunOperator


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def cross_dag_dependency():
    # TODO: TriggerDagRunOperator(
    #           task_id="trigger_target",
    #           trigger_dag_id="trigger_target_dag",
    #           wait_for_completion=True,
    #       )
    pass


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def trigger_target_dag():

    @task
    def run():
        # TODO: print("Triggered by another DAG!")
        raise NotImplementedError

    run()


cross_dag_dependency()
trigger_target_dag()
