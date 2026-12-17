```message
Maya: Lukas changed an email address before his holiday, and now our messages bounce. It should be team@cyberstars.dev. Which file? Only he knew.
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
7093d0b Fix note3
a9aeef2 Add note2
```

---

## Mission: The Address Lukas Left

Find the address Lukas wrote and change it to `team@cyberstars.dev`. Commit the fix,
with a message of your own.

**Expected result**

Lukas's address now reads `team@cyberstars.dev`. The other addresses in the repository
stay as they are.
