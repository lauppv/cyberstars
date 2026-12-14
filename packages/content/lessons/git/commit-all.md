```message
Diego: You changed index.html and style.css for the footer links, right? Commit both together. And leave notes.txt alone, that's just your notes.
```

Sometimes every change you made belongs in the next commit. Typing `git add` for each
file is then a lot of work. **git commit -a** does both steps at once: it stages every
change to the files Git already tracks, and commits them. The `a` is for "all".

```bash
git commit -a -m "Make the home page green"
```

Two short options can be joined into one: `-a -m` becomes `-am`.

```bash
git commit -am "Make the home page green"
```

Here is what it does, in a practice repository where two tracked files changed and a
new file, `todo.txt`, holds someone's notes:

```places
{
  "steps": [
    {
      "caption": "Two tracked files changed, and todo.txt is new.",
      "folder": [
        "colours.css",
        "home.html",
        "todo.txt"
      ],
      "staged": [],
      "history": [
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "-a takes the changes to tracked files only. The new file stays where it is.",
      "command": "git commit -am \"Make the home page green\"",
      "folder": [
        "todo.txt"
      ],
      "staged": [],
      "history": [
        "Make the home page green",
        "Add a lesson about loops"
      ]
    }
  ]
}
```

Try it in the playground, on that practice repository. Run `git status` first, then
the commit, then `git status` again:

```playground
two-and-new
```

```text
[main 236b33b] Make the home page green
 2 files changed, 2 insertions(+), 2 deletions(-)
```

Both changed files went into the commit, and the last `git status` still lists
`todo.txt` under "Untracked files". Your id is a different one, since your commit was
made at another moment.

Two things to keep in mind:

- `-a` never takes a **new** file. Git doesn't track it yet, so a new file always needs
  its own `git add` first. That is handy when the new file is only notes;
- `-a` takes **every** change to the files Git tracks, also the ones you forgot about.
  Run `git status` first, so nothing goes in by accident.

---

## Mission: Both at Once

Commit your changes to `index.html` and `style.css` in one commit, in one command,
without `git add`. `notes.txt` must stay out of Git.

**Expected result**

The newest commit holds `index.html` and `style.css`, and `notes.txt` is still a file
Git doesn't track.
