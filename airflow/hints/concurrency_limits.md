## Hint 1

`max_active_runs` belongs on the `@dag` decorator, not on a task.
It limits how many DAG *runs* (not tasks) can execute simultaneously.

## Hint 2

Add `max_active_runs=2` alongside `schedule`, `start_date`, and `catchup`:

```python
@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
    max_active_runs=2,
)
```

## Hint 3

Full task implementation:

```python
@task
def work():
    print("Working...")
    time.sleep(10)
```

After passing, trigger the DAG 5 times from the UI quickly. You'll see at
most 2 runs in "Running" state — the rest show as "Queued".
