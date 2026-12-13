```message
Sofia: More lessons are coming, and not only Python ones. Can you move lessons/print.md into a folder of its own, lessons/python? And commit it, so everyone gets the new layout.
```

To Git, moving or renaming a file is a file removed in one place and the same file
added in another. **git mv** does both at once and stages them:

```bash
mkdir -p docs
git mv notes.md docs/notes.md
```

`git mv` doesn't make folders, so `mkdir -p` makes the new one first. Then
`git status` shows one rename, ready to commit:

```text
Changes to be committed:
        renamed:    notes.md -> docs/notes.md
```

You can also move the file any other way, with `mv` or in a file manager, and then
`git add` both the old path and the new one (or `git add -A`). Git sees that the
content is the same and calls it a rename again. `git mv` is just the short way.

Renaming with Git, not around it, keeps the history readable: `git log` can follow the
file through the rename, as you'll see in the next part.

---

## Mission: A Folder for Python

Move `lessons/print.md` to `lessons/python/print.md` and commit the move.

**Expected result**

The newest commit renames `lessons/print.md` to `lessons/python/print.md`, and nothing
is left to commit.
