# Exercise: XCom — Implicit and Explicit
#
# Airflow has two ways to pass data between tasks:
#
# PART 1 — Implicit (TaskFlow API)
#   A @task that returns a value stores it as XCom automatically.
#   The receiving task declares it as a parameter.
#
#   Task "extract": return {"record_count": 42, "source": "api"}
#   Task "transform(data)": print f"Processing {data['record_count']} records from {data['source']}"
#   Wire: transform(extract())
#
# PART 2 — Explicit (xcom_push / xcom_pull)
#   Use context["ti"].xcom_push / xcom_pull for named keys.
#
#   Task "producer" (do_xcom_push=True):
#     push key="key1", value="value1"
#     push key="key2", value="value2"
#   Task "consumer":
#     pull key1 and key2 from "producer"
#     print f"Got key1={key1}, key2={key2}"
#   Wire: producer_task >> consumer_task
#
# Both sets of tasks live in one DAG named "xcom".
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Do not rename the function or the tasks.

from datetime import datetime
from airflow.sdk import dag, task


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def xcom():

    # --- Part 1: Implicit XCom via TaskFlow ---

    @task
    def extract():
        # TODO: return {"record_count": 42, "source": "api"}
        raise NotImplementedError

    @task
    def transform(data):
        # TODO: print(f"Processing {data['record_count']} records from {data['source']}")
        raise NotImplementedError

    # TODO: transform(extract())

    # --- Part 2: Explicit xcom_push / xcom_pull ---

    @task(do_xcom_push=True)
    def producer(**context):
        # TODO: context["ti"].xcom_push(key="key1", value="value1")
        # TODO: context["ti"].xcom_push(key="key2", value="value2")
        raise NotImplementedError

    @task
    def consumer(**context):
        # TODO: key1 = context["ti"].xcom_pull(task_ids="producer", key="key1")
        # TODO: key2 = context["ti"].xcom_pull(task_ids="producer", key="key2")
        # TODO: print(f"Got key1={key1}, key2={key2}")
        raise NotImplementedError

    producer_task = producer()
    consumer_task = consumer()
    # TODO: producer_task >> consumer_task


xcom()
