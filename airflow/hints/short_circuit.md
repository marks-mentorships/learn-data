## Hint 1

`@task.short_circuit` works like a regular task but its return value is treated as a boolean gate. `True` = continue downstream. `False` = skip all downstream tasks.

## Hint 2

Unlike `@task.branch`, you don't pick which path to take — short_circuit is binary: all downstream runs, or none do. Wire it like a regular task: `has_new_data() >> transform() >> load()`.

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def short_circuit():
    @task.short_circuit
    def has_new_data():
        return True

    @task
    def transform():
        print("Transforming new data...")

    @task
    def load():
        print("Loading data to warehouse...")

    has_new_data() >> transform() >> load()

short_circuit()
```
