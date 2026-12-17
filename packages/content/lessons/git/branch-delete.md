```message
Lukas: We have too many old branches. Can you delete the ones already merged into main? Only those: a branch with work that isn't in main yet has to stay.
```

Once a branch is merged, its commits are part of `main`. The branch's name isn't needed
any more, and old names only make the list longer. Delete a branch with `-d`:

```bash
git branch -d add-note4
```

Only the label goes. The commits stay, because `main` has them. Try it in the
playground: in its practice repository, `add-note4` is merged into `main`, and Git answers
`Deleted branch add-note4 (was 38ebfd2).`, the id the label sat on.

```playground
branches
```

`-d` is careful: it refuses to delete a branch whose commits no other branch has,
because those commits would be lost. In the playground, Camille's `try-red` was never
merged, so `git branch -d try-red` gets:

```text
error: The branch 'try-red' is not fully merged.
If you are sure you want to delete it, run 'git branch -D try-red'.
```

So `-d` is safe to try: on a merged branch it deletes, on an unmerged one it says no.
`-D`, with a capital D, deletes the branch anyway. Use it only when you really want to
throw the work away.

You can't delete the branch you are on. Switch to another one first.

---

## Mission: Spring Cleaning

Delete every branch whose work is already in `main`, and keep every other branch.

**Expected result**

`git branch` lists only `main` and the branch whose work isn't merged.
