## Hint 1

Change `catchup=False` to `catchup=True` in the `@dag` decorator. Once Airflow picks up the DAG, it will schedule one run per day from `start_date` up to today.

## Hint 2

With `catchup=True` and a `start_date` 3 days ago and a `@daily` schedule, Airflow creates 3 runs automatically — one per missed day. You don't need to trigger anything manually.

## Hint 3

```python
@dag(schedule="@daily", start_date=datetime(2026, 4, 19), catchup=True)
def catchup():
    @task
    def process():
        print("Processing interval...")
    process()

catchup()
```
