## Hint 1

Fill in the `FileSensor` parameters: `filepath`, `mode`, `poke_interval`, `timeout`. Then wire `wait_for_file >> process()`. The verifier creates the file before triggering.

## Hint 2

`mode="reschedule"` releases the worker slot between pokes — more efficient than `mode="poke"` which holds the slot open the entire time it's waiting.

## Hint 3

```python
def file_sensor():
    wait_for_file = FileSensor(
        task_id="wait_for_file",
        filepath="/tmp/airflow_sensor_test.txt",
        mode="reschedule",
        poke_interval=5,
        timeout=60,
    )

    @task
    def process():
        print("File found, processing...")

    wait_for_file >> process()
```
