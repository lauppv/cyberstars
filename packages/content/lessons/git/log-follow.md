```message
Sofia: I wrote the loops lesson weeks ago, but git log says its history starts with the move to lessons/python. Where did the rest go?
```

A path filter follows one name. But when a file was renamed, the commits from before
the rename changed a file with **another** name, so Git doesn't show them:

```bash
git log --oneline -- lessons/python/loops.md
```

```text
c57a387 Fix a typo in the loops lesson
d151fb2 Move the Python lessons to their own folder
```

It looks as if the file was born in the move. That is what confused Sofia.

**--follow** tells Git to follow the file through its renames, the way you'd follow a
friend who moved house to their new address:

```bash
git log --oneline --follow -- lessons/python/print.md
```

It works on one file at a time. And it only works because the move was committed as a
rename, with `git mv` or with the old and the new name added together, as you did in
the first part.

---

## Mission: The Whole Story of the Loops Lesson

List every commit of `lessons/python/loops.md`'s history, from before its move too,
one line each.

**Expected result**

The loops lesson's commits, newest first, the one that first added it included.
