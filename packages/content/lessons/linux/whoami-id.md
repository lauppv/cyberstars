Permissions are always about **who** is asking. Before you wonder why a door is shut,
check which account you are using.

**whoami** prints your user name:

```bash
whoami
```

```text
ana
```

**id** says more: your user number (uid), your main group (gid), and every group you
belong to.

```bash
id
```

```text
uid=1001(ana) gid=1001(ana) groups=1001(ana),27(sudo),100(users)
```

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
