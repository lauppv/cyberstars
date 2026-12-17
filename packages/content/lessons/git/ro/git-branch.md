```message
Camille: Vreau să încerc un dark mode pentru site, dar main trebuie să meargă în continuare. Poți să-mi faci un branch, dark-mode? Pornește-l de la ultimul meu commit, te rog: ce a venit după el nu e încă pregătit pentru dark mode.
```

Până acum, fiecare commit a mers pe o singură linie, `main`. Dar o echipă adevărată
lucrează la mai multe lucruri deodată: o pagină nouă, o reparație, un experiment. Dacă
toate ar merge pe `main`, un experiment pe jumătate ar încurca o reparație urgentă. Așa
că fiecare bucată de muncă primește propria linie de istoric, un **branch** (ramură), ca
ramurile unui copac care cresc din același trunchi.

Știi deja din lecția despre `.git` ce e de fapt un branch: doar un nume care stă pe un
commit. Și `main` e un branch. De aceea să faci unul e instantaneu și nu costă nimic: Git
doar scrie o etichetă nouă.

```bash
git branch search
```

Asta face un branch numit `search` pe commit-ul pe care ești. Rămâi unde erai: face doar
eticheta. Ca să vezi lista branch-urilor, rulează `git branch` fără niciun nume. Cel pe
care ești are un `*` în față:

```bash
git branch
```

```text
* main
  search
```

Încearcă-le pe amândouă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

În fișierele tale nu s-a schimbat nimic: un branch e doar un nume. Uite ce s-a întâmplat
în istoric. Numele nou stă lângă `main`, pe același commit:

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
          "subject": "Change note1"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add note3"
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
          "subject": "Change note1"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add note3"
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

Un branch poate porni și mai din urmă. Pune un commit după nume, un id sau un loc ca
`HEAD~2`, iar eticheta ajunge pe acel commit: `git branch old-look HEAD~2`.

Un branch poate porni și mai din urmă. Pune un commit după nume, un id sau un loc ca
`HEAD~2`, iar eticheta ajunge pe acel commit: `git branch old-look HEAD~2`.

Numele de branch-uri sunt scurte și spun ce muncă e: `search`, `fix-login`,
`new-footer`. Pune cratime între cuvinte, niciodată spații.

---

## Misiune: O linie pentru dark mode

Fă un branch `dark-mode` care pornește de la ultimul commit al Camillei. Rămâi pe `main`.

**Rezultat așteptat**

`dark-mode` stă pe commit-ul Camillei, iar tu ești tot pe `main`, care nu s-a mișcat.
