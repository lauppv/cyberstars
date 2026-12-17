```message
Diego: You changed file1 and file2 for the links, right? Commit both together. And leave file5 alone, that's just your notes.
```

Sometimes every change you made belongs in the next commit. Typing `git add` for each
file is then a lot of work. **git commit -a** does both steps at once: it stages every
change to the files Git already tracks, and commits them. The `a` is for "all".

```bash
git commit -a -m "Change two notes"
```

Two short options can be joined into one: `-a -m` becomes `-am`.

```bash
git commit -am "Change two notes"
```

Here is what it does, in a practice repository where two tracked files changed and a
new file, `note4`, holds someone's notes:

```places
{
  "steps": [
    {
      "caption": "Two tracked files changed, and note4 is new.",
      "folder": [
        "note1",
        "note2",
        "note4"
      ],
      "staged": [],
      "history": [
        "Change note2"
      ]
    },
    {
      "caption": "-a takes the changes to tracked files only. The new file stays where it is.",
      "command": "git commit -am \"Change two notes\"",
      "folder": [
        "note4"
      ],
      "staged": [],
      "history": [
        "Change two notes",
        "Change note2"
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
[main 785e0d9] Change two notes
 2 files changed, 2 insertions(+), 2 deletions(-)
```

Both changed files went into the commit, and the last `git status` still lists
`note4` under "Untracked files". Your id is a different one, since your commit was
made at another moment.

Two things to keep in mind:

- `-a` never takes a **new** file. Git doesn't track it yet, so a new file always needs
  its own `git add` first. That is handy when the new file is only notes;
- `-a` takes **every** change to the files Git tracks, also the ones you forgot about.
  Run `git status` first, so nothing goes in by accident.

---

## Mission: Both at Once

Commit your changes to `file1` and `file2` in one commit, in one command, without
`git add`. `file5` must stay out of Git.

**Expected result**

The newest commit holds `file1` and `file2`, and `file5` is still a file
Git doesn't track.
