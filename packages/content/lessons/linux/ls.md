On a machine you don't know, the first thing anyone types is a look around. **ls**
(list) shows what a folder holds.

With no argument, `ls` lists the folder you are in:

```bash
ls
```

```text
notes.txt
photos
report.pdf
```

Give it a folder and it lists that one instead, without taking you there:

```bash
ls photos
```

```text
beach.jpg
mountains.jpg
```

You can name several folders at once: `ls photos videos` lists each one under its own
name.

`ls` sorts the names in order, capital letters before small ones. Here the terminal
prints one name per line; on your own computer `ls` puts them side by side in columns,
but the names are the same.

A name with a dot and an ending, like `notes.txt`, is usually a file; a name without
one is often a folder. That is only a habit, not a rule. The next lesson shows how to
tell for sure.

---

## Mission: A First Look

You stand in Halvenor's main folder. Without leaving it, see what lies here, and what
is in the folder where the bank keeps its logs.

**Expected result**

The names of what this folder holds are on the screen, and so are the log files. You
are still in the same folder.
