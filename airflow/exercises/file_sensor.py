# Exercise: File Sensor
#
# Use FileSensor in reschedule mode to wait for a file before processing.
# In reschedule mode the worker slot is released while waiting — more efficient
# than poke mode which holds the slot open.
#
# Steps:
#   1. Implement the DAG below (see Requirements).
#   2. In the Airflow UI, go to Admin → Connections → "+" and create:
#        Connection ID:   fs_default
#        Connection Type: File (path)
#        Path:            /
#      Save.
#   3. Unpause and trigger the "file_sensor" DAG.
#      The sensor will start poking — the run stays "running" until the file appears.
#   4. In your terminal, create the file the sensor is waiting for:
#        touch .airflow/sensor_test.txt
#   5. Watch the sensor pick it up and the run complete, then press v.
#
# Note: the file lives inside .airflow/ so it is cleaned up automatically on reset.
#
# Requirements:
#   - dag_id: "file_sensor"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - FileSensor with task_id="wait_for_file":
#       filepath=os.path.join(os.environ["AIRFLOW_HOME"], "sensor_test.txt")
#       mode="reschedule"
#       poke_interval=5
#       timeout=120
#   - @task "process" that prints "File found, processing..."
#   - Wire: wait_for_file >> process()
#
# Do not rename the function or the tasks.

import os
from datetime import datetime
from airflow.sdk import dag, task
from airflow.providers.standard.sensors.filesystem import FileSensor


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def file_sensor():

    wait_for_file = FileSensor(
        task_id="wait_for_file",
        # TODO: filepath=os.path.join(os.environ["AIRFLOW_HOME"], "sensor_test.txt"),
        fs_conn_id="fs_default",
        # TODO: mode="reschedule",
        # TODO: poke_interval=5,
        # TODO: timeout=120,
    )

    @task
    def process():
        # TODO: print("File found, processing...")
        raise NotImplementedError

    # TODO: wait_for_file >> process()


file_sensor()
