# Exercise: Custom Hook
#
# Write a custom hook that wraps an HTTP connection.
# Hooks encapsulate connection management so operators stay clean.
#
# Requirements:
#   Implement WordCountHook(BaseHook) with:
#   - conn_id parameter in __init__ (default: "http_example")
#   - get_word_count(url_path: str) -> int method that:
#       1. Uses HttpHook internally to make a GET request
#       2. Returns the number of words in the response text
#          (len(response.text.split()))
#
# The test will:
#   - Mock the connection via environment variable (no Airflow DB needed)
#   - Call hook.get_word_count("/get") and assert it returns an integer > 0
#
# Do not rename the class or the method.

from airflow.hooks.base import BaseHook
# TODO: from airflow.providers.http.hooks.http import HttpHook


class WordCountHook(BaseHook):

    def __init__(self, conn_id: str = "http_example"):
        super().__init__()
        # TODO: self.conn_id = conn_id
        raise NotImplementedError

    def get_word_count(self, url_path: str) -> int:
        # TODO: hook = HttpHook(method="GET", http_conn_id=self.conn_id)
        # TODO: response = hook.run(url_path)
        # TODO: return len(response.text.split())
        raise NotImplementedError
