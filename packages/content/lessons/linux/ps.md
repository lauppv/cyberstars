Every program that runs is a **process**, with a number of its own, the **PID**
(process ID). When a server is slow, the first question is what is running on it.

**ps** lists processes. Alone it shows only the ones started from your terminal. To see
every process on the machine with its full command line:

Try it in the practice terminal below, where two programs are running:

```playground
list
```

```bash
ps aux
```

```text
USER   PID %CPU %MEM    VSZ   RSS TTY  STAT START TIME COMMAND
ana      1  0.0  0.1   4200  3100 ?    Ss   09:00 0:00 /sbin/init
ana    412  0.3  1.2  98000 24000 ?    S    09:01 0:04 /usr/bin/backup --daily
```

Your list will be a little longer than this one, and its numbers will differ: the
PIDs, the times, how much each one uses. Find `/usr/bin/backup --daily` and
`/usr/bin/music-player --shuffle` in it, and `ps aux` itself, near the end.

The columns that matter most: `PID`, `%CPU` and `%MEM` (how much of the processor and
the memory it uses), and `COMMAND`, the full command line it was started with.
`ps -ef` is another common way to ask for the same list.

To find one process without reading the whole list, **pgrep** searches them by name;
`-a` prints each match's full command line beside its PID, and `-f` searches the whole
command line, not only the name:

```playground
find
```

```bash
pgrep -af backup
```

```text
412 /usr/bin/backup --daily
```

Your PID will be another number. `pgrep backup`, without `-af`, prints the number
alone.

---

## Mission: The Night Shift

Halvenor's server has been slow since last night. Show every process on it, each with
its full command line. Then find the line of the client export job alone, by its name.

**Expected result**

The full list of processes, with their command lines, is on the screen, and so is the
export job's line with its PID, found by name.
