# Exercise: Priority Weight
#
# In the previous exercise (pool_slots), heavy_task and light_task were both
# independent. The scheduler could pick light_task first — it takes 1 slot,
# leaving 1 slot free, so heavy_task starts immediately after and they run
# concurrently. That defeats the purpose of pool_slots=2.
#
# priority_weight fixes this: when multiple tasks are queued for the same pool,
# Airflow picks the one with the highest priority_weight first.
# Set priority_weight=10 on heavy_task (default is 1) — it always wins the race,
# grabs both slots before light_task can start, and light_task is forced to wait.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8091 → Graph view to observe:
#       heavy_task always starts first and holds all 2 slots for 15 seconds,
#       then light_task runs only after heavy_task finishes.
#
# Requirements:
#   - dag_id: "priority_weight"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - @task "heavy_task" with pool="limited_pool", pool_slots=2, priority_weight=10
#     sleeps 15 seconds then prints "Heavy task running first"
#   - @task "light_task" with pool="limited_pool" (pool_slots=1, priority_weight=1 by default)
#     sleeps 5 seconds then prints "Light task running after heavy_task released slots"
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
def priority_weight():

    @task(pool="limited_pool", pool_slots=2)  # TODO: add priority_weight=10
    def heavy_task():
        time.sleep(15)
        print("Heavy task running first")

    @task(pool="limited_pool")
    def light_task():
        time.sleep(5)
        print("Light task running after heavy_task released slots")

    [heavy_task(), light_task()]


priority_weight()
