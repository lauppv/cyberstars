```message
Lukas: You've seen a history full of commits. Want to see where Git keeps them? Have a look inside the .git folder. Once you know that, the rest of the course makes a lot more sense.
```

In the `git init` lesson, Git made a hidden folder called `.git`. That folder **is** the
repository: every commit and the whole history live inside it. The files around it are
only the version you are working on right now.

Let's open one, in the practice repository of the playground. Every command of this
lesson works there, and the team's repository on the right stays for the mission:

```playground
practice
```

```bash
ls .git
```

```text
COMMIT_EDITMSG
HEAD
branches
config
description
hooks
index
info
logs
objects
refs
```

You don't need to know every name. These are the ones that matter:

| In `.git`     | What it holds                                         |
| ------------- | ----------------------------------------------------- |
| `objects/`    | every commit, and every version of every file, packed |
| `refs/heads/` | one small file for each branch, like `main`           |
| `HEAD`        | where you are now                                     |
| `index`       | the staging area, the box for the next commit         |
| `config`      | this repository's settings                            |

Now let's follow the trail, like a detective. First question: where are you? Ask
`HEAD`. (`cat` prints a file, as in the Linux course.)

```bash
cat .git/HEAD
```

```text
ref: refs/heads/main
```

It means: "you are on `main`, go and look in the file `refs/heads/main`". So let's look
there:

```bash
cat .git/refs/heads/main
```

```text
14c016bb2e58e489d7fbe0e848286d5b58b4a3ae
```

Just one line: a full commit id. That is all a branch like `main` is: a small file that
holds the id of its newest commit. When you make a commit, Git writes the new id into
this file, and that is how `main` moves up. And the short id you saw in the first lesson,
`14c016b`, is the first seven characters of this one.

Last question: what is inside that commit? `git cat-file -p` prints what Git keeps in
one of its objects. It is like `cat`, but for Git's own files, and `-p` asks it to print
it nicely:

```bash
git cat-file -p HEAD
```

```text
tree 632ea3d9648bd07238db3fd808f9a2f9d9e29309
parent a9aeef29646843933132a0e24943871e1c5d61a9
author Diego Herrera <diego@example.com> 1770222600 +0000
committer Diego Herrera <diego@example.com> 1770222600 +0000

Add note3
```

Line by line:

- `tree` is the id of the folder as it was in this commit: the list of its files and
  their versions;
- `parent` is the id of the commit before this one. You met parents in the
  `git commit` lesson: each commit points back to the one before it, and that chain is
  the history;
- `author` is who wrote the change, and `committer` who made the commit. Usually it is
  the same person. The long number is the date, written as the number of seconds since
  1 January 1970: computers like to count time this way;
- after the empty line comes the message.

So now you've seen it: a commit is a short text, a branch is a file with an id in it,
and HEAD is a file that says where you are. Still, never edit these files by hand.
Git's commands do it for you, safely.

---

## Mission: Follow HEAD

In the team's repository, find out from the files in `.git` which branch HEAD is on,
and then read that branch's file to get the id of its newest commit.

**Expected result**

You have printed what `.git/HEAD` holds and the full id of the branch's newest commit.
