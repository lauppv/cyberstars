```message
Oliver: Both your branches started before Sofia's and Camille's commits. Before I review them, can you put them on top of today's main? No merge commits, please.
```

You know that `git pull --rebase` moves your commits on top of the server's.
**git rebase** does the same with any branch. It takes the commits your branch made
since it split off, and makes them again, one by one, on top of the branch you name. To
rebase means to give something a new base, a new starting point.

```bash
git switch lists
git rebase main
```

Try it in the playground. In its practice repository you are on `lists`, which started
before Sofia's and Diego's newest commits on `main`. Look at the two lines first:

```playground
behind-branch
```

```bash
git log --oneline --graph --all --decorate -4
```

```text
* 195d7f2 (main) Add kim to the scores
* a71fcb8 Fix the heading colour
| * 4917e06 (HEAD -> lists) Add a lesson about lists
|/
* 017afad Add a lesson about loops
```

Your commit and their two commits start from the same place, `017afad`, and then go
separate ways. Now rebase, and look again:

```bash
git rebase main
git log --oneline --graph --all --decorate -4
```

```text
* cb1b82c (HEAD -> lists) Add a lesson about lists
* 195d7f2 (main) Add kim to the scores
* a71fcb8 Fix the heading colour
* 017afad Add a lesson about loops
```

Git answers `Successfully rebased and updated refs/heads/lists.`, and the two lines are
now one. Your commit sits on top of `main`. Look at its id: `4917e06` is gone, and the
new one is different (yours is different from this one too). Git really made the commit
again. `main` didn't move, and there is no merge commit.

The result reads as if you had started your work today, from the newest `main`: one
straight line, easy to review, and easy to merge later as a fast-forward.

### Merge or rebase?

Both bring two lines of work together. A merge keeps what really happened, with a merge
commit where the lines join. A rebase rewrites your commits into one straight line, as
if the lines had never split. Teams pick one style. Many rebase their own branches
before merging them.

The rule from before still holds: rebase only commits nobody else has. A branch other
people work on too is merged, never rebased.

---

## Mission: On Top of Main

Move both your branches on top of the newest `main`, without merge commits. `main` stays as it is.

**Expected result**

Each of your branches starts at `Style the footer`, in a straight line, with its own commits on top.
