```message
Diego: Uh oh. I committed config.local last week, and it has my database password in it. Can you get it out of the project? I still need the file on my computer.
Lukas: And make sure nobody commits it again.
```

`.gitignore` has one catch: it only works for files Git doesn't track yet. A file that
is already in a commit stays tracked, even if you add its name to `.gitignore`.

To stop tracking it, remove it from the repository but not from your folder:

```bash
git rm --cached api-key.txt
```

`--cached` means "only from the staging area". Without it, `git rm` would delete the
file from your folder too. The removal is staged, so the next commit takes the file out
of the project. Add its name to `.gitignore` in the same commit, so it can't come back
by accident.

Try it in the playground. In its practice repository, Lukas committed `api-key.txt` by
mistake. Stop tracking it and run `git status`:

```playground
tracked-key
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	deleted:    api-key.txt

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	api-key.txt
```

The same file twice: deleted from the project in the staging area, and still in your
folder, untracked. `ls` still lists it. Once `.gitignore` names it, the second part
goes away.

### The old commits still have it

Remember: Git doesn't forget. The file stays in the old commits, and anyone with the
repository can open them and read it. So if a real password got into a commit, the only
safe fix is to change the password. Rewriting the whole history is possible, but it is
a big job for the whole team, and the password may already have been seen.

---

## Mission: Keep It Local

Take `config.local` out of the project, but leave it in your folder. Make Git ignore
it from now on, and commit both changes.

**Expected result**

`config.local` is still in the folder, your new commit removes it from the project,
and `git status` says the working tree is clean.
