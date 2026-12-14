```message
Maya: Thanks for the hotfix! You can close that second folder now, it's done its job.
```

When the work in a worktree is committed, remove the worktree:

Try it in the playground. Its practice repository has a second folder,
`~/practice-fix`, a worktree on `main`, and `git worktree list` shows both:

```playground
second-folder
```

```bash
git worktree remove ../practice-fix
```

It deletes the folder and Git's note about it. The commits stay, of course: they are in
the repository, not in the folder. Git refuses when the folder has changes that are not
committed, so nothing is lost by accident. `--force` removes it anyway, changes and
all.

Don't just delete the folder with `rm -r`: Git would still think the worktree exists and
keep `main` "taken" by it. If that happens, `git worktree prune` clears out the notes of
folders that are gone.

`git worktree list` shows what is left, here one line:

```text
/home/student/practice  4917e06 [lists]
```

---

## Mission: Close the Hotfix Folder

Remove the worktree at `~/hotfix`. Its commit must stay on `main`.

**Expected result**

`~/hotfix` is gone, Git no longer lists it, and `main` still has the commit made there.
