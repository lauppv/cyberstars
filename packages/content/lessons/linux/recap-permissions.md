Permissions, in one table:

| Command                         | Does                                             |
| ------------------------------- | ------------------------------------------------ |
| `ls -l`, `ls -ld dir`           | shows the rights: kind, then user, group, others |
| `chmod u+rwx f`, `chmod go-r f` | adds or takes away rights with letters           |
| `chmod 700 dir`, `chmod 600 f`  | sets every right at once with numbers            |
| `whoami`, `id`                  | which account you are, which groups it is in     |

`r` = 4, `w` = 2, `x` = 1. A folder needs `x` to go in and `r` to list it. The owner can
always change the rights back.

---

## Mission: In and Out Unseen

The last locked room is `halvenor/legal`, and the file inside it is locked too. Both
belong to your account, like `hr`. Get the file out without leaving a trace:

1. Open the folder and the file for yourself only.
2. Copy the file into `~/.cache-sync/proof/corvel-contract.txt`, and make the copy
   readable and changeable by you only (`600`).
3. Put the locks back: the folder and the file inside it end with **no** rights at all
   for anyone, as you found them.

**Expected result**

`.cache-sync/proof/corvel-contract.txt` holds the contract and is `600`, and
`halvenor/legal` and its file have no rights at all, as before.
