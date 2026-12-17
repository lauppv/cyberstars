```message
Oliver: My file5 is on add-file5. Sofia added file4 on main in the meantime. Can you merge my branch into main?
```

Now the harder case. When **both** branches got new commits since they split, Git can't
just slide a label forward. Instead, it makes a **merge commit**: a commit with **two
parents**, the newest commit of each branch. It holds the work of both sides, like a
river where two streams flow together.

```repo
{
  "steps": [
    {
      "caption": "main and add-note4 split at Change note2, and each got a commit since.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add note5"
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
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "c3",
        "add-note4": "c2"
      },
      "head": "main"
    },
    {
      "caption": "The merge commit has two parents and holds both changes. main moves up to it.",
      "command": "git merge add-note4",
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3",
            "c2"
          ],
          "subject": "Merge branch 'add-note4'"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add note5"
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
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "c4",
        "add-note4": "c2"
      },
      "head": "main"
    }
  ]
}
```

How does Git do it? It finds the commit where the branches split, looks at what each
side changed since then, and puts both sets of changes together. When they changed
different files, or different parts of the same file, that just works.

Try it in the playground. In its practice repository, Diego added `note4` on a branch,
`add-note4`, while Oliver added `note5` on `main`. On `main`, run
`git merge add-note4`:

```playground
two-sides
```

```text
Merge made by the 'ort' strategy.
 note4 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 note4
```

"ort" is the name of the way Git puts the changes together; you can ignore it.
`git log --oneline --graph -4` then draws the two lines joining in the new commit.

Git writes the merge commit's message itself: `Merge branch 'add-file5'`. It
would let you change it in a text editor. This terminal has none, so it keeps its own.

```guess
{
  "command": "git merge add-file5",
  "answer": 2,
  "why": "Both sides moved, so Git makes a new commit with two parents. The branch being merged does not move.",
  "choices": [
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add file5"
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
          "subject": "Change file2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c3",
        "add-file5": "c3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c2",
            "c3"
          ],
          "subject": "Merge branch 'add-file5'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add file5"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c2",
        "add-file5": "c4"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c2",
            "c3"
          ],
          "subject": "Merge branch 'add-file5'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add file5"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c4",
        "add-file5": "c3"
      },
      "head": "main"
    }
  ]
}
```

---

## Mission: file5 Joins main

Merge Oliver's `add-file5` into `main`.

**Expected result**

The newest commit on `main` is a merge commit, with Sofia's `Add file4` and
Oliver's `Add file5` as its two parents.
