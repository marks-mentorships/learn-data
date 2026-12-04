# Exercise: Pool Slots
#
# pool_slots controls how many slots a single task instance occupies in a pool.
# heavy_task reserves all 2 slots of "limited_pool" by itself — so light_task
# must wait in the queue until heavy_task finishes and releases the slots.
#
# Before pressing v:
#   - Make sure "limited_pool" still has 2 slots from the previous exercise
#     (Admin → Pools — no change needed if you just finished pools.py)
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8091 → Graph view to observe:
#       heavy_task runs alone (occupying all 2 slots), then light_task starts
#       only after heavy_task finishes and its slots are released.
#
# Requirements:
#   - dag_id: "pool_slots"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - @task "heavy_task" with pool="limited_pool" and pool_slots=2
#     sleeps 15 seconds then prints "Heavy task occupying 2 slots"
#
# Note: since both tasks are independent, the scheduler may pick either one first.
#   If light_task starts first (1 slot), heavy_task still gets the remaining slot
#   and they run concurrently — defeating the demo. The next exercise (priority_weight)
#   will show you how to fix this by making heavy_task always win the scheduler race.
#   - @task "light_task" with pool="limited_pool" (pool_slots defaults to 1)
#     sleeps 5 seconds then prints "Light task occupying 1 slot"
#   - Both tasks are independent (no >> between them)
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
def pool_slots():

    @task  # TODO: @task(pool="limited_pool", pool_slots=2)
    def heavy_task():
        # TODO: time.sleep(15)
        # TODO: print("Heavy task occupying 2 slots")
        raise NotImplementedError

    @task  # TODO: @task(pool="limited_pool")
    def light_task():
        # TODO: time.sleep(5)
        # TODO: print("Light task occupying 1 slot")
        raise NotImplementedError

    [heavy_task(), light_task()]


pool_slots()
