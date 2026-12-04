## Hint 1

The key constraint is WHERE you call `Variable.get()`. It must be inside the `@task` function body, not at the top level of the file. The scheduler parses the file every 30 seconds — any top-level DB call runs every time.

## Hint 2

Import `Variable` inside the task function, then call `Variable.get("course_env")`:

```python
@task
def read_config():
    from airflow.models import Variable
    value = Variable.get("course_env")
    print(f"Environment: {value}")
```

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def variables_connections():

    @task
    def read_config():
        from airflow.models import Variable
        value = Variable.get("course_env")
        print(f"Environment: {value}")

    read_config()

variables_connections()
```
