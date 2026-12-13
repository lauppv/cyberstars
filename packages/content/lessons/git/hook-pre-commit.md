```message
Lukas: Twice last month a console.log slipped into a commit. So I wrote a hook that refuses it, it's in hooks/pre-commit. Turn it on in your repository, then commit your quiz page. It still has a console.log, you'll see.
```

A **hook** is a script Git runs at a moment of its work. `pre-commit` runs before every
commit: when it ends with an error (exit code other than 0), Git doesn't commit.

```bash
#!/bin/bash
# Lukas: refuses a commit that adds a console.log line
if git diff --cached | grep -q '^+.*console\.log'; then
  echo "No console.log in commits, please"
  exit 1
fi
```

Git looks for hooks in `.git/hooks`, but that folder isn't committed, so it can't be
shared. Teams keep their hooks in the repository instead, here in `hooks/`, and tell Git
to look there, in each clone:

```bash
git config core.hooksPath hooks
```

A hook must be executable. Lukas committed it that way; with your own, run
`chmod +x hooks/pre-commit`.

A hook is a safety net, not a wall: `git commit --no-verify` skips it, for the rare
time you really mean it.

---

## Mission: The Hook at Work

Turn on the team's hooks in this repository. Then commit the quiz page in `quiz/`: when
the hook refuses it, take the `console.log` line out and commit again.

**Expected result**

The hook refused your first try with its message, and the newest commit has the quiz
without any `console.log`.
