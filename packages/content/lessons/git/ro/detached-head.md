```message
Lukas: Pentru notele de lansare am nevoie de primele cuvinte exacte din file3, de când l-a făcut Oliver. Între timp l-au mai schimbat alții. Poți să te uiți?
```

`git switch` te duce pe un branch. Te poate duce și la orice commit anume, ca să vezi
proiectul exact cum era atunci. Dă-i commit-ul cu `--detach`:

```bash
git switch --detach 8a1abf7
```

Folderul tău conține acum fișierele din commit-ul acela. Le poți citi, rula, te poți
uita în jur, ca la o vizită la muzeul propriului proiect. (Comanda mai veche
`git checkout 8a1abf7` face același lucru.)

Încearcă în locul de joacă. `8a1abf7` e primul commit al repo-ului lui de exerciții:

```playground
history
```

```text
HEAD is now at 8a1abf7 Add note1
```

Acolo, `ls` arată doar `note1`, pentru că celelalte notițe au venit mai târziu, iar
`cat note1` arată primul lui rând, `buy milk`.

```guess
{
  "command": "git switch --detach HEAD~2",
  "answer": 2,
  "why": "Când vizitezi un commit, se mută doar HEAD. main rămâne unde era, așa că nu se pierde nimic și te poți întoarce.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file3"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file1"
        }
      ],
      "branches": {
        "main": "c2"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file1"
        }
      ],
      "branches": {
        "main": "c0"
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
          "subject": "Change file2"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change file3"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change file1"
        }
      ],
      "branches": {
        "main": "c2"
      },
      "head": "c0"
    }
  ]
}
```

### HEAD detașat

Git îți spune că ești în starea „detached HEAD” (HEAD detașat). Sună înfricoșător, dar
înseamnă doar că HEAD e pe un commit, nu pe un branch. O spune și `git status`, în locul
numelui branch-ului: `HEAD detached at 8a1abf7`.

De ce contează? Dacă ai face un commit acum, niciun branch n-ar urca la el. Odată ce
pleci, ar fi greu de găsit din nou. Așa că uită-te, dar nu face commit-uri aici.

Ca să te întorci, treci pe branch-ul tău:

```bash
git switch main
```

Fișierele tale revin la cea mai nouă versiune, iar `git status` spune din nou
`On branch main`.

---

## Misiune: Primul file3

Mergi la commit-ul în care Oliver a făcut `file3`, citește `file3` acolo, apoi întoarce-te pe `main`.

**Rezultat așteptat**

Ai văzut în terminal primele cuvinte din `file3`, iar HEAD e din nou pe `main`.
