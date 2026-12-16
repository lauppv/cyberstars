```message
You: I tried to push my about page and the server said no. Did I break something?
Lukas: Nope, that's me, I pushed a README change a minute ago. Pull first, then push again.
```

Here is what happened. The server's `main` moved since you last pulled: it has a commit
you don't have. If your push went through, the server's `main` would jump to your
commit, and Lukas's commit would be lost. So Git refuses. Try it in the playground: in
its practice repository, you committed a contact page, and Lukas pushed a change to
the README after you cloned. Run `git push`:

```playground
rejected
```

```text
To /home/student/server/practice.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/home/student/server/practice.git'
hint: Updates were rejected because the remote contains work that you do
hint: not have locally. This is usually caused by another repository pushing
hint: to the same ref. You may want to first integrate the remote changes
hint: (e.g., 'git pull ...') before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```

"Rejected" means refused, and "refs" is Git's word for branch and tag names. The hint
says it plainly: the server has work you don't have yet.

Nothing is broken. You only need to bring in Lukas's commit first. Your `main` and the
server's have each moved since they split, so the pull makes a real merge, with a
**merge commit**, just like merging two branches. Then your history has both commits,
and the push goes through.

```bash
git pull
git push
```

In the playground, `git pull` answers `Merge made by the 'ort' strategy.`, and the
second `git push` goes through.

Between the two, look at the history:

```bash
git log --oneline --graph --all --decorate -4
```

```text
*   e4dd7d6 (HEAD -> main) Merge branch 'main' of /home/student/server/practice
|\
| * 8b6cc2b (origin/main, origin/HEAD) Say who to ask for help
* | 61728fc Add the contact page
|/
* 017afad Add a lesson about loops
```

Your commit and Lukas's start from the same place, and the merge commit on top joins
them. `origin/main` is still on Lukas's commit, because the pull sends nothing. The
second push moves it up to the merge commit.

Git writes the merge commit's message itself: "Merge branch 'main' of ...". It is fine
to keep it.

Never "fix" a refused push with `git push --force`. That pushes anyway and throws away
the commits you didn't have, your teammate's work. In the next lessons you'll see how to
avoid the merge commit, the safe way.

---

## Mission: Second Try

Get your commit `Add the about page` onto the team's server, without losing Lukas's
README change.

**Expected result**

The server's `main` has both your commit and Lukas's, and `git status` says your
branch is up to date.
