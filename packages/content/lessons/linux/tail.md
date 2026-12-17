A log grows at its end: every new event is a new last line. So when something breaks,
the newest events are the last lines, and **tail** is the first command people type.

`tail` prints the last 10 lines of a file, and `-n` chooses how many:

Try it in the practice folder below:

```playground
last
```

```bash
tail -n 3 orders.log
```

```text
10:41 order 5521 paid
10:44 order 5522 paid
10:45 order 5523 cancelled
```

The three newest orders, the last one at the bottom. `orders.log` has 14 lines; type
`tail orders.log` to see the last ten.

Two more ways to use it:

| Command            | Does                                                                           |
| ------------------ | ------------------------------------------------------------------------------ |
| `tail -n +20 file` | prints from line 20 to the end                                                 |
| `tail -f file`     | keeps the file open and prints each new line as it is written; Ctrl+C stops it |

In the practice folder, `tail -n +12 orders.log` prints lines 12 to 14: the same three
orders. `tail -f` is how admins watch a server live. It needs a screen that stays open, so it
doesn't fit the terminal here.

A line of a web server's access log says who asked (an address), when, for what page,
and what the server answered: `200` means OK, `403` forbidden, `404` not found.

---

## Mission: Did Anyone Notice?

The intern's account has been asking the bank's website for pages. Show the last 20
lines of the web server's access log, the newest events, and see whether the server
let it in.

**Expected result**

The last 20 lines of the access log are on the screen, and nothing else.
