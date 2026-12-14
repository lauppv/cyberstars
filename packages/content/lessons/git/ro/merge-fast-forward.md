```message
Sofia: Corectura mea pentru greșeala de scriere e pe fix-typo, iar Maya a zis că e bună. O poți aduce în main?
```

Când munca de pe un branch e gata, o aduci în alt branch cu **git merge**. „Merge”
înseamnă a uni două lucruri într-unul. Întâi treci pe branch-ul care primește munca,
apoi unești celălalt branch în el:

```bash
git switch main
git merge search
```

Iată cazul ușor. Dacă `main` nu s-a mișcat de când a pornit branch-ul, n-ai ce uni:
branch-ul e pur și simplu `main` plus câteva commit-uri deasupra. Așa că Git doar mută
eticheta `main` înainte, până la cel mai nou commit al branch-ului. Asta se numește
**fast-forward** (derulare înainte), ca butonul care sare înainte într-un video.
Încearcă în locul de joacă: în repo-ul lui de exerciții, branch-ul `search` al Sofiei e
cu un commit înaintea lui `main`, iar tu ești pe `main`. Rulează `git merge search`:

```playground
search-ready
```

```text
Updating 017afad..2266b82
Fast-forward
 home.html | 1 +
 1 file changed, 1 insertion(+)
```

`Updating 017afad..2266b82` spune că `main` s-a mutat de la primul commit la al doilea.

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
