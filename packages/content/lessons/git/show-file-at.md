```message
Camille: What did file2 say just before it turned red? The whole file, please, not a diff. I want to compare it with my notes.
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

## Mission: file2 Before the Red

Print the whole `file2` as it was just before the commit that made it red.

**Expected result**

The old `file2`, from before the red, printed whole.
