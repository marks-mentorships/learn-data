## Hint 1

Add a `TriggerDagRunOperator` inside `cross_dag_dependency()` pointing at `"trigger_target_dag"`. Set `wait_for_completion=True` so the orchestrator waits for the target to finish.

## Hint 2

Classic operators like `TriggerDagRunOperator` are already instances — don't call them like TaskFlow tasks:
```python
# Correct — just instantiate it inside the @dag function
TriggerDagRunOperator(task_id="trigger_target", trigger_dag_id="trigger_target_dag", wait_for_completion=True)
```

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def cross_dag_dependency():
    TriggerDagRunOperator(
        task_id="trigger_target",
        trigger_dag_id="trigger_target_dag",
        wait_for_completion=True,
    )

@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def trigger_target_dag():
    @task
    def run():
        print("Triggered by another DAG!")
    run()

cross_dag_dependency()
trigger_target_dag()
```
