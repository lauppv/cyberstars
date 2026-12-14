```message
Oliver: Your search branch is on the server, but it started before Sofia's loops lesson. Can you put it on top of today's main before I review it? It's your branch, nobody else works on it.
```

You know that `git pull --rebase` puts your commits on top of the server's. On your own
branch, pulling the server's `main` with `--rebase` moves your branch's commits on top
of the newest `main`:

Try it in the playground. In its practice repository, your branch `lists` is already on
the server, and Sofia pushed a fix to `main` since. On `lists`, run
`git pull --rebase origin main`, then a plain `git push`:

```playground
old-base
```

```bash
git pull --rebase origin main
```

But this branch was already pushed, and its commits have new ids now. The server still
has the old ones, so a plain push is refused:

```text
 ! [rejected]        lists -> lists (non-fast-forward)
```

"Non-fast-forward" means the server's branch can't simply slide forward to yours.

This is the one time you replace a branch on the server, and only a branch that is yours
alone. `git push --force` would replace it no matter what. **--force-with-lease** is the
careful version: it replaces the branch only if the server's copy is still where you
last saw it. So you never wipe out a commit a teammate pushed in the meantime.

```bash
git push --force-with-lease
```

In the playground it answers with a `+` and `(forced update)`: the server's `lists` was
replaced by yours.

Never force-push `main`, or any branch other people work on.

---

## Mission: Up to Date, Safely

Move your branch `search` on top of the server's newest `main`, and update the server's
`search` with it, safely.

**Expected result**

The server's `search` has your two commits on top of Sofia's commit, and the server's
`main` didn't change.
