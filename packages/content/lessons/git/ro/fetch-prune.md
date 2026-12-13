```message
Lukas: Am șters dark-mode și old-test de pe server, erau terminate. Dar pun pariu că git branch -r al tău încă le arată.
```

`git fetch` aduce commit-uri noi și branch-uri noi, dar nu scoate nimic: un branch
șters de pe server rămâne în lista ta ca `origin/old-branch`, pentru totdeauna.

```bash
git branch -r
```

```text
  origin/HEAD -> origin/main
  origin/dark-mode
  origin/main
  origin/old-test
  origin/profile-page
```

**--prune** scoate branch-urile remote-tracking al căror branch nu mai e pe server:

```bash
git fetch --prune
```

```text
From /home/student/server/cyberstars
 - [deleted]         (none)     -> origin/dark-mode
 - [deleted]         (none)     -> origin/old-test
```

Atinge doar pozele `origin/...`, niciodată branch-urile tale. Mulți îl fac
comportamentul implicit, așa că fiecare fetch face curat:

```bash
git config --global fetch.prune true
```

---

## Misiune: O poză adevărată

Fă ca branch-urile tale remote-tracking să fie la fel cu branch-urile de pe server.

**Rezultat așteptat**

`git branch -r` arată doar `origin/main` și `origin/profile-page` (și `origin/HEAD`).
