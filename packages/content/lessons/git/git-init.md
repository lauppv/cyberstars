Camille is building a small daily quiz for the site. She made its files in a folder
called `quiz`, but Git does not look after that folder yet. She asks you to set it
up.

A folder on your computer is just a folder. Git doesn't watch it until you ask. To turn
a folder into a repository, you use **git init**. "Init" is short for initialize: to
set something up so it can start. You run it inside the folder.

Try it first on a folder of your own. In the playground below there is a folder called
`notes`, with two small files, `note1` and `note2`, and no repository yet. Go into it
and set it up:

```bash
cd notes
git init
```

```playground
notes
```

Git answers:

```text
Initialized empty Git repository in /home/student/notes/.git/
```

What happened? Git made a new folder inside `notes`, called `.git`. Its name starts
with a dot, so it is hidden: a plain `ls` doesn't show it, but `ls -a` does. Try both
in the playground. This hidden folder is where Git keeps everything: every commit,
every setting, the whole history of the project. Your own files stay exactly where they
were.

Now ask Git how the folder looks, with `git status`. Before `git init`, Git only says
this is `not a git repository`. After it, Git answers:

```text
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	note1
	note2

nothing added to commit but untracked files present (use "git add" to track)
```

Git sees both files now, but it doesn't look after them yet. You'll learn to read this
answer in the next lesson.

Never change anything inside `.git` by hand. Git's commands do that for you, safely.
You'll have a look inside it a few lessons from now.

Git says the repository is "empty". That means it has no commits yet. `git init`
doesn't save your files. It only starts watching the folder. Your first commit comes a
few lessons from now.

### One repository per project

Run `git init` in the project's own folder, never in a folder above it. If you ran it
in your home folder, for example, Git would watch everything in there as one big
project, all your projects mixed together. If that ever happens by mistake, don't
panic: delete the `.git` folder it made, and nothing else is lost.

A shortcut: `git init notes` does the same as `cd notes` and then `git init`. You give
it the folder's name, and it sets up that folder, without moving you into it.

---

## Mission: A Repository for the Quiz

Turn Camille's `quiz` folder into a Git repository of its own. Her files must stay as
they are.

**Expected result**

`quiz` has its own `.git` folder, next to Camille's two files, `file1` and `file2`.
