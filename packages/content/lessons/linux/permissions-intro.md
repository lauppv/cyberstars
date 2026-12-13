Every file says who may do what with it. `ls -l` shows it, in the first column:

```bash
ls -l
```

```text
-rwxr-xr-x 1 ana staff 220 Mar 3 10:02 build.sh
-rw-r----- 1 ana staff 940 Mar 3 10:05 notes.txt
drwx------ 2 ana staff 4096 Mar 3 10:07 private
```

The first character is the kind: `-` a file, `d` a folder, `l` a link. Then come three
groups of three letters:

| Letters      | For                                         |
| ------------ | ------------------------------------------- |
| first `rwx`  | the **user** who owns the file (`ana` here) |
| second `rwx` | the **group** it belongs to (`staff`)       |
| third `rwx`  | **others**: everyone else                   |

In each group, `r` is read, `w` write (change), `x` execute (run). A `-` means that
right is missing. So `-rw-r-----` reads: the owner may read and change it, the group may
only read it, others may do nothing.

For a folder the letters mean a little more: `r` lists its names, `w` adds or removes
files in it, and `x` lets you go in, with `cd` or through a path.

After the letters come the owner and the group, the size, the time of the last change
and the name.

---

## Mission: The Open Door

The admins' jobs live in `halvenor/ops/jobs`, and their notes say one of them has
permissions nobody fixed. Look at the long listing of that folder and find the
**script that every user on the server may change**. Copy it, and only it, into
`~/.cache-sync/proof`.

**Expected result**

The long listing of the jobs folder is on the screen, and the one script everyone may
change is copied into `.cache-sync/proof`, alone.
