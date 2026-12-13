A process that hangs won't stop on its own. **kill** sends it a **signal**, a message
that asks it to stop, by its PID:

```bash
kill 412
```

Without saying which, `kill` sends `TERM`, the polite request: the program may save its
work and end cleanly. Most do.

A program that is stuck, or that ignores `TERM`, needs `KILL`, which the program can't
catch or refuse: the system ends it at once.

```bash
kill -9 412
```

`-9` and `-KILL` are the same signal. Use it last: the program gets no chance to clean
up, so ask politely first and wait a moment.

| Command       | Does                                             |
| ------------- | ------------------------------------------------ |
| `kill PID`    | asks it to stop (`TERM`)                         |
| `kill -9 PID` | ends it at once (`KILL`)                         |
| `pkill name`  | sends the signal to every process with that name |
| `kill -l`     | lists every signal                               |

`pgrep` finds the PID first. Your account may only stop its own processes; `root` may
stop any.

---

## Mission: Unstick It

The client export has been hanging all night and holds the server's memory. Stop it.
It doesn't answer a polite request, so check it is really gone. The web server and the
mail queue must keep running.

**Expected result**

The export job is no longer running, ended with `KILL`, and the web server and the mail
queue still are.
