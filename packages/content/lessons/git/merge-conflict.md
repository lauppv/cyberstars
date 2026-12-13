```message
Camille: I renamed the title to CyberStars Academy on new-title. Can you merge it into main?
Diego: Wait, I changed the title too, on main! In capitals.
Maya: We talked about it: Camille's title wins. Merge it, and keep CyberStars Academy.
```

When both branches changed the **same lines**, Git can't know which version you
want. It stops in the middle of the merge and tells you:

```text
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

This is a **conflict**. Nothing is broken: Git is just asking you to decide.

### Inside the file

Git writes both versions into the file, between markers:

```text
<<<<<<< HEAD
  <h1>Welcome!</h1>
=======
  <h1>Hello there</h1>
>>>>>>> greeting
```

- between `<<<<<<< HEAD` and `=======` is your side, the branch you are on;
- between `=======` and `>>>>>>> greeting` is the side you are merging in.

Open the file, in the file panel or any editor, and make it what it should be: keep
one side, the other, or a mix. Then remove the three marker lines. Nothing else
in the file is touched.

### Finishing the merge

Tell Git the conflict is solved by staging the file, then commit. Git already has a
message ready for the merge commit:

```bash
git add index.html
git commit --no-edit
```

`git status` lists a file in conflict under "Unmerged paths", so it's always clear
what is left to do.

When you want one side whole, `git checkout --ours index.html` takes your branch's
version of the file and `git checkout --theirs index.html` the other branch's.

---

## Mission: One Title

Merge `new-title` into `main`, and keep Camille's title, `CyberStars Academy`.

**Expected result**

`main` has a merge commit, and its `index.html` has `<h1>CyberStars Academy</h1>`
with no conflict markers left.
