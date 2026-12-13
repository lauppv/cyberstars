```message
Maya: Morning! Camille left you her draft of the about page, and she was playing with the colours in style.css. Before you touch anything, have a look at what Git sees.
```

Git watches every file in the repository. At any moment it can tell you what is
different from the last commit. You ask with **git status**.

There are three kinds of files it talks about:

- **untracked**: a new file Git has never saved. Git sees it but does not look
  after it yet;
- **modified**: a file Git already saves, changed since the last commit;
- **staged**: a change you picked for the next commit. You learn this one in the
  next lesson.

A file that is the same as in the last commit is not listed at all. When nothing
changed, `git status` says so:

```bash
git status
```

```text
On branch main
nothing to commit, working tree clean
```

"Working tree" is the folder you work in, with your files as they are right now.
Clean means it is the same as the last commit.

### Reading the answer

When something changed, Git lists it under a heading. A changed file is under
"Changes not staged for commit", with `modified:` in front of its name. A new file
is under "Untracked files". Git also prints a hint in brackets for each heading,
with the commands you could use next. You can ignore those for now.

`git status` only looks. It never changes a file, so run it as often as you like.
Most developers run it before and after almost every other Git command.

---

## Mission: What Changed?

Before you change anything in `cyberstars`, ask Git what is different from the
last commit.

**Expected result**

Git lists one file that was changed and one new file it does not look after yet.
