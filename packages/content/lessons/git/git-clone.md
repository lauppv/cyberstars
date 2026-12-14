```message
Lukas: Welcome to the real setup! Until now you had your own copy of the project. From today we all share it through our server. First, get your copy from the server: it's at ~/server/cyberstars.git.
```

So far, the repository lived only on your computer. A real team keeps one shared copy
of it on a **server**, a computer that everyone can reach over the internet. It can be
a site like GitHub or GitLab, or the company's own machine. Each developer has a full
copy on their own computer, works there, and sends their commits to the server when
they are ready. The server is like the team's shared notebook, and everyone keeps a
copy at home.

To get your copy, you **clone** the repository. A clone is an exact copy:

```bash
git clone https://github.com/example/shop.git
```

Git makes a folder named after the repository, here `shop`, downloads every commit and
every branch into it, and switches to the main branch. Your copy is a full repository:
the whole history is on your computer, not only the newest files. You could keep
working even without internet.

### Where the server is

On a real team, the server has an address like the one above. In this course, the
team's server is a folder in your home, `~/server/cyberstars.git`, and Git talks to it
the same way:

```bash
git clone ~/server/practice.git
```

Try it in the playground. Its server folder holds a practice repository,
`~/server/practice.git`:

```playground
server
```

```text
Cloning into 'practice'...
done.
```

`ls practice` then lists its files. A repository whose name ends in `.git` is a
**bare** repository: it has the history,
but no work folder, because nobody works on the server itself. The folder Git makes
for your copy drops the `.git` from the name.

You can give the folder another name as a second argument:
`git clone ~/server/practice.git my-practice`.

---

## Mission: Your Own Copy

Clone the team's repository from `~/server/cyberstars.git` into a folder called
`cyberstars` in your home folder.

**Expected result**

`cyberstars` holds the team's files, and `git log` there shows their six commits.
