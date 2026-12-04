# Exercise: Custom Operator
#
# Write a custom operator that uses WordCountHook to fetch a URL and count
# words in the response. This shows how operators wrap hooks — the operator
# decides WHAT to do, the hook manages HOW to connect.
#
# Note: pressing v will automatically trigger this DAG and wait for it to complete.
#       Open http://localhost:8090 to observe the run in progress.
#
# Requirements:
#   Implement WordCountOperator(BaseOperator) with:
#   - __init__(self, url_path: str, conn_id: str = "http_example", **kwargs)
#   - execute(self, context) that:
#       1. Creates a WordCountHook(conn_id=self.conn_id)
#       2. Calls hook.get_word_count(self.url_path)
#       3. Prints: f"Word count for {self.url_path}: {count}"
#       4. Returns the count
#
# Then wire it into a DAG named "custom_operator":
#   - schedule: None
#   - start_date: datetime(2024, 1, 1)
#   - catchup: False
#   - A WordCountOperator task with task_id="count_words",
#     url_path="/get", conn_id="http_example"
#
# Do not rename the class or the DAG function.

from datetime import datetime
from airflow.sdk import dag
from airflow.models import BaseOperator
from exercises.custom_hook import WordCountHook


class WordCountOperator(BaseOperator):

    def __init__(self, url_path: str, conn_id: str = "http_example", **kwargs):
        super().__init__(**kwargs)
        # TODO: self.url_path = url_path
        # TODO: self.conn_id = conn_id
        raise NotImplementedError

    def execute(self, context):
        # TODO: hook = WordCountHook(conn_id=self.conn_id)
        # TODO: count = hook.get_word_count(self.url_path)
        # TODO: print(f"Word count for {self.url_path}: {count}")
        # TODO: return count
        raise NotImplementedError


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def custom_operator():
    # TODO: WordCountOperator(task_id="count_words", url_path="/get", conn_id="http_example")
    pass


custom_operator()
