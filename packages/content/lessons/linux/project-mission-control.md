This project asks for everything since the start of the course: finding your way,
files, search, pipes, text tools and processes, on one messy night.

Plan before you type: look first (`ps`, `ls`, `du`), act second (`kill`, `rm`), write the
note last. Check each step before the next.

---

## Mission: The Night Shift

Last night's two export jobs, `export-clients` and `export-cards`, both hung. Clean up
after them:

1. Stop both export jobs. One of them doesn't answer a polite request. The web server
   must keep running.
2. Each job left `.part` files in `halvenor/data/exports/tmp`. Delete every `.part` file
   there, and nothing else.
3. Their log is `halvenor/app/logs/export.log`. Save each different error message in it
   once, sorted A to Z, into `~/.cache-sync/notes/night-shift.txt`: only the message,
   the words after `ERROR `, without the date and time.

**Expected result**

No export job is running and the web server is. `halvenor/data/exports/tmp` has no
`.part` files left and keeps everything else. `night-shift.txt` lists each error message
of the log once, A to Z.
