Camille is building a small daily quiz for the site. She made its files in a folder
called `quiz`, but Git does not look after that folder yet. She asks you to set it
up.

A folder becomes a repository with **git init**. Run it inside the folder:

```bash
cd quiz
git init
```

```text
Initialized empty Git repository in /home/student/quiz/.git/
```

Git made a hidden folder, `.git`, inside `quiz`. That is where Git keeps the whole
history of this repository: every commit, every branch, every setting. Your own
files stay where they were. Never change `.git` by hand. Git's commands do that for
you.

"Empty" means there are no commits yet. `git init` does not save your files. It only
starts watching the folder. You make the first commit a few lessons from now.

### One repository per project

Run `git init` in the project's own folder, not in a folder above it. Run in your
home folder, it would make one repository of everything there, every project mixed
together. If that happens by mistake, delete the `.git` folder it made, and nothing
else is lost.

`git init quiz` does the same as `cd quiz` and then `git init`: it takes the folder
as its argument.

---

## Mission: A Repository for the Quiz

Turn Camille's `quiz` folder into a Git repository of its own. Her files must stay as
they are.

**Expected result**

`quiz` has its own `.git` folder, next to Camille's two files.
