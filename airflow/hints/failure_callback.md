## Hint 1

`notify_failure` receives a `context` dict. Use `context['task_instance'].task_id` to get the failed task's id. Write the message to `/tmp/airflow_failure.log` using `Path.write_text()`.

## Hint 2

Add `on_failure_callback=notify_failure` to the `@task(...)` decorator. The callback is called automatically by Airflow after all retries are exhausted.

## Hint 3

```python
def notify_failure(context):
    task_id = context['task_instance'].task_id
    Path("/tmp/airflow_failure.log").write_text(f"Task {task_id} failed")

@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def failure_callback():
    @task(on_failure_callback=notify_failure)
    def fail_task():
        raise ValueError("Intentional failure to test callback")
    fail_task()

failure_callback()
```
