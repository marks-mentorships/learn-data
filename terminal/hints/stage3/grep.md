## Hint 1

`grep` prints the lines that contain a word. The flag `-c` does not print the lines, it prints how many there were. Remember that capital letters count: `ERROR` is not `error`.

## Hint 2

Run these two and compare the numbers:

```bash
grep -c ERROR server.log
grep -ci ERROR server.log
```

Only one of them counts the real `ERROR` lines. The other also counts harmless lowercase `error` words inside messages.

## Hint 3

From inside `playground/grep`:

```bash
grep -c ERROR server.log
grep ERROR server.log > errors.txt
```

Then from the course folder, write the number the first command printed:

```bash
echo "the-number" > answers/grep.txt
```
