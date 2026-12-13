```message
Camille: How's the new menu going?
You: Badly. Two commits and a change I didn't even commit, and it looks worse every time.
Camille: Then throw it all away and start fresh from the team's last commit. It happens to all of us.
```

`git reset --soft` moves `main` back and keeps the changes. `git reset --hard` moves it
back and **throws everything away**: the commits you leave behind, the staging area,
and every change in your files.

```bash
git reset --hard 4f1c2d9
```

Your folder becomes exactly that commit, as if nothing had happened after it. It is the
strongest undo Git has.

```repo
{
  "steps": [
    {
      "caption": "Your two menu commits sit on top of the team's last commit.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Try a bigger menu"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Try a new menu"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add a footer"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "caption": "main jumps back to the team's commit. The two commits and your uncommitted change are gone.",
      "command": "git reset --hard HEAD~2",
      "commits": [
        {
          "id": "c1",
          "parents": [],
          "subject": "Add a footer"
        }
      ],
      "branches": {
        "main": "c1"
      },
      "head": "main"
    }
  ]
}
```

Now you know all three kinds:

| Command                   | The commits | Their changes             |
| ------------------------- | ----------- | ------------------------- |
| `git reset --soft HEAD~2` | taken back  | staged                    |
| `git reset HEAD~2`        | taken back  | in your files, not staged |
| `git reset --hard HEAD~2` | taken back  | gone                      |

### Think twice

Changes you never committed are gone for good after a `--hard`. The commits themselves
can still be found for a while (you'll see how later in the course), but only if you
know where to look. So before a `--hard`, run `git status` and `git log`, and be sure.

Untracked files are not touched: `git reset` only works on files Git tracks.

---

## Mission: Start Fresh

Throw away both menu commits and your uncommitted change. Your `main` must end on the
team's last commit, `Add a footer`.

**Expected result**

`git log` starts at `Add a footer`, and `git status` says the working tree is clean.
