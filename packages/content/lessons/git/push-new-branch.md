```message
Camille: Is the quiz page ready? Push your branch so I can try it, I don't want it on main yet.
```

`git push` alone sends the branch you are on to the branch it follows on the server.
A new branch follows nothing yet: the server doesn't have it. Name the remote and the
branch the first time:

```bash
git push -u origin search
```

This makes `search` on the server, and `-u` (for "upstream") tells your `search` to
follow `origin/search` from now on. After that, `git push` and `git pull` on this
branch need no names.

Without `-u`, Git still sends the branch, but your branch doesn't follow it, so the
next plain `git push` asks you where to.

`git branch -vv` shows which branch each of yours follows:

```text
  main    5314f7f [origin/main] Add a footer
* search  a1b2c3d [origin/search] Add a search box
```

---

## Mission: The Quiz Page for Camille

Put your branch `quiz-page` on the team's server, and make it follow the server's
`quiz-page`.

**Expected result**

The server has a `quiz-page` with your commit, and `git status` says your branch is
up to date with `origin/quiz-page`.
