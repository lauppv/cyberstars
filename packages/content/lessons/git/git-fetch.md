```message
Oliver: I pushed two commits this morning, and Sofia one of them. Have a look before you start, but don't change your main yet, you're in the middle of something.
```

Your teammates push while you work, so the server gets ahead of you. **git fetch**
downloads what is new on the server, without changing anything of yours. To fetch means
to go and get something.

Try it in the playground. On its practice server, Oliver and Sofia pushed a commit each
since its copy was cloned:

```playground
behind
```

```bash
git fetch
```

```text
From /home/student/server/practice
   017afad..b142eef  main       -> origin/main
```

Only the photos move: `origin/main` now shows where the server's `main` is. Your own
`main`, your files, your staging area: all stay as they were.

The history shows it too. `origin/main` moved up, and your `main` is two commits below:

```bash
git log --oneline --graph --all --decorate -4
```

```text
* b142eef (origin/main, origin/HEAD) Fix the heading colour
* 5e6f661 Add a lesson about lists
* 017afad (HEAD -> main) Add a lesson about loops
* d118989 Say hello on the home page
```

Now you can look at the new commits before you take them:

```bash
git log --oneline main..origin/main
```

```text
b142eef Fix the heading colour
5e6f661 Add a lesson about lists
```

You know ranges: `main..origin/main` means "the commits `origin/main` has and `main`
doesn't". That is exactly what is new. `git status` says it too: "Your branch is behind
'origin/main' by 2 commits."

Fetch is always safe, because it changes nothing of yours. Many developers fetch first
thing in the morning, like reading the news.

---

## Mission: What's New?

Download the new commits from the server. Your `main` must stay where it is.

**Expected result**

`origin/main` is on the server's newest commit, two commits ahead of your `main`.
