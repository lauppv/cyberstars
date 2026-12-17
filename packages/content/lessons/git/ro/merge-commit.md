```message
Oliver: file5 al meu e pe branch-ul meu.
Camille: Și file6 al meu, pe al meu.
Maya: M-am uitat la amândouă, sunt bune. Adu-le pe amândouă în main. Apropo, Sofia a adăugat între timp file4 pe main.
```

Acum cazul mai greu. Când **ambele** branch-uri au primit commit-uri noi de când s-au
despărțit, Git nu poate doar să împingă o etichetă înainte. În schimb, face un **commit
de merge**: un commit cu **doi părinți**, cel mai nou commit al fiecărui branch. Conține
munca ambelor părți, ca un râu în care se varsă două pâraie.

```repo
{
  "steps": [
    {
      "caption": "main și add-note4 s-au despărțit la Change note2 și fiecare a primit de atunci câte un commit.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add note5"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "c3",
        "add-note4": "c2"
      },
      "head": "main"
    },
    {
      "caption": "Commit-ul de merge are doi părinți și conține ambele schimbări. main urcă la el.",
      "command": "git merge add-note4",
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3",
            "c2"
          ],
          "subject": "Merge branch 'add-note4'"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add note5"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "c4",
        "add-note4": "c2"
      },
      "head": "main"
    }
  ]
}
```

Cum face Git asta? Găsește commit-ul în care s-au despărțit branch-urile, se uită ce a
schimbat fiecare parte de atunci și pune ambele seturi de schimbări împreună. Când au
schimbat fișiere diferite, sau părți diferite ale aceluiași fișier, merge pur și simplu.

Încearcă în locul de joacă. În repo-ul lui de exerciții, Diego a adăugat `note4` pe un
branch, `add-note4`, iar Oliver a adăugat `note5` pe `main`. Pe `main`,
rulează `git merge add-note4`:

```playground
two-sides
```

```text
Merge made by the 'ort' strategy.
 note4 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 note4
```

„ort” e numele felului în care Git pune schimbările împreună; îl poți ignora.
`git log --oneline --graph -4` desenează apoi cele două linii care se unesc în commit-ul
nou.

Git scrie singur mesajul commit-ului de merge: `Merge branch 'add-file5'`. Te-ar
lăsa să-l schimbi într-un editor de text. Terminalul ăsta n-are, așa că își păstrează
mesajul lui.

```guess
{
  "command": "git merge add-file5",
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
          "subject": "Add file5"
        },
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
        "main": "c3",
        "add-file5": "c3"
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
          "subject": "Merge branch 'add-file5'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add file5"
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
        "add-file5": "c4"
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
          "subject": "Merge branch 'add-file5'"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add file5"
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
        "main": "c4",
        "add-file5": "c3"
      },
      "head": "main"
    }
  ]
}
```

---

## Misiune: Două branch-uri intră în main

Fă merge la branch-urile lui Oliver și al Camillei în `main`.

**Rezultat așteptat**

`main` are munca ambelor branch-uri, cu commit-uri de merge, și `file4` al Sofiei.
