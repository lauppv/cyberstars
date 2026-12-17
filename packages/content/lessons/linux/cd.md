Almost every task starts with going to the right folder. **cd** (change directory) moves
the terminal into another folder, which becomes the working folder.

Try it in the practice terminal below, which starts in your home folder:

```playground
move
```

```bash
cd projects
pwd
```

```text
/home/student/projects
```

`cd` printed nothing; `pwd` shows you are now in `projects`. Type `ls` to see what is
in it, then try the short names below and `pwd` after each.

A few places have short names:

| Command        | Goes to                             |
| -------------- | ----------------------------------- |
| `cd ..`        | the folder above the one you are in |
| `cd` or `cd ~` | your home folder                    |
| `cd -`         | the folder you were in before       |

You can go down several levels at once with a path: `cd projects/blog/drafts`. And you
can climb and go down in one move: `cd ../photos` goes up one level, then into `photos`.

When `cd` works it prints nothing. When the folder isn't there it says so: try
`cd fotos` and the answer ends in `cd: fotos: No such file or directory`.

A good habit on a machine you don't know: `ls` to see what is there, `cd` into the
folder you want, `ls` again.

---

## Mission: The Admins' Tools

The admins keep their own tools in a folder somewhere under `halvenor`. Find that
folder one level at a time and stand in it.

**Expected result**

You stand in the folder that holds the admins' tools.
