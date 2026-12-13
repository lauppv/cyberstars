```message
Oliver: Am făcut push la două commit-uri azi-dimineață, unul dintre ele e al Sofiei. Aruncă o privire înainte să începi, dar nu-ți schimba încă main-ul, ești în mijlocul a ceva.
```

Ceilalți fac push cât timp tu lucrezi, așa că serverul ajunge înaintea ta. **git
fetch** descarcă ce e nou pe server, fără să schimbe nimic din ce e al tău:

```bash
git fetch
```

```text
From https://github.com/example/shop
   5314f7f..2e8340b  main       -> origin/main
```

Se mută doar branch-urile remote-tracking: `origin/main` arată acum unde e main-ul de
pe server. Branch-ul tău `main`, fișierele tale, zona ta de staging: toate sunt cum
erau.

```guess
{
  "command": "git fetch",
  "answer": 0,
  "why": "Fetch doar descarcă. origin/main urcă la commit-urile noi, iar main-ul tău rămâne unde era.",
  "choices": [
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add the variables lesson"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add margaret to the leaderboard"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c1"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add the variables lesson"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add margaret to the leaderboard"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    },
    {
      "commits": [
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c1"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c1"
      }
    }
  ]
}
```

Apoi te poți uita la commit-urile noi înainte să le iei:

```bash
git log --oneline main..origin/main
```

`main..origin/main` înseamnă „commit-urile pe care le are origin/main și main nu”.
Exact asta e partea nouă. `git status` o spune și el: "Your branch is behind
'origin/main' by 2 commits."

Fetch e mereu sigur. Mulți programatori dau fetch la prima oră, dimineața.

---

## Misiune: Ce e nou?

Descarcă commit-urile noi de pe server. Branch-ul tău `main` trebuie să rămână unde e.

**Rezultat așteptat**

`origin/main` e pe cel mai nou commit de pe server, cu două commit-uri înaintea
branch-ului tău `main`.
