```message
Camille: I pushed a smaller footer while you were working. Can you bring your branch up to date before you ship? A straight line, like Maya likes it.
```

While you built the feature, the team kept pushing. Before you ship, your branch has to
start from the newest `main`, so you can test your work together with theirs.

You know both halves already:

- `git fetch` downloads the team's new commits into `origin/main`;
- `git rebase` moves your branch on top of a newer commit.

You can rebase straight onto `origin/main`, without touching your own `main` at all:

```bash
git fetch
git rebase origin/main
```

Try it in the playground. In its practice repository your branch `lists` has two
commits, and Sofia pushed a fix to `main` since:

```playground
behind-lists
```

```text
From /home/student/server/practice
   017afad..21320f5  main       -> origin/main
```

That is `git fetch`. Now the history has two lines, yours and Sofia's:

```bash
git log --oneline --graph --all --decorate -4
```

```text
* 21320f5 (origin/main, origin/HEAD) Fix the heading colour
| * f16ba9a (HEAD -> lists) Add an example list
| * 4917e06 Add a lesson about lists
|/
* 017afad (main) Add a lesson about loops
```

Then `git rebase origin/main` answers
`Successfully rebased and updated refs/heads/lists.`, and the same command shows one
straight line, your two commits on top of Sofia's:

```text
* c601e61 (HEAD -> lists) Add an example list
* 4a2c854 Add a lesson about lists
* 21320f5 (origin/main, origin/HEAD) Fix the heading colour
* 017afad (main) Add a lesson about loops
```

Your branch isn't on the server yet, so rebasing it is safe: nobody else has these
commits.

---

## Mission: Catch Up

Bring in Camille's commit, and move `streak` on top of the server's newest `main`,
without a merge commit.

**Expected result**

`git log --oneline --graph --all` shows your two streak commits right on top of
`Make the footer smaller`, in one straight line.
