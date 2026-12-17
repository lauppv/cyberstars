```message
Maya: Wait, don't push that! Your pull made a "Merge branch 'main' of..." commit. We like a straight history on main: your commit on top of Oliver's. Redo it, then push.
```

When your `main` and the server's both moved, a plain pull makes a merge commit. That is
correct, but on a busy team, `main` fills up with merge commits that say nothing
useful.

`git pull --rebase` does it another way. It takes your commits off for a moment, brings
`main` up to the server's, then puts your commits back **on top**, one by one. It's
like letting someone go ahead of you in a queue: they step in, and you stand right
behind them.

Try it in the playground. In its practice repository, as in the last lesson, you
committed a contact page and Lukas pushed a README change. Fetch first, to see the two
lines:

```playground
diverged
```

```bash
git fetch
git log --oneline --graph --all --decorate -3
```

```text
* 8b6cc2b (origin/main, origin/HEAD) Say who to ask for help
| * 61728fc (HEAD -> main) Add the contact page
|/
* 017afad Add a lesson about loops
```

Both commits start from `017afad`. A plain pull would join them with a merge commit. Run
`git pull --rebase` instead:

```text
Rebasing (1/1)
Successfully rebased and updated refs/heads/main.
```

Look at the history again:

```bash
git log --oneline --graph --all --decorate -3
```

```text
* 933650d (HEAD -> main) Add the contact page
* 8b6cc2b (origin/main, origin/HEAD) Say who to ask for help
* 017afad Add a lesson about loops
```

Now it is one straight line: Lukas's commit, your commit right on top, and no merge
commit.

Your commit gets a new id, because its parent changed (remember: the id is calculated
from everything in the commit, the parent too). But it holds the same change and the
same message. After that, `git push` goes through without a merge commit.

Rebasing rewrites your commits, so use it only on commits that are not pushed yet. Here
they never are: you pull because your push was refused, or before you push.

`git config --global pull.rebase true` makes every `git pull` rebase, so you don't need
to type it.

---

## Mission: A Straight Line

Get rid of your merge commit, bring in Oliver's commit with yours on top of it, and send the result to the server.

**Expected result**

The server's `main` ends with Oliver's commit and then yours, and has no merge commit.
