```message
Camille: The about page is ready, can you put it in the next commit? Only the page, please. My colours in style.css were just a test, they are not ready.
```

A commit does not take every change in the folder. You choose what goes in. The
place where you put the chosen changes is the **staging area**: think of it as a
box you fill before you close it and send it.

So a change goes through three places:

1. the **work folder**, where you change files;
2. the **staging area**, with **git add**;
3. the **history**, with `git commit`, in the next lesson.

```places
{
  "steps": [
    {
      "caption": "You wrote about.html and changed style.css. Both changes are only in your work folder.",
      "folder": [
        "about.html",
        "style.css"
      ],
      "staged": [],
      "history": [
        "Add a footer",
        "Make the title bigger"
      ]
    },
    {
      "caption": "git add puts about.html in the staging area. style.css stays where it was.",
      "command": "git add about.html",
      "folder": [
        "style.css"
      ],
      "staged": [
        "about.html"
      ],
      "history": [
        "Add a footer",
        "Make the title bigger"
      ]
    },
    {
      "caption": "The next commit takes only what is in the staging area.",
      "command": "git commit -m \"Add the about page\"",
      "folder": [
        "style.css"
      ],
      "staged": [],
      "history": [
        "Add the about page",
        "Add a footer",
        "Make the title bigger"
      ]
    }
  ]
}
```

`git add` takes the files you name:

```bash
git add notes.txt todo.txt
```

`git add .` takes every change in the folder you are in, and below it. It is quick,
but it takes everything, also what you did not mean to commit. Name the files when
you are not sure.

After `git add`, `git status` lists the file under "Changes to be committed": it is
staged. If you change the file again after adding it, the new change is not staged.
Git staged the file as it was when you ran `git add`, so add it again.

---

## Mission: Only the Page

Put Camille's `about.html` in the staging area for the next commit. Her test in
`style.css` must not go in.

**Expected result**

`git status` lists `about.html` under "Changes to be committed" and `style.css` still
under "Changes not staged for commit".
