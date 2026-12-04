## Hint 1

Unpause the DAG in the UI first, then trigger it manually. Use the exact Run ID and Configuration JSON specified in the exercise — the verifier looks for that specific run.

## Hint 2

In the trigger dialog, paste `{"env": "learning"}` into the Configuration JSON field. The task receives `dag_run.conf` as a dict containing whatever you entered here.

## Hint 3

To access the run configuration inside a task, declare `dag_run=None` as a parameter — Airflow injects the DagRun object automatically:

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def manual_trigger():
    @task
    def show_conf(dag_run=None):
        print(f"Triggered with conf: {dag_run.conf}")
    show_conf()

manual_trigger()
```
