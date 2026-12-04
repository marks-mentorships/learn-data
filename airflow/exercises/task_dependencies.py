# Exercise: Fan-out and Fan-in Dependencies
#
# Build a DAG that demonstrates a fan-out and fan-in pattern:
#
#       a
#      / \
#     b   c
#      \ /
#       d
#
# Task "a" runs first.
# Tasks "b" and "c" run in parallel after "a".
# Task "d" runs only after both "b" and "c" succeed.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "task_dependencies"
#   - schedule: None
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - Each task prints its own name: print("Running a"), print("Running b"), etc.
#   - Wire dependencies with: a() >> [b(), c()] >> d()
#     (a list on the right side of >> means "all of these run in parallel")
#
# Do not rename the function or the tasks.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def task_dependencies():

    @task
    def a():
        # TODO: print("Running a")
        raise NotImplementedError

    @task
    def b():
        # TODO: print("Running b")
        raise NotImplementedError

    @task
    def c():
        # TODO: print("Running c")
        raise NotImplementedError

    @task
    def d():
        # TODO: print("Running d")
        raise NotImplementedError

    # TODO: a() >> [b(), c()] >> d()

task_dependencies()
