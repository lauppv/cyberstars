`ps` is a photo; **top** is a live view. It refreshes every few seconds, with the busiest
processes on top, and above them a summary of the machine: how long it has been up, its
load, its memory.

```bash
top
```

Inside it, `M` sorts by memory, `P` by processor, and `q` quits.

In a script, or here, the live screen is in the way. `-b` (batch) prints instead of
redrawing, `-n 1` stops after one round, and `-o %MEM` sorts by memory:

Try it in the practice terminal below:

```playground
view
```

```bash
top -b -n 1 -o %MEM | head -n 12
```

The numbers change with every run. Among the processes, `music-p+` comes first: the
music player holds the most memory, and `top` cuts long names to fit with a `+`. Try
`ps aux --sort=-%mem | head -n 4` too: the same player on top, with its full command.

The first lines are the summary, then the column names, then the processes, the one
with the most memory first.

`ps` can sort too: `ps aux --sort=-%mem` lists the processes from the most memory to the
least. The `-` in front of `%mem` means "biggest first".

---

## Mission: The Heavy One

Something is eating the server's memory. Look at it two ways:

1. One round of `top`, sorted by memory.
2. A `ps` list sorted from the most memory down, cut to its column names and the one
   process that uses the most.

**Expected result**

`top`'s view sorted by memory is on the screen, and so is the line of the process that
uses the most memory, under the column names.
