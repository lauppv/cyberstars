You rarely know which file holds what you want. So you search a whole folder, and
every folder inside it.

`-r` (recursive) makes `grep` go through a folder and everything under it. Each match
comes with the file it was found in:

Try it in the practice folder below:

```playground
search
```

```bash
grep -r TODO projects
```

```text
projects/blog/build.sh:# TODO: add the images
projects/shop/cart.js:// TODO: check the total
```

Two files under `projects`, each with its path in front of the line. Try the options
below on it: `grep -rl TODO projects` prints only the two paths, and
`grep -ri TODO projects` also finds `todo:` in `projects/blog/notes.txt`.

With no folder named, `grep -r` searches the folder you stand in, and the paths start
from there.

Two options go well with it:

| Option             | Does                                                     |
| ------------------ | -------------------------------------------------------- |
| `-l`               | prints only the names of the files that match, each once |
| `--include='*.sh'` | searches only the files whose name fits the pattern      |

`-ri` together searches every folder and ignores capitals: often the first thing to
try.

---

## Mission: The Vault

The admins keep a vault of passwords, and somewhere among Halvenor's two hundred files
one of them wrote the vault's password into a file. Stand in the bank's main folder and
search all of it.

**Expected result**

The line that holds the vault's password is on the screen, with the path of the file
it is in.
