# Search inside files: `grep`

## Why you need it

Real programs write **logs**: long text files that record what happened, one line per event. A log can have thousands of lines. You cannot read them all, so you search.

`grep` (say "grep") reads a file and prints **only the lines that contain the word you are looking for**. Think of Ctrl+F in a browser, but for files, and it prints every match at once.

## The basic shape

```bash
grep WORD FILE
```

```bash
$ grep ERROR server.log
2024-03-14 08:02:11 ERROR database connection refused
2024-03-14 08:19:40 ERROR timeout calling shipping-api
```

Only lines containing `ERROR` are printed. Nothing in the file changes. `grep` only reads.

![Seven lines of server.log on the left. grep ERROR server.log prints only the two lines that contain ERROR, on the right.](../../images/stage3/grep/01_filter.png)

If nothing matches, `grep` prints nothing at all. That is normal, it is not an error.

## Letter case matters

`ERROR` and `error` are different words to the terminal. Add `-i` ("ignore case") to match both:

```bash
$ grep -i error server.log
```

This one catches `ERROR`, `error` and `Error`. It often finds more lines than you want, so think about which one you need.

![Three log lines under grep ERROR and grep -i error. With -i the health check line that says no error found also matches.](../../images/stage3/grep/02_case.png)

## Four flags worth knowing

A **flag** is an extra word that starts with `-` and changes how a command behaves.

| Command | What it does |
|---------|--------------|
| `grep -i word file` | Ignore upper/lower case |
| `grep -c word file` | Do not print the lines. Print **how many** lines matched (`c` for count) |
| `grep -n word file` | Show the **line number** in front of every match |
| `grep -v word file` | Show the lines that do **not** contain the word (`v` for invert) |

You can combine them: `grep -in error server.log`.

![The first four lines of server.log on the left. grep -n shows line numbers 2 and 3, grep -c prints the count 2, and grep -v shows the two lines without ERROR.](../../images/stage3/grep/03_flags.png)

## Search many files at once

`-r` means "recursive": look inside every file in a folder, and in every folder inside it.

```bash
$ grep -r "TODO" .
```

The `.` means "the current folder" (you met it in stage 1). Each match is printed with the file name in front.

![Left: a folder tree with notes.txt and a src folder holding main.py and utils.py. Right: grep -r TODO . prints each match with its file name first, such as ./notes.txt:TODO buy milk.](../../images/stage3/grep/04_recursive.png)

## Words with spaces need quotes

```bash
$ grep "payment failed" server.log
```

Without the quotes the terminal would think `failed` is a second file name.

## Save the result: `>`

You met `>` in stage 2. It sends the output of a command into a file instead of the screen:

```bash
$ grep ERROR server.log > errors.txt
```

The screen stays empty because everything went into `errors.txt`.

![Left: without quotes grep treats failed as a file name and reports No such file. Right: with quotes the search for payment failed works, and > errors.txt saves the result in a file.](../../images/stage3/grep/05_quotes_save.png)

## Mac vs Windows (WSL)

`grep` works the same on both for everything on this page. Two small differences:

- **Colors.** On Ubuntu (WSL), matches are highlighted in color. On Mac they are not, unless you add `--color`. The text is the same.
- **Fancy patterns.** Linux's `grep` has a `-P` flag that Mac's `grep` does not have. This course never needs it. If a tutorial uses `grep -P` on your Mac and it fails, try `grep -E` instead.

## Common mistakes

- **Nothing printed.** Check your spelling and your case. Try `-i`.
- **`grep: server.log: No such file or directory`**: you are in the wrong folder. Run `pwd` and `ls`.
- **A huge wall of text.** Add `-c` to count instead, or `> file.txt` to save it.
- **Forgot the quotes** around a phrase with spaces.

Ready? Press `n` and open the exercise.
