A file that travels can arrive broken, or changed on the way. A **checksum** is a long
number worked out from every byte of a file: change one byte and the number is
completely different. Two people who get the same number have the same file.

Try it in the practice folder below:

```playground
sum
```

```bash
sha256sum report.pdf
```

```text
d3172505f1f62a5c94f5a58947cea465adcf29b6a9e1644a2e6a37d1df682d8f  report.pdf
```

64 signs, then the name. Run it again: the same number. Add one character to the file,
`echo x >> report.pdf`, and run it once more: a completely different number.

Save the lines in a file, send it with the files, and the other side checks them all with
`-c`:

In the practice folder below, `SHA256SUMS` was made already, and then a line was added
to `slides.pdf`. Run only the second line, the check:

```playground
check
```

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
Downloads of Linux itself come with such a file, for the same reason. `cat SHA256SUMS`
shows the two lines the check read.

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
