```message
Oliver: Review of your quiz branch: the page's title says "Daliy Quiz". Please fix it in the commit that added the page, not in a fourth commit. I want three clean commits.
```

`git commit --amend` fixes only the **last** commit. To fix an older one, you do it in
two steps: first make a small commit that says which commit it fixes, then let a rebase
melt it into that commit.

Try it in the playground. In its practice repository your branch `lists` has three
commits, and the first one wrote the lesson's title as "Lsits". The fix is already in
the file, not committed yet:

```playground
old-typo
```

Step one, the fix, marked with **--fixup** and the commit it belongs to, here two
before the newest:

```bash
git commit -a --fixup=HEAD~2
```

Git writes the message for you: `fixup! Add a lesson about lists`, so everyone can see what it
is for.

Step two, a rebase with **-i** and **--autosquash**:

```bash
git rebase -i --autosquash main
```

`main` is where your branch starts: the rebase makes again every commit after it. `-i`
means "interactive": normally Git first shows you a list of those commits, one a line,
and lets you change it by hand before it starts. Here is what that list looks like in the playground (your fixup commit's id is a
different one):

```text
pick 1831c7b Add a lesson about lists
fixup 60d9542 fixup! Add a lesson about lists
pick 66c2a44 Add an example list
pick 6be8f88 Link the lists lesson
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
      "caption": "A fixup commit on top, aimed at Add a lesson about lists.",
      "command": "git commit -a --fixup=HEAD~2",
      "commits": [
        {
          "id": "f1",
          "parents": [
            "q3"
          ],
          "subject": "fixup! Add a lesson about lists"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "Link the lists lesson"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "Add an example list"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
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
        "lists": "f1",
        "main": "c1"
      },
      "head": "lists"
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
          "subject": "Link the lists lesson"
        },
        {
          "id": "q5",
          "parents": [
            "q4"
          ],
          "subject": "Add an example list"
        },
        {
          "id": "q4",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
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
        "lists": "q6",
        "main": "c1"
      },
      "head": "lists"
    }
  ]
}
```

The rebase answers `Successfully rebased and updated refs/heads/lists.`, and
`git log --oneline -4` shows three commits on top of `main` again, with the title fixed
inside the first.

It rewrites history, so use it only on commits nobody else has, or with
`--force-with-lease` on a branch that is yours alone.

---

## Mission: Fix It Where It Belongs

Fix `Daliy` to `Daily` in `quiz/index.html` inside the commit `Add the quiz page`, so the
branch still has its three commits.

**Expected result**

`quiz` has three commits on top of `main`, the same messages in the same order, and the
first already has `Daily Quiz`.
