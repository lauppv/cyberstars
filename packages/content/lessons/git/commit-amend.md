```message
Camille: Your last commit has a typo in its message, and it's missing a file, so the contact page has no style. It's not pushed yet, right? Then just fix that commit.
```

You made a commit, and right after you saw the mistake: a typo in the message, or a
file you forgot. When the commit is still only yours, you can redo it with
**git commit --amend**. To amend means to correct:

```bash
git add lessons/index.md
git commit --amend -m "Add a lesson about lists"
```

Git makes a new commit in place of the last one: everything that was in it, plus what
is staged now, with the new message. The old commit leaves the branch.

Try it in the playground. In its practice repository, your last commit is called "Add a
lesson about lsits", and `lessons/index.md` was left out of it. This is its
history before:

```bash
git log --oneline -2
```

```text
c064b68 Add a lesson about lsits
017afad Add a lesson about loops
```

Run the two commands from the top of the lesson. Git's answer starts with the new id and message, then counts both files:

```playground
forgot-file
```

```text
 2 files changed, 5 insertions(+)
 create mode 100644 lessons/index.md
 create mode 100644 lessons/lists.md
```

And the history after:

```bash
git log --oneline -2
```

```text
c7f6c77 Add a lesson about lists
017afad Add a lesson about loops
```

There is still one commit on top of `Add a lesson about loops`, not two. Its message is
right now, and its id is different: it is a new commit (yours gets an id of its own).

Without `-m`, Git keeps the old message. That is handy when only a file was missing.

Like `git reset`, amending rewrites history: the new commit has a new id, since the id
is calculated from what the commit holds. So amend only commits you haven't pushed.

---

## Mission: Fix the Last Commit

Fix your last commit: a message without the typo, and every file the contact page needs. It must stay one commit.

**Expected result**

`git log` shows one contact page commit right on top of `Add a footer`, with a correct message and both of the page's files.
