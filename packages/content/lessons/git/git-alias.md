```message
Diego: You type that long log command twenty times a day, I've seen you: the one that draws every branch, one line per commit. Make it two letters, like the rest of us. Mine is git lg.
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

Now `git last` shows your newest commit with its files. Try both in the playground; in
its practice repository the newest commit is Oliver's:

```playground
practice
```

```text
commit 017afad00a318ce8e2b54bf933d391fbc3753202
Author: Oliver Bennett <oliver@example.com>
Date:   Thu Feb 5 15:45:00 2026 +0000

    Add a lesson about loops

 lessons/loops.md | 3 +++
 1 file changed, 3 insertions(+)
```

With `--global`, an alias works in every repository. Here are some that many people use:

| Alias         | Runs                   |
| ------------- | ---------------------- |
| `git st`      | `git status`           |
| `git co`      | `git checkout`         |
| `git last`    | `git log -1 --stat`    |
| `git unstage` | `git restore --staged` |

`git config --global --get-regexp alias` lists yours.

---

## Mission: git lg

Make a global alias `lg` for the log command Diego means, and use it.

**Expected result**

`git lg` shows every branch's history as a one-line graph.
