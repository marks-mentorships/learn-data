# Exercise: Branching
#
# Use @task.branch to route execution down one of two paths based on a condition.
# The branch task returns the task_id of the downstream task that should run.
# All other downstream tasks are skipped automatically.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "branching"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - @task "check_quality" returns True (simulates a passing data quality check)
#   - @task.branch "route" receives the result and:
#       - Returns "load" if condition is True
#       - Returns "skip" otherwise
#   - @task "load" prints "Data quality passed — loading..."
#   - @task "skip" prints "Data quality failed — skipping load"
#   - Wire: route(check_quality()) >> [load(), skip()]
#
# Do not rename the function or the tasks.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def branching():

    @task
    def check_quality():
        # TODO: return True
        raise NotImplementedError

    @task.branch
    def route(condition):
        # TODO: if condition:
        #           return "load"
        #       else:
        #           return "skip"
        raise NotImplementedError

    @task
    def load():
        # TODO: print("Data quality passed — loading...")
        raise NotImplementedError

    @task
    def skip():
        # TODO: print("Data quality failed — skipping load")
        raise NotImplementedError

    # TODO: route(check_quality()) >> [load(), skip()]


branching()
