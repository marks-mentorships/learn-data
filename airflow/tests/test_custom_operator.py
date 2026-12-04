"""Tests for the custom_operator exercise.

WordCountOperator wraps WordCountHook — we mock get_word_count so no real
HTTP call is made. Tests call execute() directly, no scheduler needed.
"""

from unittest.mock import MagicMock, patch

import exercises.custom_operator as ex


def test_word_count_operator_class_exists():
    assert hasattr(ex, "WordCountOperator"), \
        "WordCountOperator class not found in custom_operator.py"


def test_operator_stores_url_path():
    op = ex.WordCountOperator(task_id="test", url_path="/get")
    print(f"OUTPUT: url_path={getattr(op, 'url_path', None)!r}", flush=True)
    assert hasattr(op, "url_path"), "WordCountOperator must store url_path as self.url_path"
    assert op.url_path == "/get"


def test_operator_stores_conn_id():
    op = ex.WordCountOperator(task_id="test", url_path="/get", conn_id="my_conn")
    print(f"OUTPUT: conn_id={getattr(op, 'conn_id', None)!r}", flush=True)
    assert hasattr(op, "conn_id"), "WordCountOperator must store conn_id as self.conn_id"
    assert op.conn_id == "my_conn"


def test_operator_default_conn_id():
    op = ex.WordCountOperator(task_id="test", url_path="/get")
    print(f"OUTPUT: conn_id={getattr(op, 'conn_id', None)!r}", flush=True)
    assert op.conn_id == "http_example", \
        "default conn_id should be 'http_example'"


def test_execute_uses_hook_and_returns_count():
    op = ex.WordCountOperator(task_id="test", url_path="/get", conn_id="http_example")
    with patch("exercises.custom_operator.WordCountHook") as MockHook:
        mock_instance = MagicMock()
        mock_instance.get_word_count.return_value = 42
        MockHook.return_value = mock_instance

        result = op.execute(context={})

        MockHook.assert_called_once_with(conn_id="http_example")
        mock_instance.get_word_count.assert_called_once_with("/get")
        print(f"OUTPUT: execute() returned {result!r}  expected=42", flush=True)
        assert result == 42, f"Expected 42, got {result}"


