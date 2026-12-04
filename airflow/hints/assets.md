## Hint 1

The producer marks the asset as updated via `outlets=[my_asset]` on the `@task` decorator. The consumer declares `schedule=[my_asset]` on the `@dag` decorator — Airflow triggers it automatically when the asset updates.

## Hint 2

Make sure both DAGs are unpaused before triggering the producer. If the consumer is paused, Airflow won't trigger it even when the asset updates.

## Hint 3

```python
my_asset = Asset("s3://learn-airflow/processed")

@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def asset_producer():
    @task(outlets=[my_asset])
    def produce():
        print("Producing asset update...")
    produce()

@dag(schedule=[my_asset], start_date=datetime(2024, 1, 1), catchup=False)
def asset_consumer():
    @task
    def consume():
        print("Consuming asset data...")
    consume()

asset_producer()
asset_consumer()
```
