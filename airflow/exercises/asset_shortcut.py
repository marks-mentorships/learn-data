# Exercise: Asset Shortcut
#
# Use the @asset decorator to define a single-task DAG in one shot.
# Chain two @asset DAGs so the second runs when the first completes.
#
# Each @asset-decorated function IS a DAG (dag_id = function name).
# The @asset decorator is syntactic sugar for @dag + @task(outlets=[...]).
#
# Steps:
#   1. Implement both functions below.
#   2. In the Airflow UI, unpause both "stage_one" and "stage_two".
#   3. Manually trigger "stage_one" and watch "stage_two" get triggered
#      automatically once stage_one succeeds.
#   4. Press v to verify.
#
# Requirements:
#   - "stage_one": schedule="@daily", prints "Stage 1 complete"
#   - "stage_two": schedule=stage_one (auto-triggered when stage_one updates),
#                  prints "Stage 2 complete"
#
# Do not rename the functions.

import time
from airflow.sdk import asset


@asset(schedule="@daily")
def stage_one():
    # TODO: time.sleep(10)
    # TODO: print("Stage 1 complete")
    raise NotImplementedError


@asset(schedule=stage_one)
def stage_two(context):
    # TODO: print("Stage 2 complete")
    # TODO: time.sleep(10)
    raise NotImplementedError
