Every piece of work starts with its folders: one for the code, one for the data, one
for the results. **mkdir** (make directory) makes them.

Try it in the practice folder below:

```playground
make
```

```bash
mkdir reports
```

`mkdir` prints nothing when it works. Type `ls` and `reports` is there.

Name several and it makes them all:

```playground
several
```

```bash
mkdir drafts photos music
```

`ls` now shows three new folders: `drafts`, `music` and `photos`.

A path makes a folder inside another, but only if the one above exists already:

```bash
mkdir trip/photos
```

```text
mkdir: cannot create directory 'trip/photos': No such file or directory
```

`-p` (parents) makes every missing folder on the way, and stays quiet when the folder
is already there:

Try both in the practice folder below: first `mkdir trip/photos`, which gives the error above, then:

```playground
parents
```

```bash
mkdir -p trip/photos/day-1
```

This time no error: `trip`, `trip/photos` and `day-1` were all made. `tree trip` draws them:

```text
trip
`-- photos
    `-- day-1

3 directories, 0 files
```

Run the same `mkdir -p` again: it stays quiet, since the folders are there already.

The shell can also write a list for you with **braces**: `trip/{photos,maps}` becomes
`trip/photos trip/maps` before `mkdir` even sees it, so this makes both:

```playground
braces
```

```bash
mkdir -p trip/{photos,maps}
```

`ls trip` shows `maps` and `photos`. One command, two folders.

No spaces inside the braces, or the shell reads them as separate words. Try
`mkdir -p trip/{a, b}` in the same practice folder: the shell splits it into `trip/{a,`
and `b}`. `ls` shows an odd folder `b}` next to `trip`, and `ls trip` shows `{a,`.

A name that starts with a dot makes a hidden folder, like every hidden name: plain `ls`
won't show it.

---

## Mission: A Place of Your Own

Up to now you only looked. From here on you will gather what you find, and you need a
place for it on this server, under a name nobody looks at twice.

In your home folder, make a hidden folder `.cache-sync` with three folders inside it:
`notes`, `proof` and `tools`. Use as few commands as you can.

**Expected result**

`.cache-sync` exists in your home folder, and inside it `notes`, `proof` and `tools`.
