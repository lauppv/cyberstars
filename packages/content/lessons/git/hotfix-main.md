```message
Maya: 2.1.1 is live, thanks! main has the same wrong score, though. Bring over the fix, only the fix: main has no VERSION file and shouldn't get one.
Maya: Then close the hotfix folder. Camille pushed to main a moment ago, by the way.
```

Merging `release-2.1` into `main` would bring everything on it, `VERSION` included. To
take only one commit, you **cherry-pick** it.

But `main` must be open in a folder for that, and `~/cyberstars` is busy with your
`profile` work. A worktree helps once more: a worktree can switch branches like any
folder, and `~/hotfix` is free now that the release is out. In it, `git switch main`
works, since no other folder has `main` open.

The fix is the commit before the newest on `release-2.1`: `release-2.1~1`, or its id
from `git log --oneline release-2.1`.

When `main` is pushed, go back to `~/cyberstars` and remove the worktree from there: you
can't remove the folder you are standing in.

---

## Mission: The Fix on main

Bring the newest `main` from the server, put only the fix `Fix the score of margaret`
on it, and push it. Then remove the worktree `~/hotfix`, leaving your `profile` work
as it is.

**Expected result**

The server's `main` ends with your fix on top of Camille's commit, still without a
`VERSION` file; `~/hotfix` is gone, and `~/cyberstars` is still on `profile` with your
work.
