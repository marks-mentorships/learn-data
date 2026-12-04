## Hint 1

You need three folders and three files. Make the folders first. A file can only be created inside a folder that already exists. Check where you are with `pwd`.

## Hint 2

`mkdir -p project/src` creates `project` and `src` at once. `touch project/README.md` creates an empty file. Check with `ls -R project`.

## Hint 3

From inside `playground/mkdir_touch`:

```bash
mkdir -p project/src
mkdir project/docs
touch project/README.md
touch project/src/main.py
touch project/docs/guide.md
```
