An empty file is often a start: a notes file you will fill, a marker that says "done",
a log a program will write to. **touch** makes one:

Try it in the practice folder below:

```playground
make
```

```bash
touch ideas.txt
```

`touch` prints nothing. Type `ls`: `ideas.txt` is there, and `ls -l ideas.txt` shows
its size, `0`.

Name several and it makes them all, in any folder that exists:

```playground
several
```

```bash
touch drafts/a.txt drafts/b.txt
```

`ls drafts` shows both: `a.txt` and `b.txt`.

If the file is already there, `touch` leaves what is in it alone and only moves its
time of last change to now. That is what its name means: it touches the file. Programs
that rebuild only what changed read that time, so `touch` is also a way to say "treat
this file as new".

`touch -d` sets another time instead of now, written as a date:

Type `ls -l report.txt` first in the practice folder below and look at the date, then:

```playground
time
```

```bash
touch -d '2026-01-31 09:00' report.txt
```

`ls -l report.txt` shows the new date now:

```text
-rw-r--r-- 1 student student 15 Jan 31  2026 report.txt
```

What is in it hasn't changed: `cat report.txt` still prints `Sales went up.`

A file made by `touch` is really empty: zero bytes. `ls -l` shows its size as `0`.

---

## Mission: Ready to Fill

Your folder `.cache-sync` is there. Make three empty files in it: `todo.txt` and
`seen.txt` in `notes`, and `.keep` in `proof`.

**Expected result**

The three files exist where the mission says, and each is empty: zero bytes.
