```message
Lukas: And which files will the next deploy change? Only the names, so I know what to check.
```

`git diff` compares two commits as well: the changes it shows are what it takes to go
from the first to the second.

```bash
git diff HEAD~3 HEAD
```

On a big change, the lines are too many to read. Two options sum it up:

| Option        | Shows                                            |
| ------------- | ------------------------------------------------ |
| `--stat`      | each file with how many lines it gained and lost |
| `--name-only` | only the names of the files that changed         |

```bash
git diff --stat HEAD~2 HEAD
```

```text
 README.md  | 2 ++
 index.html | 2 +-
 style.css  | 4 ++++
 3 files changed, 7 insertions(+), 1 deletion(-)
```

Add a path to compare only some files: `git diff HEAD~3 HEAD -- style.css`.

---

## Mission: What the Deploy Will Change

List only the names of the files that changed between `Add the deploy script` and the
newest commit.

**Expected result**

The names of the files the next deploy changes, one a line.
