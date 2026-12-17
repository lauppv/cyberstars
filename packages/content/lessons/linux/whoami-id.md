Permissions are always about **who** is asking. Before you wonder why a door is shut,
check which account you are using.

**whoami** prints your user name:

Try it in the practice terminal below:

```playground
who
```

```bash
whoami
```

```text
student
```

The practice terminal runs as `student`, the same as the terminal of your missions.

**id** says more: your user number (uid), your main group (gid), and every group you
belong to.

```playground
groups
```

```bash
id
```

```text
uid=1000(student) gid=1000(student) groups=1000(student)
```

Here `student` is in one group only, its own. On a work computer you will often see
more, like `27(sudo)` or `100(users)`.

A group gives its members the middle three letters of `ls -l`. Being in a group like
`sudo` or `wheel` usually means you may run commands as **root**, the user who may do
anything, with `sudo` in front: that is the account every attacker wants.

`groups` prints only the groups. `ls -ld folder` shows a folder's own permissions,
instead of listing what is in it.

---

## Mission: Whose Account Is This?

Before you go further, be sure what this account may do. Show your user name, then
every number and group your account has.

**Expected result**

Your user name is on the screen, and so is the full line `id` prints for your account.
