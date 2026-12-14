```message
Lukas: For the release notes I need the site's very first motto, from the README of Maya's first commit. She changed it since. Can you look it up?
```

`git switch` takes you to a branch. It can also take you to any single commit, so you
can see the project exactly as it was back then. Give it the commit with `--detach`:

```bash
git switch --detach b07ca94
```

Your folder now holds the files of that commit. You can read them, run them, look
around, like a visit to a museum of your own project. (The older command
`git checkout b07ca94` does the same.)

Try it in the playground. `b07ca94` is the first commit of its practice repository:

```playground
history
```

```text
HEAD is now at b07ca94 Start the practice site
```

There, `cat README.md` shows the README's first words, `A place to try Git.`, without
the line about Lukas that came later.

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

Git tells you that you are in "detached HEAD" state. It sounds scary, but it only means
that HEAD is on a commit, not on a branch. In the panel, the label turns yellow and
says just `HEAD`, without the arrow to a branch. Point at it and it tells you the same.

Why does it matter? If you made a commit now, no branch would move up to it. Once you
left, it would be hard to find again. So look, but don't commit here.

To come back, switch to your branch:

```bash
git switch main
```

Your files are back to the newest version, and `HEAD →` is on `main` again.

---

## Mission: The First Motto

Visit the very first commit of `cyberstars`, read `README.md` there, then come back
to `main`.

**Expected result**

You saw the first motto in the terminal, and HEAD is back on `main`.
