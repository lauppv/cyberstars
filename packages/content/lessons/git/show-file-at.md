```message
Maya: Before I wrote "for free" on the home page, what did it say exactly? I'd like the whole old file, not a diff.
```

Sometimes you don't want to see what changed, but a whole file as it was back then.
`git show` can do that too: write the commit, a colon `:` and the file's path.

```bash
git show HEAD~5:colours.css
```

Read it as "the file `colours.css`, as it was in the commit `HEAD~5`".

The path always starts at the repository's top folder, whatever folder you are in. And
nothing changes in your folder: Git only prints the old version on the screen. To keep
it, send it into a file with `>`, as in the Linux course:

```bash
git show HEAD~5:colours.css > old-colours.css
```

How do you find the right commit? `git log` with the file's path lists the commits that
changed it, and the commit **before** a change still has the old version. `~1` reads
the commit before any commit you name.

Try it in the playground. In its practice repository, `git log --oneline -- colours.css`
lists `670c6ab Fix the heading colour`, so the commit just before it still has the old
colour:

```playground
history
```

```bash
git show 670c6ab~1:colours.css
```

```text
h1 {
  color: orange;
}
```

`git show HEAD:colours.css` prints the file as it is now, with `teal`.

---

## Mission: The Home Page Before "For Free"

Print the whole `index.html` as it was just before Maya's commit `Say that it is free`.

**Expected result**

The old `index.html`, whose text says `Learn to code in your browser.`
