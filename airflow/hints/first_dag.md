## Hint 1

The `@dag` decorator accepts keyword arguments that configure the DAG. Check the three parameters that need to be set: `schedule`, `start_date`, and `catchup`.

## Hint 2

`start_date` expects a `datetime` object. Import `datetime` from the standard library: `from datetime import datetime`. Set it to `datetime(2024, 1, 1)`.

## Hint 3

Here is the complete solution:

```python
from datetime import datetime
from airflow.sdk import dag, task

@dag(
    schedule="@daily",
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def first_dag():

    @task
    def hello():
        print("Hello from Airflow!")

    hello()

first_dag()
```
