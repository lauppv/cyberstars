```message
Lukas: Before you commit anything, have a look inside the .git folder. Once you know where Git keeps things, the rest of the course makes a lot more sense.
```

`git init` made a hidden folder, `.git`. That folder **is** the repository: every
commit, every branch and the whole history live inside it. The files around it are
only the version you are working on.

```bash
ls .git
```

```text
HEAD  config  description  hooks  index  info  logs  objects  refs
```

The parts that matter most:

| In `.git`     | What it holds                                                  |
| ------------- | -------------------------------------------------------------- |
| `objects/`    | every version of every file, and every commit, compressed      |
| `refs/heads/` | one small file per branch, holding the id of its newest commit |
| `HEAD`        | which branch you are on                                        |
| `index`       | the staging area, what goes into the next commit               |
| `config`      | this repository's settings                                     |

A branch is only a file with an id in it. Look:

```bash
cat .git/HEAD
```

```text
ref: refs/heads/main
```

HEAD says "you are on `main`". And `main` is a file too:

```bash
cat .git/refs/heads/main
```

```text
5314f7f20ee366191908174abcd59d3c08dd8ae0
```

That long id is the newest commit of `main`. The short ids you see in `git log
--oneline` are its first seven characters.

Git can show you what is in a commit object too:

```bash
git cat-file -p HEAD
```

```text
tree 038f6b3004ef7887d20acf7286613e1855842ca1
parent 962bf63092559fda84d0d6ff1b9e906dc0cc9b82
author Diego Herrera <diego@example.com> 1772799000 +0000
committer Diego Herrera <diego@example.com> 1772799000 +0000

Add a footer
```

A commit points at a **tree** (the folder as it was), at its **parent** (the commit
before it), and has an author and a message. That chain of parents is the history.

Never edit the files in `.git` by hand: Git's commands do it for you, safely.

---

## Mission: Follow HEAD

In the team's repository, find out from the files in `.git` which branch HEAD is on,
and then read that branch's file to get the id of its newest commit.

**Expected result**

You have printed what `.git/HEAD` holds and the full id of the branch's newest commit.
