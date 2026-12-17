```message
Maya: Your about page looks great! Did you also add the line about it to the README? Send them both to the server so we all get them.
```

Your commits stay on your computer until you send them. Nobody else can see them yet.
**git push** sends the commits of your branch to the server.

Try it in the playground. In its copy of the practice repository, your commit "Add the
contact page" isn't on the server yet. Ask `git status` first:

```playground
ahead
```

```bash
git status
```

```text
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean
```

"Ahead by 1 commit" means you have one commit the server doesn't have. Now send it:

```bash
git push
```

```text
To /home/student/server/practice.git
   017afad..61728fc  main -> main
```

Let's read it: `main -> main` means your `main` went to the server's `main`, and
`017afad..61728fc` says the server's `main` moved from the first commit to the second.

Run `git status` again and it says "Your branch is up to date with 'origin/main'.": the
server has everything you have.

### origin/main

Your repository also remembers where the server's branches were the last time you
talked to it. These are the **remote-tracking branches**, named after the remote:
`origin/main` means "`main`, as `origin` had it". Think of it as a photo of the server's
branch: it only changes when you talk to the server again.

You can see it in `git log`, with the `--decorate` you know: it writes the branch names
next to their commits. This is the practice repository before the push:

```bash
git log --oneline --decorate -2
```

```text
61728fc (HEAD -> main) Add the contact page
017afad (origin/main, origin/HEAD) Add a lesson about loops
```

Your `main` is one commit above `origin/main`. That one commit is what the push sends.
After the push, the same command shows both names on the same commit:

```text
61728fc (HEAD -> main, origin/main, origin/HEAD) Add the contact page
017afad Add a lesson about loops
```

`origin/HEAD` only says which branch is the main one on the server. You can ignore it.

---

## Mission: Share It

Get your about page and your README line onto the team's server. The README line isn't committed yet.

**Expected result**

The server's `main` has both your changes, and `git status` says your branch is up to date with `origin/main`, with nothing to commit.
