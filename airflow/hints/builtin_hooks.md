## Hint 1

`HttpHook` handles the connection — you just tell it the `conn_id` and it reads the credentials from Airflow's connection store. You never hardcode the host in your task.

## Hint 2

```python
from airflow.providers.http.hooks.http import HttpHook

hook = HttpHook(method="GET", http_conn_id="http_example")
response = hook.run("/get")
```

`hook.run(endpoint)` returns a `requests.Response` object. Use `.status_code` and `.text` to inspect it.

## Hint 3

```python
@task
def fetch():
    from airflow.providers.http.hooks.http import HttpHook
    hook = HttpHook(method="GET", http_conn_id="http_example")
    response = hook.run("/get")
    print(f"Status: {response.status_code}")
    print(f"Response: {response.text[:200]}")
```
