```message
Maya: Thanks for the hotfix! You can close that second folder now, it's done its job.
```

When the work in a worktree is committed, remove it:

```bash
git worktree remove ../hotfix
```

It deletes the folder and Git's note of it. The commits stay, of course: they are in the
repository, not in the folder. Git refuses when the folder has changes not committed;
`--force` removes it anyway, changes and all.

Don't just delete the folder with `rm -r`: Git would still think the worktree exists
and keep `main` "checked out" there. If that happens, `git worktree prune` clears out
notes of folders that are gone.

`git worktree list` shows what is left.

---

## Mission: Close the Hotfix Folder

Remove the worktree at `~/hotfix`. Its commit must stay on `main`.

**Expected result**

`~/hotfix` is gone, Git no longer lists it, and `main` still has the commit made there.
