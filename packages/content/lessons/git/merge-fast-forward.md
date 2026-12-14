```message
Sofia: My typo fix is on fix-typo, and Maya said it's good. Can you bring it into main?
```

When the work on a branch is done, you bring it into another branch with **git merge**.
To merge means to join two things into one. First switch to the branch that receives
the work, then merge the other branch into it:

```bash
git switch main
git merge search
```

Here is the easy case. If `main` hasn't moved since the branch started, there is
nothing to join: the branch is simply `main` plus a few commits on top. So Git just
moves the `main` label forward, up to the branch's newest commit. This is called a
**fast-forward**, like the button that skips ahead in a video. Try it in the
playground: in its practice repository, Sofia's `search` branch is one commit ahead of
`main`, and you are on `main`. Run `git merge search`:

```playground
search-ready
```

```text
Updating 017afad..2266b82
Fast-forward
 home.html | 1 +
 1 file changed, 1 insertion(+)
```

`Updating 017afad..2266b82` says that `main` moved from the first commit to the second.

```guess
{
  "command": "git merge fix-typo",
  "answer": 0,
  "why": "main had not moved since fix-typo started, so Git only slides main up to the newest commit. No new commit is made.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix a typo in the footer"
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
        "fix-typo": "c2"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1",
            "c2"
          ],
          "subject": "Merge branch 'fix-typo'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix a typo in the footer"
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
        "fix-typo": "c2"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix a typo in the footer"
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
        "main": "c1",
        "fix-typo": "c2"
      },
      "head": "fix-typo"
    }
  ]
}
```

After the merge, both labels sit on the same commit. The branch is still there until
you delete it.

---

## Mission: Bring In the Fix

Bring Sofia's `fix-typo` into `main`.

**Expected result**

`main` is on Sofia's commit, and no merge commit was made.
