## Hint 1

Add the four parameters directly to the `@task(...)` decorator: `retries`, `retry_delay`, `retry_exponential_backoff`, and `execution_timeout`. Import `timedelta` from `datetime`.

## Hint 2

`retry_exponential_backoff=True` means the delay doubles with each retry: 5s → 10s → 20s. `execution_timeout` kills the task if it runs longer than the specified duration.

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def retries():
    @task(
        retries=2,
        retry_delay=timedelta(seconds=5),
        retry_exponential_backoff=True,
        execution_timeout=timedelta(minutes=5),
    )
    def flaky_task():
        print("Task completed successfully!")
    flaky_task()

retries()
```
