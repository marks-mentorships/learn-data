# Exercise: Built-in Operators
#
# Use BashOperator and PythonOperator directly (without @task decorator).
# This shows you what @task is sugar for under the hood.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   - dag_id: "builtin_operators"
#   - schedule: None
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - A BashOperator with task_id="bash_task" that runs:
#       bash_command='echo "Hello from Bash"'
#   - A PythonOperator with task_id="python_task" that calls a function
#     which prints "Hello from Python"
#   - bash_task runs before python_task
#
# Do not rename the function.

from datetime import datetime
from airflow.sdk import dag
# TODO: from airflow.providers.standard.operators.bash import BashOperator
# TODO: from airflow.providers.standard.operators.python import PythonOperator


def say_hello():
    # TODO: print("Hello from Python")
    raise NotImplementedError


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def builtin_operators():
    # TODO: bash_task = BashOperator(task_id="bash_task", bash_command='echo "Hello from Bash"')
    bash_task = None

    # TODO: python_task = PythonOperator(task_id="python_task", python_callable=say_hello)
    python_task = None

    # TODO: bash_task >> python_task
    # Note: classic operators are already instances — use >> directly,
    # not bash_task() >> python_task() like with @task decorators.

builtin_operators()
