## Hint 1

Call `process.expand(item=get_items())` — this tells Airflow to create one `process` task instance per element returned by `get_items`. The number of tasks is decided at runtime.

## Hint 2

`expand()` maps one argument at a time. The mapped parameter (`item`) becomes the single argument to the `process` task function.

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def dynamic_task_mapping():
    @task
    def get_items():
        return ["item_a", "item_b", "item_c"]

    @task
    def process(item):
        print(f"Processing: {item}")

    process.expand(item=get_items())

dynamic_task_mapping()
```
