A whole folder can go with one command, and that is exactly why people are careful with
it.

**rmdir** (remove directory) deletes a folder only if it is empty. If anything is still
inside, it refuses:

Try it in the practice folder below:

```playground
rmdir
```

```bash
rmdir old-drafts
```

```text
rmdir: failed to remove 'old-drafts': Directory not empty
```

`old-drafts` still holds `plan.txt`, so it stays. The folder `empty` holds nothing:
`rmdir empty` removes it without a word, and `ls` shows only `old-drafts`.

That makes `rmdir` the safe one: it can't take anything with it.

A folder with files in it goes with `rm -r` (recursive): the folder and everything
under it, at any depth.

In the practice folder below, `tree old-project` first shows what will go: three
files in three folders. Then:

```playground
recursive
```

```bash
rm -r old-project
```

`ls` shows only `notes.txt`: `old-project` went with everything under it.

`rm -rf` adds `-f` (force): no questions, no complaint about a file that isn't there.
It is the most dangerous command most people ever type, because one wrong path deletes
the wrong tree. Read the path twice before you press Enter, and prefer `rm -ri` when you
are not sure: it asks about every file.

---

## Mission: Two Folders Too Many

`.cache-sync` has two folders you no longer need: `old-empty`, which holds nothing, and
`scratch`, which is full of test files.

Remove both. Keep `notes`, `proof` and `tools`.

**Expected result**

`old-empty` and `scratch` are gone, and `notes`, `proof` and `tools` are still in
`.cache-sync`.
