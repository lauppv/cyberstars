```message
Lukas: We have too many old branches. Can you delete the ones already merged into main? Diego's experiment is not merged, leave that one.
```

Once a branch is merged, its commits are part of `main`. The branch's name is not
needed any more, and old names just get in the way. Delete it with `-d`:

```bash
git branch -d search
```

Only the label goes. The commits stay, because `main` has them.

`-d` is careful: it refuses to delete a branch that has commits no other branch has,
because those commits would be lost:

```text
error: The branch 'search' is not fully merged.
```

`-D`, with a capital D, deletes it anyway. Use it only when you really want to throw
the work away.

To see which branches are merged into the one you are on, ask:

```bash
git branch --merged
```

You can't delete the branch you are on. Switch to another one first.

---

## Mission: Spring Cleaning

Delete every branch that is already merged into `main`. Keep Diego's `experiment`.

**Expected result**

`git branch` lists only `experiment` and `main`.
