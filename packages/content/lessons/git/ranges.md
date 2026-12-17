```message
Lukas: The live site runs the commit where I added our deploy address. What has been committed since? That's what goes out next.
```

Lukas wants to know what was committed since a certain commit. For questions like this,
Git has **ranges**. Two commits with `..` between them make a range: `A..B` means "the
commits you can reach from B, but not from A". To reach a commit means to get to it by
walking back from parent to parent. In a straight history, it simply means "everything
after A, up to and including B".

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git log --oneline HEAD~3..HEAD
```

```text
6a5ac56 Add note4
7b1c3d6 Fix note1
14fb2b9 Add lists/list2
```

The commit on the left is left out, and the one on the right is in. If you leave out
the right side, Git uses HEAD: `14fb2b9..` means `14fb2b9..HEAD`, "everything after
`14fb2b9`, up to where I am":

```bash
git log --oneline 14fb2b9..
```

```text
6a5ac56 Add note4
7b1c3d6 Fix note1
```

Ranges answer questions like "what's new since the last release?". With branches,
later in the course, they'll also answer "what does this branch have that `main`
doesn't?".

---

## Mission: What Goes Out Next

Find the commit that added the deploy address, and list every commit made after it, up to the newest, one line each.

**Expected result**

The commits after the live one, newest first, without the live commit itself.
