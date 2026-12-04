# Exercise: Dynamic Task Mapping
#
# Use expand() to generate a variable number of parallel task instances from a list.
# The number of tasks is determined at runtime — not at DAG parse time.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "dynamic_task_mapping"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - @task "get_items" returns: ["item_a", "item_b", "item_c"]
#   - @task "process_item" receives one item and prints: f"Processing: {item}"
#   - Wire: process_item.expand(item=get_items())
#     This creates 3 parallel "process_item" task instances, one per item.
#
# Do not rename the function or the tasks.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def dynamic_task_mapping():

    @task
    def get_items():
        # TODO: return ["item_a", "item_b", "item_c"]
        raise NotImplementedError

    @task
    def process_item(item):
        # TODO: print(f"Processing: {item}")
        raise NotImplementedError

    # TODO: process_item.expand(item=get_items())

dynamic_task_mapping()
