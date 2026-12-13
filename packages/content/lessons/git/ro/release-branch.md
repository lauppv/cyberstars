```message
Lukas: Ce e azi pe main devine versiunea 2.1. Vreau s-o testez o săptămână și să repar pe ea doar bug-uri, cât timp Diego și Sofia adaugă în continuare lucruri pe main.
Lukas: Așa că fă un branch de release: release-2.1, din main. Pune acolo VERSION la 2.1.0 și dă-i push, ca s-o pot testa.
```

`main` nu stă niciodată pe loc: în fiecare zi ajung pe el funcții noi. Dar o versiune
lansată, cea care pleacă la oamenii care folosesc site-ul, are nevoie de o copie care stă
pe loc, în care intră doar reparații. Copia asta e un **branch de versiune** (release
branch), făcut din `main` când se hotărăște versiunea:

```bash
git switch -c release-2.1 main
```

`main` de la final spune de unde pornește branch-ul nou.

```repo
{
  "steps": [
    {
      "caption": "Versiunea 2.1 s-a decis: ce e acum pe main.",
      "commits": [
        {
          "id": "c9",
          "parents": [
            "c8"
          ],
          "subject": "Add dark mode"
        },
        {
          "id": "c8",
          "parents": [
            "c7"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c7",
          "parents": [],
          "subject": "Set the version to 2.0.0"
        }
      ],
      "branches": {
        "main": "c9"
      },
      "head": "main"
    },
    {
      "caption": "Branch-ul de release pornește de acolo și primește doar ce-i trebuie release-ului.",
      "command": "git commit -am \"Set the version to 2.1.0\"",
      "commits": [
        {
          "id": "r1",
          "parents": [
            "c9"
          ],
          "subject": "Set the version to 2.1.0"
        },
        {
          "id": "c9",
          "parents": [
            "c8"
          ],
          "subject": "Add dark mode"
        },
        {
          "id": "c8",
          "parents": [
            "c7"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c7",
          "parents": [],
          "subject": "Set the version to 2.0.0"
        }
      ],
      "branches": {
        "main": "c9",
        "release-2.1": "r1"
      },
      "head": "release-2.1"
    }
  ]
}
```

`main` merge mai departe cu munca pentru versiunea următoare. O reparație făcută pe
branch-ul de versiune e unită mai târziu înapoi în `main`, ca să nu se piardă acolo.

Multe proiecte își țin numărul versiunii într-un fișier, aici `VERSION`. Numerele de
versiune au trei părți, `MAJOR.MINOR.PATCH`: prima crește la schimbări mari, a doua la
funcții noi, iar ultima la reparații. `2.1.0` e prima lansare a lui 2.1, iar reparațiile
ei vor fi `2.1.1`, `2.1.2` și așa mai departe.

---

## Misiune: Îngheți 2.1

Fă branch-ul `release-2.1` din `main`. Pe el, pune `VERSION` la `2.1.0` și fă commit cu
mesajul `Set the version to 2.1.0`. Dă push la branch pe server, ca să urmărească
`origin/release-2.1`.

**Rezultat așteptat**

Serverul are `release-2.1`: cel mai nou commit de pe `main` și commit-ul tău deasupra,
cu `VERSION` la `2.1.0`. `main` de pe server nu s-a schimbat.
