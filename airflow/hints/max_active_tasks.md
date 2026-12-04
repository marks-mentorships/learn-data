## Hint 1

Add `max_active_tasks=3` directly to the `@dag(...)` decorator, alongside `schedule`, `start_date`, and `catchup`.

## Hint 2

```python
@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
    max_active_tasks=3,
)
def max_active_tasks():
    ...
```

## Hint 3

```python
@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
    max_active_tasks=3,
)
def max_active_tasks():

    @task
    def task_a():
        time.sleep(10)
        print("task_a done")

    @task
    def task_b():
        time.sleep(10)
        print("task_b done")

    [task_a(), task_b()]
```
