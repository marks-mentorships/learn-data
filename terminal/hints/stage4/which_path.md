## Hint 1

The terminal only runs programs from folders listed in `PATH`. `hello-tl` is in `tools/`, which is not in the list. Add `tools/` to the list: `export PATH="SOME-FOLDER:$PATH"`.

## Hint 2

Stand in `playground/which_path` and use `$PWD`, which means "this folder":

```bash
export PATH="$PWD/tools:$PATH"
```

Then run `hello-tl`. It prints a code. Then run `which hello-tl > where.txt`.

## Hint 3

The full sequence, from inside `playground/which_path`:

```bash
export PATH="$PWD/tools:$PATH"
hello-tl
which hello-tl > where.txt
cd ../..
echo "the-code" > answers/which_path.txt
```

Use the same window for all of it.
