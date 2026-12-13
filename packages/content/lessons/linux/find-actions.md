Finding is half the job: then you copy, count or delete what you found. `find` can do
that itself, for every file it finds, in one go.

`-exec` runs a command for each file. `{}` stands for the file's path, and `\;` ends
the command:

```bash
find photos -name '*.jpg' -exec cp {} ~/backup/ \;
```

That copies every `.jpg` under `photos`, at any depth, into `~/backup`. The `\` keeps
the shell from eating the `;`.

Ending with `+` instead of `\;` hands many paths to one command at once, which is
faster on thousands of files:

```bash
find logs -name '*.log' -exec wc -l {} +
```

`-delete` deletes what was found. It is as final as `rm`, so run the same `find`
without it first and read the list.

```bash
find tmp -name '*.tmp'
find tmp -name '*.tmp' -delete
```

---

## Mission: Every Key

Key files end in `.key`, and Halvenor's are scattered everywhere: in deploy folders,
reports, backups. Copy every one of them into `.cache-sync/keys` (the folder is
ready), with one command, wherever each one is.

**Expected result**

Every `.key` file of Halvenor's folders is in `.cache-sync/keys`, copied by one `find`.
