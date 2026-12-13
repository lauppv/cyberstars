```message
Maya: Your about page looks great. Send it to the server so we all get it!
```

Your commits stay on your computer until you send them. **git push** sends the
commits of your branch to the server:

```bash
git push
```

```text
To https://github.com/example/shop.git
   5314f7f..112055c  main -> main
```

The line `main -> main` means your `main` went to the server's `main`, which moved
from the first commit to the second.

### origin/main

Your repository also remembers where the server's branches were the last time you
talked to it. Those are the **remote-tracking branches**, named after the remote:
`origin/main` is "main, as origin had it". They only move when you talk to the
server. In the graph above the terminal they show next to your own branches.

```guess
{
  "command": "git push",
  "answer": 1,
  "why": "A push sends your commit to the server, so the server's main, and your origin/main, move up to it. Your own main was already there.",
  "choices": [
    {
      "commits": [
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
        "origin/main": "c1"
      }
    },
    {
      "commits": [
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
        "origin/main": "c2"
      }
    },
    {
      "commits": [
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
        "main": "c1"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c1"
      }
    }
  ]
}
```

Before a push, `git status` tells you how far you are ahead: "Your branch is ahead of
'origin/main' by 1 commit."

---

## Mission: Share It

Send your commit `Add the about page` to the team's server.

**Expected result**

The server's `main` has your commit, and `git status` says your branch is up to date
with `origin/main`.
