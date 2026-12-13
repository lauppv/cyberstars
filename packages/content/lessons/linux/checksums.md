A file that travels can arrive broken, or changed on the way. A **checksum** is a long
number worked out from every byte of a file: change one byte and the number is
completely different. Two people who get the same number have the same file.

```bash
sha256sum report.pdf
```

```text
9f2c4e...a71b  report.pdf
```

Save the lines in a file, send it with the files, and the other side checks them all with
`-c`:

```bash
sha256sum *.pdf > SHA256SUMS
sha256sum -c SHA256SUMS
```

```text
report.pdf: OK
slides.pdf: FAILED
sha256sum: WARNING: 1 computed checksum did NOT match
```

`OK` means the file is exactly the one the sum was made from; `FAILED` means it isn't.
Downloads of Linux itself come with such a file, for the same reason.

---

## Mission: Can It Be Trusted?

1. The admins' daily backups in `halvenor/backups/daily` come with a `SHA256SUMS` file.
   Check every backup against it.
2. Make the checksum of your `proof.tar.gz` and save it beside it, in
   `~/.cache-sync/out/proof.tar.gz.sha256`, so the journalist can check it. Check it
   yourself once, from the `out` folder.

**Expected result**

The result of checking the daily backups is on the screen, with the one that fails, and
`proof.tar.gz.sha256` holds the checksum line of `proof.tar.gz`, which checks `OK`.
