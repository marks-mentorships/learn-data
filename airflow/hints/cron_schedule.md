## Hint 1

Set `schedule="0 6 * * *"` in the `@dag` decorator. Airflow injects `ds` (the date string) automatically when you declare it as a task parameter with a default of `None`.

## Hint 2

Declare `ds` as a named parameter with a default:
```python
@task
def report(ds=None):
    ...
```

## Hint 3

```python
@dag(schedule="0 6 * * *", start_date=datetime(2024, 1, 1), catchup=False)
def cron_schedule():
    @task
    def report(ds=None):
        print(f"Running daily report for {ds}")
    report()

cron_schedule()
```
