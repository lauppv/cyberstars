```message
Lukas: Twice last month a console.log slipped into a commit. So I wrote a hook that refuses it, it's in hooks/pre-commit. Turn it on in your repository, then commit your quiz page. It still has a console.log, you'll see.
```

A **hook** is a script that Git runs at a certain moment of its work, on its own, like
an alarm that goes off at a set time. The `pre-commit` hook runs just before every
commit ("pre" means before). If the script ends with an error, Git doesn't make the
commit. So a hook can stop mistakes before they get into the history.

Here is Lukas's hook:

```bash
#!/bin/bash
# Lukas: refuses a commit that adds a console.log line
if git diff --cached | grep -q '^+.*console\.log'; then
  echo "No console.log in commits, please"
  exit 1
fi
```

Line by line:

- `#!/bin/bash` says the file is a bash script, like the ones in the Linux course;
- the line with `#` is a comment for people to read;
- `git diff --cached` prints what is staged, and `grep -q` looks in it, quietly, for an
  added line (`^+`) that has `console.log` in it;
- if it finds one, the script prints a message and ends with `exit 1`. Any exit code
  other than 0 means "something is wrong", so Git stops the commit.

Git looks for hooks in `.git/hooks`. But that folder is never committed, so a hook there
can't be shared with the team. So teams keep their hooks in the repository itself, here
in a folder called `hooks/`, and tell Git to look there, once in each clone:

```bash
git config core.hooksPath hooks
```

A hook must be executable, allowed to run as a program. Lukas committed it that way.
For a hook of your own, run `chmod +x hooks/pre-commit`.

Try a hook in the playground. Its practice repository keeps one in `hooks/pre-commit`
that refuses an added line with `TODO` in it, and `lessons/lists.md` still has one. Turn
the hooks on, then try to commit it:

```playground
todo-hook
```

```bash
git config core.hooksPath hooks
git add lessons
git commit -m "Add a lesson about lists"
```

```text
Finish the TODO first, please
```

The hook printed its message, and Git made no commit: `git status --short` still shows
`A  lessons/lists.md`, staged and waiting. Take the `TODO` line out
(`sed -i '/TODO/d' lessons/lists.md` deletes every line with `TODO`), `git add` the file
again, and the commit goes through.

A hook is a safety net, not a wall: `git commit --no-verify` skips it, for the rare
time you really mean it.

---

## Mission: The Hook at Work

Turn on the team's hooks in this repository. Then commit the quiz page in `quiz/`: when
the hook refuses it, take the `console.log` out and commit again. `quiz.js` has one
line: `cat quiz/quiz.js` shows it, and `echo` can write it again without the part that
has to go.

**Expected result**

The hook refused your first try with its message, and the newest commit has the quiz
without any `console.log`.
