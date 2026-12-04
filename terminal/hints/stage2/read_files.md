## Hint 1

`cat` would print all 120 lines at once, and the first would scroll away. You only need the first line and the last line. Which two commands show just the start and just the end of a file?

## Hint 2

`head -n 1 server.log` prints the first line. `tail -n 1 server.log` prints the last line. Both are in `playground/read_files`.

## Hint 3

The first line holds a word and the last holds a number. Run both:

```bash
cd ~/learn-data/terminal/playground/read_files
head -n 1 server.log
tail -n 1 server.log
```

Then join them with a dash, from the course folder:

```bash
cd ~/learn-data/terminal
echo "word-number" > answers/read_files.txt
```
