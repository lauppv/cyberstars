```message
Maya: Oliver's review is tomorrow and I'd like to see everything he committed. Can you list only his commits for me?
```

The team's history has grown: eighteen commits by six people. Reading all of it to find
one person's work takes a while. Luckily, `git log` can **filter** the history: show
only the commits that match what you ask for, like a sieve that keeps only what you
want. The first filter is the author:

```bash
git log --author=Camille
```

`--author` keeps the commits whose author's name or email contains that text. So
`Camille`, `Laurent` (her family name) and `camille@example.com` all find her commits.
Careful with capital letters, because they matter: `camille` with a small `c` doesn't
match her name, only her email, which is written in small letters.

Filters mix with the other options of `git log`. With `--oneline`, you get one line per
commit:

```bash
git log --oneline --author=Camille
```

```text
d9be63c Fix the footer colour
db5db8e Style the footer
962bf63 Make the title bigger
e359ce6 Add the page style
```

---

## Mission: Oliver's Work

List every commit Oliver made, one line each, and nobody else's.

**Expected result**

Oliver's commits, newest first, one line each with its short id and subject.
