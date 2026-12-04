## Hint 1

Airflow injects `data_interval_start` and `data_interval_end` automatically when you declare them as task parameters with defaults of `None`. These are `pendulum.DateTime` objects representing the start and end of the interval this run owns.

## Hint 2

For a `@daily` DAG run on April 5, the interval is April 4 → April 5. The run processes yesterday's data — this is intentional for ETL pipelines.

## Hint 3

```python
@dag(schedule="@daily", start_date=datetime(2024, 1, 1), catchup=False)
def data_interval():
    @task
    def process(data_interval_start=None, data_interval_end=None):
        print(f"Interval: {data_interval_start} to {data_interval_end}")
    process()

data_interval()
```
