# Exercise: DAG Unit Testing
#
# @task functions can be tested without running Airflow at all.
# Define your transformation logic as a regular Python function, then
# wrap it with @task. The tests below call clean_price() directly —
# no Airflow, no Docker. Press v to run them.
#
# This exercise has two parts:
#   1. Implement clean_price() so the tests below pass
#   2. Wire it into the DAG (already done — just make the function work)
#
# Requirements:
#   - clean_price(price: str) -> float
#     Strips "$" and "," from the string, then returns float(result)
#     e.g. clean_price("$1,234.56") → 1234.56
#   - dag_id: "dag_unit_test"
#   - @task "process" calls clean_price("$1,234.56") and prints f"Cleaned: {result}"
#
# Do not rename clean_price or the task.

from datetime import datetime
from airflow.sdk import dag, task


def clean_price(price: str) -> float:
    # TODO: return float(price.replace("$", "").replace(",", ""))
    raise NotImplementedError


@dag(
    schedule=None,
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def dag_unit_test():

    @task
    def process():
        result = clean_price("$1,234.56")
        print(f"Cleaned: {result}")

    process()


dag_unit_test()


# ---------------------------------------------------------------------------
# Unit tests — this is what "v" runs.
# clean_price() is a plain Python function, so we can call it directly here
# without starting Airflow at all. That's the whole point of this exercise.
#
# Run manually: pytest exercises/dag_unit_test.py -v
# ---------------------------------------------------------------------------

def test_clean_price_not_implemented():
    print("OUTPUT: testing clean_price is implemented", flush=True)
    try:
        clean_price("$1.00")
    except NotImplementedError:
        assert False, "`clean_price` is not implemented yet — remove `raise NotImplementedError`"
    except Exception:
        pass  # other errors caught by later tests


def test_clean_price_basic():
    result = clean_price("$10.99")
    print(f"OUTPUT: clean_price('$10.99') = {result!r}", flush=True)
    assert result == 10.99, f"Expected 10.99, got {result!r} — strip '$' and convert to float"


def test_clean_price_comma():
    result = clean_price("$1,234.56")
    print(f"OUTPUT: clean_price('$1,234.56') = {result!r}", flush=True)
    assert result == 1234.56, f"Expected 1234.56, got {result!r} — strip ',' as well as '$'"


def test_clean_price_no_symbol():
    result = clean_price("42.5")
    print(f"OUTPUT: clean_price('42.5') = {result!r}", flush=True)
    assert result == 42.5, f"Expected 42.5, got {result!r} — no '$' to strip, should still work"


def test_return_type():
    result = clean_price("$5.00")
    print(f"OUTPUT: type = {type(result).__name__}", flush=True)
    assert isinstance(result, float), f"Expected float, got {type(result).__name__}"
