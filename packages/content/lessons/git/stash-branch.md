```message
Diego: Remember the menu you stashed last week? main has moved since, I made the title louder. If you pop it on main now it'll clash. Put it on a branch of its own instead, called menu, and commit it there.
```

A stash remembers the commit it was made on. If the branch moved on a lot since then,
`git stash pop` may clash with the new commits and give you a conflict.
**git stash branch** avoids that. It makes a new branch that starts at the stash's own
commit, switches to it, and pops the stash there, where it fits for sure:

```bash
git stash branch search
```

```repo
{
  "steps": [
    {
      "caption": "Your stash was made on Say hello on the home page. main has a commit since.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Make the title louder"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Say hello on the home page"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add the scores"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add the colours"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "caption": "The new branch starts where the stash was made, and holds its changes, not committed.",
      "command": "git stash branch search",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Make the title louder"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Say hello on the home page"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add the scores"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add the colours"
        }
      ],
      "branches": {
        "main": "c3",
        "search": "c2"
      },
      "head": "search"
    }
  ]
}
```

Try it in the playground. In its practice repository, a stash changed the home page's
title, and Diego made the same title louder on `main` since. `git stash pop` there
stops on a conflict in `home.html` (and keeps the stash). `git stash branch search`
instead answers:

```playground
old-stash
```

```text
Switched to a new branch 'search'
On branch search
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   home.html

no changes added to commit (use "git add" and/or "git commit -a")
```

The last line, `Dropped refs/stash@{0}` and an id, says the stash left the pile.

Then commit the changes there, like any work on a branch. Later the branch is merged or
rebased like any other, and if there is a conflict, you solve it then, calmly.

With several stashes, name the one you want: `git stash branch search stash@{1}`.

---

## Mission: The Menu Gets a Branch

Turn your stashed menu into a branch called `menu`, and commit it there.

**Expected result**

A branch `menu`, starting at `Add a footer`, with one new commit holding the menu in
`index.html` and `style.css`; `main` is unchanged and the stash pile is empty.
