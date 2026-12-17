```message
Camille: Your wip commits mix file4 with file1. Can you redo them? I'd like the finished file4 in one commit of its own, with a real message. file1 isn't ready yet: keep its change out of the history, in your folder.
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
and "more wip", which changed `note1` and `note2`. `git reset HEAD~2` answers
with what it left in your files:

```playground
wip
```

```text
Unstaged changes after reset:
M	note1
M	note2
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
        "Change note2"
      ]
    },
    {
      "caption": "Their changes are back in the folder, nothing staged. You choose again what goes in.",
      "command": "git reset HEAD~2",
      "folder": [
        "note1",
        "note2"
      ],
      "staged": [],
      "history": [
        "Change note2"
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

## Mission: Redo the wip Commits

Replace all your `wip` commits with one commit that holds only the finished `file4`. Keep the change to `file1` in your folder, not committed and not staged.

**Expected result**

One new commit on top of the team's, holding only `file4`; `file1` still has your change, not staged.
