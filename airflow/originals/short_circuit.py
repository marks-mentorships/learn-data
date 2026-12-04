# Exercise: Short Circuit
#
# Use @task.short_circuit to skip all downstream tasks when a condition is False.
# Unlike branching (which routes to one path), short_circuit either lets everything
# through or skips everything downstream.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "short_circuit"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - @task.short_circuit "sc_has_new_data" returns False (simulates no new data)
#     When False, all downstream tasks are skipped automatically.
#   - @task "sc_transform" prints "Transforming new data..."
#   - @task "sc_load" prints "Loading data to warehouse..."
#   - Wire: sc_has_new_data() >> sc_transform() >> sc_load()
#
# Do not rename the function or the tasks.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def short_circuit():

    @task.short_circuit
    def sc_has_new_data():
        # TODO: return False
        raise NotImplementedError

    @task
    def sc_transform():
        # TODO: print("Transforming new data...")
        raise NotImplementedError

    @task
    def sc_load():
        # TODO: print("Loading data to warehouse...")
        raise NotImplementedError

    # TODO: sc_has_new_data() >> sc_transform() >> sc_load()


short_circuit()
