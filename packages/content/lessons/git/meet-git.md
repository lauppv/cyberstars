Welcome to the team. You are the newest developer at CyberStars, the site where
people learn to code. From today you work on the site itself, together with six
teammates.

```team

```

```message
Maya: Hi, and welcome! Before you change anything, have a look at the project's history. It tells you who built what.
```

Many people change the same files every day. How does the team know who changed
what? How do they get an old version back when something breaks? They use **Git**.

Git is a program that keeps the history of a project. Each time someone saves their
work in Git, Git keeps a picture of all the files at that moment. That picture is
called a **commit**. A commit also remembers who made it, when, and a short message
that says why.

The folder Git looks after is a **repository**, or "repo" for short. The terminal
opens inside the team's repository, `cyberstars`. Above the terminal you see its
history as a graph: each dot is a commit, and the newest one is at the top.

### Reading the history

`git log` prints the history, newest commit first:

```bash
git log
```

```text
commit 9f2c41d07be8a3e5c1d6f0a2b4e8c7d1a3f5e9b2
Author: Lena Fischer <lena@example.com>
Date:   Mon Feb 9 10:20:00 2026 +0000

    Fix the login button
```

Every commit has four parts:

- an **id**, the long line of letters and digits. No two commits have the same id,
  so the team uses it to talk about one exact commit;
- the **author**, the person who made it;
- the **date**;
- the **message**, one line about what the commit does.

Every Git command starts with `git` and then the name of the command: `git log`,
`git status`, `git commit`. You will learn them one at a time.

---

## Mission: Meet the Team

Before you change anything, get to know the project. Show the whole history of
`cyberstars` and find out who started the site and who added the leaderboard.

**Expected result**

You see six commits, from the first one at the bottom to the newest at the top, each
with its author.
