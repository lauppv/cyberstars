```message
Camille: The about page is ready, can you put it in the next commit? Only the page, please. My colours in style.css were just a test, they are not ready.
```

A commit doesn't take every change in the folder. You choose what goes into it. Why?
Because sometimes you changed two things and only one of them is ready, like Camille
here: her page is ready, her colours are not.

The place where you put the changes you chose is the **staging area**. Think of it as a
box you are packing to send. You put things into the box one by one, and when you are
happy with it, you close it and send it. Closing the box is the commit.

So a change goes through three places:

1. the **work folder**, where you change your files;
2. the **staging area**, the box. You put a change there with **git add**;
3. the **history**. The box goes there with `git commit`, in the next lesson.

Watch how two files move, in a practice repository where the contact page is ready and
the new colours are not:

```places
{
  "steps": [
    {
      "caption": "In the practice repository, contact.html is a new page and colours.css has new colours. Both changes are only in the work folder.",
      "folder": [
        "colours.css",
        "contact.html"
      ],
      "staged": [],
      "history": [
        "Say hello on the home page",
        "Add the scores"
      ]
    },
    {
      "caption": "git add puts contact.html in the staging area. colours.css stays where it was.",
      "command": "git add contact.html",
      "folder": [
        "colours.css"
      ],
      "staged": [
        "contact.html"
      ],
      "history": [
        "Say hello on the home page",
        "Add the scores"
      ]
    },
    {
      "caption": "The next commit takes only what is in the staging area.",
      "command": "git commit -m \"Add the contact page\"",
      "folder": [
        "colours.css"
      ],
      "staged": [],
      "history": [
        "Add the contact page",
        "Say hello on the home page",
        "Add the scores"
      ]
    }
  ]
}
```

`git add` takes the names of the files to put in the box:

```bash
git add notes.txt todo.txt
```

There is also `git add .`, where the dot means "this folder". It takes every change in
the folder you are in, and in all the folders inside it. It's quick, but it takes
everything, also what you didn't mean to commit. When you are not sure, name the files
one by one.

Try it in the playground, on the same practice repository: put `contact.html` in the
box, and only it, then ask `git status`:

```playground
two-changes
```

```bash
git add contact.html
git status
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	new file:   contact.html

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   colours.css
```

`git status` lists `contact.html` under a new heading, "Changes to be committed": the
file is **staged**, it is in the box. `colours.css` stays under "Changes not staged".
In the playground's panel, `contact.html` moved from Changed to Staged. A new file
shows there with an `A`, for "added".

One thing surprises everybody at first. If you change a file again after `git add`,
the new change is not in the box. Git put the file in the box as it was at the moment
of `git add`, like a photo. So after a new change, add the file again.

---

## Mission: Only the Page

Put Camille's `about.html` in the staging area for the next commit. Her test in
`style.css` must not go in.

**Expected result**

`git status` lists `about.html` under "Changes to be committed" and `style.css` still
under "Changes not staged for commit".
