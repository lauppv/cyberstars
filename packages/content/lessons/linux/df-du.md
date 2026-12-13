A full disk stops everything: logs can't be written, uploads fail, databases freeze. Two
commands find the space.

**df** (disk free) shows each disk: its size, how much is used, how much is left, and
where it is mounted. `-h` writes the sizes for humans, in K, M and G:

```bash
df -h ~
```

```text
Filesystem  Size  Used Avail Use% Mounted on
tmpfs        16M  9.1M  7.0M  57% /home/student
```

Given a path, `df` shows only the disk that path is on.

**du** (disk usage) says how much space files and folders take. `-s` gives one total for
each name instead of every folder inside it, and `-h` again makes it readable:

```bash
du -sh photos/*
```

```text
1.2G    photos/2024
340M    photos/2025
```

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
