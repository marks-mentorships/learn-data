# Pipes: chain commands with `|`

## The idea

Each terminal command does one small job. A **pipe** (the `|` character) lets you feed the output of one command into the next, like a factory line:

```
command A  -->  command B  -->  command C
```

```bash
$ grep WARN server.log | wc -l
26
```

`grep` finds the lines that say WARN. Instead of printing them, the pipe hands them to `wc -l`, which counts them.

![Three boxes joined by pipe bars. The first box is orders.csv, the second is its country column from cut, the third is only the first three lines from head. The output of one becomes the input of the next.](../../images/stage3/pipes/01_pipe_flow.png)

**Where is the `|` key?** On most keyboards it is **Shift + backslash** (`\`). On a Mac keyboard it is above the Return key. On some layouts you need **Alt Gr** or **Option**.

## Four helper commands

Our example file is `orders.csv`. **CSV** means "comma separated values": a text file where each line is a row and commas split the columns.

```
order_id,customer,country,product,amount
1001,cust_11,Canada,webcam,70
1002,cust_07,Canada,monitor,138
```

| Command | What it does |
|---------|--------------|
| `wc -l` | **W**ord **c**ount, with `-l`: counts lines |
| `sort` | Puts lines in alphabetical order. `sort -n` sorts numbers, `sort -r` reverses |
| `uniq` | Removes **neighbouring** duplicate lines. `uniq -c` also counts them |
| `cut -d, -f3` | Cuts out one column. `-d,` says columns are split by commas, `-f3` picks column 3 |

## Count lines

```bash
$ wc -l orders.csv
     161 orders.csv
```

That includes the header line, so there are 160 orders. To skip the first line use `tail -n +2` ("start from line 2"). It works on both Mac and WSL:

```bash
$ tail -n +2 orders.csv | wc -l
160
```

## Pick a column

```bash
$ cut -d, -f3 orders.csv | head -3
country
Canada
Canada
```

![A table of orders.csv with the country column highlighted. cut -d, -f3 prints only that column: country, Canada, Canada, Vietnam, Japan, Vietnam.](../../images/stage3/pipes/02_cut_column.png)

## `sort` before `uniq`: the golden rule

`uniq` only removes duplicates that sit **next to each other**. So you nearly always sort first:

```bash
$ cut -d, -f3 orders.csv | sort | uniq
```

This prints each country once. To also count how many times each appears (output shortened here):

```bash
$ cut -d, -f3 orders.csv | sort | uniq -c
  31 Brazil
  15 Germany
  12 Japan
```

![Left: uniq alone on an unsorted list of countries leaves duplicates. Right: sorting first puts equal names together, so uniq -c gives 3 Canada, 2 Japan, 3 Vietnam.](../../images/stage3/pipes/03_sort_uniq.png)

## Rank the results

To see the biggest count first, sort again with `-rn` (**r**everse, **n**umeric) and take the first line with `head`:

```bash
$ cut -d, -f3 orders.csv | tail -n +2 | sort | uniq -c | sort -rn | head -1
```

Read it left to right, one step at a time: pick the country column, drop the header, sort, count the groups, put the biggest first, keep one line.

![Six boxes for the six steps of a pipeline on the product column, each with a sample of its output. The last one prints 39 webcam, the most ordered product.](../../images/stage3/pipes/04_full_pipeline.png)

**Tip:** build pipes one piece at a time. Run the first command, look at the output, then add `| next` and run again.

![A stick figure beside three numbered commands. Each step adds one pipe and shows its output: first the country names, then sorted, then counted with uniq -c.](../../images/stage3/pipes/05_build_up.png)

## Save the result

You can combine pipes with `>`:

```bash
$ tail -n +2 orders.csv | wc -l > total.txt
```

## Mac vs Windows (WSL)

The same commands work on both. One visible difference:

- **Spaces before numbers.** On the Mac, `wc -l` and `uniq -c` pad the number with spaces (`     161`). On Linux the number may sit flush left. The number is the same. If you compare numbers by eye, ignore the spaces. `tr -d ' '` removes them.

## Common mistakes

- **`uniq` shows duplicates:** you forgot `sort` before it.
- **Off by one:** the CSV header counts as a line. Remove it with `tail -n +2`.
- **`cut` gives the whole line:** you forgot `-d,`. Without it `cut` looks for tab characters.
- **Pipe at the end of a line:** if a line ends with `|`, the terminal waits for more. Press **Ctrl + C** to cancel.

Ready? Press `n` and open the exercise.
