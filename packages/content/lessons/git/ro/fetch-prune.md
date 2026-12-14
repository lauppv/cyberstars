```message
Lukas: Am șters dark-mode și old-test de pe server, erau terminate. Dar pun pariu că git branch -r al tău încă le arată.
```

`git fetch` aduce commit-uri noi și branch-uri noi, dar nu șterge niciodată nimic. Așa
că un branch șters pe server rămâne în lista ta ca o fotografie veche,
`origin/old-branch`, pentru totdeauna:

Încearcă în locul de joacă. Pe serverul lui de exerciții, branch-urile `old-menu` și
`try-red` au fost șterse după ce a fost clonată copia:

```playground
deleted-on-server
```

```bash
git branch -r
```

```text
  origin/HEAD -> origin/main
  origin/main
  origin/old-menu
  origin/try-red
```

(`-r` arată doar branch-urile de urmărire, fotografiile.)

**--prune** aruncă fotografiile branch-urilor care nu mai sunt pe server. „Prune”
înseamnă a tăia crengile uscate ale unui copac:

```bash
git fetch --prune
```

```text
From /home/student/server/practice
 - [deleted]         (none)     -> origin/old-menu
 - [deleted]         (none)     -> origin/try-red
```

Atinge doar fotografiile `origin/...`, niciodată branch-urile tale. Mulți îl fac
implicit, ca fiecare fetch să facă ordine:

```bash
git config --global fetch.prune true
```

---

## Misiune: O poză adevărată

Fă ca branch-urile tale remote-tracking să fie la fel cu branch-urile de pe server.

**Rezultat așteptat**

`git branch -r` arată doar `origin/main` și `origin/profile-page` (și `origin/HEAD`).
