## Hint 1

Each `@task` function must `return` or `print` something instead of raising `NotImplementedError`. Then wire them together using the `>>` operator.

## Hint 2

The `>>` operator wires task dependencies. Use it after calling each task function (which returns a task object):

```python
extract_task = extract()
transform_task = transform()
load_task = load()
extract_task >> transform_task >> load_task
```

Or more concisely: `extract() >> transform() >> load()`

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def first_tasks():

    @task
    def extract():
        print("Extracting data...")

    @task
    def transform():
        print("Transforming data...")

    @task
    def load():
        print("Loading data...")

    extract() >> transform() >> load()

first_tasks()
```
