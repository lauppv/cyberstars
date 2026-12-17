```message
Camille: I changed the line in file1 on my branch, edit-file1. Can you merge it into main?
Diego: Wait, I changed that same line too, on main!
Maya: We talked about it: Camille's line wins. Merge it, and keep her version of file1.
```

What if both branches changed the **same lines**? Then Git can't know which version you
want. It stops in the middle of the merge and tells you:

Try it in the playground. In its practice repository, `note1` has one line. Camille
changed it to "Hello there" on a branch, `greeting`, and Diego changed the same line to
"Welcome!" on `main`. On `main`, run `git merge greeting`:

```playground
two-titles
```

```text
Auto-merging note1
CONFLICT (content): Merge conflict in note1
Automatic merge failed; fix conflicts and then commit the result.
```

This is a **conflict**. Don't worry, nothing is broken. Git is simply asking you to
decide, because it is your project, not Git's.

### Inside the file

Git writes both versions into the file, between marker lines. `cat note1` in the
playground shows them:

```text
<<<<<<< HEAD
Welcome!
=======
Hello there
>>>>>>> greeting
```

- between `<<<<<<< HEAD` and `=======` is your side: the branch you are on;
- between `=======` and `>>>>>>> greeting` is the side you are merging in, here the
  branch `greeting`.

Now make the file say what it should: one side, the other side, or a mix of both, with
no marker lines left. The file is one line long, so you can write it again from the
terminal with `echo`:

```bash
echo "Hello there" > note1
```

`echo` prints the text in quotes, and `>` sends it into the file instead of the screen.
The file's old content, markers and all, is replaced. Run `cat note1` to check that only
your line is left.

### Finishing the merge

Tell Git the conflict is solved by staging the file, then commit. Git already has a
message ready for the merge commit, and `--no-edit` keeps it:

```bash
git add note1
git commit --no-edit
```

While a merge is stopped, `git status` lists every file still in conflict under
"Unmerged paths", so it's always clear what is left to do:

```text
Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   note1
```

When you want one side whole, there is a shortcut: `git checkout --ours note1` takes
your branch's version of the file, and `git checkout --theirs note1` the other
branch's.

---

## Mission: One Version

Merge `edit-file1` into `main`, and keep Camille's line in `file1`.

**Expected result**

`main` has a merge commit, and its `file1` holds only `one, as Camille wrote it`, with
no conflict markers left.
