```message
Maya: I merged your search branch into main on the server. Thanks! Please clean up: the branch can go, on the server and on your computer. And bring your main up to date while you're at it.
```

Deleting a branch on your computer leaves the server's copy alone, and the other way
round. A branch on the server is deleted with a push:

```bash
git push origin --delete scores-table
```

Try it in the playground. In its practice repository, your branch `scores-table` is on
the server, and Maya merged it into the server's `main`:

```playground
merged-on-server
```

```text
To /home/student/server/practice.git
 - [deleted]         scores-table
```

Your own branch is deleted as before, with `git branch -d`. Remember, `-d` checks that
the work is merged, either into the branch it tracks or into the one you are on. So
bring `main` up to date first, then delete the branch from `main`:

```bash
git switch main
git pull
git branch -d scores-table
```

After the pull, `git branch -d scores-table` answers `Deleted branch scores-table`.
If `-d` says the branch is "not fully merged", stop and look: it usually means your
`main` doesn't have the merge yet.

---

## Mission: Clean Up After the Merge

Bring your `main` up to date with the server, then delete `search` on your computer
and on the server.

**Expected result**

Your `main` matches the server's, with Maya's merge, and `search` exists neither on your
computer nor on the server.
