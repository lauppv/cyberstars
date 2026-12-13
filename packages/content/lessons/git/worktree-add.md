```message
Maya: The README on the live site says "Lern to code" again. Fix it on main, now, please!
You: I'm in the middle of the search page on my branch...
Maya: Don't stash it this time. Open main in a second folder, a worktree, and leave your branch as it is.
```

A repository has one working folder, and one branch checked out in it. To work on two
branches at once, give the repository a second folder, a **worktree**, with another
branch in it:

```bash
git worktree add ../hotfix main
```

`../hotfix` is a new folder next to `cyberstars`, with `main` checked out. It shares the
repository: a commit made in one folder is in the other's history at once. You `cd`
between them, and nothing has to be stashed or committed half-done.

```bash
git worktree list
```

```text
/home/student/cyberstars  6459836 [search]
/home/student/hotfix      6de386e [main]
```

One branch can be checked out in one worktree only, so Git refuses to open `main` in a
second folder while another already has it.

---

## Mission: Fix main Without Leaving Your Branch

Open `main` in a new worktree at `~/hotfix`. There, fix `Lern` to `Learn` in `README.md`
and commit it on `main`. Your search work in `~/cyberstars` must stay as it is.

**Expected result**

`~/hotfix` is a worktree on `main`, whose newest commit fixes the README; `~/cyberstars`
is still on `search` with your change to `index.html` uncommitted.
