```message
Maya: The README on the live site says "Lern to code" again. Fix it on main, now, please!
You: I'm in the middle of the search page on my branch...
Maya: Don't stash it this time. Open main in a second folder, a worktree, and leave your branch as it is.
```

A repository normally has one work folder, with one branch in it at a time. To work on
two branches at once, you can give the repository a second folder, a **worktree**, with
another branch in it. It's like having a second desk, so you don't have to clear the
first one.

Try it in the playground. In its practice repository you are on a branch `lists`, with
changes not committed yet:

```playground
busy-branch
```

```bash
git worktree add ../practice-fix main
```

`../practice-fix` is a new folder next to `practice` (`..` means "the folder above"), with
`main` in it. Both folders share one repository: a commit made in one is in the other's
history at once. You `cd` between them, and nothing has to be stashed or committed
half-done.

```bash
git worktree list
```

```text
/home/student/practice      4917e06 [lists]
/home/student/practice-fix  017afad [main]
```

Each line is a folder, the commit it is on, and its branch in square brackets.

One branch can be open in only one worktree at a time. So Git refuses to open `main` in
a second folder while another folder already has it.

---

## Mission: Fix main Without Leaving Your Branch

Open `main` in a new worktree at `~/hotfix`. There, fix `Lern` to `Learn` in `README.md`
and commit it on `main`. Your search work in `~/cyberstars` must stay as it is.

**Expected result**

`~/hotfix` is a worktree on `main`, whose newest commit fixes the README; `~/cyberstars`
is still on `search` with your change to `index.html` uncommitted.
