# Exercise: Max Active Tasks
#
# max_active_tasks on a DAG caps how many task instances can run at the same time
# within a single DAG run. Even if 3 tasks are all queued, only 2 will run
# concurrently — the third waits until one of the running tasks finishes.
#
# Steps:
#   1. Implement the DAG below.
#   2. In the Airflow UI, unpause "max_active_tasks".
#   3. Press v — the verifier will trigger the DAG automatically.
#   4. Open http://localhost:8091 → Graph view and watch:
#      task_a and task_b start immediately (2 slots), task_c stays Queued
#      until one of them finishes and releases a slot.
#
# Requirements:
#   - dag_id: "max_active_tasks"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - max_active_tasks=2 on the @dag decorator
#   - @task "task_a" sleeps 10 seconds then prints "task_a done"
#   - @task "task_b" sleeps 10 seconds then prints "task_b done"
#   - @task "task_c" sleeps 10 seconds then prints "task_c done"
#   - All three tasks are independent (no >> between them)
#
# Do not rename the function or the tasks.

import time
from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
    # TODO: max_active_tasks=2,
)
def max_active_tasks():

    @task
    def task_a():
        # TODO: time.sleep(10)
        # TODO: print("task_a done")
        raise NotImplementedError

    @task
    def task_b():
        # TODO: time.sleep(10)
        # TODO: print("task_b done")
        raise NotImplementedError

    @task
    def task_c():
        # TODO: time.sleep(10)
        # TODO: print("task_c done")
        raise NotImplementedError

    [task_a(), task_b(), task_c()]


max_active_tasks()
