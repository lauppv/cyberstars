```message
Oliver: Review of your quiz branch: the page's title says "Daliy Quiz". Please fix it in the commit that added the page, not in a fourth commit. I want three clean commits.
```

`git commit --amend` fixes only the **last** commit. To fix an older one, you do it in
two steps: first make a small commit that says which commit it fixes, then let a rebase
melt it into that commit.

Step one, the fix, marked with **--fixup** and the commit it belongs to:

```bash
git commit -a --fixup=HEAD~2
```

Git writes the message for you: `fixup! Add the quiz page`, so everyone can see what it
is for.

Step two, a rebase with **-i** and **--autosquash**:

```bash
git rebase -i --autosquash main
```

`main` is where your branch starts: the rebase makes again every commit after it. `-i`
means "interactive": normally Git first shows you a list of those commits, one a line,
and lets you change it by hand before it starts. Here is what that list looks like:

```text
pick 1a2b3c4 Add the quiz page
fixup 9f8e7d6 fixup! Add the quiz page
pick 5d6e7f8 Add the quiz script
pick 0a1b2c3 Link the quiz from the home page
```

Each line is a commit and what to do with it: `pick` means "keep it", and `fixup` means
"melt it into the commit above". `--autosquash` prepared the list for you: it moved the
`fixup!` commit right under its target and marked it `fixup`. On your own computer the
list opens in a text editor, and you save it and close the editor. This terminal has no
editor, so Git uses the list just as it prepared it, which is already right.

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

It rewrites history, so use it only on commits nobody else has, or with
`--force-with-lease` on a branch that is yours alone.

---

## Mission: Fix It Where It Belongs

Fix `Daliy` to `Daily` in `quiz/index.html` inside the commit `Add the quiz page`, so the
branch still has its three commits.

**Expected result**

`quiz` has three commits on top of `main`, the same messages in the same order, and the
first already has `Daily Quiz`.
