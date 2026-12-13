```message
Oliver: OK, acum poți să-mi iei commit-urile. Adu-le în main-ul tău, ca să lucrezi pe cea mai nouă versiune.
```

**git pull** face două lucruri unul după altul: `git fetch`, apoi un merge care aduce în
branch-ul tău branch-ul pe care acesta îl urmărește. Pentru `main`, asta înseamnă:

```bash
git fetch
git merge origin/main
```

iar `git pull` singur le face pe amândouă.

Când nu ai commit-uri ale tale pe care serverul să nu le aibă, merge-ul e un
fast-forward: `main` al tău alunecă în sus până la `origin/main` și ai exact ce are
serverul.

```repo
{
  "steps": [
    {
      "caption": "Serverul a primit două commit-uri noi. main-ul tău e în urmă.",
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
    },
    {
      "caption": "Partea de fetch le aduce și mută origin/main.",
      "command": "git fetch",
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
      "caption": "Partea de merge face main să alunece în sus până la origin/main.",
      "command": "git merge origin/main",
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
    }
  ]
}
```

Dă pull înainte să te apuci de lucru și dă pull înainte să dai push. Cu cât copia ta
se depărtează mai puțin de server, cu atât ai mai puține surprize.

---

## Misiune: La zi

Adu commit-urile noi de pe server în branch-ul tău `main`.

**Rezultat așteptat**

Branch-ul tău `main` e pe același commit ca main-ul de pe server, iar `git status`
spune că branch-ul tău e la zi.
