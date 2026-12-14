```message
Maya: I see notes.txt in your staging area. Those are your own notes, right? They don't belong in the project. Take them out of the commit, but don't delete them.
```

`git add .` is quick, and sometimes it puts a file in the box that you didn't want
there. No problem: before the commit, you can take it back out of the staging area.

```bash
git restore --staged todo.txt
```

The file leaves the staging area, and that's all. Its changes stay in your folder,
exactly as they were: nothing is lost. A new file goes back to being untracked.

Try it in the playground. In its practice repository, `git add .` staged a new colour
in `colours.css` and someone's `todo.txt`. Take `todo.txt` out, then run `git status`:

```playground
todo-staged
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   colours.css

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	todo.txt
```

`colours.css` is still staged, and `todo.txt` is back under "Untracked files", with its
text unchanged.

```places
{
  "steps": [
    {
      "caption": "git add . staged both files.",
      "folder": [],
      "staged": [
        "colours.css",
        "todo.txt"
      ],
      "history": [
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "todo.txt leaves the staging area and is back in the folder only. colours.css stays staged.",
      "command": "git restore --staged todo.txt",
      "folder": [
        "todo.txt"
      ],
      "staged": [
        "colours.css"
      ],
      "history": [
        "Add a lesson about loops"
      ]
    }
  ]
}
```

So there are two kinds of restore. The difference is what they change:

| Command                       | What it changes                                  |
| ----------------------------- | ------------------------------------------------ |
| `git restore <file>`          | the file in your folder, back to the last commit |
| `git restore --staged <file>` | only the staging area, the file stays as it is   |

You don't need to learn them by heart: `git status` shows both in its hints. Some
people use `git reset <file>` for the second one. It does the same.

---

## Mission: Your Notes Stay Yours

Take `notes.txt` out of the staging area. It must stay in the folder, and the change
in `index.html` must stay staged.

**Expected result**

Only `index.html` is under "Changes to be committed", and `notes.txt` is back under
"Untracked files".
