## Hint 1

`priority_weight` is an integer on the `@task` decorator. When multiple tasks
are queued for the same pool, Airflow schedules the highest `priority_weight`
first. Default is 1. Set `priority_weight=10` on `heavy_task` so it always
wins the queue before `light_task` can grab a slot.

## Hint 2

`heavy_task` needs three extra arguments — pool, pool_slots, and priority_weight:

```python
@task(pool="limited_pool", pool_slots=2, priority_weight=10)
def heavy_task():
    time.sleep(15)
    print("Heavy task running first")
```

`light_task` only needs the pool (pool_slots and priority_weight default to 1):

```python
@task(pool="limited_pool")
def light_task():
    time.sleep(5)
    print("Light task running after heavy_task released slots")
```

## Hint 3

Wire both tasks to run independently (no `>>`):

```python
[heavy_task(), light_task()]
```

With `priority_weight=10`, `heavy_task` is always scheduled first, occupies
both slots for 15 seconds, and `light_task` is forced to wait in the queue.
