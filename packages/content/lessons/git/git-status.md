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

A file that is the same as in the last commit isn't listed at all. So what does
`git status` say when nothing changed? Try it in the practice repository, where nobody
has touched a file since the last commit:

```playground
clean
```

```bash
git status
```

```text
On branch main
nothing to commit, working tree clean
```

Let's read it:

- `On branch main` says which line of history you are on. Git calls a line of history a
  **branch**, and `main` is the name of the first one. You'll make your own branches
  later in the course;
- "working tree" is Git's name for your work folder, with your files as they are right
  now. "Clean" means it is exactly the same as the last commit.

### When something changed

In this second practice repository, someone changed the colours in `colours.css` and
made a new page, `contact.html`. Run `git status` here too:

```playground
changed
```

```text
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   colours.css

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	contact.html

no changes added to commit (use "git add" and/or "git commit -a")
```

Now Git lists the files under headings:

- under "Changes not staged for commit" are the modified files, each with `modified:`
  in front of its name. `colours.css` was in the last commit and is different now;
- under "Untracked files" are the new ones. `contact.html` was never in a commit.

Git also prints hints in brackets, with commands you could run next. You can ignore
them for now: you'll learn each of those commands in its own lesson.

Now look at the list of files above the terminal. Find the two files there: `colours.css` is "modified, not staged" and `contact.html` is
"untracked". The other files say "committed": they are the same as in the last commit.

The list is here only to help you while you learn. On your own computer you won't have
it, and you will ask `git status`. So run the command first, then use the list to check
that you read the answer right.

`git status` only looks. It never changes anything, so you can run it as often as you
like. Most programmers run it before and after almost every other Git command, the way
you look at a map before you take the next turn.

---

## Mission: What Changed?

Before you change anything in `cyberstars`, ask Git what is different from the
last commit.

**Expected result**

Git lists one file that was changed and one new file it does not look after yet.
