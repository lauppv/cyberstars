```message
Sofia: Mersi că te-ai uitat peste reparația mea! Maya zice că e bună. Poți să aduci în main branch-ul pe care ești acum? Celălalt branch al meu e doar un experiment, lasă-l.
```

Când munca de pe un branch e gata, o aduci în alt branch cu **git merge**. „Merge”
înseamnă a uni două lucruri într-unul. Întâi treci pe branch-ul care primește munca,
apoi unești celălalt branch în el:

```bash
git switch main
git merge add-note4
```

Iată cazul ușor. Dacă `main` nu s-a mișcat de când a pornit branch-ul, n-ai ce uni:
branch-ul e pur și simplu `main` plus câteva commit-uri deasupra. Așa că Git doar mută
eticheta `main` înainte, până la cel mai nou commit al branch-ului. Asta se numește
**fast-forward** (derulare înainte), ca butonul care sare înainte într-un video.
Încearcă în locul de joacă: în repo-ul lui de exerciții, branch-ul `add-note4` al Sofiei e
cu un commit înaintea lui `main`, iar tu ești pe `main`. Rulează `git merge add-note4`:

```playground
search-ready
```

```text
Updating 2580377..38ebfd2
Fast-forward
 note4 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 note4
```

`Updating 2580377..38ebfd2` spune că `main` s-a mutat de la primul commit la al doilea.

```guess
{
  "command": "git merge fix-file3",
  "answer": 0,
  "why": "main nu se mișcase de când a pornit fix-file3, așa că Git doar urcă main până la cel mai nou commit. Nu se face niciun commit nou.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix file3"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c2",
        "fix-file3": "c2"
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
          "subject": "Merge branch 'fix-file3'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Fix file3"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c3",
        "fix-file3": "c2"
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
          "subject": "Fix file3"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file3"
        }
      ],
      "branches": {
        "main": "c1",
        "fix-file3": "c2"
      },
      "head": "fix-file3"
    }
  ]
}
```

După merge, ambele etichete stau pe același commit. Branch-ul rămâne acolo până îl
ștergi.

---

## Misiune: Adu reparația

Adu în `main` branch-ul pe care ești. Experimentul Sofiei rămâne pe dinafară.

**Rezultat așteptat**

`main` e pe reparația Sofiei, nu s-a făcut niciun commit de merge, iar experimentul ei nu e în `main`.
