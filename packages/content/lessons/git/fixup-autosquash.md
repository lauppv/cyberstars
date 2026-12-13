```message
Oliver: Review of your quiz branch: the page's title says "Daliy Quiz". Please fix it in the commit that added the page, not in a fourth commit. I want three clean commits.
```

`git commit --amend` fixes the **last** commit. To fix an older one, make a small commit
that says which commit it fixes, then let a rebase fold it in.

First, the fix, marked with **--fixup** and the commit it belongs to:

```bash
git commit -a --fixup=HEAD~2
```

Git writes its message for you: `fixup! Add the quiz page`. Then an interactive rebase
with **--autosquash** moves each `fixup!` commit right after its target and melts them
together:

```bash
git rebase -i --autosquash main
```

`-i` opens the list of the commits in an editor, for you to change by hand. This terminal
has no editor, so Git keeps the list as it wrote it, and it is already right. On your own
computer, save the list and close the editor. `main` is where your branch starts: the
rebase rewrites the commits after it.

```repo
{
  "steps": [
    {
      "caption": "A fixup commit on top, aimed at Add the quiz page.",
      "command": "git commit -a --fixup=HEAD~2",
      "commits": [
        {
          "id": "f1",
          "parents": [
            "q3"
          ],
          "subject": "fixup! Add the quiz page"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "Link the quiz"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "Add the quiz script"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "Add the quiz page"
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
        "quiz": "f1",
        "main": "c1"
      },
      "head": "quiz"
    },
    {
      "caption": "Three commits again, the fix inside the first. All three have new ids.",
      "command": "git rebase -i --autosquash main",
      "commits": [
        {
          "id": "q6",
          "parents": [
            "q5"
          ],
          "subject": "Link the quiz"
        },
        {
          "id": "q5",
          "parents": [
            "q4"
          ],
          "subject": "Add the quiz script"
        },
        {
          "id": "q4",
          "parents": [
            "c1"
          ],
          "subject": "Add the quiz page"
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
        "quiz": "q6",
        "main": "c1"
      },
      "head": "quiz"
    }
  ]
}
```

It rewrites history, so only on commits nobody else has, or with `--force-with-lease`
on a branch that is yours alone.

---

## Mission: Fix It Where It Belongs

Fix `Daliy` to `Daily` in `quiz/index.html` inside the commit `Add the quiz page`, so the
branch still has its three commits.

**Expected result**

`quiz` has three commits on top of `main`, the same messages in the same order, and the
first already has `Daily Quiz`.
