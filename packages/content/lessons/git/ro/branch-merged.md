```message
Lukas: git branch arată șase branch-uri în repo-ul tău. Unele au intrat în main de mult. Poți să le ștergi pe ele, și doar pe ele? Nu vreau să pierd nimic. Apropo, ești tot pe edit-file2, de azi-dimineață.
```

După o vreme, un repository adună branch-uri. Unele sunt unite și doar aglomerează
lista. Altele țin încă muncă pe care n-o vrea nimeni pierdută. În loc să încerci `-d` pe
fiecare, îl poți întreba pe Git care e care:

| Comandă                  | Arată branch-urile                                        |
| ------------------------ | --------------------------------------------------------- |
| `git branch --merged`    | ale căror commit-uri sunt toate în branch-ul pe care ești |
| `git branch --no-merged` | care mai au commit-uri pe care el nu le are               |

Încearcă-le pe amândouă în locul de joacă. Repo-ul lui de exerciții are patru branch-uri:

```playground
branches
```

```bash
git branch --no-merged
```

```text
  try-red
```

Doar `try-red` al Camillei mai ține muncă pe care `main` n-o are. `git branch --merged`
arată chiar `main`, `add-note4` și `edit-note2`.

Un branch din lista `--merged` e sigur de șters cu `-d`: toată munca lui e în `main`.
Exact asta verifică `-d` înainte să șteargă.

`git branch -v` arată și cel mai nou commit al fiecărui branch, util când ai uitat la ce
era un branch.

---

## Misiune: Fă ordine

Șterge fiecare branch care a intrat deja în `main`, păstrează-le pe toate celelalte și termină pe `main`.

**Rezultat așteptat**

`git branch` arată doar `main` și branch-urile a căror muncă nu e încă în `main`, iar tu ești pe `main`.
