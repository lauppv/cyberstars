```message
Diego: You type git log --oneline --graph --all twenty times a day, I've seen you. Make it an alias, like the rest of us. Mine is git lg.
```

An **alias** is a short name you give to a Git command you use often, like a nickname.
It is a setting like any other, under `alias.`:

```bash
git config --global alias.st status
```

Now `git st` runs `git status`. An alias can hold options too. Put it in quotes when it
has spaces:

```bash
git config --global alias.last "log -1 --stat"
```

Now `git last` shows your newest commit with its files. With `--global`, an alias works
in every repository. Here are some that many people use:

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
