## Hint 1

`clean_price` is a plain Python function — no Airflow involved. You can
run the tests without starting Airflow at all:

```bash
pytest tests/test_dag_unit_test.py -v
```

Focus on making all tests pass before worrying about the DAG.

## Hint 2

The function needs to handle two cases: a `$` prefix and `,` separators.
Python's `str.replace` can chain:

```python
price.replace("$", "").replace(",", "")
```

Then convert the result to `float`.

## Hint 3

Full implementation:

```python
def clean_price(price: str) -> float:
    return float(price.replace("$", "").replace(",", ""))
```
