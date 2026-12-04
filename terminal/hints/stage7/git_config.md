## Hint 1

Git needs two settings: `user.name` and `user.email`. Both are set with `git config`, and both must be **global** so they apply everywhere.

## Hint 2

The pattern is `git config --global <setting> "<value>"`. The settings are `user.name` and `user.email`. Quotes around the value.

## Hint 3

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Check with `git config --global user.name`. It should print your name.
