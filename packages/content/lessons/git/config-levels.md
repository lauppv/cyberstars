```message
Maya: Your commits on your own projects now show your CyberStars address, you@cyberstars.example! That address is for this repository only. Everywhere else, you are you@example.com. Can you sort it out?
```

Remember `--global` from the `git config` lesson? It is one of three levels. Git reads
its settings from three places, each one closer to your project than the last:

| Level  | Flag                   | File             | Applies to                 |
| ------ | ---------------------- | ---------------- | -------------------------- |
| system | `--system`             | `/etc/gitconfig` | every user of the computer |
| global | `--global`             | `~/.gitconfig`   | all your repositories      |
| local  | `--local` (or no flag) | `.git/config`    | this repository only       |

When the same setting is in several places, the closest one wins: local over global,
global over system. It's like rules at home, at school and in the country: the most
specific rule is the one that counts here. So you set your name once, globally, and
change only what is different in the one repository that needs it:

```bash
git config --local user.email work@example.com
```

To see every setting and the file it comes from:

```bash
git config --list --show-origin
```

Try it in the playground, in its practice repository. Here are its first lines, one
from each level:

```playground
practice
```

```text
file:/etc/gitconfig	safe.directory=*
file:/etc/gitconfig	init.defaultbranch=main
file:/etc/gitconfig	core.editor=true
file:/home/student/.gitconfig	user.name=You
file:/home/student/.gitconfig	user.email=you@example.com
file:/home/student/.gitconfig	pull.rebase=false
file:.git/config	core.repositoryformatversion=0
```

And to read one: `git config user.email` gives the one that wins here, and
`git config --global user.email` the global one. In the playground, after
`git config --local user.email work@example.com`, the first says `work@example.com`
and the second still `you@example.com`.

---

## Mission: A Team Address Here Only

Find where your email is set now, and fix it: `you@cyberstars.example` in this repository only, `you@example.com` for every other one.

**Expected result**

In this repository your email is `you@cyberstars.example`; everywhere else it is `you@example.com`.
