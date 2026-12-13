The owner of a file may change its permissions, whatever they are now. **chmod** (change
mode) does it, and the easiest way to write the change is with letters:

```bash
chmod u+x build.sh
```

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
