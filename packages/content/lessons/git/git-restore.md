```message
Camille: Oops. I tried a pink background in style.css and now the whole site is pink. Can you put the file back as it was? Keep your link in index.html, that one is good.
```

Everyone breaks things, even the best programmers. The good news: with Git, almost
every mistake can be undone. This whole part of the course is about undoing.

Let's start with the simplest case. You changed a file, you haven't staged it, and now
you want it back as it was in the last commit. **git restore** does that:

```bash
git restore colours.css
```

The file goes back to the version of the last commit, as if you had never touched it.
Your other files stay as they are.

Try it in the playground. In its practice repository someone tried pink in
`colours.css` and changed a line of `home.html`. `git status --short` lists both, with
an `M` for "modified". Restore only `colours.css`, then ask again:

```playground
pink
```

```text
 M home.html
```

`colours.css` is back to its orange heading, and the change to `home.html` is still
there.

Careful: the changes you throw away were never saved in a commit, so Git can't bring
them back. It is like closing a document without saving. If you are not sure what you
would lose, run `git diff` first and look.

### More than one file

`git restore` takes several names, and `.` for every file in the folder:

```bash
git restore colours.css home.html
git restore .
```

`git restore .` is a big broom: it sweeps away every change. Here it would also take
away your good link in `index.html`, so name the file instead.

In older guides you'll also see `git checkout -- colours.css`. It does the same thing, but
`git restore` is the command made for it, so it is easier to remember.

---

## Mission: Not Pink

Put `style.css` back as it was in the last commit. Your link in `index.html` must
stay.

**Expected result**

`git status` lists only `index.html` as changed.
