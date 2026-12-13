```message
Sofia: I wrote a new lesson, lessons/loops.md, and I fixed a typo in lessons/print.md. Can you commit them for me? Two commits please, they are two different things.
Sofia: First the new lesson, "Add the loops lesson". Then the typo, "Fix a typo in the print lesson".
Sofia: While you're in there: lessons/basics.md is really about variables, so it should be lessons/variables.md. And lessons/draft.md can go, it's an old draft. One commit each, please.
```

That's the end of the first part. Well done! Here is everything you've learned, in one
table:

| Command                | What it does                                      |
| ---------------------- | ------------------------------------------------- |
| `git status`           | lists what changed since the last commit          |
| `git add <file>`       | puts a change in the staging area                 |
| `git diff`             | shows the changes not staged yet                  |
| `git diff --staged`    | shows what the next commit will hold              |
| `git commit -m "..."`  | saves the staging area as a new commit            |
| `git log --oneline`    | lists the history, one line per commit            |
| `git show <commit>`    | opens one commit                                  |
| `git commit -am "..."` | stages every change to a tracked file and commits |
| `git mv <old> <new>`   | renames a file and stages the rename              |
| `git rm <file>`        | deletes a file and stages the deletion            |

In the table, a word in `<...>` is a place for you to fill in: `<file>` means the name
of a file, like `git add index.html`.

Every day you'll use these commands in the same rhythm: **look** (`git status`,
`git diff`), **choose** (`git add`), **look again** (`git diff --staged`), and
**commit**.

Before you start Sofia's work, guess what the first commit will hold:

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

Commit Sofia's work as four commits, in this order:

1. the new `lessons/loops.md`, with the message `Add the loops lesson`;
2. the fix in `lessons/print.md`, with the message `Fix a typo in the print lesson`;
3. `lessons/basics.md` renamed to `lessons/variables.md`, with the message
   `Rename the basics lesson`;
4. `lessons/draft.md` deleted, with the message `Remove the old draft`.

**Expected result**

The four newest commits are yours, each with one change and its message, and
`git status` says the working tree is clean.
