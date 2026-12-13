```message
Sofia: Corectura mea pentru greșeala de scriere e pe fix-typo, iar Maya a zis că e bună. O poți aduce în main?
```

Când munca de pe un branch e gata, o aduci în alt branch cu **git merge**. Treci pe
branch-ul care primește munca, apoi faci merge la celălalt în el:

```bash
git switch main
git merge search
```

Când `main` nu s-a mișcat de când a pornit branch-ul, nu e nimic de pus laolaltă:
branch-ul e pur și simplu `main` plus câteva commit-uri. Așa că Git doar mută eticheta
`main` înainte, pe cel mai nou commit al branch-ului. Asta e un **fast-forward**.

```text
Updating 5314f7f..a1b2c3d
Fast-forward
 index.html | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

```guess
{
  "command": "git merge fix-typo",
  "answer": 0,
  "why": "main nu se mișcase de când a pornit fix-typo, așa că Git doar urcă main până la cel mai nou commit. Nu se face niciun commit nou.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix a typo in the footer"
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
        "main": "c2",
        "fix-typo": "c2"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1",
            "c2"
          ],
          "subject": "Merge branch 'fix-typo'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix a typo in the footer"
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
        "main": "c3",
        "fix-typo": "c2"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix a typo in the footer"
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
        "main": "c1",
        "fix-typo": "c2"
      },
      "head": "fix-typo"
    }
  ]
}
```

După merge, ambele etichete stau pe același commit. Branch-ul rămâne acolo până îl
ștergi.

---

## Misiune: Aduci reparația

Adu `fix-typo` al Sofiei în `main`.

**Rezultat așteptat**

`main` e pe commit-ul Sofiei și nu s-a făcut niciun commit de merge.
