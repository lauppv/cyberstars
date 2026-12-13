```message
Sofia: I wrote a new lesson, lessons/loops.md, and I fixed a typo in lessons/print.md. Can you commit them for me? Two commits please, they are two different things.
Sofia: First the new lesson, "Add the loops lesson". Then the typo, "Fix a typo in the print lesson".
```

Time to put the whole first part together. Here is what you have learned:

| Command               | What it does                             |
| --------------------- | ---------------------------------------- |
| `git status`          | lists what changed since the last commit |
| `git add <file>`      | puts a change in the staging area        |
| `git diff`            | shows the changes not staged yet         |
| `git diff --staged`   | shows what the next commit will hold     |
| `git commit -m "..."` | saves the staging area as a new commit   |
| `git log --oneline`   | lists the history, one line per commit   |
| `git show <commit>`   | opens one commit                         |

The rhythm is always the same: look, choose, look again, commit.

```guess
{
  "command": "git commit -m \"Add the loops lesson\"",
  "answer": 2,
  "why": "Only the staged file goes in, so this first commit holds loops.md alone. The typo fix is still in the folder, waiting for the second commit.",
  "choices": [
    {
      "commits": [
        {
          "id": "c5",
          "parents": [
            "c4"
          ],
          "subject": "Fix a typo in the print lesson"
        },
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add the loops lesson"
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
          "subject": "Explain print"
        }
      ],
      "branches": {
        "main": "c5"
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
          "subject": "Explain print"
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
          "subject": "Add the loops lesson"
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
          "subject": "Explain print"
        }
      ],
      "branches": {
        "main": "c4"
      },
      "head": "main"
    }
  ]
}
```

---

## Mission: Your First Feature

Commit Sofia's work as two commits, in this order:

1. the new `lessons/loops.md`, with the message `Add the loops lesson`;
2. the fix in `lessons/print.md`, with the message `Fix a typo in the print lesson`.

**Expected result**

The two newest commits are yours, each with one file and its message, and
`git status` says the working tree is clean.
