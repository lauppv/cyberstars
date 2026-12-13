```message
Camille: Your last commit says "pgae" and it doesn't have contact.css, so the page has no style. It's not pushed yet, right? Then just fix that commit.
```

You made a commit, and right after you saw the mistake: a typo in the message, or a
file you forgot. When the commit is still only yours, you can redo it with
**git commit --amend**. To amend means to correct:

```bash
git add footer.css
git commit --amend -m "Add the footer style"
```

Git makes a new commit in place of the last one: everything that was in it, plus what
is staged now, with the new message. The old commit leaves the branch.

```repo
{
  "steps": [
    {
      "caption": "Your commit has a typo and misses contact.css.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the contact pgae"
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
      "caption": "--amend replaces it with a new commit. Still one commit on top of the team's.",
      "command": "git commit --amend -m \"Add the contact page\"",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add the contact page"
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
        "main": "c3"
      },
      "head": "main"
    }
  ]
}
```

Without `-m`, Git keeps the old message. That is handy when only a file was missing.

Like `git reset`, amending rewrites history: the new commit has a new id, since the id
is calculated from what the commit holds. So amend only commits you haven't pushed.

---

## Mission: Fix the Last Commit

Fix your last commit: its message must be `Add the contact page`, and it must hold
`contact.css` too. It must stay one commit.

**Expected result**

`git log` shows `Add the contact page` right on top of `Add a footer`, with
`contact.html` and `contact.css`.
