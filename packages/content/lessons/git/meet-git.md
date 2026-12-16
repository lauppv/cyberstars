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
can go back to any of them. Here is how the team's history started. Each dot is a commit,
and the newest is always at the top:

```repo
{
  "steps": [
    {
      "caption": "Maya makes the first commit. The history has one dot.",
      "commits": [
        {
          "id": "33eed72",
          "parents": [],
          "subject": "Start the CyberStars site"
        }
      ],
      "branches": {
        "main": "33eed72"
      },
      "head": "main"
    },
    {
      "caption": "Camille adds the colours. Her commit goes on top of Maya's, and the line joins them.",
      "commits": [
        {
          "id": "e359ce6",
          "parents": [
            "33eed72"
          ],
          "subject": "Add the page style"
        },
        {
          "id": "33eed72",
          "parents": [],
          "subject": "Start the CyberStars site"
        }
      ],
      "branches": {
        "main": "e359ce6"
      },
      "head": "main"
    },
    {
      "caption": "Oliver adds the leaderboard. The history grows by one dot with every commit.",
      "commits": [
        {
          "id": "12e3964",
          "parents": [
            "e359ce6"
          ],
          "subject": "Add the leaderboard"
        },
        {
          "id": "e359ce6",
          "parents": [
            "33eed72"
          ],
          "subject": "Add the page style"
        },
        {
          "id": "33eed72",
          "parents": [],
          "subject": "Start the CyberStars site"
        }
      ],
      "branches": {
        "main": "12e3964"
      },
      "head": "main"
    }
  ]
}
```

Two names move up with every new commit. `main` is the name of this line of history, the
one the team works on. `HEAD` means "you are here". You'll need both later in the course.

You'll see drawings like this one in the first lessons, until commits and branches feel
easy. In real work nobody draws them for you: you ask Git in the terminal, and that is
what you'll do here too.

The folder that Git looks after is called a **repository**, or "repo" for short. The
terminal on this page is already open inside the team's repository, `cyberstars`.

### The files above the terminal

Above the terminal is a list of the files in the repository. Next to each name it says
where the file is now. Today every file says "committed": it is saved in the history, and
nobody changed it since. After every command you run, the list is up to date again. In
the next lessons you'll learn the other words you'll see there.

Click the word Files to close the list when you need more room, and click again to open
it.

### Reading the history

To see the history of a repository, you ask Git for it. You type:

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
the playground, `git log` printed `bea0828d63e9...` in full. Its short id is `bea0828`.

---

## Mission: Meet the Team

Before you change anything, get to know the project. Show the whole history of
`cyberstars` and find out who started the site and who added the leaderboard.

**Expected result**

You see six commits, from the first one at the bottom to the newest at the top, each
with its author.
