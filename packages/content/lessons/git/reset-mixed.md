```message
Camille: Your last two commits are called "wip" and "more wip", and they mix the menu's style with the menu itself. Can you redo them? I'd like the style in a commit of its own first. The menu in index.html isn't ready yet, keep it out for now.
```

You know two kinds of `git reset`: `--soft` takes commits back and keeps their changes
staged, `--hard` throws the changes away. The kind in between is the one Git uses when
you give no flag, **--mixed**: it takes the commits back and keeps their changes in
your files, but **not staged**.

```bash
git reset HEAD~2
```

```places
{
  "steps": [
    {
      "caption": "Two messy commits on top of the team's.",
      "folder": [],
      "staged": [],
      "history": [
        "more wip",
        "wip",
        "Add a footer"
      ]
    },
    {
      "caption": "Their changes are back in the folder, nothing staged. You choose again what goes in.",
      "command": "git reset HEAD~2",
      "folder": [
        "index.html",
        "style.css"
      ],
      "staged": [],
      "history": [
        "Add a footer"
      ]
    }
  ]
}
```

| Command                   | The commits | Their changes             |
| ------------------------- | ----------- | ------------------------- |
| `git reset --soft HEAD~2` | taken back  | staged                    |
| `git reset HEAD~2`        | taken back  | in your files, not staged |
| `git reset --hard HEAD~2` | taken back  | gone                      |

Use it when you want to cut the changes into commits again in another way. Like every
reset, only for commits nobody else has.

---

## Mission: Redo the Menu Commits

Take back your two `wip` commits, keeping their changes. Then commit only the change to
`style.css`, with a good message, and leave the change to `index.html` uncommitted and
unstaged.

**Expected result**

One new commit on top of the team's, holding only `style.css`; `index.html` still has
the menu, not staged.
