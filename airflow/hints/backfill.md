## Hint 1

Make sure the DAG is defined correctly and enabled in the UI, then use the Airflow UI's backfill feature to create at least 3 runs.

## Hint 2

In the Airflow UI, open the "backfill" DAG → click the Run menu → select "Backfill". Pick a date range that spans at least 3 days (e.g. 2026-04-14 to 2026-04-16). Each day in the range becomes one DAG run.

## Hint 3

```python
@dag(schedule="@daily", start_date=datetime(2024, 1, 1), catchup=False)
def backfill():
    @task
    def process():
        print("Processing backfill run...")
    process()

backfill()
```

Then use the UI to trigger a backfill over 3+ days before pressing `v`.
