## Hint 1

A `@task.branch` function returns a task_id string (or list of task_id strings). Every downstream task whose id is NOT returned gets skipped automatically.

## Hint 2

The branch task receives the output of upstream tasks as arguments — same as regular TaskFlow tasks. Wire it: `route(check_quality()) >> [load(), skip()]`.

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def branching():
    @task
    def check_quality():
        return True

    @task.branch
    def route(condition):
        return "load" if condition else "skip"

    @task
    def load():
        print("Data quality passed — loading...")

    @task
    def skip():
        print("Data quality failed — skipping load")

    route(check_quality()) >> [load(), skip()]

branching()
```
