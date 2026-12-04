# Exercise: Assets (Producer & Consumer)
#
# Assets let DAGs communicate through data dependencies instead of
# direct triggers. When a producer task marks an asset as updated,
# any DAG scheduled on that asset is triggered automatically.
#
# This file defines two DAGs:
#   1. asset_producer — updates the asset when its task succeeds
#   2. asset_consumer — triggered automatically when the asset updates
#
# Steps:
#   1. Implement both DAGs below.
#   2. In the Airflow UI, unpause both DAGs.
#   3. Manually trigger "asset_producer" and watch "asset_consumer"
#      get triggered automatically once the producer task succeeds.
#   4. Press v to verify.
#
# Requirements — asset_producer:
#   - dag_id: "asset_producer"
#   - schedule: None, start_date: datetime(2024, 1, 1), catchup: False
#   - One @task named "produce" with outlets=[my_asset]
#     that prints "Producing asset update..." and sleeps 10s
#
# Requirements — asset_consumer:
#   - dag_id: "asset_consumer"
#   - schedule: [my_asset]   ← triggered when my_asset updates
#   - start_date: datetime(2024, 1, 1), catchup: False
#   - One @task named "consume" that prints "Consuming asset data..." and sleeps 10s
#
# Do not rename the functions, tasks, or the asset variable.

import time
from datetime import datetime
from airflow.sdk import dag, task, Asset

my_asset = Asset("s3://learn-airflow/processed")


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def asset_producer():

    @task  # TODO: @task(outlets=[my_asset])
    def produce():
        # TODO: time.sleep(10)
        # TODO: print("Producing asset update...")
        raise NotImplementedError

    produce()


@dag(
    schedule=None,  # TODO: schedule=[my_asset]
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def asset_consumer():

    @task
    def consume():
        # TODO: time.sleep(10)
        # TODO: print("Consuming asset data...")
        raise NotImplementedError

    consume()


asset_producer()
asset_consumer()
