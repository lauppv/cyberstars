```message
Lukas: I moved the server last night, and your copy forgot where it is. Can you connect it again? Call it origin, like everyone else does. It's at ~/server/cyberstars.git.
```

Typing a server's full address every time would be tiring. So your repository gives
each server it talks to a short name, like a contact in your phone. These are called
**remotes**: "remote" means far away. When you clone, Git adds one for you, named
**origin**, which points to the server you cloned from.

`git remote -v` lists them, with their addresses (`-v` is for "verbose", saying more):

Here it is in the playground, in a copy cloned from the practice server:

```playground
cloned
```

```bash
git remote -v
```

```text
origin	/home/student/server/practice.git (fetch)
origin	/home/student/server/practice.git (push)
```

Each remote is listed twice: once for getting commits from it (fetch) and once for
sending commits to it (push). Usually both are the same address. Here it is a folder, `~/server/practice.git`, the
way your home folder writes it in full.

To add a remote, give it a name and an address:

```bash
git remote add origin https://github.com/example/shop.git
```

From now on, `origin` means that address in every command. The name `origin` is only a
habit, but such a strong one that every guide and every teammate expects it.

`git remote remove <name>` takes a remote away, and `git remote set-url <name> <address>`
changes its address.

---

## Mission: Back in Touch

Connect your `cyberstars` repository to the team's server at
`~/server/cyberstars.git`, under the name `origin`.

**Expected result**

`git remote -v` lists `origin` with the server's address, for fetch and push.
