```message
Oliver: OK, now you can take my commits. Bring them into your main, so you work on the newest version.
```

**git pull** does two things in a row: a `git fetch`, then a merge of the server's
branch into yours. For `main`, it is the same as typing:

```bash
git fetch
git merge origin/main
```

and `git pull` alone does both.

When you have no commits of your own that the server doesn't have, the merge is a
fast-forward: your `main` simply slides up to `origin/main`, and now you have exactly
what the server has.

Try it in the playground. On its practice server, Oliver and Sofia pushed a commit each
since its copy was cloned. Run `git pull`: first come the fetch's lines, then the
merge's:

```playground
behind
```

```text
From /home/student/server/practice
   017afad..b142eef  main       -> origin/main
Updating 017afad..b142eef
Fast-forward
 colours.css      | 2 +-
 lessons/lists.md | 3 +++
 2 files changed, 4 insertions(+), 1 deletion(-)
 create mode 100644 lessons/lists.md
```

```repo
{
  "steps": [
    {
      "caption": "The server got two new commits. Your main is behind.",
      "commits": [
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c1"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c1"
      }
    },
    {
      "caption": "The fetch part brings them in and moves origin/main.",
      "command": "git fetch",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Fix the heading colour"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c1"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    },
    {
      "caption": "The merge part slides main up to origin/main.",
      "command": "git merge origin/main",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Fix the heading colour"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    }
  ]
}
```

A good habit: pull before you start working, and pull before you push. The less your
copy drifts away from the server, the fewer surprises you get.

---

## Mission: Up to Date

Bring the server's new commits into your `main`.

**Expected result**

Your `main` is on the same commit as the server's, and `git status` says your branch
is up to date.
