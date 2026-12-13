```message
Diego: You type git log --oneline --graph --all twenty times a day, I've seen you. Make it an alias, like the rest of us. Mine is git lg.
```

An **alias** is a short name for a git command you use often. It's a setting like any
other, under `alias.`:

```bash
git config --global alias.st status
```

Now `git st` runs `git status`. An alias can hold options too; quote it when it has
spaces:

```bash
git config --global alias.last "log -1 --stat"
```

With `--global` it works in every repository. Some aliases many people use:

| Alias         | Runs                   |
| ------------- | ---------------------- |
| `git st`      | `git status`           |
| `git co`      | `git checkout`         |
| `git last`    | `git log -1 --stat`    |
| `git unstage` | `git restore --staged` |

`git config --global --get-regexp alias` lists yours.

---

## Mission: git lg

Make a global alias `lg` for `log --oneline --graph --all`, and use it.

**Expected result**

`git lg` shows every branch's history as a one-line graph.
