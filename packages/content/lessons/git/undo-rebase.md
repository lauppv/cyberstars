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
few lessons, but here is a look:

```bash
git reflog -4
```

```text
365ed31 HEAD@{0}: rebase (finish): returning to refs/heads/search
365ed31 HEAD@{1}: rebase (pick): Link the search page
82591e8 HEAD@{2}: rebase (pick): Add a search page
c44f2e1 HEAD@{3}: rebase (start): checkout main
```

Read it from the bottom up: the rebase started, made each commit again, and finished.
`HEAD@{2}` means "where HEAD was two moves ago". The line just below `rebase (start)` is
where you were before the rebase began.

Like every `reset --hard`, this throws away changes you haven't committed, so check
`git status` first.

---

## Mission: Back as It Was

Put the branch `search` back exactly as it was before the rebase.

**Expected result**

`search` holds its two original commits on top of `Add a footer`, with their original
ids.
