Looking after a machine, in one table:

| Command                                      | Does                                    |
| -------------------------------------------- | --------------------------------------- |
| `ps aux`, `pgrep -af name`                   | what runs, with full command lines      |
| `top -b -n 1 -o %MEM`, `ps aux --sort=-%mem` | who uses the most                       |
| `kill PID`, `kill -9 PID`                    | asks a process to stop, ends it at once |
| `df -h`, `du -sh *`                          | free space, what takes it               |
| `date +%F`, `history`                        | when, and what you did                  |

A health note puts these side by side, so the next person sees the machine as you saw
it.

---

## Mission: The Health Note

Write `~/.cache-sync/notes/health.txt` in three parts, each from a command:

1. Its first line: today's date as `YYYY-MM-DD`.
2. Then the line of every Halvenor process, with its PID and full command line (their
   command lines all hold `halvenor`).
3. Last, the line `df -h` prints for your home folder's disk, without its column names.

**Expected result**

`health.txt` starts with today's date, lists each Halvenor process with its command line,
and ends with the `df -h` line of your home's disk.
