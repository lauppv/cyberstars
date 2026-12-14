```message
Maya: Diego's new title colour is the same as the background, nobody can read the title! The commit is already on the server and everyone has it. Please undo it, but don't touch the history.
```

Some commits are already shared: the whole team has them, and other work sits on top of
them. If you deleted such a commit from your history, yours would no longer match
everyone else's. For those, Git has **git revert**.

`git revert` makes a **new** commit that does the opposite of the one you name: what it
added is removed, and what it removed comes back. Like writing "Correction: ..." in a
diary instead of tearing out the page.

```bash
git revert 670c6ab
```

The old commit stays in the history, and the new one undoes it. Everyone can see what
happened and why. Nothing is rewritten.

Git writes the new commit's message for you: `Revert "..."`, with the old message
inside the quotes. Normally it would open a text editor so you could change it. This
terminal has no editor, so add `--no-edit`, which means "keep Git's message as it is".

Try it in the playground. In its practice repository, `670c6ab Fix the heading colour`
made the heading teal. Undo it with `git revert --no-edit 670c6ab`, then look:

```playground
history
```

`git log --oneline -3` now starts with `Revert "Fix the heading colour"`, a new commit
on top, and `cat colours.css` shows the heading orange again. `670c6ab` is still in the
history, a few lines down.

```guess
{
  "command": "git revert --no-edit HEAD~1",
  "answer": 1,
  "why": "A revert never removes a commit. It adds a new one on top that undoes the change, so the history only grows.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c0"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add a footer"
        }
      ],
      "branches": {
        "main": "c2"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Revert \"Change the title colour\""
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change the title colour"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add a footer"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Revert \"Change the title colour\""
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change the title colour"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add a footer"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    }
  ]
}
```

You can name the commit to revert by its id, or by counting back: if it is the one
before the newest, `HEAD~1` is enough.

---

## Mission: Undo the Colour

Undo Diego's commit with a new commit. Every commit already in the history must stay
where it is.

**Expected result**

The newest commit is `Revert "Change the title colour"`, and the commit before it is
still Sofia's.
