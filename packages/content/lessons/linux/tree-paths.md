Paths are everywhere: in config files, in error messages, in every guide. Some start at
the root, some start where you stand, and reading them right saves a lot of time.

An **absolute path** starts with `/` and means the same thing wherever you are:
`/home/student/projects/blog`.

A **relative path** doesn't start with `/`. It starts from the working folder:

| Path          | Means                                      |
| ------------- | ------------------------------------------ |
| `blog`        | the folder `blog` in the folder you are in |
| `./blog`      | the same: `.` is the folder you are in     |
| `../photos`   | `photos`, next to the folder you are in    |
| `../../music` | `music`, two levels up                     |

So if you stand in `/home/student/projects`, then `ls ../photos` lists
`/home/student/photos`, and you stay where you are. The practice terminal below stands
in `/home/student/projects`:

```playground
relative
```

```bash
ls ../photos
```

```text
beach.jpg
```

That is what `photos` holds, next to `projects`. Type `pwd` after it: you are still in
`projects`.

**tree** draws a folder and everything under it:

```playground
tree
```

```bash
tree projects
```

```text
projects
|-- blog
|   |-- drafts
|   `-- index.html
`-- shop
    `-- prices.txt

4 directories, 2 files
```

Each step to the right is one level down: `drafts` and `index.html` are in `blog`. The
count at the end takes `projects` too, so four folders. On your own computer the lines
may be drawn with other signs, but the shape is the same.

`tree -L 1` stops after one level, `tree -L 2` after two: useful on a big folder.
`tree -d` draws only the folders. Try `tree -L 1 projects` here: only `blog` and `shop`
are left.

---

## Mission: From Where You Stand

Go to the folder where Halvenor keeps its client exports. Then, without leaving it,
list the bank's config folder with a path that starts where you stand.

**Expected result**

You stand in the exports folder, and the names of the config files are on the screen.
