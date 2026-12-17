```message
Maya: Someone wrote file2 in invisible ink, nobody can read it! Everyone already has those commits, so please don't take any commit out of the history.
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
          "subject": "Add note4"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add note2"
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
          "subject": "Revert \"Change note2 to pink\""
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change note2 to pink"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add note2"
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
          "subject": "Revert \"Change note2 to pink\""
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change note2 to pink"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add note2"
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

## Mission: Readable Again

Make `file2` read as it did before the invisible ink. Leave every commit in the history,
and add on top.

**Expected result**

`file2` is readable again, every old commit is still in the history, and `git status` says
"nothing to commit, working tree clean".
