```message
Maya: Stop! Don't finish that merge. Camille and Diego are still talking about the title. Put main back as it was before the merge, we'll do it tomorrow.
```

You started a merge, got a conflict, and now you don't want to go on. Maybe you don't
know how to solve it yet, or someone else has to decide first. You can always back out:

```bash
git merge --abort
```

Git puts everything back exactly as it was right before `git merge`: the files, the
staging area, the branch. No merge commit is made, and the conflict markers are gone.
To abort means to stop something and go back.

How do you know you are in the middle of a merge? `git status` says so at the top:
"You have unmerged paths", with a hint to fix the conflicts or to abort. Try it in the
playground, where a merge of the practice repository's `greeting` branch stopped on a
conflict in `home.html`:

```playground
mid-merge
```

```text
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   home.html

no changes added to commit (use "git add" and/or "git commit -a")
```

Run `git merge --abort` there, and `git status` says "nothing to commit, working tree
clean" again.

It is a good habit: when a merge goes somewhere you didn't expect, abort it, look at the
two branches calmly, and try again.

---

## Mission: Not Today

A merge of `new-title` is half done, with a conflict in `index.html`. Back out of it.

**Expected result**

`git status` says the working tree is clean, and `main` is on Diego's commit, as it
was before the merge.
