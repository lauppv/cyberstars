```message
Oliver: I reviewed your quiz branch. Two things:
Oliver: 1. The page's title says "Daliy Quiz". Fix it in Add the quiz page.
Oliver: 2. quiz.js still has a console.log. Take it out in Add the quiz script.
Oliver: Keep the three commits, each fixed where it belongs, so the history reads well. Don't push yet: I'll tell you when.
```

A second project: a **review round**. Before work goes into `main`, a teammate reads
it, the way a friend reads your essay before you hand it in. You pushed your branch
`quiz`, Oliver reviewed it, and he asks for changes. Over three lessons you fix it,
bring it up to date, and merge it.

On GitHub and similar sites, this happens in a **pull request**: a page where you ask
the team to merge your branch. It shows your commits and their changes, teammates leave
comments on the lines, and you push fixes to the same branch until they approve. Then
someone presses Merge. Here Oliver sends his comments in the chat instead, but the
steps in Git are the same.

Each fix goes into the commit it belongs to, with `--fixup` and `--autosquash`, as you
learned. With two fixups, mind one thing: each new commit moves `HEAD`, so `HEAD~2` is
not the same commit before and after the first fixup. So name the commit by its id from
`git log --oneline`, or by its message, with `:/` and the start of its subject:

Try it in the playground. In its practice repository your branch `lists` has three
commits, with two mistakes: the first wrote the title as "Lsits", and the second left a
`# TODO` after the example. Fix the title with `sed -i 's/Lsits/Lists/' lessons/lists.md`,
then:

```playground
two-comments
```

```bash
git commit -a --fixup=":/Add a lesson about lists"
```

Then take out the `  # TODO` (`sed -i 's/  # TODO//' lessons/lists.md`) and commit it
with `--fixup=":/Add an example list"`. `git log --oneline -5` now shows both fixups on
top:

```text
b7377ef fixup! Add an example list
547ee6c fixup! Add a lesson about lists
0b752e4 Link the lists lesson
23abfea Add an example list
1831c7b Add a lesson about lists
```

Make both fixups, then one rebase melts them both in: `git rebase -i --autosquash main`
leaves three commits again, each fixed where it belongs.

---

## Mission: Two Review Comments

Fix both of Oliver's comments inside the commits they belong to. Don't push. Both files
have one line, so `echo` can write each again.

**Expected result**

`quiz` has its three commits on top of `main`, in the same order; `Add the quiz page`
has `Daily Quiz`, and no commit has a `console.log` in `quiz.js`.
