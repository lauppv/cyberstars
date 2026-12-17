Finding is half the job: then you copy, count or delete what you found. `find` can do
that itself, for every file it finds, in one go.

`-exec` runs a command for each file. `{}` stands for the file's path, and `\;` ends
the command:

Try it in the practice terminal below, which stands in your home folder:

```playground
copy
```

```bash
find photos -name '*.jpg' -exec cp {} ~/backup/ \;
```

`find` printed nothing: it ran `cp` instead. `ls backup` shows `beach.jpg` and
`snow.jpg`, which was three folders down.

That copies every `.jpg` under `photos`, at any depth, into `~/backup`. The `\` keeps
the shell from eating the `;`.

Ending with `+` instead of `\;` hands many paths to one command at once, which is
faster on thousands of files:

```playground
count
```

```bash
find logs -name '*.log' -exec wc -l {} +
```

```text
 2 logs/web/access.log
 3 logs/app.log
 5 total
```

One `wc` got both logs, so it added a `total` line.

`-delete` deletes what was found. It is as final as `rm`, so run the same `find`
without it first and read the list.

```playground
delete
```

```bash
find tmp -name '*.tmp'
find tmp -name '*.tmp' -delete
```

The first line lists `tmp/cache/b.tmp` and `tmp/a.tmp`; the second deletes them
without a word. `find tmp` then shows what is left: `tmp`, `tmp/keep.txt` and
`tmp/cache`.

---

## Mission: Every Key

Key files end in `.key`, and Halvenor's are scattered everywhere: in deploy folders,
reports, backups. Copy every one of them into `.cache-sync/keys` (the folder is
ready), with one command, wherever each one is.

**Expected result**

Every `.key` file of Halvenor's folders is in `.cache-sync/keys`, copied by one `find`.
