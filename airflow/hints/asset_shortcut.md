## Hint 1

Each `@asset`-decorated function is both a DAG and a task. `stage_one` runs on `@daily`. `stage_two` uses `schedule=stage_one` — it runs whenever `stage_one` updates its asset.

## Hint 2

`stage_two` receives `context` as a parameter because it's triggered by an asset event and needs access to the run context. You don't need to call it explicitly.

## Hint 3

```python
from airflow.sdk import asset

@asset(schedule="@daily")
def stage_one():
    print("Stage 1 complete")

@asset(schedule=stage_one)
def stage_two(context):
    print("Stage 2 complete")
```
