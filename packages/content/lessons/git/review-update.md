```message
Oliver: Fixes look right. But main has moved since you started, Sofia pushed her loops lesson. Put the quiz on top of today's main, then update your branch on the server so I can look again.
```

Your `quiz` is fixed here, but its commits now differ from the server's `quiz`, and it
starts from an older `main`. Two steps, both from earlier parts:

1. get the server's newest `main` and replay `quiz` on top of it, a **rebase**;
2. replace the server's `quiz` with yours, safely.

`git status` already says the branch and `origin/quiz` have diverged. That is expected:
you rewrote commits that were pushed. Replacing them on the server is right here,
because the branch is yours alone, and `--force-with-lease` checks nobody pushed to it
meanwhile.

`git fetch` then `git rebase origin/main` does step 1 without touching your local
`main`.

---

## Mission: Up to Date for Review

Put `quiz` on top of the server's newest `main`, and update the server's `quiz` with it.

**Expected result**

The server's `quiz` is your fixed branch, its three commits right on top of Sofia's
`Add the loops lesson`.
