```message
Maya: Oliver's review is tomorrow and I'd like to see everything he committed. Can you list only his commits for me?
```

The team's history has grown: eighteen commits by six people. Reading all of it to find
one person's work takes a while. Luckily, `git log` can **filter** the history: show
only the commits that match what you ask for, like a sieve that keeps only what you
want.

Try each filter in the playground. Its practice repository has ten commits by five
people:

```playground
history
```

The first filter is the author:

```bash
git log --author=Sofia
```

`--author` keeps the commits whose author's name or email contains that text. So
`Sofia`, `Rossi` (her family name) and `sofia@example.com` all find her commits.
Careful with capital letters, because they matter: `sofia` with a small `s` doesn't
match her name, only her email, which is written in small letters.

Filters mix with the other options of `git log`. With `--oneline`, you get one line per
commit:

```bash
git log --oneline --author=Sofia
```

```text
670c6ab Fix the heading colour
018aa37 Add the colours
```

---

## Mission: Oliver's Work

List every commit Oliver made, one line each, and nobody else's.

**Expected result**

Oliver's commits, newest first, one line each with its short id and subject.
