```message
Sofia: I wrote the loops lesson weeks ago, but git log says its history starts with the move to lessons/python. Where did the rest go?
```

A path filter follows one name. But when a file was renamed, the commits from before
the rename changed a file with **another** name, so Git doesn't show them. In the
playground's practice repository, Diego moved `scores.txt` into a `data` folder:

```playground
moved
```

```bash
git log --oneline -- data/scores.txt
```

```text
13be723 Add lee to the scores
442d8b0 Move the scores into a data folder
```

It looks as if the file was born in the move. That is what confused Sofia about her
lesson.

**--follow** tells Git to follow the file through its renames, the way you'd follow a
friend who moved house to their new address:

```bash
git log --oneline --follow -- data/scores.txt
```

```text
13be723 Add lee to the scores
442d8b0 Move the scores into a data folder
72fba96 Add kim to the scores
bea0828 Add the scores
```

Now the two commits from before the move are there too, from the time the file was
still called `scores.txt`. It works on one file at a time. And it only works because the move was committed as a
rename, with `git mv` or with the old and the new name added together, as you did in
the first part.

---

## Mission: The Whole Story of the Loops Lesson

List every commit of `lessons/python/loops.md`'s history, from before its move too,
one line each.

**Expected result**

The loops lesson's commits, newest first, the one that first added it included.
