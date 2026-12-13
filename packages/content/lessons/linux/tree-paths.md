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
`/home/student/photos`, and you stay where you are.

**tree** draws a folder and everything under it:

```bash
tree projects
```

```text
projects
├── blog
│   ├── drafts
│   └── index.html
└── shop
    └── prices.txt

3 directories, 2 files
```

`tree -L 1` stops after one level, `tree -L 2` after two: useful on a big folder. `tree
-d` draws only the folders.

---

## Mission: From Where You Stand

Go to the folder where Halvenor keeps its client exports. Then, without leaving it,
list the bank's config folder with a path that starts where you stand.

**Expected result**

You stand in the exports folder, and the names of the config files are on the screen.
