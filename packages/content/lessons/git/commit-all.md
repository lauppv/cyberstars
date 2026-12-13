```message
Diego: You changed index.html and style.css for the footer links, right? Commit both together. And leave notes.txt alone, that's just your notes.
```

When every change you made to the files Git already tracks belongs in the next
commit, `git add` for each file is a lot of typing. **git commit -a** stages every
change to tracked files and commits them, in one step:

```bash
git commit -a -m "Link the about and contact pages"
```

The two flags join up as `-am`:

```bash
git commit -am "Link the about and contact pages"
```

```places
{
  "steps": [
    {
      "caption": "Two tracked files changed, and notes.txt is new.",
      "folder": [
        "index.html",
        "style.css",
        "notes.txt"
      ],
      "staged": [],
      "history": [
        "Add the about page"
      ]
    },
    {
      "caption": "-a takes the changes to tracked files only. The new file stays where it is.",
      "command": "git commit -am \"Link the about and contact pages\"",
      "folder": [
        "notes.txt"
      ],
      "staged": [],
      "history": [
        "Link the about and contact pages",
        "Add the about page"
      ]
    }
  ]
}
```

Two things to keep in mind:

- `-a` never adds a **new** file. Git doesn't track it yet, so a new file always needs
  `git add` first. Here that is handy: your notes stay out.
- `-a` takes **every** change to tracked files. Run `git status` first, so nothing goes
  in by accident.

---

## Mission: Both at Once

Commit your changes to `index.html` and `style.css` in one commit, in one command,
without `git add`. `notes.txt` must stay out of Git.

**Expected result**

The newest commit holds `index.html` and `style.css`, and `notes.txt` is still a file
Git doesn't track.
