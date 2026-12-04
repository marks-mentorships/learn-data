## Hint 1

Fan-out means one task feeds multiple downstream tasks in parallel. Fan-in means multiple tasks must all complete before one downstream task runs. Airflow expresses both with `>>` and lists.

## Hint 2

To fan-out from `a` to both `b` and `c`: `a() >> [b(), c()]`

To fan-in from `b` and `c` into `d`, you chain off the list result or assign intermediate variables.

## Hint 3

```python
def task_dependencies():

    @task
    def a():
        print("Running a")

    @task
    def b():
        print("Running b")

    @task
    def c():
        print("Running c")

    @task
    def d():
        print("Running d")

    a_task = a()
    b_task = b()
    c_task = c()
    d_task = d()

    a_task >> [b_task, c_task] >> d_task
```
