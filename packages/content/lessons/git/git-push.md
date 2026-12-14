```message
Maya: Your about page looks great. Send it to the server so we all get it!
```

Your commits stay on your computer until you send them. Nobody else can see them yet.
**git push** sends the commits of your branch to the server:

Try it in the playground. In its copy of the practice repository, your commit "Add the
contact page" isn't on the server yet:

```playground
ahead
```

```bash
git push
```

```text
To /home/student/server/practice.git
   017afad..61728fc  main -> main
```

Let's read it: `main -> main` means your `main` went to the server's `main`, and
`017afad..61728fc` says the server's `main` moved from the first commit to the second.

### origin/main

Your repository also remembers where the server's branches were the last time you
talked to it. These are the **remote-tracking branches**, named after the remote:
`origin/main` means "`main`, as `origin` had it". Think of it as a photo of the server's
branch: it only changes when you talk to the server again. In the panel, these labels
show next to your own branches, and a second graph below shows the server's own
history.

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

Before a push, `git status` tells you how far ahead of the server you are: "Your branch
is ahead of 'origin/main' by 1 commit." After the push, it says you are up to date.

---

## Mission: Share It

Send your commit `Add the about page` to the team's server.

**Expected result**

The server's `main` has your commit, and `git status` says your branch is up to date
with `origin/main`.
