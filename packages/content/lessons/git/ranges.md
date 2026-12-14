```message
Lukas: The live site runs the code of "Add the deploy script", that's the last one I deployed. What has been committed since? That's what goes out next.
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
a9fe825 Say who to ask for help
1e596ca Fix the hello line
36b2078 Add a lesson about lists
```

The commit on the left is left out, and the one on the right is in. If you leave out
the right side, Git uses HEAD: `36b2078..` means `36b2078..HEAD`, "everything after
`36b2078`, up to where I am":

```bash
git log --oneline 36b2078..
```

```text
a9fe825 Say who to ask for help
1e596ca Fix the hello line
```

Ranges answer questions like "what's new since the last release?". With branches,
later in the course, they'll also answer "what does this branch have that `main`
doesn't?".

---

## Mission: What Goes Out Next

List the commits made after `Add the deploy script`, up to the newest, one line each.

**Expected result**

The commits after the last deploy, newest first, without the deploy commit itself.
