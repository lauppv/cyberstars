```message
You: I tried to push my about page and the server said no. Did I break something?
Lukas: Nope, that's me, I pushed a README change a minute ago. Pull first, then push again.
```

The server's `main` moved since you last pulled, so it has a commit you don't have.
If your push went through, Lukas's commit would be lost. Git refuses:

```text
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs
hint: Updates were rejected because the remote contains work that you do
hint: not have locally.
```

Nothing is broken. You only need to bring in Lukas's commit first. Your `main` and the
server's have each moved since they split, so the pull's merge is a real merge, with a
**merge commit**, like merging two branches. Then your history has both commits, and
the push goes through.

```bash
git pull
git push
```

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

The merge commit's message is written by Git: "Merge branch 'main' of ...". It is
fine to keep it.

Never "fix" a refused push with `git push --force`. That pushes anyway and throws
away the commits you didn't have. You'll see in the next lessons how to avoid the
merge commit, the safe way.

---

## Mission: Second Try

Get your commit `Add the about page` onto the team's server, without losing Lukas's
README change.

**Expected result**

The server's `main` has both your commit and Lukas's, and `git status` says your
branch is up to date.
