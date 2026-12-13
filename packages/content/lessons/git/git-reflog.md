```message
You: Help! I deleted my profile-page branch with -D. Two commits of work, gone.
Lukas: Breathe. Git almost never loses a commit. Look in the reflog.
```

A deleted branch, a `reset --hard` too far, a rebase gone wrong: the commits look gone,
because no branch shows them. But Git keeps them for a while, and it remembers
everywhere HEAD has been. That record is the **reflog**:

```bash
git reflog
```

```text
5314f7f HEAD@{0}: checkout: moving from search to main
e94c8c9 HEAD@{1}: commit: Add search results
fe00fbf HEAD@{2}: commit: Add a search box
5314f7f HEAD@{3}: checkout: moving from main to search
```

Each line is one move of HEAD, newest first: a commit, a switch, a reset. The id at
the start is where HEAD was after it. Find the last commit of the lost work, and give
it a name again:

```bash
git branch search e94c8c9
```

The branch is back, with every commit under it.

The reflog is only on your computer, and Git cleans old entries after a few months.
For everyday mistakes, it is always there.

---

## Mission: Back from the Dead

Bring back your branch `profile-page`, with both of its commits.

**Expected result**

`git log --oneline profile-page` shows `Style the profile page` and
`Add the profile page` on top of `Add a footer`.
