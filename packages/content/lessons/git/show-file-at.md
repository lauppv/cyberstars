```message
Maya: Before I wrote "for free" on the home page, what did it say exactly? I'd like the whole old file, not a diff.
```

`git show` can also print a **file as it was** in a commit. Put the commit, a colon and
the path:

```bash
git show HEAD~2:style.css
```

The path starts at the repository's top folder, whatever folder you are in. Nothing
changes in your folder: Git only prints the old version. To save it, send it to a
file:

```bash
git show HEAD~2:style.css > old-style.css
```

To find the commit to use, `git log` with the file's path helps: the commit before the
one that changed it still has the old version. And `<commit>~1:` reads the commit
before any commit you name.

---

## Mission: The Home Page Before "For Free"

Print the whole `index.html` as it was just before Maya's commit `Say that it is free`.

**Expected result**

The old `index.html`, whose text says `Learn to code in your browser.`
