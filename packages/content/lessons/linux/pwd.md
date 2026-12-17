Before you change or delete anything on a machine, you make sure where you are. A
command run in the wrong folder does the right thing to the wrong files.

Linux keeps all its files in one tree of folders. The tree starts at the **root**,
written as a single `/`. Every folder has a full **path** from the root down to it,
with a `/` between the folders:

```text
/home/student
```

This path reads: in the root there is a folder `home`, and in it a folder `student`.
`/home/student` is your **home folder**, where your own files live. The terminal also
writes it as `~`.

At any moment the terminal stands in one folder, the **working folder**. Commands look
for files there unless you say otherwise. **pwd** (print working directory) prints its
full path:

Try it in the practice terminal below:

```playground
where
```

```bash
pwd
```

```text
/home/student/projects/blog
```

This practice terminal stands in `blog`, inside `projects`, inside your home folder. Now
type `cd` and press Enter, then `pwd` again: it prints `/home/student`, your home folder.
You will learn `cd` in a few lessons.

`pwd` takes no arguments and changes nothing, so you can type it whenever you are not
sure where you are.

---

## Mission: Where Did You Land?

The intern's account did not open in its home folder. It opened somewhere among
Halvenor's own folders, and you don't know where.

Before you touch anything, find out exactly where you are.

**Expected result**

The full path of the folder you are in is on the screen. It starts with `/`.
