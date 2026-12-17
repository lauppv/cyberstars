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
is for. For now it is a fourth commit on top:

```bash
git log --oneline -4
```

```text
d41ed5b fixup! Add a lesson about lists
6be8f88 Link the lists lesson
66c2a44 Add an example list
1831c7b Add a lesson about lists
```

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

The rebase answers `Successfully rebased and updated refs/heads/lists.`, and
there are three commits on top of `main` again:

```bash
git log --oneline -4
```

```text
30b9383 Link the lists lesson
0273239 Add an example list
70a464c Add a lesson about lists
017afad Add a lesson about loops
```

The title is now fixed inside the first one. All three have new ids, because Git made
them again.

It rewrites history, so use it only on commits nobody else has, or with
`--force-with-lease` on a branch that is yours alone.

---

## Mission: Fix It Where It Belongs

Fix `Daliy` to `Daily` in `quiz/index.html` inside the commit `Add the quiz page`, so the
branch still has its three commits. The page is one line, so `echo` can write it again.

**Expected result**

`quiz` has three commits on top of `main`, the same messages in the same order, and the
first already has `Daily Quiz`.
