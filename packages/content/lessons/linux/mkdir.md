Every piece of work starts with its folders: one for the code, one for the data, one
for the results. **mkdir** (make directory) makes them.

```bash
mkdir reports
```

Name several and it makes them all:

```bash
mkdir drafts photos music
```

A path makes a folder inside another, but only if the one above exists already:

```bash
mkdir trip/photos
```

```text
mkdir: cannot create directory 'trip/photos': No such file or directory
```

`-p` (parents) makes every missing folder on the way, and stays quiet when the folder
is already there:

```bash
mkdir -p trip/photos/day-1
```

The shell can also write a list for you with **braces**: `trip/{photos,maps}` becomes
`trip/photos trip/maps` before `mkdir` even sees it, so this makes both:

```bash
mkdir -p trip/{photos,maps}
```

No spaces inside the braces, or the shell reads them as separate words.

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
