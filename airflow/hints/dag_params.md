## Hint 1

Add `"env": Param("dev", type="string", description="Environment name")` to the `params` dict in `@dag`. Access it inside the task via `context["params"]["env"]`.

## Hint 2

`Param` accepts a default value as the first argument. The `type` field validates the input. When the verifier triggers the DAG it passes `{"env": "staging"}` as the run configuration.

## Hint 3

```python
@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
    params={"env": Param("dev", type="string", description="Environment name")},
)
def dag_params():
    @task
    def show_env(**context):
        env = context["params"]["env"]
        print(f"Environment: {env}")
    show_env()

dag_params()
```
