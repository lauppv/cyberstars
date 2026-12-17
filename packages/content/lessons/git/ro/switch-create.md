```message
Maya: Ai făcut file4 și file5, super! Fiecare pe un branch doar al lui, te rog, ca să ne uităm la ele pe rând: add-file4 și add-file5. main rămâne cum e până ne uităm.
```

De obicei, să faci un branch și să treci pe el merg împreună, așa că `git switch` le
poate face pe amândouă deodată, cu `-c`, de la „create” (a crea):

```bash
git switch -c edit-note1
```

Asta face `edit-note1` pe commit-ul pe care ești și mută HEAD pe el, dintr-un singur pas.
Schimbările tale care nu sunt în commit vin cu tine, așa că poți începe un branch chiar
și după ce ai început munca.

Commit-urile pe care le faci acum merg pe branch-ul nou. `main` rămâne unde era.

Încearcă în locul de joacă. În repo-ul lui de exerciții ai început o schimbare în
`note1`, încă pe `main` și fără commit:

```playground
started
```

```text
Switched to a new branch 'edit-note1'
```

Asta răspunde `git switch -c edit-note1`. `git status --short` arată încă ` M note1`:
schimbarea ta a venit cu tine pe branch-ul nou.

```guess
{
  "command": "git switch -c add-file4",
  "answer": 1,
  "why": "Un branch nou pornește de pe commit-ul pe care ești, iar -c mută și HEAD pe el. Încă nu s-a făcut niciun commit.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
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
        "add-file4": "c2"
      },
      "head": "add-file4"
    },
    {
      "commits": [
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
        "add-file4": "c1"
      },
      "head": "add-file4"
    },
    {
      "commits": [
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
        "add-file4": "c1"
      },
      "head": "main"
    }
  ]
}
```

`git checkout -b edit-note1` e felul mai vechi de a spune același lucru.

---

## Misiune: Un fișier, un branch

Fă commit cu `file4` pe un branch nou `add-file4` și cu `file5` pe un branch nou `add-file5`, fiecare cu un mesaj ales de tine. `main` nu trebuie să se miște.

**Rezultat așteptat**

`add-file4` și `add-file5` au câte un commit peste `main`, fiecare doar cu fișierul lui; `main` nu s-a mișcat.
