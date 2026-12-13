```message
Maya: For CyberStars commits, please use your team address, you@cyberstars.example. But only in this repository: your other projects should keep your own address.
```

Git reads its settings from three places, each more precise than the last:

| Level  | Flag                   | File             | Applies to                 |
| ------ | ---------------------- | ---------------- | -------------------------- |
| system | `--system`             | `/etc/gitconfig` | every user of the computer |
| global | `--global`             | `~/.gitconfig`   | all your repositories      |
| local  | `--local` (or no flag) | `.git/config`    | this repository only       |

When a setting is in several places, the most precise one wins: local over global over
system. So you set your name once, globally, and change only what differs in the one
repository that needs it:

```bash
git config --local user.email work@example.com
```

To see each setting and the file it comes from:

```bash
git config --list --show-origin
```

And to read one: `git config user.email` gives the one that wins here,
`git config --global user.email` the global one.

---

## Mission: A Team Address Here Only

Make your commits in this repository use the email `you@cyberstars.example`, and keep
`you@example.com` for every other repository.

**Expected result**

In this repository, your email is `you@cyberstars.example`; your global email is still
`you@example.com`.
