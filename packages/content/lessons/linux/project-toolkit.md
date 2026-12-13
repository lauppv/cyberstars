The last project asks for a tool you would keep using: one that tells you whether the
evidence is still exactly as you collected it. It brings together the course's scripts:
arguments, `if`, `$( )`, pipes, `while read`, exit codes and checksums.

A tool that others rely on answers in two ways at once: with words for people, and with
an exit status for other scripts. `0` all is well, `1` something changed, `2` the tool
couldn't even check.

---

## Mission: Still Intact?

Write `.cache-sync/tools/verify.sh`. Given a folder that holds files and a `SHA256SUMS`
of them:

- if the folder has no `SHA256SUMS`, it prints `No checksums in ` and the folder, and
  ends with status 2;
- if every file checks out, it prints `all N files intact` (N the number of lines in
  `SHA256SUMS`) and ends with status 0;
- otherwise it prints `changed: name` for each file that doesn't check out, in the
  order of `SHA256SUMS`, and ends with status 1.

Then run it on `~/.cache-sync/out`.

**Expected result**

The script answers as the list says on any folder, and its run on `.cache-sync/out`
printed that every file there is intact.
