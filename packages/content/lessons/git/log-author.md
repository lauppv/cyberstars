```message
Maya: Oliver's review is tomorrow and I'd like to see everything he committed. Can you list only his commits for me?
```

The team's history has grown: eighteen commits by six people. Reading all of it to
find one person's work takes a while. `git log` can **filter** the history, and the
first filter is the author:

```bash
git log --author=Camille
```

`--author` keeps the commits whose author's name or email contains that text, so
`Camille`, `Laurent` and `camille@example.com` all work. Its case matters: `camille`
finds only the email.

Every filter mixes with the other options of `git log`. With `--oneline`, each commit
is one line:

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
