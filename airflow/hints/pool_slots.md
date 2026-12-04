## Hint 1

First update the pool: go to **Admin → Pools**, edit `limited_pool`, and set
slots to `3`. Then set `pool_slots=2` on the heavy task and `pool="limited_pool"`
on both tasks.

## Hint 2

`pool_slots` is an argument on the `@task` decorator, not inside the function:

```python
@task(pool="limited_pool", pool_slots=2)
def heavy_task():
    print("Heavy task occupying 2 slots")
```

With a 3-slot pool: heavy_task takes 2 slots, light_task takes 1 slot.
Both can run simultaneously (2 + 1 = 3 ≤ 3 slots).

## Hint 3

Full implementation:

```python
@task(pool="limited_pool", pool_slots=2)
def heavy_task():
    print("Heavy task occupying 2 slots")

@task(pool="limited_pool")
def light_task():
    print("Light task occupying 1 slot")

[heavy_task(), light_task()]
```
