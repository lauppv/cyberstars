```message
Diego: I want to change dark to night everywhere in the project. Can you do it? One commit for all of it.
```

**git grep** searches for a text in the files Git tracks. It is like `grep -r` from the
Linux course, but faster, and it never wanders into `.git` or into files Git ignores.

Try it in the playground, on the practice repository:

```playground
history
```

```bash
git grep -n and
```

```text
lists/list1:1:apples and pears
lists/list2:1:pens and paper
note1:1:buy milk, bread and eggs
note2:1:call Sam and Alex
```

Each line gives the file, the line number and the line itself. `-n` adds the line
numbers, `-l` lists only the names of the files, and `-i` ignores capital letters. It
searches your files as they are now, whether they are in a commit or not.

It can search an older commit too: give the commit after the text.

```bash
git grep -n "milk and bread" HEAD~5
```

```text
HEAD~5:note1:1:buy milk and bread
```

Today `note1` says `buy milk, bread and eggs`, so `git grep "milk and bread"` alone finds
nothing. Five commits back, it still said that.

---

## Mission: From Dark to Night

Change every `dark` in the files Git tracks to `night`, and commit it all in one commit.

**Expected result**

No tracked file says `dark` any more, each said `night` in its place, and `git status` says the working tree is clean.
