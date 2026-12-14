```message
Sofia: More lessons are coming, and not only Python ones. Can you move lessons/print.md into a folder of its own, lessons/python? And commit it, so everyone gets the new layout.
```

For Git, moving or renaming a file is two changes: the file is removed from one place
and added in another. **git mv** does both at once, and stages them. "mv" is short for
move.

Here is how you would move `scores.txt` of the practice repository into a new folder,
`data`. Try it in the playground:

```playground
practice
```

```bash
mkdir -p data
git mv scores.txt data/scores.txt
git status
```

`git mv` doesn't make folders, so `mkdir -p` makes the new folder first. Then
`git status` shows one rename, ready to commit:

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	renamed:    scores.txt -> data/scores.txt
```

In the playground's panel, the file shows under Staged with an `R`, for "renamed".

You could also move the file another way, with the `mv` command or in a file manager,
and then `git add` both the old name and the new one. Git sees that the content is the
same and calls it a rename again. (`git add -A` works too: it stages every change in the
whole repository, new and deleted files included.) `git mv` is just the short way.

Why does it matter? Because then Git knows it is the same file with a new name, and
`git log` can follow its history through the move. You'll see how in the next part.

---

## Mission: A Folder for Python

Move `lessons/print.md` to `lessons/python/print.md` and commit the move.

**Expected result**

The newest commit renames `lessons/print.md` to `lessons/python/print.md`, and nothing
is left to commit.
