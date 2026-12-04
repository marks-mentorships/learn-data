## Hint 1

Each pipe step does one tiny job. Start with `cut -d, -f3 orders.csv` and look at the output (it is long, add `| head` to see only the top). Then add one step at a time: `| sort`, then `| uniq -c`, and so on.

## Hint 2

`uniq` only works on sorted input. For the top country: `cut`, drop the header with `tail -n +2`, `sort`, `uniq -c`, then `sort -rn` to put the biggest count first. For unique customers use column 2 and finish with `uniq | wc -l`.

## Hint 3

From inside `playground/pipes`:

```bash
cut -d, -f3 orders.csv | tail -n +2 | sort | uniq -c | sort -rn | head -1
cut -d, -f2 orders.csv | tail -n +2 | sort | uniq | wc -l > unique_customers.txt
```

The first prints a count and a country name. Take the **name**. Then from the course folder:

```bash
cd ../..
echo "the-country" > answers/pipes.txt
```
