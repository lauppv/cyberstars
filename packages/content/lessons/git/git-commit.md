```message
Camille: Thanks! about.html is staged. Can you make the commit? Call it "Add the about page", that is how we name things here.
```

**git commit** takes everything in the staging area and saves it in the history as
a new commit. Your name and email come from `git config`, the date from the clock,
and the message from you:

```bash
git commit -m "Fix the login button"
```

```text
[main 1a2b3c4] Fix the login button
 1 file changed, 2 insertions(+), 1 deletion(-)
```

`-m` is for "message". Without it, Git opens a text editor for you to write one.
This terminal has no editor, so always give `-m`.

### A good message

The team reads messages in `git log` for years, so they matter:

- say what the commit does, starting with a verb: "Add the about page", "Fix the
  footer link", not "changes" or "stuff";
- keep it short, one line, about 50 characters;
- one commit, one idea. Two unrelated changes are two commits.

### What happens to the graph

Each commit points back to the one before it, its **parent**. **main** is the name
of the line you are on: a label that sits on its newest commit and moves up with
each new one. **HEAD** marks where you are now.

```guess
{
  "command": "git commit -m \"Add the about page\"",
  "answer": 0,
  "why": "A commit is a new dot on top of the one before it, and main moves up to it. HEAD stays on main, so it comes along.",
  "choices": [
    {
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
            "c2"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add the first Python lesson"
        }
      ],
      "branches": {
        "main": "c4"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add the first Python lesson"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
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
            "c2"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add the first Python lesson"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "c4"
    }
  ]
}
```

After the commit, `git status` says the working tree is clean again, apart from the
changes you did not stage.

---

## Mission: Your First Commit

Save the staged `about.html` in the history, with the message
`Add the about page`.

**Expected result**

The graph has a new commit on top, made by You, and nothing is left in the staging
area.
