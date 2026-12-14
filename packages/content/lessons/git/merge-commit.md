```message
Oliver: My gold colour for the top three is on leaderboard-colors. Sofia added a lesson on main in the meantime. Can you merge my branch into main?
```

Now the harder case. When **both** branches got new commits since they split, Git can't
just slide a label forward. Instead, it makes a **merge commit**: a commit with **two
parents**, the newest commit of each branch. It holds the work of both sides, like a
river where two streams flow together.

```repo
{
  "steps": [
    {
      "caption": "main and kim-score split at Add a lesson about loops, and each got a commit since.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add kim to the scores"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c3",
        "kim-score": "c2"
      },
      "head": "main"
    },
    {
      "caption": "The merge commit has two parents and holds both changes. main moves up to it.",
      "command": "git merge kim-score",
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3",
            "c2"
          ],
          "subject": "Merge branch 'kim-score'"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add kim to the scores"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c4",
        "kim-score": "c2"
      },
      "head": "main"
    }
  ]
}
```

How does Git do it? It finds the commit where the branches split, looks at what each
side changed since then, and puts both sets of changes together. When they changed
different files, or different parts of the same file, that just works.

Try it in the playground. In its practice repository, Diego added kim to the scores on
a branch, `kim-score`, while Oliver added a lesson on `main`. On `main`, run
`git merge kim-score`:

```playground
two-sides
```

```text
Merge made by the 'ort' strategy.
 scores.txt | 1 +
 1 file changed, 1 insertion(+)
```

"ort" is the name of the way Git puts the changes together; you can ignore it.
`git log --oneline --graph -4` then draws the two lines joining in the new commit.

Git writes the merge commit's message itself: `Merge branch 'leaderboard-colors'`. It
would let you change it in a text editor. This terminal has none, so it keeps its own.

```guess
{
  "command": "git merge leaderboard-colors",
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
          "subject": "Colour the top three"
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
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c3",
        "leaderboard-colors": "c3"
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
          "subject": "Merge branch 'leaderboard-colors'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Colour the top three"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c2",
        "leaderboard-colors": "c4"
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
          "subject": "Merge branch 'leaderboard-colors'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Colour the top three"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c4",
        "leaderboard-colors": "c3"
      },
      "head": "main"
    }
  ]
}
```

---

## Mission: Gold for the Top Three

Merge Oliver's `leaderboard-colors` into `main`.

**Expected result**

The newest commit on `main` is a merge commit, with Sofia's lesson and Oliver's
colour as its two parents.
