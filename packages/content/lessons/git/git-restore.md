```message
Camille: Oops. I tried a pink theme in your folder and forgot to undo it. Every pink change has to go! Keep your link, though, that one is good.
```

Everyone breaks things, even the best programmers. The good news: with Git, almost
every mistake can be undone. This whole part of the course is about undoing.

Let's start with the simplest case. You changed a file, you haven't staged it, and now
you want it back as it was in the last commit. **git restore** does that:

```bash
git restore note1
```

The file goes back to the version of the last commit, as if you had never touched it.
Your other files stay as they are.

Try it in the playground. In its practice repository someone wrote pink paint in
`note1` and changed the line of `note2`. `git status --short` lists both, with an `M`
for "modified". Restore only `note1`, then ask again:

```playground
pink
```

```text
 M note2
```

`note1` is back to `buy milk and bread`, and the change to `note2` is still there.

Careful: the changes you throw away were never saved in a commit, so Git can't bring
them back. It is like closing a document without saving. If you are not sure what you
would lose, run `git diff` first and look.

### More than one file

`git restore` takes several names, and `.` for every file in the folder:

```bash
git restore note1 note2
git restore .
```

`git restore .` is a big broom: it sweeps away every change. Here it would also take
away your good link in `file1`, so name the file instead.

In older guides you'll also see `git checkout -- note1`. It does the same thing, but
`git restore` is the command made for it, so it is easier to remember.

---

## Mission: No More Pink

Throw away every pink change in your folder. Your own change, the link, must stay.

**Expected result**

`git status` lists only your file with the link as changed.
