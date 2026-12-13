```message
Lukas: Pentru notele de release îmi trebuie primul motto al site-ului, din README-ul primului commit al Mayei. Ea l-a schimbat între timp. Poți să te uiți?
```

Poți să vizitezi orice commit și să vezi proiectul exact cum era. Dă-i lui
`git switch` un commit, cu `--detach`:

```bash
git switch --detach 02bc6aa
```

Acum în folderul tău sunt fișierele din commit-ul ăla. Le poți citi, rula, te poți
uita în jur. (Comanda mai veche `git checkout 02bc6aa` face același lucru.)

```guess
{
  "command": "git switch --detach 33eed72",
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
          "subject": "Change the motto"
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
          "subject": "Start the CyberStars site"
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
          "subject": "Start the CyberStars site"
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
          "subject": "Change the motto"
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
          "subject": "Start the CyberStars site"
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

### Detached HEAD

Git îți spune că ești în starea "detached HEAD". Sună înfricoșător, dar înseamnă doar
că HEAD e pe un commit, nu pe un branch. Dacă ai face acum un commit, niciun branch nu
s-ar muta pe el și, după ce pleci, ar fi greu de găsit. Așa că uită-te, dar nu face
commit aici.

Ca să te întorci, treci pe branch-ul tău:

```bash
git switch main
```

Fișierele tale revin la cea mai nouă versiune, iar HEAD e din nou pe `main`.

---

## Misiune: Primul motto

Vizitează primul commit din `cyberstars`, citește acolo `README.md`, apoi întoarce-te
pe `main`.

**Rezultat așteptat**

Ai văzut primul motto în terminal, iar HEAD e din nou pe `main`.
