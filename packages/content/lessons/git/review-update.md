```message
Oliver: Fixes look right. But main has moved since you started, Sofia pushed her loops lesson. Put the quiz on top of today's main, then update your branch on the server so I can look again.
```

Your `quiz` branch is fixed on your computer, but its commits now differ from the
server's `quiz`, and it still starts from an older `main`. Two steps, both from earlier
parts:

1. get the server's newest `main` and make your commits again on top of it: a
   **rebase**;
2. replace the server's `quiz` with yours, safely.

`git status` already says your branch and `origin/quiz` "have diverged": they went
different ways. That is expected, because you rewrote commits that were pushed.
Replacing them on the server is right here, since the branch is yours alone, and
`--force-with-lease` checks that nobody pushed to it in the meantime.

`git fetch` and then `git rebase origin/main` does step 1 without touching your own
`main`.

---

## Mission: Up to Date for Review

Put `quiz` on top of the server's newest `main`, and update the server's `quiz` with it.

**Expected result**

The server's `quiz` is your fixed branch, its three commits right on top of Sofia's
`Add the loops lesson`.
