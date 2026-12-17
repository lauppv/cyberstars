A folder of many files is awkward to send, copy or keep. **tar** packs files and folders
into one file, an **archive**, keeping their names, folders and permissions.

Try it in the practice folder below:

```playground
pack
```

```bash
tar -cf photos.tar photos
```

`tar` prints nothing; `ls` shows `photos.tar` beside `photos`. Then `tar -tf photos.tar`
lists what went in:

```text
photos/
photos/mountains.jpg
photos/beach.jpg
```

The folder, then its two files.

The letters after `-` say what to do:

| Letter   | Means                                                |
| -------- | ---------------------------------------------------- |
| `c`      | **c**reate an archive                                |
| `f name` | the archive's **f**ile name, right after the `f`     |
| `v`      | **v**erbose: prints each name as it goes in          |
| `t`      | lists what an archive holds, instead of creating one |

Names go into the archive as you wrote them. `tar -cf a.tar photos` stores
`photos/beach.jpg`; `tar -cf a.tar ~/photos` stores the longer path. To pack a folder
from somewhere else and still keep the names short, `-C dir` makes `tar` work from inside
`dir` first:

This practice terminal stands in your home folder, with the pictures in
`~/pictures/photos`:

```playground
from
```

```bash
tar -cf ~/backup/photos.tar -C ~/pictures photos
```

`tar -tf backup/photos.tar` shows short names that start at `photos/`, not
`home/student/pictures/photos/`.

`tar -tf photos.tar` lists the archive, without unpacking anything.

---

## Mission: One File

The proof is spread over `.cache-sync/proof`. Pack the whole folder into
`~/.cache-sync/out/proof.tar`, with names that start at `proof/` (not at your home
folder). Then list the archive to check it.

**Expected result**

`.cache-sync/out/proof.tar` holds the `proof` folder and every file in it, named
`proof/...`, and its list was on the screen.
