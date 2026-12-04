# Exercise: Analyse the orders

## Goal

`orders.csv` has 160 shop orders. With pipes, answer two questions:

1. Which **country** has the most orders?
2. How many **different customers** are there?

## Before you start

Open a **second terminal window**:

- **Mac:** **Cmd + T** in Terminal.
- **Windows (WSL):** **Ctrl + Shift + T** in Windows Terminal, and make sure the new tab is **Ubuntu**.

## Steps

**1. Go to the playground.**

```bash
cd learn-data/terminal/playground/pipes
ls
head -3 orders.csv
```

You see the header: `order_id,customer,country,product,amount`. Country is column 3. Customer is column 2.

**2. Find the top country.**

Build it a piece at a time and look at the output each time:

```bash
cut -d, -f3 orders.csv | tail -n +2 | sort | uniq -c | sort -rn
```

The first line is the country with the most orders. The number in front is how many.

**3. Count the unique customers and save the number.**

Pick column 2, drop the header, sort, remove duplicates, count the lines:

```bash
cut -d, -f2 orders.csv | tail -n +2 | sort | uniq | wc -l > unique_customers.txt
cat unique_customers.txt
```

**4. Write the top country into the answer file.**

Write only the country name. Replace `COUNTRY` with it:

```bash
cd ../..
echo "COUNTRY" > answers/pipes.txt
```

`cd ../..` goes from `learn-data/terminal/playground/pipes` back to `learn-data/terminal`. Check with `pwd`.

**5.** Go back to the course window and press `v` to verify.

## What the verifier checks

- `answers/pipes.txt` contains the country with the most orders.
- `playground/pipes/unique_customers.txt` contains the number of different customers.

## If it fails

| What you see | Fix |
|--------------|-----|
| `answer does not match yet` | Write the **name** only (like `Japan`), not the count. Check capital letters. |
| `unique_customers.txt is missing or does not match` | Run the step 3 command inside `playground/pipes`. Did you leave out `sort` or `uniq`? Did you drop the header with `tail -n +2`? |
| The number is off by one | The header line `customer` was counted. Add `tail -n +2`. |
| You messed up the playground | Press `x` to reset it. |

## After you pass

Press `n` to move on. Next up: permissions and processes.
