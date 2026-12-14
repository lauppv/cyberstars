```message
Camille: Is the quiz page ready? Push your branch so I can try it, I don't want it on main yet.
```

`git push` alone sends the branch you are on to the branch it follows on the server.
But a new branch follows nothing yet: the server doesn't even have it. So the first
time, name the remote and the branch:

```bash
git push -u origin search
```

Try it in the playground. In its copy of the practice repository you are on a new
branch, `search`, with one commit the server doesn't have:

```playground
new-branch
```

```text
To /home/student/server/practice.git
 * [new branch]      search -> search
branch 'search' set up to track 'origin/search'.
```

This makes `search` on the server. `-u` (for "upstream", the branch yours follows)
tells your `search` to follow `origin/search` from now on. After that, plain `git push`
on this branch needs no names, and neither does `git pull`, which you'll meet in a few
lessons.

Without `-u`, Git still sends the branch, but your branch doesn't follow it, so the
next plain `git push` asks you where to send it.

`git branch -vv` shows which branch each of yours follows, in square brackets:

```text
  main   017afad [origin/main] Add a lesson about loops
* search 45b0a15 [origin/search] Add a search box
```

---

## Mission: The Quiz Page for Camille

Put your branch `quiz-page` on the team's server, and make it follow the server's
`quiz-page`.

**Expected result**

The server has a `quiz-page` with your commit, and `git status` says your branch is
up to date with `origin/quiz-page`.
