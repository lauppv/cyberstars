```message
Sofia: What was the very first line I wrote in file4, before it moved into folder1? It had a typo, I think, and I'd like the exact words for a funny slide.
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

## Mission: Sofia's First Line

Show the change of the commit that first made `file4`, before it was moved.

**Expected result**

Git showed the line that commit added to `file4`.
