## Hint 1

A custom operator inherits from `BaseOperator` and implements `execute(self, context)`. Store your config in `__init__` using `super().__init__(**kwargs)` to pass through Airflow's required arguments.

## Hint 2

In `execute`, read the file at `self.filepath`, count non-empty lines (`[l for l in lines if l.strip()]`), then either raise `AirflowException` or return the count.

## Hint 3

```python
from airflow.exceptions import AirflowException
from airflow.models import BaseOperator

class LineCountOperator(BaseOperator):

    def __init__(self, filepath: str, min_lines: int, **kwargs):
        super().__init__(**kwargs)
        self.filepath = filepath
        self.min_lines = min_lines

    def execute(self, context):
        with open(self.filepath) as f:
            lines = [l for l in f.readlines() if l.strip()]
        count = len(lines)
        if count < self.min_lines:
            raise AirflowException(
                f"Expected >= {self.min_lines} lines, got {count}"
            )
        print(f"OK: {count} lines found in {self.filepath}")
        return count
```

Then in the DAG:
```python
LineCountOperator(
    task_id="check_lines",
    filepath="/tmp/airflow_test_data.txt",
    min_lines=3,
)
```
