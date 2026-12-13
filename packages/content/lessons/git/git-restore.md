```message
Camille: Oops. I tried a pink background in style.css and now the whole site is pink. Can you put the file back as it was? Keep your link in index.html, that one is good.
```

Everyone breaks things. Git's best feature is that almost every mistake can be
undone. This part of the course is about undoing.

The simplest case: you changed a file, did not stage it, and you want it back as it
was in the last commit. **git restore** does that:

```bash
git restore menu.css
```

The file goes back to the version of the last commit. Your other files stay as they
are.

Careful: the changes you throw away were never saved in a commit, so Git cannot
bring them back. Run `git diff` first if you are not sure what you would lose.

### More than one file

`git restore` takes several names, and `.` for every file in the folder:

```bash
git restore menu.css footer.css
git restore .
```

`git restore .` is a big broom. Here it would also take away your link in
`index.html`.

You will also meet the older way to say the same thing, `git checkout -- menu.css`.
It works too, but `git restore` is the one made for it.

---

## Mission: Not Pink

Put `style.css` back as it was in the last commit. Your link in `index.html` must
stay.

**Expected result**

`git status` lists only `index.html` as changed.
