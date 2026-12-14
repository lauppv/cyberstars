```message
Camille: Your last two commits are called "wip" and "more wip", and they mix the menu's style with the menu itself. Can you redo them? I'd like the style in a commit of its own first. The menu in index.html isn't ready yet, keep it out for now.
```

You know one kind of `git reset`: `--soft` takes commits back and keeps their changes
staged, in the box. With no flag at all, Git uses another kind, **--mixed**. It also
takes the commits back, but it puts their changes in your files, **not staged**. The
box is empty, and you choose again from the start.

```bash
git reset HEAD~2
```

This takes back the two newest commits. `main` moves back two commits, and everything
they changed is waiting in your folder.

Try it in the playground. Its practice repository ends with two commits called "wip"
and "more wip", which changed `colours.css` and `home.html`. `git reset HEAD~2` answers
with what it left in your files:

```playground
wip
```

```text
Unstaged changes after reset:
M	colours.css
M	home.html
```

`M` is for modified. `git status` now lists both under "Changes not staged for
commit".

```places
{
  "steps": [
    {
      "caption": "Two messy commits on top.",
      "folder": [],
      "staged": [],
      "history": [
        "more wip",
        "wip",
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "Their changes are back in the folder, nothing staged. You choose again what goes in.",
      "command": "git reset HEAD~2",
      "folder": [
        "colours.css",
        "home.html"
      ],
      "staged": [],
      "history": [
        "Add a lesson about loops"
      ]
    }
  ]
}
```

| Command                   | The commits | Their changes             |
| ------------------------- | ----------- | ------------------------- |
| `git reset --soft HEAD~2` | taken back  | staged                    |
| `git reset HEAD~2`        | taken back  | in your files, not staged |

Use it when you want to cut the changes into commits in a different way. Like every
reset, only for commits nobody else has.

---

## Mission: Redo the Menu Commits

Take back your two `wip` commits, keeping their changes. Then commit only the change to
`style.css`, with a good message, and leave the change to `index.html` uncommitted and
unstaged.

**Expected result**

One new commit on top of the team's, holding only `style.css`; `index.html` still has
the menu, not staged.
