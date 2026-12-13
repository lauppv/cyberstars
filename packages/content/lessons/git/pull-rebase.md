```message
Maya: Small request: we like a straight history on main, without "Merge branch 'main' of..." commits everywhere. Next time you pull, rebase instead.
```

When your `main` and the server's both moved, a plain pull makes a merge commit. That
is correct, but on a busy team main fills up with merge commits that say nothing.

`git pull --rebase` does it another way: it takes your commits off, brings
`main` up to the server's, then puts your commits back **on top**, one by one.

```repo
{
  "steps": [
    {
      "caption": "Your commit and Oliver's both start from Add a footer.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add margaret to the leaderboard"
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
      "caption": "Your commit is made again on top of Oliver's. The history is one straight line.",
      "command": "git pull --rebase",
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add the about page"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add margaret to the leaderboard"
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

Your commit gets a new id, because its parent changed, but it holds the same change
and the same message. Then `git push` goes through as a fast-forward.

Rebasing rewrites your commits, so do it only with commits that are not pushed yet.
Here they never are: you pull because your push was refused, or before you push.

`git config --global pull.rebase true` makes every `git pull` rebase, so you don't
need to type it.

---

## Mission: A Straight Line

Bring in Oliver's commit without a merge commit, your commit on top of his, and send
the result to the server.

**Expected result**

The server's `main` ends with Oliver's commit and then yours, and no merge commit was
made.
