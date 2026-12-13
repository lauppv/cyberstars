```message
Lukas: We have too many old branches. Can you delete the ones already merged into main? Diego's experiment is not merged, leave that one.
```

Once a branch is merged, its commits are part of `main`. The branch's name isn't needed
any more, and old names only make the list longer. Delete a branch with `-d`:

```bash
git branch -d search
```

Only the label goes. The commits stay, because `main` has them.

`-d` is careful: it refuses to delete a branch whose commits no other branch has,
because those commits would be lost:

```text
error: The branch 'search' is not fully merged.
```

So `-d` is safe to try: on a merged branch it deletes, on an unmerged one it says no.
`-D`, with a capital D, deletes the branch anyway. Use it only when you really want to
throw the work away.

You can't delete the branch you are on. Switch to another one first.

---

## Mission: Spring Cleaning

Delete every branch that is already merged into `main`. Keep Diego's `experiment`.

**Expected result**

`git branch` lists only `experiment` and `main`.
