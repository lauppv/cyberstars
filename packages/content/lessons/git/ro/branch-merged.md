```message
Lukas: git branch arată șase branch-uri în repo-ul tău. Unora li s-a făcut merge demult. Le poți curăța pe cele unite, și doar pe ele? Nu vreau să pierd nimic.
```

Cu timpul, un repository adună branch-uri. Unele sunt unite și doar aglomerează lista;
altele încă au muncă pe ele. `git branch` are două filtre ca să le deosebești:

| Comanda                  | Arată branch-urile                                        |
| ------------------------ | --------------------------------------------------------- |
| `git branch --merged`    | ale căror commit-uri sunt toate în branch-ul pe care ești |
| `git branch --no-merged` | care mai au commit-uri pe care el nu le are               |

```bash
git branch --no-merged
```

```text
  profile
  search
```

Un branch unit poate fi șters fără grijă cu `-d`: munca lui e în `main`. Exact asta
verifică și `-d` înainte să șteargă și de asta refuză un branch care nu e unit.

`git branch -v` arată și cel mai nou commit al fiecărui branch, util ca să-ți amintești
la ce era un branch.

---

## Misiune: Faci curat

Pe `main`, șterge toate branch-urile deja unite în `main` și păstrează-le pe toate
celelalte.

**Rezultat așteptat**

`git branch` arată doar `main` și branch-urile a căror muncă nu e încă unită.
