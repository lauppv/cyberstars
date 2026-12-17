A CSV file, a log, the system's list of users: many files are columns split by one
character. **cut** keeps only the columns you ask for.

`-d` says what splits the columns (the delimiter), `-f` which ones to keep (the
fields):

Try it in the practice folder below:

```playground
columns
```

```bash
cut -d ',' -f 2 people.csv
```

```text
name
Ana Pop
Dan Ilie
```

The second column of each line, its title too. Try `cut -d ',' -f 1,3 people.csv`:
`id,city`, then each id with its city.

| Written  | Keeps                                                     |
| -------- | --------------------------------------------------------- |
| `-f 2`   | the second column                                         |
| `-f 1,3` | the first and the third                                   |
| `-f 2-4` | the second to the fourth                                  |
| `-c 1-5` | the first five characters of each line, no columns needed |

Without `-d`, `cut` splits on Tab. And it splits on **one** character: two spaces in a
row make an empty column between them, so for text lined up with many spaces, `awk`
(two lessons on) is the better tool.

Linux keeps its users in `/etc/passwd`, one per line, columns split by `:`. The first
column is the user's name.

---

## Mission: Who Lives Here, Who Was Hurt

Two lists:

1. Show on the screen the names of every user on this server, from `/etc/passwd`, one
   per line.
2. `data/exports/victims.csv` lists the clients who lost money. The journalist only
   needs their names and emails. Save those two columns, header line included, into
   `~/.cache-sync/proof/contacts.csv`.

**Expected result**

The server's user names are on the screen, one per line, and
`.cache-sync/proof/contacts.csv` holds the `name,email` columns of the victims list.
