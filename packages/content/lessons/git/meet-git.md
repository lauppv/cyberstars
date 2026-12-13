Welcome to the team. You are the newest developer at CyberStars, the site where
people learn to code. From today you work on the site itself, together with six
teammates.

```team

```

```message
Maya: Hi, and welcome! Before you change anything, have a look at the project's history. It tells you who built what.
```

### Why do we need Git?

Imagine you write a school project with five friends, all in the same document. One
friend deletes a page by mistake. Another one changes the title, and now nobody
remembers what it was before. Who changed what? How do you get the old page back?

Programmers have this problem every day, with hundreds of files. So they use a
program that remembers every version of the project for them. That program is
**Git**.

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
draws the history for you, and it changes after every command you run. Let's read it
from top to bottom.

**The graph.** Each dot is a commit. The newest commit is at the top and the oldest at
the bottom. The line between two dots shows which commit came after which. Next to
each dot you see:

- a short code of seven letters and digits, like `5314f7f`. This is the commit's
  **id**, its name. We'll look at it closely in a moment;
- the commit's message, like `Add a footer`.

**The labels.** Next to the top dot there are two small labels:

- `main` is the name of the line of history the team works on. It always sits on the
  newest commit of that line. Later in the course you'll make lines of your own;
- `HEAD →` shows where **you** are right now. Here you are on `main`.

**Changed and Staged.** Under the graph there are two lists of files. They show work
that is not in a commit yet. Today both say "Nothing", because nobody has changed a
file since the last commit. In the next lessons they fill up, and each file gets a
letter in front of it, like `M` for "modified". You'll learn each letter when you
first need it.

**Stashes.** A number that stays at 0 for a long time. It counts work you put aside
for later. You'll learn about it near the end of the course.

You don't have to remember all of this now. Come back to this lesson whenever a part
of the panel is not clear. And if you need more room, click the panel's title to fold
it.

### Reading the history

The panel shows a short version of the history. The terminal can show all of it. To
ask Git for it, type:

```bash
git log
```

Every Git command looks like this: first the word `git`, then the name of the
command. Git answers with the list of commits, newest first. Here is the first one:

```text
commit 5314f7f20ee366191908174abcd59d3c08dd8ae0
Author: Diego Herrera <diego@example.com>
Date:   Fri Mar 6 12:10:00 2026 +0000

    Add a footer
```

Let's read it line by line:

- `commit 5314f7f20ee3...` is the commit's id, written in full;
- `Author` is the person who made it, with their email;
- `Date` is when they made it. The `+0000` at the end is the time zone;
- the line that starts further to the right is the **message**. Diego added a footer
  to the page.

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
**short id**. They are almost always enough for Git to know which commit you mean.
That is the code you saw in the panel: `5314f7f` is the start of
`5314f7f20ee366191908174abcd59d3c08dd8ae0`.

---

## Mission: Meet the Team

Before you change anything, get to know the project. Show the whole history of
`cyberstars` and find out who started the site and who added the leaderboard.

**Expected result**

You see six commits, from the first one at the bottom to the newest at the top, each
with its author.
