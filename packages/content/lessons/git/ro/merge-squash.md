```message
Maya: Branch-ul tău quiz funcționează, dar "js" și "remove console.log oops" n-au ce căuta în istoricul lui main. Adu quiz-ul în main ca un singur commit curat, "Add the daily quiz".
```

Un merge aduce fiecare commit al unui branch, și pe cele cu mesaje bune, și pe cele cu
mesaje proaste. Uneori ai prefera ca munca branch-ului să sosească într-un singur commit
ordonat. **git merge --squash** face asta. „Squash” înseamnă a turti: ia tot ce a
schimbat branch-ul, pune în staging și te lasă să faci din asta un singur commit nou.

```bash
git merge --squash quiz
git commit -m "Add the daily quiz"
```

```repo
{
  "steps": [
    {
      "caption": "Branch-ul tău quiz are trei commit-uri încâlcite. main a mers mai departe cu lecția Sofiei.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "remove console.log oops"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "js"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "quiz page"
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
        "quiz": "q3"
      },
      "head": "main"
    },
    {
      "caption": "Squash pune în staging ce au schimbat cele trei, iar un singur commit le ia pe toate. quiz își păstrează commit-urile lui.",
      "command": "git commit -m \"Add the daily quiz\"",
      "commits": [
        {
          "id": "s1",
          "parents": [
            "c2"
          ],
          "subject": "Add the daily quiz"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "remove console.log oops"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "js"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "quiz page"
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
        "main": "s1",
        "quiz": "q3"
      },
      "head": "main"
    }
  ]
}
```

Multe echipe fac merge așa: o funcție nouă, un commit pe `main`. Există totuși un preț.
Git nu mai vede branch-ul ca unit, pentru că niciunul dintre commit-urile lui nu e pe
`main`. Așa că atunci când ștergi mai târziu branch-ul cu `git branch -d quiz`, Git
refuză, ca să protejeze munca pe care o crede neunită. Când ești sigur, `-D` îl șterge
oricum. Afli mai multe despre ștergerea branch-urilor în lecția următoare.

---

## Misiune: Un singur commit curat

Adu tot ce e pe `quiz` în `main` ca un singur commit, cu mesajul
`Add the daily quiz`, fără commit de merge.

**Rezultat așteptat**

`main` are un commit nou peste cel al Sofiei, care conține pagina quiz-ului și
scriptul ei, și niciun commit de merge.
