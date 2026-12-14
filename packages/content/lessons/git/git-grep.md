```message
Diego: I want to rename the dark class to night. Which files use dark at all?
```

**git grep** searches for a text in the files Git tracks. It is like `grep -r` from the
Linux course, but faster, and it never wanders into `.git` or into files Git ignores.

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git grep -n Practice
```

```text
README.md:1:# Practice
home.html:4:  <title>Practice</title>
home.html:7:  <h1>Practice</h1>
```

Each line gives the file, the line number and the line itself. `-n` adds the line
numbers, `-l` lists only the names of the files, and `-i` ignores capital letters. It
searches your files as they are now, whether they are in a commit or not.

It can search an older commit too: give the commit after the text.

```bash
git grep -n orange HEAD~5
```

```text
HEAD~5:colours.css:2:  color: orange;
```

Today the heading is teal, so `git grep orange` alone finds nothing. Five commits back,
it was still orange.

---

## Mission: Where Is dark?

List the names of the files Git tracks that contain `dark`, and only their names.

**Expected result**

The files that use `dark`, one a line.
