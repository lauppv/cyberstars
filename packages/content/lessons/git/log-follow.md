```message
Sofia: I made file4 weeks ago, but git log says its history starts with the move to folder1. Where did the rest go?
```

A path filter follows one name. But when a file was renamed, the commits from before
the rename changed a file with **another** name, so Git doesn't show them. In the
playground's practice repository, Diego moved `note3` into a `done` folder:

```playground
moved
```

```bash
git log --oneline -- done/note3
```

```text
4067d37 Change done/note3
c219461 Move note3 into done
```

It looks as if the file was born in the move. That is what confused Sofia about her
file.

**--follow** tells Git to follow the file through its renames, the way you'd follow a
friend who moved house to their new address:

```bash
git log --oneline --follow -- done/note3
```

```text
4067d37 Change done/note3
c219461 Move note3 into done
7093d0b Fix note3
14c016b Add note3
```

Now the two commits from before the move are there too, from the time the file was
still called `note3`. It works on one file at a time. And it only works because the move
was committed as a rename, with `git mv` or with the old and the new name added together, as you did in
the first part.

---

## Mission: The Whole Story of file4

List every commit of `folder1/file4`'s history, from before its move too, one line
each.

**Expected result**

The commits of `file4`, newest first, the one that first added it included.
