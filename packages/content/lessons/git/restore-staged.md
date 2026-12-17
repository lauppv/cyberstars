```message
Maya: You've staged three files. One of them is your private notes, right? They don't belong in the project. Commit the rest, and keep your notes on your computer.
```

`git add .` is quick, and sometimes it puts a file in the box that you didn't want
there. No problem: before the commit, you can take it back out of the staging area.

```bash
git restore --staged note4
```

The file leaves the staging area, and that's all. Its changes stay in your folder,
exactly as they were: nothing is lost. A new file goes back to being untracked.

Try it in the playground. In its practice repository, `git add .` staged a change to
`note1` and someone's new `note4`. Take `note4` out, then run `git status`:

```playground
todo-staged
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   note1

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	note4
```

`note1` is still staged, and `note4` is back under "Untracked files", with its
text unchanged.

```places
{
  "steps": [
    {
      "caption": "git add . staged both files.",
      "folder": [],
      "staged": [
        "note1",
        "note4"
      ],
      "history": [
        "Change note2"
      ]
    },
    {
      "caption": "note4 leaves the staging area and is back in the folder only. note1 stays staged.",
      "command": "git restore --staged note4",
      "folder": [
        "note4"
      ],
      "staged": [
        "note1"
      ],
      "history": [
        "Change note2"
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

Commit what you staged, with a message of your own, but not your private notes. The notes must stay in your folder.

**Expected result**

Your new commit has the two project files; the notes are still in your folder, untracked.
