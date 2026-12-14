```message
Oliver: Culoarea mea aurie pentru primii trei e pe leaderboard-colors. Între timp, Sofia a adăugat o lecție pe main. Îmi poți face merge la branch în main?
```

Acum cazul mai greu. Când **ambele** branch-uri au primit commit-uri noi de când s-au
despărțit, Git nu poate doar să împingă o etichetă înainte. În schimb, face un **commit
de merge**: un commit cu **doi părinți**, cel mai nou commit al fiecărui branch. Conține
munca ambelor părți, ca un râu în care se varsă două pâraie.

```repo
{
  "steps": [
    {
      "caption": "main și kim-score s-au despărțit la Add a lesson about loops și fiecare a primit de atunci câte un commit.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add kim to the scores"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c3",
        "kim-score": "c2"
      },
      "head": "main"
    },
    {
      "caption": "Commit-ul de merge are doi părinți și conține ambele schimbări. main urcă la el.",
      "command": "git merge kim-score",
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3",
            "c2"
          ],
          "subject": "Merge branch 'kim-score'"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add kim to the scores"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c4",
        "kim-score": "c2"
      },
      "head": "main"
    }
  ]
}
```

Cum face Git asta? Găsește commit-ul în care s-au despărțit branch-urile, se uită ce a
schimbat fiecare parte de atunci și pune ambele seturi de schimbări împreună. Când au
schimbat fișiere diferite, sau părți diferite ale aceluiași fișier, merge pur și simplu.

Încearcă în locul de joacă. În repo-ul lui de exerciții, Diego a adăugat-o pe kim la
scoruri pe un branch, `kim-score`, iar Oliver a adăugat o lecție pe `main`. Pe `main`,
rulează `git merge kim-score`:

```playground
two-sides
```

```text
Merge made by the 'ort' strategy.
 scores.txt | 1 +
 1 file changed, 1 insertion(+)
```

„ort” e numele felului în care Git pune schimbările împreună; îl poți ignora.
`git log --oneline --graph -4` desenează apoi cele două linii care se unesc în commit-ul
nou.

Git scrie singur mesajul commit-ului de merge: `Merge branch 'leaderboard-colors'`. Te-ar
lăsa să-l schimbi într-un editor de text. Terminalul ăsta n-are, așa că își păstrează
mesajul lui.

```guess
{
  "command": "git merge leaderboard-colors",
  "answer": 2,
  "why": "Ambele părți s-au mișcat, așa că Git face un commit nou cu doi părinți. Branch-ul căruia îi faci merge nu se mișcă.",
  "choices": [
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Colour the top three"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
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
        "leaderboard-colors": "c3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c2",
            "c3"
          ],
          "subject": "Merge branch 'leaderboard-colors'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Colour the top three"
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
        "leaderboard-colors": "c4"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c2",
            "c3"
          ],
          "subject": "Merge branch 'leaderboard-colors'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Colour the top three"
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
        "main": "c4",
        "leaderboard-colors": "c3"
      },
      "head": "main"
    }
  ]
}
```

---

## Misiune: Aur pentru primii trei

Fă merge la `leaderboard-colors` al lui Oliver în `main`.

**Rezultat așteptat**

Cel mai nou commit de pe `main` e un commit de merge, cu lecția Sofiei și culoarea lui
Oliver ca cei doi părinți ai lui.
