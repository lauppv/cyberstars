```message
Lukas: The server writes log files in the project, and .env holds the database password. None of them must ever be committed. Can you make Git stop showing them?
```

Some files live in the project folder but must never be in the history: logs the
app writes, files with passwords, things your computer makes. Git can ignore them.

You list them in a file called **.gitignore**, at the top of the repository, one
pattern a line:

```text
*.tmp
build/
secrets.txt
```

- `secrets.txt` ignores that file, in any folder;
- `*.tmp` ignores every file whose name ends in `.tmp`. `*` means "any characters";
- `build/` ignores a whole folder.

An ignored file disappears from `git status`, and `git add .` skips it. The file is
still in the folder, Git just doesn't look at it.

`.gitignore` itself is a normal file, and you commit it. That way the whole team
ignores the same files.

### Making the file

You can write it in the file panel next to the terminal, or with the terminal itself:
`printf` writes text into a file, and `\n` starts a new line:

```bash
printf '*.tmp\nbuild/\n' > .gitignore
```

Then check with `git status`: what you listed is gone, and `.gitignore` shows up as a
new file.

---

## Mission: Out of Sight

Make Git ignore every log file of the project, wherever it is, and `.env`. Commit
your `.gitignore`.

**Expected result**

`git status` says the working tree is clean, and your new commit holds `.gitignore`
and nothing else.
