## Hint 1

`find . -name "pattern"` searches the current folder and everything inside it. The star `*` means "anything", so `"*.key"` means "any name that ends in .key". Keep the quotes.

## Hint 2

Run `find . -name "*.key"`. It prints one path. Pass that path to `cat` to see the code. For the cleanup, run `find . -name "*.tmp"` first. When the list is exactly the files you want gone, add `-delete` at the end.

## Hint 3

From inside `playground/find`:

```bash
find . -name "*.key"
cat ./the/path/printed/above
find . -name "*.tmp" -delete
```

Then go back to the course folder and write the code:

```bash
cd ../..
echo "the-code" > answers/find.txt
```
