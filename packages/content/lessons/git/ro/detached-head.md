```message
Lukas: Pentru notele de release îmi trebuie primul motto al site-ului, din README-ul primului commit al Mayei. Ea l-a schimbat între timp. Poți să te uiți?
```

`git switch` te duce pe un branch. Te poate duce și la orice commit anume, ca să vezi
proiectul exact cum era atunci. Dă-i commit-ul cu `--detach`:

```bash
git switch --detach b07ca94
```

Folderul tău conține acum fișierele din commit-ul acela. Le poți citi, rula, te poți
uita în jur, ca la o vizită la muzeul propriului proiect. (Comanda mai veche
`git checkout b07ca94` face același lucru.)

Încearcă în locul de joacă. `b07ca94` e primul commit al repo-ului lui de exerciții:

```playground
history
```

```text
HEAD is now at b07ca94 Start the practice site
```

Acolo, `cat README.md` arată primele cuvinte ale README-ului, `A place to try Git.`,
fără rândul despre Lukas, venit mai târziu.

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

### HEAD detașat

Git îți spune că ești în starea „detached HEAD” (HEAD detașat). Sună înfricoșător, dar
înseamnă doar că HEAD e pe un commit, nu pe un branch. În panou, eticheta se face
galbenă și scrie doar `HEAD`, fără săgeata spre un branch. Ține mouse-ul pe ea și îți
spune același lucru.

De ce contează? Dacă ai face un commit acum, niciun branch n-ar urca la el. Odată ce
pleci, ar fi greu de găsit din nou. Așa că uită-te, dar nu face commit-uri aici.

Ca să te întorci, treci pe branch-ul tău:

```bash
git switch main
```

Fișierele tale revin la cea mai nouă versiune, iar `HEAD →` e din nou pe `main`.

---

## Misiune: Primul motto

Vizitează primul commit din `cyberstars`, citește acolo `README.md`, apoi întoarce-te
pe `main`.

**Rezultat așteptat**

Ai văzut primul motto în terminal, iar HEAD e din nou pe `main`.
