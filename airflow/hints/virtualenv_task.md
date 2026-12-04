## Hint 1

`@task.virtualenv` works like `@task` but Airflow spins up a fresh virtual environment
with your `requirements` before running the function. Imports inside the function use
that isolated environment — not the Airflow environment.

## Hint 2

The `requirements` argument accepts a list of pip requirement strings, just like a
`requirements.txt` line:

```python
@task.virtualenv(requirements=["requests==2.31.0"])
def compute():
    import requests  # available because of requirements above
    ...
```

Note: all imports used inside the function must be inside the function body —
they can't come from module-level imports outside.

## Hint 3

Full implementation:

```python
@task.virtualenv(requirements=["requests==2.31.0"])
def compute():
    import requests
    r = requests.get("https://httpbin.org/get")
    print(f"Status: {r.status_code}")
```
