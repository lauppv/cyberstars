```message
Diego: Remember the menu you stashed last week? main has moved since, I made the title louder. If you pop it on main now it'll clash. Put it on a branch of its own instead, called menu, and commit it there.
```

A stash remembers the commit it was made on. If the branch moved on a lot since then,
`git stash pop` may clash with the new commits and give you a conflict.
**git stash branch** avoids that. It makes a new branch that starts at the stash's own
commit, switches to it, and pops the stash there, where it fits for sure:

```bash
git stash branch menu
```

```repo
{
  "steps": [
    {
      "caption": "Your stash was made on Add a footer. main has two commits since.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title louder"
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
    },
    {
      "caption": "The new branch starts where the stash was made, and holds its changes, not committed.",
      "command": "git stash branch menu",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title louder"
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
        "main": "c3",
        "menu": "c1"
      },
      "head": "menu"
    }
  ]
}
```

Then commit the changes there, like any work on a branch. Later the branch is merged or
rebased like any other, and if there is a conflict, you solve it then, calmly.

With several stashes, name the one you want: `git stash branch menu stash@{1}`.

---

## Mission: The Menu Gets a Branch

Turn your stashed menu into a branch called `menu`, and commit it there.

**Expected result**

A branch `menu`, starting at `Add a footer`, with one new commit holding the menu in
`index.html` and `style.css`; `main` is unchanged and the stash pile is empty.
