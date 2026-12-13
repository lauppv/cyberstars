```message
Lukas: For the release notes I need the site's very first motto, from the README of Maya's first commit. She changed it since. Can you look it up?
```

You can visit any commit and see the project exactly as it was. Give `git switch` a
commit with `--detach`:

```bash
git switch --detach 02bc6aa
```

Your folder now holds the files of that commit. You can read them, run them, look
around. (The older command `git checkout 02bc6aa` does the same.)

```guess
{
  "command": "git switch --detach 33eed72",
  "answer": 2,
  "why": "Visiting a commit moves only HEAD. main stays where it was, so nothing is lost and you can come back.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Change the motto"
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
          "subject": "Start the CyberStars site"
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
          "subject": "Start the CyberStars site"
        }
      ],
      "branches": {
        "main": "c0"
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
          "subject": "Change the motto"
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
          "subject": "Start the CyberStars site"
        }
      ],
      "branches": {
        "main": "c2"
      },
      "head": "c0"
    }
  ]
}
```

### Detached HEAD

Git tells you that you are in "detached HEAD" state. It sounds scary, but it only
means HEAD is on a commit, not on a branch. If you made a commit now, no branch would
move to it, and once you leave it would be hard to find. So look, but don't commit
here.

To come back, switch to your branch:

```bash
git switch main
```

Your files are back to the newest version, and HEAD is on `main` again.

---

## Mission: The First Motto

Visit the very first commit of `cyberstars`, read `README.md` there, then come back
to `main`.

**Expected result**

You saw the first motto in the terminal, and HEAD is back on `main`.
