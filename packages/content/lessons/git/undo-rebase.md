```message
Oliver: You rebased search on main this morning? We'd decided to keep that branch where it was, Lukas is testing it as it was. Can you put it back exactly as before?
```

A rebase gives your commits new ids, and the old ones seem to be gone. They aren't: Git
keeps them for a while, and it remembers where the branch was before.

Right after a rebase (or a reset, or a merge), the name **ORIG_HEAD** points to the
commit HEAD was on before it. "Orig" is short for original. So the quickest undo is:

```bash
git reset --hard ORIG_HEAD
```

Your branch jumps back to where it was, with the old commits and their old ids.

Careful: ORIG_HEAD changes with the next rebase, reset or merge. For older moves, Git
keeps a diary of everywhere HEAD has been, the **reflog**. You'll meet it properly in a
few lessons, but here is a look, in the playground's practice repository, where you
just rebased your branch `lists` on `main`:

```bash
git reflog -4
```

```playground
rebased
```

```text
cf445ad HEAD@{0}: rebase (finish): returning to refs/heads/lists
cf445ad HEAD@{1}: rebase (pick): Add a lesson about lists
195d7f2 HEAD@{2}: rebase (start): checkout main
4917e06 HEAD@{3}: checkout: moving from main to lists
```

Read it from the bottom up: you switched to `lists`, the rebase started, made your
commit again, and finished. `HEAD@{2}` means "where HEAD was two moves ago". The line
just below `rebase (start)`, `4917e06`, is where you were before the rebase began. In
the playground, `git reset --hard ORIG_HEAD` answers
`HEAD is now at 4917e06 Add a lesson about lists`: the old commit is back.

Like every `reset --hard`, this throws away changes you haven't committed, so check
`git status` first.

---

## Mission: Back as It Was

Put the branch `search` back exactly as it was before the rebase.

**Expected result**

`search` holds its two original commits on top of `Add a footer`, with their original
ids.
