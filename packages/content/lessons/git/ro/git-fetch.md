```message
Oliver: Am făcut push la două commit-uri azi-dimineață, unul dintre ele e al Sofiei. Aruncă o privire înainte să începi, dar nu-ți schimba încă main-ul, ești în mijlocul a ceva.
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

Descarcă commit-urile noi de pe server. Branch-ul tău `main` trebuie să rămână unde e.

**Rezultat așteptat**

`origin/main` e pe cel mai nou commit de pe server, cu două commit-uri înaintea
branch-ului tău `main`.
