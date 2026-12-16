```message
Camille: Thanks! about.html is staged. Can you make the commit? Call it "Add the about page", that is how we name things here.
```

In the last lesson you put `about.html` in the staging area, the box of things that go
into the next commit. Now it is time to close the box and save it in the history. This
is what **git commit** does: it takes everything in the staging area and makes a new
commit from it, a new picture of the project.

```bash
git commit -m "Add the contact page"
```

A commit needs four things. Let's see where Git gets each one:

- **the files**: from the staging area, and only from there;
- **your name and email**: from `git config`, which you set up in the second lesson;
- **the date**: from the computer's clock;
- **the message**: from you. It is the text after `-m`.

`-m` is short for "message". The quotes around the message are needed because it has
spaces in it. Without `-m`, Git would open a text editor and wait for you to write the
message there. This terminal has no text editor, so always give `-m`.

### What Git answers

In the playground, `contact.html` waits in the staging area of the practice repository,
as you left it in the last lesson. Make the commit there:

```playground
staged
```

```text
[main 331d5b9] Add the contact page
 1 file changed, 2 insertions(+)
 create mode 100644 contact.html
```

Let's read it:

- `main` is the line of history the new commit went on;
- `331d5b9` is the new commit's short id. Git calculated it just now, from the commit,
  the date and time included, so yours is a different one;
- then comes your message;
- the second line counts what changed: one file, two lines added (`+`). When you change
  a line, Git counts it as the old line removed (`-`) and the new line added;
- `create mode 100644 contact.html` says the file is new in this commit. The number is
  the kind of file, a normal one: you can ignore it.

### A good message

The team will read your message in `git log` for years, so it should be easy to
understand:

- say what the commit does, starting with a verb: "Add the about page", "Fix the
  footer link". Not "changes" or "stuff", which tell nobody anything;
- keep it short: one line, about 50 characters at most;
- one commit, one idea. Two changes that have nothing to do with each other are two
  commits.

### What happens in the history

You can draw the history as dots on a line, one dot for each commit, the newest at the
top. When you make a commit, a new dot appears at the top. A line joins it to the dot
below, the commit that came just before it. Git calls that commit its **parent**. Every
commit remembers its parent, and that is how the commits make a chain, the history.

The name `main` moves up to your new commit by itself. It always sits on the newest
commit of its line. `HEAD` means "you are here". It is on `main`, so it moves up with
it.

Before you run the command in your terminal, try to guess how the history will look:

```guess
{
  "command": "git commit -m \"Add the about page\"",
  "answer": 0,
  "why": "A commit is a new dot on top of the one before it, and main moves up to it. HEAD stays on main, so it comes along.",
  "choices": [
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add the about page"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add the first Python lesson"
        }
      ],
      "branches": {
        "main": "c4"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add the first Python lesson"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add the about page"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add the first Python lesson"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "c4"
    }
  ]
}
```

And the file? Before the commit, `git status` lists `about.html` under "Changes to be
committed". After the commit it says "nothing to commit, working tree clean", because
the file is now inside the commit. In the list above the terminal, `about.html` goes
from "staged" to "committed".

---

## Mission: Your First Commit

Save the staged `about.html` in the history, with the message
`Add the about page`.

**Expected result**

Git answers with the name of your new commit, and `git status` says
"nothing to commit, working tree clean".
