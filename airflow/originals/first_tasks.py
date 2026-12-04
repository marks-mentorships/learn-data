# Exercise: Chain Three Tasks
#
# Build a DAG with exactly 3 tasks chained in sequence using >>.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "first_tasks"
#   - schedule: None (manual trigger only)
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - Task "extract" prints "Extracting data..."
#   - Task "transform" prints "Transforming data..."
#   - Task "load" prints "Loading data..."
#   - Execution order: extract() >> transform() >> load()
#
# Do not rename the function or the tasks.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def first_tasks():

    @task
    def extract():
        # TODO: print("Extracting data...")
        raise NotImplementedError

    @task
    def transform():
        # TODO: print("Transforming data...")
        raise NotImplementedError

    @task
    def load():
        # TODO: print("Loading data...")
        raise NotImplementedError

    # TODO: call each task and chain with >> e.g. extract() >> transform() >> load()

first_tasks()
