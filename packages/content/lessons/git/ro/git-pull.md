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

Încearcă în locul de joacă. Pe serverul lui de exerciții, Oliver și Sofia au făcut push
la câte un commit de când a fost clonată copia. Rulează `git pull`: întâi vin rândurile
fetch-ului, apoi ale merge-ului:

```playground
behind
```

```text
From /home/student/server/practice
   017afad..b142eef  main       -> origin/main
Updating 017afad..b142eef
Fast-forward
 colours.css      | 2 +-
 lessons/lists.md | 3 +++
 2 files changed, 4 insertions(+), 1 deletion(-)
 create mode 100644 lessons/lists.md
```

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
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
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
          "subject": "Fix the heading colour"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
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
          "subject": "Fix the heading colour"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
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
