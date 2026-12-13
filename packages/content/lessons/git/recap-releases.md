```message
Maya: People found a typo on 2.1: the README says "Lern to code". It's on main too.
Lukas: Then it's 2.1.1. Fix it on the release branch, set VERSION to 2.1.1, tag it, push it all. Merge the release into main so the fix lands there too, and make me the download file.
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

1. On `release-2.1`, fix `Lern` to `Learn` in `README.md`, committed as
   `Fix a typo in the README`.
2. Set `VERSION` to `2.1.1`, committed as `Set the version to 2.1.1`.
3. Tag that commit `v2.1.1`, annotated, with the message `Release 2.1.1`.
4. Push `release-2.1` and the tag.
5. Merge `release-2.1` into `main`, and push `main`.
6. Make `~/cyberstars-2.1.1.tar.gz` from `v2.1.1`, inside a folder `cyberstars-2.1.1`.

**Expected result**

On the server, `release-2.1` ends with your two commits, with the annotated tag `v2.1.1`
on the second; `main` has them, and Camille's footer too. The archive exists.
