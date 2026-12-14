Welcome to the team! In this course you play a role: you are the newest developer
on a small team that builds CyberStars, the site where people learn to code. The team,
its repository and its history are made up for practice. Nothing you do here changes
the real site, so you can try anything without fear. Everything else is real: the
commands are the ones real teams type every day, and the terminal on the right runs
real Git.

Meet your six teammates:

```team

```

```message
Maya: Hi, and welcome! Before you change anything, have a look at the project's history. It tells you who built what.
```

### Why does the team need Git?

Six people work on CyberStars at the same time: the pages, the colours, the lessons,
the leaderboard. Think of a normal week. On Monday Camille changes the colours in
`style.css`. On Tuesday Oliver fixes the leaderboard, in a file Camille also touched.
On Wednesday someone deletes a lesson by mistake, and on Thursday the title of the home
page is different, and nobody remembers what it said before.

Who changed what, and why? How does the team get the lost lesson back? And how do two
people change the same file without wiping out each other's work? Without help, they
would ask in the chat and hope someone kept a copy.

So the team uses a program that remembers every version of the project for them. That
program is **Git**.

### Commits: pictures of the project

When you finish a piece of work, you tell Git: "save this". Git then takes a picture
of all the files of the project, exactly as they are at that moment. That picture is
called a **commit**.

A commit is like a page in a diary. It remembers:

- what every file looked like;
- who made it;
- when;
- a short message that says what changed.

Commit after commit, these pictures make up the **history** of the project, and you
can go back to any of them.

The folder that Git looks after is called a **repository**, or "repo" for short. The
terminal on this page is already open inside the team's repository, `cyberstars`.

### The panel above the terminal

Above the terminal, at the top right of the page, is the **Repository** panel. It
draws the team's history for you, and it changes after every command you run. Here it
is, as it looks right now, with each part circled:

```panel
{
  "commits": [
    { "id": "5314f7f", "parents": ["962bf63"], "subject": "Add a footer" },
    { "id": "962bf63", "parents": ["98e6287"], "subject": "Make the title bigger" },
    { "id": "98e6287", "parents": ["12e3964"], "subject": "Add the first Python lesson" },
    { "id": "12e3964", "parents": ["e359ce6"], "subject": "Add the leaderboard" },
    { "id": "e359ce6", "parents": ["33eed72"], "subject": "Add the page style" },
    { "id": "33eed72", "parents": [], "subject": "Start the CyberStars site" }
  ],
  "branches": { "main": "5314f7f" },
  "head": "main",
  "marks": [
    { "part": "title", "text": "The panel's name. Click it to fold the panel away when you need more room for the terminal, and click again to open it." },
    { "part": "graph", "text": "The history as a graph. Each dot is a commit: the newest at the top, the oldest at the bottom. The line shows which commit came after which." },
    { "part": "id", "text": "The commit's **id**, its name: seven letters and digits, like `5314f7f`. You'll look at it closely in a moment." },
    { "part": "message", "text": "The commit's message: what the commit did. Diego added a footer." },
    { "part": "head", "text": "`HEAD →` shows where **you** are right now: on the newest commit of `main`." },
    { "part": "branch", "text": "`main` is the name of the line of history the team works on. It always sits on the newest commit of that line. Later you'll make lines of your own." },
    { "part": "changed", "text": "**Changed** and **Staged** list work that is not in a commit yet. Today both say Nothing, because nobody changed a file since the last commit. You'll fill them in the next lessons." },
    { "part": "stashes", "text": "**Stashes** counts work you put aside for later. It stays at 0 for a long time: you'll learn about it near the end of the course." }
  ]
}
```

You don't have to remember all of this now. Come back to this lesson whenever a part of
the panel is not clear.

### Reading the history

The panel shows a short version of the history. The terminal can show all of it. To
ask Git for it, you type:

```bash
git log
```

Every Git command looks like this: first the word `git`, then the name of the command.
Git answers with the list of commits, newest first.

Before you try it on the team's repository, try it on a small one. Maya made you a
practice repository, `practice`, with three commits. Nothing you do there counts for
the mission, and the terminal on the right stays as it is. Start the playground and
type `git log`:

```playground
practice-log
```

The first commit it lists is this one:

```text
commit bea0828d63e9cb6dc121e7bbd1ac274d67250ddf
Author: Diego Herrera <diego@example.com>
Date:   Wed Feb 4 16:30:00 2026 +0000

    Add the scores
```

Let's read it line by line:

- `commit bea0828d63e9...` is the commit's id, written in full;
- `Author` is the person who made it, with their email;
- `Date` is when they made it. The `+0000` at the end is the time zone;
- the line that starts further to the right is the **message**. Diego added the scores.

### The commit's id

The id looks like a random mix of letters and digits, but it is not random. Git
**calculates** it from everything in the commit: the files, the author, the date, the
message, and the commit that came before it. Change a single letter in any of them and
you get a completely different id. Programmers call a code made this way a **hash**.
It works like a fingerprint: it belongs to one commit only.

That is why the team uses ids to talk about one exact commit: "Can you look at
5314f7f?"

The full id is 40 characters long, and it uses only the digits `0` to `9` and the
letters `a` to `f`. This way of writing numbers, with 16 symbols instead of 10, is
called **hexadecimal**, or "hex". Don't worry, you never calculate anything yourself:
Git does it for you.

Nobody wants to type 40 characters, so we usually use only the first seven, the
**short id**. They are almost always enough for Git to know which commit you mean. In
the playground, `git log` printed `bea0828d63e9...` in full, and the playground's
panel shows only `bea0828`.

---

## Mission: Meet the Team

Before you change anything, get to know the project. Show the whole history of
`cyberstars` and find out who started the site and who added the leaderboard.

**Expected result**

You see six commits, from the first one at the bottom to the newest at the top, each
with its author.
