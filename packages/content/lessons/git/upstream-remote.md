```message
Maya: On big projects you can't push to the main server, so you work on your own copy of it, a fork. We'll try that today: yours is in ~/server/you, and your cyberstars folder came from it.
Maya: Oliver and Sofia pushed to the team's server this morning. Bring their work into your main and push it to your fork.
```

A repository can have several remotes. Big open projects use this: you can't push to
their server, so you work on your own copy of it on the server, called a **fork**. Then
there are two remotes:

| Remote     | Where                 | You                 |
| ---------- | --------------------- | ------------------- |
| `origin`   | your fork             | push your work here |
| `upstream` | the team's repository | only fetch from it  |

"Upstream" means up the river, where the water comes from: the original project.

Your clone knows only `origin`. Add the team's repository under the name `upstream`,
with **git remote add**. Try it in the playground: there, `~/server/my-practice.git` is
your fork of the practice repository, `~/server/practice.git`, and your copy was cloned
from the fork:

```bash
git remote add upstream /home/student/server/practice.git
git remote -v
```

```playground
fork
```

```text
origin	/home/student/server/my-practice.git (fetch)
origin	/home/student/server/my-practice.git (push)
upstream	/home/student/server/practice.git (fetch)
upstream	/home/student/server/practice.git (push)
```

Then fetch it, and its branches appear as `upstream/main` and so on. Bringing them in
is a merge (or a rebase), as with `origin`:

```bash
git fetch upstream
git merge upstream/main
```

In the playground, Oliver pushed a lesson about lists to the practice repository after
the fork was made, so the merge brings it in as a fast-forward.

And you push to your fork as usual. On GitHub and other sites, "fork" and "upstream"
work exactly like this: the site just keeps both repositories for you.

---

## Mission: Keep Your Fork Up to Date

Add the team's repository, `/home/student/server/cyberstars.git`, as a remote called
`upstream`. Bring its newest `main` into your `main`, and push your `main` to your fork.

**Expected result**

`upstream` points at the team's repository, and your `main` and your fork's `main` both
match the team's `main`.
