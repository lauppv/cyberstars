```message
Maya: Morning! Camille left you her draft of the about page, and she was playing with the colours in style.css. Before you touch anything, have a look at what Git sees.
```

Before you change anything, it's good to know where things stand. Git watches every
file in the repository, and at any moment it can tell you what is different from the
last commit. You ask with **git status**. "Status" means "how things are right now".

Git puts the files it talks about in three groups:

- **untracked**: a new file that Git has never saved. Git sees it, but it doesn't look
  after it yet. To track something means to follow it, so untracked means "not
  followed";
- **modified**: a file that is already in a commit and has changed since. Modified
  simply means changed;
- **staged**: a change you picked for the next commit. You'll learn this one in the
  next lesson.

A file that is the same as in the last commit isn't listed at all. When nothing
changed, `git status` says so:

```bash
git status
```

```text
On branch main
nothing to commit, working tree clean
```

Let's read it:

- `On branch main` says which line of history you are on. You know the `main` label
  from the panel. Git calls a line of history a **branch**. You'll make your own
  branches later in the course;
- "working tree" is Git's name for your work folder, with your files as they are right
  now. "Clean" means it is exactly the same as the last commit.

### When something changed

Then Git lists the files under headings:

- under "Changes not staged for commit" are the modified files, each with `modified:`
  in front of its name;
- under "Untracked files" are the new ones.

Git also prints hints in brackets, with commands you could run next. You can ignore
them for now: you'll learn each of those commands in its own lesson.

The panel shows the same thing, only shorter. Under Changed, a modified file has an `M`
in front of it, and an untracked file a `?`, because Git doesn't know it yet.

`git status` only looks. It never changes anything, so you can run it as often as you
like. Most programmers run it before and after almost every other Git command, the way
you look at a map before you take the next turn.

---

## Mission: What Changed?

Before you change anything in `cyberstars`, ask Git what is different from the
last commit.

**Expected result**

Git lists one file that was changed and one new file it does not look after yet.
