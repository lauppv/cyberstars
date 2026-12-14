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

```guess
{
  "command": "git pull",
  "answer": 2,
  "why": "Your main and the server's each got a commit, so the pull makes a merge commit with both as parents. Nothing is pushed yet.",
  "choices": [
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Update the README"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the about page"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Update the README"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the about page"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c2"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c2",
            "c3"
          ],
          "subject": "Merge branch 'main' of the server"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Update the README"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the about page"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c4"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    }
  ]
}
```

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
