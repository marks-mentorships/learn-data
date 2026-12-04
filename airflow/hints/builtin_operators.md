## Hint 1

`BashOperator` takes `task_id` and `bash_command` arguments. `PythonOperator` takes `task_id` and `python_callable`. Both are in `airflow.providers.standard.operators`.

## Hint 2

Import paths in Airflow 3:
```python
from airflow.providers.standard.operators.bash import BashOperator
from airflow.providers.standard.operators.python import PythonOperator
```

Wire tasks with `>>` using the task objects directly (not function calls).

## Hint 3

```python
from airflow.providers.standard.operators.bash import BashOperator
from airflow.providers.standard.operators.python import PythonOperator

def say_hello():
    print("Hello from Python")

@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def builtin_operators():
    bash_task = BashOperator(
        task_id="bash_task",
        bash_command='echo "Hello from Bash"',
    )
    python_task = PythonOperator(
        task_id="python_task",
        python_callable=say_hello,
    )
    bash_task >> python_task
```
