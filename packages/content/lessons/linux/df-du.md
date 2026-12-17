A full disk stops everything: logs can't be written, uploads fail, databases freeze. Two
commands find the space.

**df** (disk free) shows each disk: its size, how much is used, how much is left, and
where it is mounted. `-h` writes the sizes for humans, in K, M and G:

Try it in the practice terminal below:

```playground
disk
```

```bash
df -h ~
```

```text
Filesystem      Size  Used Avail Use% Mounted on
tmpfs            16M     0   16M   0% /home/student
```

Your home folder here is a small disk of 16 MB, still empty. Make a file and run it
again: `Used` grows.

Given a path, `df` shows only the disk that path is on.

**du** (disk usage) says how much space files and folders take. `-s` gives one total for
each name instead of every folder inside it, and `-h` again makes it readable:

```playground
usage
```

```bash
du -sh photos/*
```

```text
300K	photos/2024
120K	photos/2025
```

Two folders of pictures, each with its total. Then `du -sh * | sort -h` gives one line
here, `420K photos`, since `photos` is the only name in the folder.

`du -sh * | sort -h` puts the biggest last: the quickest way to find what fills a disk.

---

## Mission: The Full Disk

The stuck export also filled the disk. Find out:

1. How much space is left on the disk of your home folder, in human sizes.
2. Which folder of `halvenor/data` takes the most space: show the size of each one.

Then find the half-written file the export left behind in that folder, and delete it.
Nothing else goes.

**Expected result**

The free space of your home's disk and the size of each folder of `halvenor/data` are
on the screen, and the export's half-written `.part` file is gone, everything else kept.
