`tar` puts files together but doesn't make them smaller. **gzip** does: text often
shrinks to a tenth of its size.

In the practice folder below, `big.log` has 400 lines, 10,400 bytes; `ls -l` shows it.
Then:

```playground
compress
```

```bash
gzip big.log
```

`ls -l` shows `big.log.gz` alone, 258 bytes: the same lines repeat, so they pack very
small. `zcat big.log.gz | head -n 2` reads its first lines, and `gunzip big.log.gz`
brings `big.log` back.

`big.log` is **replaced** by `big.log.gz`. `gunzip big.log.gz` (or `gzip -d`) brings it
back. `-k` keeps the original beside the compressed one.

Compressed text can still be read without unpacking it, with the `z` versions of the
usual tools:

| Command              | Like                                                           |
| -------------------- | -------------------------------------------------------------- |
| `zcat file.gz`       | `cat`                                                          |
| `zless file.gz`      | `less`                                                         |
| `zgrep word file.gz` | `grep`; with many files, each match comes with its file's name |

`tar` and `gzip` are used together so often that `tar` can do both: `z` compresses the
archive as it is made, and unpacks it again.

```playground
tar
```

```bash
tar -czf photos.tar.gz photos
tar -xzf photos.tar.gz
```

Run the first line, then `ls`: `photos.tar.gz` is there. `tar -tzf photos.tar.gz` lists
it, with a `z` for the compression.

A `.tar.gz` (or `.tgz`) is the usual way to share a folder on Linux.

---

## Mission: Old Logs, Small Proof

1. The old app logs in `halvenor/app/logs/archive` are compressed. Without unpacking
   them, show every line in all of them that mentions an HX account.
2. Compress `~/.cache-sync/out/proof.tar` with `gzip`.

**Expected result**

The HX lines of the compressed logs are on the screen, each with its file, and
`.cache-sync/out` holds `proof.tar.gz` instead of `proof.tar`.
