```message
Lukas: The server writes log files in the project, and .env holds the database password. None of them must ever be committed. Can you make Git stop showing them?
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

You can write it in the file panel next to the terminal, or with the terminal itself.
`printf` writes text into a file, and `\n` starts a new line:

```bash
printf '*.tmp\nbuild/\n' > .gitignore
```

Then check with `git status`: what you listed is gone, and `.gitignore` shows up as a
new file.

Try it in the playground. Its practice repository has `notes.tmp`, a `build` folder
and `secrets.txt`, and `git status` lists all three as untracked. Write a `.gitignore`
with the three patterns above, in the file panel or with
`printf '*.tmp\nbuild/\nsecrets.txt\n' > .gitignore`, and ask again:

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

Make Git ignore every log file of the project, wherever it is, and `.env`. Commit
your `.gitignore`.

**Expected result**

`git status` says the working tree is clean, and your new commit holds `.gitignore`
and nothing else.
