Camille is building a small daily quiz for the site. She made its files in a folder
called `quiz`, but Git does not look after that folder yet. She asks you to set it
up.

A folder on your computer is just a folder. Git doesn't watch it until you ask. To turn
a folder into a repository, you use **git init**. "Init" is short for initialize: to
set something up so it can start. Run it inside the folder:

```bash
cd quiz
git init
```

```text
Initialized empty Git repository in /home/student/quiz/.git/
```

What happened? Git made a new folder inside `quiz`, called `.git`. Its name starts with
a dot, so it is hidden: a plain `ls` doesn't show it, but `ls -a` does. This hidden
folder is where Git keeps everything: every commit, every setting, the whole history of
the project. Your own files stay exactly where they were.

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

A shortcut: `git init quiz` does the same as `cd quiz` and then `git init`. You give it
the folder's name, and it sets up that folder, without moving you into it.

---

## Mission: A Repository for the Quiz

Turn Camille's `quiz` folder into a Git repository of its own. Her files must stay as
they are.

**Expected result**

`quiz` has its own `.git` folder, next to Camille's two files.
