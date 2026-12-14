```message
Camille: I renamed the title to CyberStars Academy on new-title. Can you merge it into main?
Diego: Wait, I changed the title too, on main! In capitals.
Maya: We talked about it: Camille's title wins. Merge it, and keep CyberStars Academy.
```

What if both branches changed the **same lines**? Then Git can't know which version you
want. It stops in the middle of the merge and tells you:

Try it in the playground. In its practice repository, Camille changed the home page's
title to "Hello there" on a branch, `greeting`, and Diego changed the same line to
"Welcome!" on `main`. On `main`, run `git merge greeting`:

```playground
two-titles
```

```text
Auto-merging home.html
CONFLICT (content): Merge conflict in home.html
Automatic merge failed; fix conflicts and then commit the result.
```

This is a **conflict**. Don't worry, nothing is broken. Git is simply asking you to
decide, because it is your project, not Git's.

### Inside the file

Git writes both versions into the file, between marker lines. `cat home.html` in the
playground shows them:

```text
<<<<<<< HEAD
  <h1>Welcome!</h1>
=======
  <h1>Hello there</h1>
>>>>>>> greeting
```

- between `<<<<<<< HEAD` and `=======` is your side: the branch you are on;
- between `=======` and `>>>>>>> greeting` is the side you are merging in, here the
  branch `greeting`.

Open the file, in the file panel or any editor, and make it say what it should: keep
one side, the other side, or a mix of both. Then remove the three marker lines. Nothing
else in the file is touched. In the panel, a file in conflict shows a `U`, for
"unmerged".

### Finishing the merge

Tell Git the conflict is solved by staging the file, then commit. Git already has a
message ready for the merge commit, and `--no-edit` keeps it:

```bash
git add home.html
git commit --no-edit
```

`git status` lists every file still in conflict under "Unmerged paths", so it's always
clear what is left to do.

When you want one side whole, there is a shortcut: `git checkout --ours home.html`
takes your branch's version of the file, and `git checkout --theirs home.html` the
other branch's.

---

## Mission: One Title

Merge `new-title` into `main`, and keep Camille's title, `CyberStars Academy`.

**Expected result**

`main` has a merge commit, and its `index.html` has `<h1>CyberStars Academy</h1>`
with no conflict markers left.
