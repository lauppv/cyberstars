```message
Lukas: Dark mode-ul lui Diego a intrat în main, așa că am șters dark-mode de pe server, și old-test, era gata. Dar pun pariu că pe calculatorul tău apar încă, și ai chiar și propriul dark-mode, de când l-ai încercat.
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

## Misiune: O imagine adevărată

Fă ca lista ta cu branch-urile serverului să fie din nou adevărată și șterge branch-ul tău cu munca terminată pe server. `main`-ul tău primește și el merge-ul.

**Rezultat așteptat**

`git branch -r` arată doar `origin/main` și `origin/profile-page` (și `origin/HEAD`), iar `git branch` arată doar `main`, care are merge-ul lui Diego.
