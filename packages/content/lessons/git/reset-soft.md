```message
Maya: Small thing: your last commit does two things at once, the contact page and the footer fix. Can you split it in two? It's only on your computer, so it's fine to redo it.
```

`git revert` adds a commit. When a commit is **only on your computer**, nobody has it
yet, so you can also take it back for real, with **git reset**.

`git reset` moves your branch back to an older commit. With `--soft`, the changes of
the commits you leave behind are kept, and staged:

```bash
git reset --soft HEAD~1
```

The last commit is gone from the history, but its changes are all in the staging
area, ready to commit again, in one commit or in several.

```guess
{
  "command": "git reset --soft HEAD~1",
  "answer": 0,
  "why": "main goes back one commit. The changes of the commit it left are not lost: they wait in the staging area.",
  "choices": [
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
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the contact page and fix the footer"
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
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c0"
      },
      "head": "main"
    }
  ]
}
```

### Only before you share

Use `git reset` only on commits nobody else has. A teammate who already has the
commit would get a history that no longer matches yours. For shared commits, use
`git revert`.

---

## Mission: One Idea, One Commit

Take back your last commit and make it again as two commits, in this order:

1. `contact.html`, with the message `Add the contact page`;
2. the footer fix in `index.html`, with the message `Fix the footer`.

**Expected result**

The two newest commits are yours, each with one file, and the old commit is gone
from the history.
