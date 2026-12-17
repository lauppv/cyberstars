```message
Sofia: Am făcut un fișier nou, file6, și am reparat rândul din file2. Le poți face commit în locul meu? Două commit-uri, te rog, sunt două lucruri diferite.
Sofia: Întâi fișierul nou, "Add file6". Apoi reparația, "Fix the line in file2".
Sofia: Dacă tot ești acolo: file4 ar trebui să se numească file7. Iar file5 poate pleca, e o ciornă veche. Câte un commit pentru fiecare, te rog.
```

Asta e finalul primei părți. Bravo! Iată tot ce ai învățat, într-un singur tabel:

| Comandă                | Ce face                                                              |
| ---------------------- | -------------------------------------------------------------------- |
| `git status`           | arată ce s-a schimbat de la ultimul commit                           |
| `git add <file>`       | pune o schimbare în zona de staging                                  |
| `git diff`             | arată schimbările care nu sunt încă în staging                       |
| `git diff --staged`    | arată ce va conține următorul commit                                 |
| `git commit -m "..."`  | salvează zona de staging ca un commit nou                            |
| `git log --oneline`    | arată istoricul, un rând pe commit                                   |
| `git show <commit>`    | deschide un commit                                                   |
| `git commit -am "..."` | pune în staging orice schimbare a unui fișier urmărit și face commit |
| `git mv <old> <new>`   | redenumește un fișier și pune redenumirea în staging                 |
| `git rm <file>`        | șterge un fișier și pune ștergerea în staging                        |

În tabel, un cuvânt între `<...>` e un loc pe care îl completezi tu: `<file>` înseamnă
numele unui fișier, de exemplu `git add file1`.

În fiecare zi vei folosi comenzile astea în același ritm: **te uiți** (`git status`,
`git diff`), **alegi** (`git add`), **te uiți din nou** (`git diff --staged`) și **faci
commit-ul**.

Înainte să începi munca Sofiei, ghicește ce va conține primul commit:

```guess
{
  "command": "git commit -m \"Add file6\"",
  "answer": 2,
  "why": "Intră doar fișierul din staging, așa că primul commit conține doar file6. Reparația din file2 e încă în folder și așteaptă al doilea commit.",
  "choices": [
    {
      "commits": [
        {
          "id": "c5",
          "parents": [
            "c4"
          ],
          "subject": "Fix the line in file2"
        },
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add file6"
        },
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
          "parents": [],
          "subject": "Change file2"
        }
      ],
      "branches": {
        "main": "c5"
      },
      "head": "main"
    },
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
          "parents": [],
          "subject": "Change file2"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add file6"
        },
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
          "parents": [],
          "subject": "Change file2"
        }
      ],
      "branches": {
        "main": "c4"
      },
      "head": "main"
    }
  ]
}
```

---

## Misiune: Primul tău feature

Fă commit la munca Sofiei în patru commit-uri, în ordinea asta:

1. noul `file6`, cu mesajul `Add file6`;
2. reparația din `file2`, cu mesajul `Fix the line in file2`;
3. `file4` redenumit în `file7`, cu mesajul `Rename file4 to file7`;
4. `file5` șters, cu mesajul `Remove file5`.

**Rezultat așteptat**

Cele mai noi patru commit-uri sunt ale tale, fiecare cu o singură schimbare și mesajul
ei, iar `git status` spune că folderul de lucru e curat.
