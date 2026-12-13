```message
Maya: Reviewed, looks great. Ship it! Into main, onto the server, and tag the release v2.1.
Lukas: And clean up after yourself: no streak branch left, not on your computer and not on the server.
```

The last steps of every feature:

1. bring the branch into `main`. It starts from the newest `main`, so it is a
   fast-forward;
2. push `main`;
3. tag the release and push the tag;
4. delete the branch, here and on the server.

A branch on the server is deleted with a push:

```bash
git push origin --delete search
```

Before you push, check once more that nothing new came in: `git fetch` and
`git status`. If the server moved, you know what to do.

This is the whole loop you will run for every feature, at CyberStars and anywhere
else: pull, branch, commit, catch up, ship, clean up. Welcome to the team.

---

## Mission: Ship It

1. Bring `streak` into `main`, without a merge commit, and push `main`.
2. Put an annotated tag `v2.1` on it, with any message, and push the tag.
3. Delete `streak`, on your computer and on the server, if it is there.

**Expected result**

The server's `main` ends with your two streak commits, the server has the tag `v2.1`
on them, and no branch `streak` is left anywhere.
