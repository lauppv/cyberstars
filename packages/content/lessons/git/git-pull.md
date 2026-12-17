```message
Oliver: OK, now you can take our new commits. Bring them into your main, so you'll start your next work from the newest version. Your about-page branch can wait, leave it as it is.
```

**git pull** does two things in a row: a `git fetch`, then a merge of the server's
branch into yours. For `main`, it is the same as typing:

```bash
git fetch
git merge origin/main
```

and `git pull` alone does both.

When you have no commits of your own that the server doesn't have, the merge is a
fast-forward: your `main` simply slides up to `origin/main`, and now you have exactly
what the server has.

Try it in the playground. On its practice server, Oliver and Sofia pushed a commit each
since its copy was cloned. Run `git pull`: first come the fetch's lines, then the
merge's:

```playground
behind
```

```text
From /home/student/server/practice
   017afad..b142eef  main       -> origin/main
Updating 017afad..b142eef
Fast-forward
 colours.css      | 2 +-
 lessons/lists.md | 3 +++
 2 files changed, 4 insertions(+), 1 deletion(-)
 create mode 100644 lessons/lists.md
```

Before the pull, your `main` was on `017afad`, two commits behind. Now it is on the same
commit as `origin/main`:

```bash
git log --oneline --decorate -3
```

```text
b142eef (HEAD -> main, origin/main, origin/HEAD) Fix the heading colour
5e6f661 Add a lesson about lists
017afad Add a lesson about loops
```

A good habit: pull before you start working, and pull before you push. The less your
copy drifts away from the server, the fewer surprises you get.

---

## Mission: Up to Date

Bring the server's new commits into your `main`. Your `about-page` branch stays as it is.

**Expected result**

Your `main` is on the same commit as the server's, with no merge commit, and `about-page` didn't move.
