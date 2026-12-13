Archives and checks, in one table:

| Command                                           | Does                                              |
| ------------------------------------------------- | ------------------------------------------------- |
| `tar -czf a.tar.gz -C dir folder`                 | packs and compresses, names starting at `folder/` |
| `tar -tzf a.tar.gz`                               | lists it                                          |
| `tar -xzf a.tar.gz -C dir [names]`                | unpacks all of it, or only some names             |
| `gzip`, `gunzip`, `zcat`, `zgrep`                 | compresses, unpacks, reads compressed             |
| `sha256sum f > f.sha256`, `sha256sum -c f.sha256` | makes a checksum, checks it                       |

Pack, list, checksum, check: four steps, and the other side can trust what arrives.

---

## Mission: Ready to Hand Over

Make the final package for the journalist, in `~/.cache-sync/out`:

1. `halvenor-proof.tar.gz`, holding both the `proof` and the `notes` folders, with names
   starting at `proof/` and `notes/`.
2. `halvenor-proof.sha256`, its checksum line, made from inside `out`.
3. Check the package against it once.

**Expected result**

`halvenor-proof.tar.gz` holds the `proof` and `notes` folders, `halvenor-proof.sha256`
checks it `OK`, and the check was on the screen.
