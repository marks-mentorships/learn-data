## Hint 1

Add `trigger_rule=TriggerRule.ALL_DONE` to the `@task` decorator on `cleanup`. This means: run when all upstream tasks are done — regardless of whether they succeeded or failed.

## Hint 2

The default trigger rule is `ALL_SUCCESS` — a task is skipped if any upstream fails. `ALL_DONE` ignores the outcome and only waits for completion.

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def trigger_rules():
    @task
    def task_a():
        raise ValueError("Intentional failure")

    @task
    def task_b():
        print("Task B succeeded")

    @task(trigger_rule=TriggerRule.ALL_DONE)
    def cleanup():
        print("Cleanup runs regardless of upstream state")

    [task_a(), task_b()] >> cleanup()

trigger_rules()
```
