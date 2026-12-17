Two versions of a file, hundreds of lines each, and somewhere a few of them differ.
**diff** finds those lines for you:

Try it in the practice folder below:

```playground
compare
```

```bash
diff old.txt new.txt
```

```text
3c3
< port = 80
---
> port = 8080
7d6
< debug = on
```

Read each block by its header: `3c3` means line 3 of the first file was **c**hanged into
line 3 of the second. `7d6` means line 7 was **d**eleted (it would have come after line
6 of the second file); `a` means lines were **a**dded. Lines with `<` come from the first
file, lines with `>` from the second.

When `diff` prints nothing, the files are the same.

| Option | Does                                                                                                |
| ------ | --------------------------------------------------------------------------------------------------- |
| `-u`   | the "unified" layout, with `-` and `+` and a few lines around each change, the one code reviews use |
| `-q`   | only says whether the files differ                                                                  |
| `-r`   | compares two folders, file by file                                                                  |

Try `diff -q old.txt new.txt` on the same two files: `Files old.txt and new.txt differ`.
Then `diff -u old.txt new.txt`: the changed lines get `-` and `+`, with the lines around
them.

---

## Mission: Before the Audit

`payments.conf` was changed the night before the audit. A copy from before is in the
backups: `backups/daily/payments.conf.bak`. Show what changed between the backup and
today's file, in diff's plain layout.

**Expected result**

The plain `diff` of the backup and today's `payments.conf` is on the screen: every line
that changed, went or came.
