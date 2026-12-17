```message
Maya: Before I wrote "for free" in file1, what did it say exactly? I'd like the whole old file, not a diff.
```

Sometimes you don't want to see what changed, but a whole file as it was back then.
`git show` can do that too: write the commit, a colon `:` and the file's path.

```bash
git show HEAD~5:note1
```

Read it as "the file `note1`, as it was in the commit `HEAD~5`".

The path always starts at the repository's top folder, whatever folder you are in. And
nothing changes in your folder: Git only prints the old version on the screen. To keep
it, send it into a file with `>`, as in the Linux course:

```bash
git show HEAD~5:note1 > old-note1
```

How do you find the right commit? `git log` with the file's path lists the commits that
changed it, and the commit **before** a change still has the old version. `~1` reads
the commit before any commit you name.

Try it in the playground. In its practice repository, `git log --oneline -- note3`
lists `7093d0b Fix note3`, so the commit just before it still has the old line:

```playground
history
```

```bash
git show 7093d0b~1:note3
```

```text
water the plants
```

`git show HEAD:note3` prints the file as it is now, with `on Monday`.

---

## Mission: file1 Before "For Free"

Print the whole `file1` as it was just before Maya's commit `Say that file1 is free`.

**Expected result**

The old `file1`, which says `one, longer`.
