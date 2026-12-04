## Hint 1

There are two parts to this exercise. Work on them one at a time.

**Part 1 (implicit):** In the TaskFlow API, just `return` a value from `@task` and pass the result as an argument to the next task. Airflow stores and retrieves it via XCom automatically.

**Part 2 (explicit):** `context["ti"]` is the TaskInstance object. It has `xcom_push(key, value)` and `xcom_pull(task_ids, key)` methods — your `**context` argument gives access to it.

## Hint 2

**Part 1 wiring:**
```python
transform(extract())
```

**Part 2 push/pull:**
```python
context["ti"].xcom_push(key="key1", value="value1")
key1 = context["ti"].xcom_pull(task_ids="producer", key="key1")
```

## Hint 3

```python
@dag(schedule=None, start_date=datetime(2024, 1, 1), catchup=False)
def xcom():

    @task
    def extract():
        return {"record_count": 42, "source": "api"}

    @task
    def transform(data):
        print(f"Processing {data['record_count']} records from {data['source']}")

    transform(extract())

    @task(do_xcom_push=True)
    def producer(**context):
        context["ti"].xcom_push(key="key1", value="value1")
        context["ti"].xcom_push(key="key2", value="value2")

    @task
    def consumer(**context):
        key1 = context["ti"].xcom_pull(task_ids="producer", key="key1")
        key2 = context["ti"].xcom_pull(task_ids="producer", key="key2")
        print(f"Got key1={key1}, key2={key2}")

    producer_task = producer()
    consumer_task = consumer()
    producer_task >> consumer_task

xcom()
```
