```message
Camille: I made a new file, file4, and it's ready. Can you put it in the next commit? Only file4, please. My change in file2 was just a test, it's not ready.
```

A commit doesn't take every change in the folder. You choose what goes into it. Why?
Because sometimes you changed two things and only one of them is ready, like Camille
here: her `file4` is ready, her change to `file2` is not.

The place where you put the changes you chose is the **staging area**. Think of it as a
box you are packing to send. You put things into the box one by one, and when you are
happy with it, you close it and send it. Closing the box is the commit.

So a change goes through three places:

1. the **work folder**, where you change your files;
2. the **staging area**, the box. You put a change there with **git add**;
3. the **history**. The box goes there with `git commit`, in the next lesson.

Watch how two files move, in a practice repository where the new `note4` is ready and
the change to `note2` is not:

```places
{
  "steps": [
    {
      "caption": "In the practice repository, note4 is a new file and note2 has a change. Both changes are only in the work folder.",
      "folder": [
        "note2",
        "note4"
      ],
      "staged": [],
      "history": [
        "Change note1",
        "Add note3"
      ]
    },
    {
      "caption": "git add puts note4 in the staging area. note2 stays where it was.",
      "command": "git add note4",
      "folder": [
        "note2"
      ],
      "staged": [
        "note4"
      ],
      "history": [
        "Change note1",
        "Add note3"
      ]
    },
    {
      "caption": "The next commit takes only what is in the staging area.",
      "command": "git commit -m \"Add note4\"",
      "folder": [
        "note2"
      ],
      "staged": [],
      "history": [
        "Add note4",
        "Change note1",
        "Add note3"
      ]
    }
  ]
}
```

`git add` takes the names of the files to put in the box:

```bash
git add note1 note3
```

There is also `git add .`, where the dot means "this folder". It takes every change in
the folder you are in, and in all the folders inside it. It's quick, but it takes
everything, also what you didn't mean to commit. When you are not sure, name the files
one by one.

Try it in the playground, on the same practice repository: put `note4` in the box, and
only it, then ask `git status`:

```playground
two-changes
```

```bash
git add note4
git status
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	new file:   note4

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   note2
```

`git status` lists `note4` under a new heading, "Changes to be committed": the file is
**staged**, it is in the box. `note2` stays under "Changes not staged".

One thing surprises everybody at first. If you change a file again after `git add`,
the new change is not in the box. Git put the file in the box as it was at the moment
of `git add`, like a photo. So after a new change, add the file again.

---

## Mission: Only file4

Put Camille's `file4` in the staging area for the next commit. Her test in `file2` must
not go in.

**Expected result**

`git status` lists `file4` under "Changes to be committed" and `file2` still under
"Changes not staged for commit".
