```message
You: Help! I deleted my profile-page branch with -D. Two commits of work, gone.
Lukas: Breathe. Git almost never loses a commit. Look in the reflog.
```

A deleted branch, a `reset --hard` too far, a rebase gone wrong: the commits look lost,
because no branch shows them any more. But Git keeps them for a while, and it remembers
everywhere HEAD has been. That record is the **reflog**, short for "reference log": a
diary of where you went.

Try it in the playground. In its practice repository, you made two commits on a branch
called `lists`, went back to `main`, and deleted `lists` with `-D`. Here are the first
five lines of its reflog (the rest is the practice repository's older commits):

```bash
git reflog
```

```playground
deleted-branch
```

```text
017afad HEAD@{0}: checkout: moving from lists to main
f16ba9a HEAD@{1}: commit: Add an example list
4917e06 HEAD@{2}: commit: Add a lesson about lists
017afad HEAD@{3}: checkout: moving from main to lists
017afad HEAD@{4}: commit: Add a lesson about loops
```

Each line is one move of HEAD, newest first: a commit, a switch, a reset. The id at the
start is where HEAD was after that move, and `HEAD@{1}` means "one move ago". Read this
one from the bottom up: you switched to `lists`, made two commits, and switched back
to `main`. Deleting a branch doesn't move HEAD, so it has no line of its own.

To save lost work, find the last commit of it in the list, and give it a name again by
making a branch on it:

```bash
git branch lists f16ba9a
```

The branch is back, with every commit under it.

The reflog lives only on your computer, and Git cleans out old lines after a few
months. For everyday mistakes, it is always there.

---

## Mission: Back from the Dead

Bring back your branch `profile-page`, with both of its commits.

**Expected result**

`git log --oneline profile-page` shows `Style the profile page` and
`Add the profile page` on top of `Add a footer`.
