"""Tests for the custom_hook exercise.

Connection is mocked via environment variable — no Airflow metadata DB needed.
AIRFLOW_CONN_HTTP_EXAMPLE lets HttpHook resolve the connection without any DB call.
"""

import os
from unittest.mock import MagicMock, patch

import pytest

# Mock the connection before importing the exercise module
os.environ.setdefault("AIRFLOW_CONN_HTTP_EXAMPLE", "http://httpbin.org")

import exercises.custom_hook as ex  # runs module-level code


def test_word_count_hook_class_exists():
    assert hasattr(ex, "WordCountHook"), "WordCountHook class not found in custom_hook.py"


def test_hook_stores_conn_id():
    hook = ex.WordCountHook(conn_id="http_example")
    print(f"OUTPUT: hook.conn_id={getattr(hook, 'conn_id', None)!r}", flush=True)
    assert hook.conn_id == "http_example", \
        "hook.conn_id should equal the conn_id passed to __init__"


def test_hook_default_conn_id():
    hook = ex.WordCountHook()
    print(f"OUTPUT: hook.conn_id={getattr(hook, 'conn_id', None)!r}", flush=True)
    assert hook.conn_id == "http_example", \
        "default conn_id should be 'http_example'"


def test_get_word_count_uses_get_method():
    mock_response = MagicMock()
    mock_response.text = "hello world"

    with patch("exercises.custom_hook.HttpHook") as MockHttp:
        mock_instance = MagicMock()
        mock_instance.run.return_value = mock_response
        MockHttp.return_value = mock_instance

        hook = ex.WordCountHook(conn_id="http_example")
        hook.get_word_count("/get")

        args, kwargs = MockHttp.call_args
        method = kwargs.get("method") or (args[0] if args else None)
        print(f"OUTPUT: HttpHook called with method={method!r}", flush=True)
        assert method == "GET", \
            f"HttpHook must use method='GET', got {method!r}"


def test_get_word_count_returns_int():
    mock_response = MagicMock()
    mock_response.text = "hello world from airflow hook"

    with patch("airflow.providers.http.hooks.http.HttpHook.run", return_value=mock_response):
        hook = ex.WordCountHook(conn_id="http_example")
        result = hook.get_word_count("/get")

    print(f"OUTPUT: get_word_count('/get')={result!r}  expected=5", flush=True)
    assert isinstance(result, int), \
        f"get_word_count() should return int, got {type(result).__name__}"
    assert result == 5, \
        f"Expected 5 words in 'hello world from airflow hook', got {result}"


def test_get_word_count_positive():
    mock_response = MagicMock()
    mock_response.text = "one two three"

    with patch("airflow.providers.http.hooks.http.HttpHook.run", return_value=mock_response):
        hook = ex.WordCountHook(conn_id="http_example")
        result = hook.get_word_count("/get")

    print(f"OUTPUT: get_word_count result={result!r}", flush=True)
    assert result > 0, "get_word_count() should return a positive integer"
