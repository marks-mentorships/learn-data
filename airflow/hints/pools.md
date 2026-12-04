## Hint 1

First create the pool in the UI: go to **Admin → Pools**, click **+**, enter
pool name `limited_pool` and set slots to `2`. Without the pool existing,
tasks with `pool="limited_pool"` will stay queued forever.

## Hint 2

Add `pool="limited_pool"` to each `@task(...)` decorator. Tasks will then
compete for the 2 available slots — at most 2 of the 3 tasks can run at once.

```python
@task(pool="limited_pool")
def task_a():
    time.sleep(10)
    print("Running in limited_pool")
```

## Hint 3

All three tasks should be identical in structure. Wire them all to run in
parallel with no dependencies (just call them as a list, no `>>`):

```python
[task_a(), task_b(), task_c()]
```
