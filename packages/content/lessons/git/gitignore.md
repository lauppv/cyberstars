```message
Lukas: The server writes its log files in the project, and .env holds the database password. git status shows them all the time. Make Git stop showing them, for good. Your file4 is real work, though: that one goes in.
```

Some files live in the project folder but must never go into the history: logs your
app writes, files with passwords, files your computer makes on its own. You can tell
Git to ignore them, so it doesn't even show them.

You list them in a file called **.gitignore**, in the repository's top folder, one
pattern a line. A pattern is a name that can stand for many files:

```text
*.tmp
build/
secrets.txt
```

- `secrets.txt` ignores every file with that name, in any folder;
- `*.tmp` ignores every file whose name ends in `.tmp`. The star `*` means "anything":
  `notes.tmp`, `a.tmp`, `test-2.tmp`...;
- `build/` ignores a whole folder, with everything inside it.

An ignored file disappears from `git status`, and `git add .` skips it. The file is
still in your folder: Git just doesn't look at it.

`.gitignore` itself is a normal file, and you commit it. That way the whole team ignores
the same files.

### Making the file

You write it from the terminal. `printf` writes text into a file, and `\n` starts a new
line:

```bash
printf '*.tmp\nbuild/\n' > .gitignore
```

`cat .gitignore` shows what you wrote. Then check with `git status`: what you listed is
gone, and `.gitignore` shows up as a new file.

Try it in the playground. Its practice repository has `notes.tmp`, a `build` folder
and `secrets.txt`, and `git status` lists all three as untracked. Write a `.gitignore`
with the three patterns above, with `printf '*.tmp\nbuild/\nsecrets.txt\n' > .gitignore`,
and ask again:

```playground
to-ignore
```

```text
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.gitignore

nothing added to commit but untracked files present (use "git add" to track)
```

---

## Mission: Out of Sight

Make Git ignore every file the server made, now and in the future, and commit your rules together with `file4`.

**Expected result**

`git status` says the working tree is clean, and your new commit holds your rules and `file4`, but no log file and no `.env`.
