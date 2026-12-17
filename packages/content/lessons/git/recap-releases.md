```message
Maya: People found a typo on 2.1: the README says "Lern to code". It's on main too.
Lukas: Then it's 2.1.1. On the release branch: the fix as "Fix a typo in the README", then VERSION at 2.1.1 as "Set the version to 2.1.1", tagged v2.1.1 with the message "Release 2.1.1". Push it all. Then the fix goes into main too, merged, and I need the download file: ~/cyberstars-2.1.1.tar.gz, everything in a folder cyberstars-2.1.1.
```

A patch release, a small version with only bug fixes, goes from start to download like
this:

- fixes go on the release branch, not on `main`;
- the version goes up in its last part, `2.1.0` → `2.1.1`;
- an annotated tag marks it, pushed by its name;
- the release branch is merged into `main`, so no fix is lost;
- `git archive` packs the tag for download.

---

## Mission: Version 2.1.1

Ship 2.1.1 as Lukas asked, from the release branch to the server, then bring it into `main` and make the download file.

**Expected result**

On the server, `release-2.1` ends with your two commits, with the annotated tag `v2.1.1` on the second; `main` has them, and Camille's footer too. The archive exists.
