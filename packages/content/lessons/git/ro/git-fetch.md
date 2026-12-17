```message
Oliver: Am dat push la un commit azi-dimineață, și Sofia a dat push la unul. Înainte să începi: ce fișiere am schimbat? Nu-ți schimba main-ul încă, ești în mijlocul a ceva.
```

Colegii tăi fac push în timp ce tu lucrezi, așa că serverul ajunge înaintea ta.
**git fetch** descarcă ce e nou pe server, fără să schimbe nimic din ce e al tău.
„Fetch” înseamnă a merge să aduci ceva.

Încearcă în locul de joacă. Pe serverul lui de exerciții, Oliver și Sofia au făcut push
la câte un commit de când a fost clonată copia:

```playground
behind
```

```bash
git fetch
```

```text
From /home/student/server/practice
   017afad..b142eef  main       -> origin/main
```

Se mută doar fotografiile: `origin/main` arată acum unde e `main`-ul serverului.
`main`-ul tău, fișierele tale, zona ta de staging: toate rămân cum erau.

Se vede și în istoric. `origin/main` a urcat, iar `main`-ul tău e cu două commit-uri mai jos:

```bash
git log --oneline --graph --all --decorate -4
```

```text
* b142eef (origin/main, origin/HEAD) Fix the heading colour
* 5e6f661 Add a lesson about lists
* 017afad (HEAD -> main) Add a lesson about loops
* d118989 Say hello on the home page
```

Acum te poți uita la commit-urile noi înainte să le iei:

```bash
git log --oneline main..origin/main
```

```text
b142eef Fix the heading colour
5e6f661 Add a lesson about lists
```

Cunoști intervalele: `main..origin/main` înseamnă „commit-urile pe care le are
`origin/main` și `main` nu”. Exact asta e ce e nou. Îți spune și `git status`: "Your
branch is behind 'origin/main' by 2 commits."

Fetch e mereu sigur, pentru că nu schimbă nimic din ce e al tău. Mulți programatori dau
fetch la prima oră a dimineții, cum citești știrile.

---

## Misiune: Ce e nou?

Află ce fișiere schimbă commit-urile noi de pe server, fără să-ți muți `main`-ul.

**Rezultat așteptat**

Numele fișierelor pe care le schimbă commit-urile noi, iar `main`-ul tău rămâne unde era.
