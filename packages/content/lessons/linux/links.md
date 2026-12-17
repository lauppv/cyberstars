A **link** is a second name for a file or a folder. Servers use them all the time: a
link called `current` leads to the release in use, and moving the link switches the
whole site to another version.

**ln -s** makes a **symbolic link**: a small file that holds the path of another one.
The target comes first, then the link's name:

Try it in the practice terminal below, which starts in your home folder:

```playground
link
```

```bash
ln -s /home/student/projects/shop/prices.txt prices
```

`ln` prints nothing. Now `cat prices` reads the file deep in `projects`, and prints
`apples 3` and `bread 2`. `ls -l` shows where a link leads:

```bash
ls -l prices
```

```text
lrwxrwxrwx 1 student student 38 Dec  1 10:12 prices -> /home/student/projects/shop/prices.txt
```

The date and time are the moment you made it. The `l` at the start says it is a link.
`readlink -f prices` prints the full path it leads to.

A few things to know:

- Removing the link (`rm prices`) leaves the target alone: try it, then
  `ls projects/shop`, and `prices.txt` is still there.
- If the target is moved or deleted, the link stays but leads nowhere: it is broken.
- A relative target is read from the link's folder, not from where you stand, so an
  absolute target is the safer choice when you start out.
- `ln` without `-s` makes a **hard link**, a second name for the same data, which works
  only for files on the same disk. Symbolic links are the ones you will meet most.

---

## Mission: A Short Way In

You will read Halvenor's payment config often, and its path is long. Make a link called
`pay.conf` in `.cache-sync` that leads to the bank's payment config in its config
folder.

**Expected result**

`.cache-sync/pay.conf` is a link, and it leads to Halvenor's payment config.
