```message
Lukas: And what will the next deploy change? Which files, and what exactly happens to file2? The live site still runs my deploy-address commit.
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
 note1 | 2 +-
 note4 | 1 +
 2 files changed, 2 insertions(+), 1 deletion(-)
```

The number after each file is how many of its lines changed, and the `+` and `-` signs
show how many of them were added and removed: `note1 | 2 +-` is one line added and one
removed, and `note4 | 1 +` is one line added, since `note4` is new. The last line adds
it all up.

Add a path to compare only some files: `git diff HEAD~3 HEAD -- note1`.

---

## Mission: What the Deploy Will Change

Between the live commit and the newest one, list the names of the files that changed. Then show only `file2`'s change between the same two commits.

**Expected result**

The names of the files the next deploy changes, one a line, and then `file2`'s change on its own.
