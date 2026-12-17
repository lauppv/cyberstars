```message
Sofia: I made a new file, file6, and I fixed the line in file2. Can you commit them for me? Two commits please, they are two different things.
Sofia: First the new file, "Add file6". Then the fix, "Fix the line in file2".
Sofia: While you're in there: file4 should be called file7. And file5 can go, it's an old draft. One commit each, please.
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
of a file, like `git add file1`.

Every day you'll use these commands in the same rhythm: **look** (`git status`,
`git diff`), **choose** (`git add`), **look again** (`git diff --staged`), and
**commit**.

Before you start Sofia's work, guess what the first commit will hold:

```guess
{
  "command": "git commit -m \"Add file6\"",
  "answer": 2,
  "why": "Only the staged file goes in, so this first commit holds file6 alone. The fix in file2 is still in the folder, waiting for the second commit.",
  "choices": [
    {
      "commits": [
        {
          "id": "c5",
          "parents": [
            "c4"
          ],
          "subject": "Fix the line in file2"
        },
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add file6"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add file5"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Change file2"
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
          "subject": "Add file5"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Change file2"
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
          "subject": "Add file6"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add file5"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Change file2"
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

1. the new `file6`, with the message `Add file6`;
2. the change in `file2`, with the message `Fix the line in file2`;
3. `file4` renamed to `file7`, with the message `Rename file4 to file7`;
4. `file5` deleted, with the message `Remove file5`.

**Expected result**

The four newest commits are yours, each with one change and its message, and
`git status` says the working tree is clean.
