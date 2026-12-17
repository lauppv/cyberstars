```message
Maya: Diego wrote file2 in invisible ink, nobody can read it! The commit is already on the server and everyone has it. Please undo it, but don't touch the history.
```

Some commits are already shared: the whole team has them, and other work sits on top of
them. If you deleted such a commit from your history, yours would no longer match
everyone else's. For those, Git has **git revert**.

`git revert` makes a **new** commit that does the opposite of the one you name: what it
added is removed, and what it removed comes back. Like writing "Correction: ..." in a
diary instead of tearing out the page.

```bash
git revert 7093d0b
```

The old commit stays in the history, and the new one undoes it. Everyone can see what
happened and why. Nothing is rewritten.

Git writes the new commit's message for you: `Revert "..."`, with the old message
inside the quotes. Normally it would open a text editor so you could change it. This
terminal has no editor, so add `--no-edit`, which means "keep Git's message as it is".

Try it in the playground. In its practice repository, `7093d0b Fix note3` added
`on Monday` to `note3`. Undo it with `git revert --no-edit 7093d0b`, then look:

```playground
history
```

`git log --oneline -3` now starts with `Revert "Fix note3"`, a new commit
on top, and `cat note3` shows `water the plants` again. `7093d0b` is still in the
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
          "subject": "Add file4"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file2"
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
          "subject": "Revert \"Change file2 to invisible ink\""
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2 to invisible ink"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file2"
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
          "subject": "Revert \"Change file2 to invisible ink\""
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2 to invisible ink"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file2"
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

## Mission: Undo the Invisible Ink

Undo Diego's commit with a new commit. Every commit already in the history must stay
where it is.

**Expected result**

The newest commit is `Revert "Change file2 to invisible ink"`, and the commit before it is
still Sofia's.
