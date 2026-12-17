```message
Sofia: Thanks for reviewing my fix! Maya says it's good. Can you bring the branch you're on into main? My other branch is just an experiment, leave it.
```

When the work on a branch is done, you bring it into another branch with **git merge**.
To merge means to join two things into one. First switch to the branch that receives
the work, then merge the other branch into it:

```bash
git switch main
git merge add-note4
```

Here is the easy case. If `main` hasn't moved since the branch started, there is
nothing to join: the branch is simply `main` plus a few commits on top. So Git just
moves the `main` label forward, up to the branch's newest commit. This is called a
**fast-forward**, like the button that skips ahead in a video. Try it in the
playground: in its practice repository, Sofia's `add-note4` branch is one commit ahead of
`main`, and you are on `main`. Run `git merge add-note4`:

```playground
search-ready
```

```text
Updating 2580377..38ebfd2
Fast-forward
 note4 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 note4
```

`Updating 2580377..38ebfd2` says that `main` moved from the first commit to the second.

```guess
{
  "command": "git merge fix-file3",
  "answer": 0,
  "why": "main had not moved since fix-file3 started, so Git only slides main up to the newest commit. No new commit is made.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix file3"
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
        "fix-file3": "c2"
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
          "subject": "Merge branch 'fix-file3'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix file3"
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
        "fix-file3": "c2"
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
          "subject": "Fix file3"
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
        "main": "c1",
        "fix-file3": "c2"
      },
      "head": "fix-file3"
    }
  ]
}
```

After the merge, both labels sit on the same commit. The branch is still there until
you delete it.

---

## Mission: Bring In the Fix

Bring the branch you are on into `main`. Sofia's experiment stays out.

**Expected result**

`main` is on Sofia's fix, no merge commit was made, and her experiment is not in `main`.
