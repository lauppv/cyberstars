```message
Camille: Vreau să încerc un dark mode pentru site, dar o să dureze o săptămână, iar main trebuie să meargă în continuare. Poți face un branch numit dark-mode pentru asta?
```

Până acum fiecare commit a mers pe o singură linie, `main`. O echipă adevărată lucrează
la multe lucruri deodată: o pagină nouă, o reparație de bug, un experiment. Fiecare
primește linia lui, un **branch**, ca să nu se încurce între ele.

Un branch e doar un nume pus pe un commit. Și `main` e un branch. Faci unul pe loc și
nu costă nimic: Git doar scrie o etichetă nouă.

```bash
git branch search
```

Asta face un branch numit `search` pe commit-ul pe care ești. Tu rămâi unde erai. Ca să
vezi lista de branch-uri, rulează `git branch` fără niciun nume: cel pe care ești are
un `*` în față.

```bash
git branch
```

```text
* main
  search
```

```repo
{
  "steps": [
    {
      "caption": "Doar main, cu HEAD pe el.",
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
      "head": "main"
    },
    {
      "caption": "O etichetă nouă pe același commit. HEAD e tot pe main.",
      "command": "git branch search",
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
        "main": "c1",
        "search": "c1"
      },
      "head": "main"
    }
  ]
}
```

Numele de branch-uri sunt scurte și spun ce muncă e acolo: `search`, `fix-login`,
`new-footer`. Folosește cratime, fără spații.

---

## Misiune: O linie pentru dark mode

Fă un branch numit `dark-mode` pe commit-ul pe care ești acum. Rămâi pe `main`.

**Rezultat așteptat**

`git branch` arată `dark-mode` și `main`, cu `*` la `main`.
