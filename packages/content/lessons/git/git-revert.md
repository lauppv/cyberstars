```message
Maya: Diego's new title colour is the same as the background, nobody can read the title! The commit is already on the server and everyone has it. Please undo it, but don't touch the history.
```

Some commits are already shared: the team has them, and other work sits on top of
them. Deleting such a commit would leave everyone's history different from yours.
For those, Git has **git revert**.

`git revert` makes a **new** commit that does the opposite of the one you name: what
it added is removed, what it removed comes back.

```bash
git revert 4f1c2d9
```

The old commit stays in the history, and the new one undoes it. Everyone can see
what happened and why. Nothing is rewritten.

Git writes the message for you: `Revert "..."` with the old message. It would open
an editor to let you change it, so in this terminal add `--no-edit` to keep Git's
message as it is.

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

`HEAD~1` works here because Diego's commit is the one before the last. Any id works
too.

---

## Mission: Undo the Colour

Undo Diego's commit with a new commit. Every commit already in the history must stay
where it is.

**Expected result**

The newest commit is `Revert "Change the title colour"`, and the commit before it is
still Sofia's.
