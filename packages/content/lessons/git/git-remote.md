```message
Lukas: I moved the server last night, and your copy forgot where it is. Can you connect it again? Call it origin, like everyone else does. It's at ~/server/cyberstars.git.
```

Your repository knows the servers it talks to by short names, called **remotes**.
When you clone, Git adds one for you, named **origin**, pointing at the server you
cloned from.

`git remote -v` lists them, with their addresses:

```bash
git remote -v
```

```text
origin  https://github.com/example/shop.git (fetch)
origin  https://github.com/example/shop.git (push)
```

Each remote is listed twice: once for fetching from it and once for pushing to it.
Usually both are the same address.

To add a remote, give it a name and an address:

```bash
git remote add origin https://github.com/example/shop.git
```

Now `origin` means that address in every command. The name `origin` is only a habit,
but such a strong one that every guide and teammate expects it.

`git remote remove <name>` takes one away, and `git remote set-url <name> <address>`
changes its address.

---

## Mission: Back in Touch

Connect your `cyberstars` repository to the team's server at
`~/server/cyberstars.git`, under the name `origin`.

**Expected result**

`git remote -v` lists `origin` with the server's address, for fetch and push.
