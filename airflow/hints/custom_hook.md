## Hint 1

A custom hook inherits from `BaseHook` and wraps another hook internally. The pattern: store the `conn_id` in `__init__`, then use it inside your method to create the inner hook.

## Hint 2

Create an `HttpHook` inside `get_word_count` using `self.conn_id`, call `.run(url_path)`, and count words in the response text with `len(response.text.split())`.

## Hint 3

```python
from airflow.hooks.base import BaseHook
from airflow.providers.http.hooks.http import HttpHook

class WordCountHook(BaseHook):

    def __init__(self, conn_id: str = "http_example"):
        super().__init__()
        self.conn_id = conn_id

    def get_word_count(self, url_path: str) -> int:
        hook = HttpHook(method="GET", http_conn_id=self.conn_id)
        response = hook.run(url_path)
        return len(response.text.split())
```
