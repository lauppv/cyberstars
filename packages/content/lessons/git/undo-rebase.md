```message
Oliver: You rebased search on main this morning? We'd decided to keep that branch where it was, Lukas is testing it as it was. Can you put it back exactly as before?
```

A rebase gives your commits new ids, and the old ones seem gone. They aren't: Git keeps
them, and remembers where the branch was before.

Right after a rebase (or a reset, or a merge), **ORIG_HEAD** names the commit HEAD was on
before it. So the quickest undo is:

```bash
git reset --hard ORIG_HEAD
```

ORIG_HEAD changes with the next command of that kind, though. The reflog keeps it all:
`search@{1}` is where the branch `search` was one move ago.

```bash
git reflog -4
```

```text
365ed31 HEAD@{0}: rebase (finish): returning to refs/heads/search
365ed31 HEAD@{1}: rebase (pick): Link the search page
82591e8 HEAD@{2}: rebase (pick): Add a search page
c44f2e1 HEAD@{3}: rebase (start): checkout main
```

The line before `rebase (start)`, further down, is where you were before it began.

Like every `reset --hard`, it throws away changes you haven't committed, so check
`git status` first.

---

## Mission: Back as It Was

Put the branch `search` back exactly as it was before the rebase.

**Expected result**

`search` holds its two original commits on top of `Add a footer`, with their original
ids.
