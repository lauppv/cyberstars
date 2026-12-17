```message
Lukas: For the release notes I need the exact first words of file3, from when Oliver first made it. People have changed it since. Can you look it up?
```

`git switch` takes you to a branch. It can also take you to any single commit, so you
can see the project exactly as it was back then. Give it the commit with `--detach`:

```bash
git switch --detach 8a1abf7
```

Your folder now holds the files of that commit. You can read them, run them, look
around, like a visit to a museum of your own project. (The older command
`git checkout 8a1abf7` does the same.)

Try it in the playground. `8a1abf7` is the first commit of its practice repository:

```playground
history
```

```text
HEAD is now at 8a1abf7 Add note1
```

There, `ls` shows only `note1`, since the other notes came later, and `cat note1` shows
its first line, `buy milk`.

```guess
{
  "command": "git switch --detach HEAD~2",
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
          "subject": "Change file2"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file3"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file1"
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
          "subject": "Change file1"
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
          "subject": "Change file2"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file3"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file1"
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

Git tells you that you are in "detached HEAD" state. It sounds scary, but it only means
that HEAD is on a commit, not on a branch. `git status` says it too, in place of the
branch's name: `HEAD detached at 8a1abf7`.

Why does it matter? If you made a commit now, no branch would move up to it. Once you
left, it would be hard to find again. So look, but don't commit here.

To come back, switch to your branch:

```bash
git switch main
```

Your files are back to the newest version, and `git status` says `On branch main` again.

---

## Mission: The First file3

Visit the commit where Oliver made `file3`, read `file3` there, then come back to `main`.

**Expected result**

You saw `file3`'s first words in the terminal, and HEAD is back on `main`.
