```message
Maya: Bad news on version 2.1: the leaderboard shows margaret with 95 points, she has 905. Students are writing in.
Maya: Fix it on release-2.1, in its own commit, Fix the score of margaret. Use a worktree at ~/hotfix: your profile work stays exactly as it is.
```

A third project: a **hotfix day**. A hotfix is an urgent fix for a bug that people are
seeing right now, in a release. It must go out fast, without the half-done work on your
own branch. Over three lessons you fix it, ship it as `2.1.1`, and bring the fix to
`main` too.

You are on `profile`, with changes that are not committed. A worktree leaves them
alone: open `release-2.1` in a second folder and work there.

`release-2.1` is only on the server so far, as `origin/release-2.1`. Just like
`git switch`, `git worktree add` with that plain name makes a local `release-2.1` that
tracks it.

In `~/hotfix`, `leaderboard.txt` is the file to fix. You can edit it in the file panel,
or let `sed` from the Linux course change the `95` at the end of margaret's line.

---

## Mission: Fix It on the Release

Open `release-2.1` in a worktree at `~/hotfix`. Fix margaret's score there to `905`, and
commit only that, as `Fix the score of margaret`.

**Expected result**

`~/hotfix` is on `release-2.1`, whose newest commit fixes margaret's score in
`leaderboard.txt`; `~/cyberstars` is still on `profile`, with your work there untouched.
