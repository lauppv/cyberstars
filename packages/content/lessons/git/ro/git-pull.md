```message
Oliver: OK, acum poți să-mi iei commit-urile. Adu-le în main-ul tău, ca să lucrezi pe cea mai nouă versiune.
```

**git pull** face două lucruri la rând: un `git fetch`, apoi un merge al branch-ului de
pe server în al tău. Pentru `main`, e la fel ca și cum ai scrie:

```bash
git fetch
git merge origin/main
```

iar `git pull` singur le face pe amândouă.

Când nu ai commit-uri ale tale pe care serverul să nu le aibă, merge-ul e un
fast-forward: `main`-ul tău urcă pur și simplu la `origin/main`, iar acum ai exact ce are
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

Un obicei bun: dă pull înainte să începi să lucrezi, și dă pull înainte să faci push. Cu
cât copia ta se depărtează mai puțin de server, cu atât ai mai puține surprize.

---

## Misiune: La zi

Adu commit-urile noi de pe server în branch-ul tău `main`.

**Rezultat așteptat**

Branch-ul tău `main` e pe același commit ca main-ul de pe server, iar `git status`
spune că branch-ul tău e la zi.
