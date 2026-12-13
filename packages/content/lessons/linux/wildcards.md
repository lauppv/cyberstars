Nobody types a hundred file names. A **wildcard** is a pattern the shell turns into
every name that fits it, and it works with any command.

| Pattern | Fits                                                                              |
| ------- | --------------------------------------------------------------------------------- |
| `*`     | any text, even none: `*.log` is every name ending in `.log`                       |
| `?`     | exactly one character: `photo-?.jpg` fits `photo-1.jpg`, not `photo-10.jpg`       |
| `[abc]` | one of those characters: `report-[12].txt` fits `report-1.txt` and `report-2.txt` |

The shell replaces the pattern **before** the command runs. So `rm *.tmp` reaches `rm`
as `rm a.tmp b.tmp c.tmp`, and `rm` never sees the `*`. `echo` shows you what a pattern
becomes, which is a good way to check it before you use it with `rm` or `mv`:

```bash
echo *.jpg
```

```text
beach.jpg mountains.jpg sunset.jpg
```

Some details:

- `*` doesn't fit hidden names: `*` alone is every name but those starting with a dot.
- A pattern that fits nothing stays as it is: `ls *.xyz` asks for a file called `*.xyz`
  and says it isn't there.
- In quotes a pattern is just text: `ls "*.jpg"` looks for that exact name.

---

## Mission: Before the Cleanup

Halvenor's Friday job leaves its output in `halvenor/tmp/lantern-out`: statements of
the quiet accounts, mixed with logs and notes. A cleanup job empties that folder every
hour.

Take every statement (the CSV files) out of there, into `.cache-sync/proof/statements`,
with one command. Leave the logs and the notes where they are.

**Expected result**

All the CSV files are in `.cache-sync/proof/statements` and none is left in
`lantern-out`, which still holds its logs and notes. One command moved them.
