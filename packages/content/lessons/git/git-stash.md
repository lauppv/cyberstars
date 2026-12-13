```message
Maya: Urgent! The README on the home page says "Lern to code". Can you fix it right now, in its own commit? "Fix a typo in the README".
You: I'm in the middle of the new menu in index.html...
Maya: Put it aside, fix the typo, then pick it up again. Don't commit a half-done menu.
```

You are in the middle of something and need a clean folder for a few minutes: an
urgent fix, a pull, a look at another branch. Your work is not ready to commit.
**git stash** puts it aside:

```bash
git stash
```

```text
Saved working directory and index state WIP on main: 5314f7f Add a footer
```

Your changes to tracked files leave the folder and go to a safe place, the **stash**.
The folder is clean again, as in the last commit. Do what you need, then bring your
work back:

```bash
git stash pop
```

`pop` puts the changes back in the folder and takes them off the stash.

```places
{
  "steps": [
    {
      "caption": "Your half-done menu is in the folder. The README fix needs a clean start.",
      "folder": [
        "index.html"
      ],
      "staged": [],
      "history": [
        "Update the README"
      ]
    },
    {
      "caption": "git stash puts the menu aside. The folder is clean.",
      "command": "git stash",
      "folder": [],
      "staged": [],
      "history": [
        "Update the README"
      ]
    },
    {
      "caption": "You fix the typo and commit it on its own.",
      "command": "git commit -m \"Fix a typo in the README\"",
      "folder": [],
      "staged": [],
      "history": [
        "Fix a typo in the README",
        "Update the README"
      ]
    },
    {
      "caption": "git stash pop brings the menu back, on top of the new commit.",
      "command": "git stash pop",
      "folder": [
        "index.html"
      ],
      "staged": [],
      "history": [
        "Fix a typo in the README",
        "Update the README"
      ]
    }
  ]
}
```

A new file that Git does not track yet is not stashed. Add `-u` to take those too:
`git stash -u`.

---

## Mission: Hold That Thought

Put your menu work aside, fix `Lern` to `Learn` in `README.md` and commit only that
fix, with the message `Fix a typo in the README`. Then bring your menu work back.

**Expected result**

The newest commit fixes the README and nothing else, and your menu is back in
`index.html`, not committed.
