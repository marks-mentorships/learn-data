# Exercise: Pools
#
# Airflow pools cap how many tasks from a group run at the same time.
# You create a pool in the UI and tasks opt-in with pool="<name>".
# Even if all 3 tasks are queued, only 2 will run concurrently — the third
# waits until a slot opens.
#
# Before pressing v:
#   1. Go to http://localhost:8091 → Admin → Pools
#   2. Create a pool named "limited_pool" with 2 slots
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8091 to observe the run in progress.
#       Watch the Graph view — you should see exactly 2 tasks running at a time,
#       while the third stays "Queued" until a slot frees up.
#
# Requirements:
#   - dag_id: "pools"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - 3 tasks: task_a, task_b, task_c — each with pool="limited_pool"
#     Each task sleeps for 10 seconds then prints "Running in limited_pool"
#   - All three tasks run in parallel (no dependencies between them)
#
# Do not rename the functions or tasks.

import time
from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def pools():

    @task  # TODO: @task(pool="limited_pool")
    def task_a():
        # TODO: time.sleep(10)
        # TODO: print("Running in limited_pool")
        raise NotImplementedError

    @task  # TODO: @task(pool="limited_pool")
    def task_b():
        # TODO: time.sleep(10)
        # TODO: print("Running in limited_pool")
        raise NotImplementedError

    @task  # TODO: @task(pool="limited_pool")
    def task_c():
        # TODO: time.sleep(10)
        # TODO: print("Running in limited_pool")
        raise NotImplementedError

    [task_a(), task_b(), task_c()]


pools()
