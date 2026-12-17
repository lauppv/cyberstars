Admins rarely write letters. They write three digits, one for each group: the user, the
group, others. Each digit adds up its rights:

| Right       | Worth |
| ----------- | ----- |
| `r` read    | 4     |
| `w` write   | 2     |
| `x` execute | 1     |

So `7` is `rwx` (4+2+1), `6` is `rw-` (4+2), `5` is `r-x` (4+1), `4` is `r--`, and `0` is
nothing.

| Number | Letters     | Used for                                                 |
| ------ | ----------- | -------------------------------------------------------- |
| `755`  | `rwxr-xr-x` | a script or folder everyone may use, only you may change |
| `644`  | `rw-r--r--` | a file everyone may read                                 |
| `700`  | `rwx------` | a private folder or script                               |
| `600`  | `rw-------` | a private file: passwords, keys                          |

In the practice folder below, `ls -l secrets.txt` shows `-rw-r--r--`: anyone may read
it. Then:

```playground
number
```

```bash
chmod 600 secrets.txt
```

`ls -l secrets.txt` now shows `-rw-------`, and `stat -c %a secrets.txt` prints `600`.
Before the change it printed `644`.

Unlike `u+x`, a number sets **all** the rights at once: whatever was there before is
replaced.

`stat -c %a file` prints a file's rights as a number.

---

## Mission: Close Your Hideout

So far `.cache-sync` is open to every account on the server. Lock it with numbers:

- the `.cache-sync` folder: everything for you, nothing for anyone else;
- the proof files `hx-moves.txt` and `report.txt`: you read and change them, nobody else
  anything;
- your script `tools/collect.sh`: you read, change and run it, nobody else anything.

**Expected result**

`.cache-sync` is `700`, the two proof files are `600`, and `collect.sh` is `700`, all set
with numbers.
