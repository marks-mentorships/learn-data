## Hint 1

`>` **replaces** a file's content. `>>` **adds** to the end. The diary must keep Monday, so it needs one of them and `hello.txt` needs the other. Run `cat diary.txt` often to check.

## Hint 2

- `echo "hello terminal" > hello.txt` creates `hello.txt`.
- `echo "Tuesday: ..." >> diary.txt` adds a line to the diary.
- `cat part1.txt part2.txt > combined.txt` joins two files.

## Hint 3

From inside `playground/redirection`:

```bash
echo "hello terminal" > hello.txt
echo "Tuesday: learned redirection" >> diary.txt
cat part1.txt part2.txt > combined.txt
```
