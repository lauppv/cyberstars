Everything that changes files, in one table:

| Command                      | Does                                             |
| ---------------------------- | ------------------------------------------------ |
| `mkdir -p a/b`               | makes folders, the missing ones on the way too   |
| `touch f`                    | makes an empty file, or moves its time to now    |
| `cp f g`, `cp -r d e`        | copies a file, a folder with everything in it    |
| `mv f g`                     | renames or moves a file or a folder              |
| `rm f`, `rmdir d`, `rm -r d` | deletes a file, an empty folder, a full folder   |
| `*.log`, `?`, `[ab]`         | many names in one pattern, replaced by the shell |
| `ln -s target name`          | a second name that leads to the target           |

Look before you change: `ls` first, then the command, then `ls` again.

---

## Mission: Start Clean

You start this server from nothing: there is no `.cache-sync` yet. Build it the way
the mission says, and leave nothing else in it:

- `.cache-sync/notes/todo.txt`: an empty file.
- `.cache-sync/proof/cache-0001.tmp` and `cache-0002.tmp`: copies of the first and the
  second half of Owen Pryce's note.
- `.cache-sync/proof/cache-0003.tmp`: a copy of the list of quiet accounts.
- `.cache-sync/pay.conf`: a link to Halvenor's payment config.

The originals stay where they are.

**Expected result**

`.cache-sync` holds exactly what the list says, each copy the same as its original,
and nothing else.
