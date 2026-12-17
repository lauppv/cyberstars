The owner of a file may change its permissions, whatever they are now. **chmod** (change
mode) does it, and the easiest way to write the change is with letters.

In the practice folder below, `build.sh` is a small script. Look at it with
`ls -l build.sh`, then try to run it with `./build.sh`:

```playground
run
```

```text
-rw-r--r-- 1 student student 37 Mar  2  2026 build.sh
```

The terminal answers `Permission denied`: the owner has no `x`, so nobody may run it.
Give the owner that right:

```bash
chmod u+x build.sh
```

`chmod` prints nothing. Look again with `ls -l build.sh`:

```text
-rwxr--r-- 1 student student 37 Mar  2  2026 build.sh
```

The owner's part is now `rwx`, and `./build.sh` prints `Building... done.`

Read it in three parts: **who** (`u` the user who owns it, `g` the group, `o` others, `a`
all three), **how** (`+` adds, `-` takes away, `=` sets exactly), and **what** (`r`, `w`,
`x`).

| Written             | Does                                                  |
| ------------------- | ----------------------------------------------------- |
| `chmod u+x f`       | the owner may run it                                  |
| `chmod go-w f`      | the group and others may no longer change it          |
| `chmod a+r f`       | everyone may read it                                  |
| `chmod u=rw,go= f`  | the owner reads and writes, nobody else gets anything |
| `chmod -R u+rw dir` | the same change for the folder and everything in it   |

Try the table on `plan.txt`, a file anyone may read and change, `-rw-rw-rw-`. Run
`ls -l plan.txt` after each `chmod` to see what it did:

```playground
letters
```

```bash
chmod go-w plan.txt
```

```text
-rw-r--r-- 1 student student 17 Mar  2  2026 plan.txt
```

The `w` is gone for the group and for others, and the owner kept it. Then
`chmod u=rw,go= plan.txt` leaves `-rw-------`: `=` with nothing after it takes every
right away.

A file with no permissions at all, `----------`, can still be changed by its owner with
`chmod`: that is why owning a file matters more than its letters.

---

## Mission: The HR Room

Earlier, `find` complained about `halvenor/hr`. Look closely: the folder, and the file
in it, belong to your account, since the intern's backup job made them. The admins only
took every right away.

Give yourself back the rights you need, only for your account, with letters, and copy
the file inside `hr` into `~/.cache-sync/proof`.

**Expected result**

`halvenor/hr` is `rwx` for its owner and closed to everyone else, and the file from it is
copied into `.cache-sync/proof`.
