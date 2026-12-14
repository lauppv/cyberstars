```message
Lukas: And which files will the next deploy change? Only the names, so I know what to check.
```

`git diff` can also compare two commits. It shows what changed on the way from the
first one to the second. Try it in the playground, on the practice repository:

```playground
history
```

```bash
git diff HEAD~3 HEAD
```

On a big change, there are too many lines to read. Two options give a short summary
instead:

| Option        | Shows                                            |
| ------------- | ------------------------------------------------ |
| `--stat`      | each file with how many lines it gained and lost |
| `--name-only` | only the names of the files that changed         |

```bash
git diff --stat HEAD~2 HEAD
```

```text
 README.md | 2 +-
 home.html | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
```

The number after each file is how many of its lines changed, and the `+` and `-` signs
show how many of them were added and removed: `home.html | 2 +-` is one line added
and one removed. Each of those two commits changed one line. The last line adds it all up.

Add a path to compare only some files: `git diff HEAD~3 HEAD -- README.md`.

---

## Mission: What the Deploy Will Change

List only the names of the files that changed between `Add the deploy script` and the
newest commit.

**Expected result**

The names of the files the next deploy changes, one a line.
