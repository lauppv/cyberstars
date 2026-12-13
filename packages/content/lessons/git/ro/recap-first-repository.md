```message
Sofia: Am scris o lecție nouă, lessons/loops.md, și am reparat o greșeală de scriere în lessons/print.md. Le poți face commit în locul meu? Două commit-uri, te rog, sunt două lucruri diferite.
Sofia: Întâi lecția nouă, "Add the loops lesson". Apoi greșeala, "Fix a typo in the print lesson".
Sofia: Dacă tot ești acolo: lessons/basics.md e de fapt despre variabile, așa că ar trebui să fie lessons/variables.md. Iar lessons/draft.md poate pleca, e o ciornă veche. Câte un commit pentru fiecare, te rog.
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
numele unui fișier, de exemplu `git add index.html`.

În fiecare zi vei folosi comenzile astea în același ritm: **te uiți** (`git status`,
`git diff`), **alegi** (`git add`), **te uiți din nou** (`git diff --staged`) și **faci
commit-ul**.

Înainte să începi munca Sofiei, ghicește ce va conține primul commit:

```guess
{
  "command": "git commit -m \"Add the loops lesson\"",
  "answer": 2,
  "why": "Intră doar fișierul din staging, așa că primul commit conține doar loops.md. Greșeala reparată e încă în folder și așteaptă al doilea commit.",
  "choices": [
    {
      "commits": [
        {
          "id": "c5",
          "parents": [
            "c4"
          ],
          "subject": "Fix a typo in the print lesson"
        },
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Explain print"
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
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Explain print"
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
          "subject": "Add the loops lesson"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add a footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title bigger"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Explain print"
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

1. noul `lessons/loops.md`, cu mesajul `Add the loops lesson`;
2. reparația din `lessons/print.md`, cu mesajul `Fix a typo in the print lesson`;
3. `lessons/basics.md` redenumit în `lessons/variables.md`, cu mesajul
   `Rename the basics lesson`;
4. `lessons/draft.md` șters, cu mesajul `Remove the old draft`.

**Rezultat așteptat**

Cele mai noi patru commit-uri sunt ale tale, fiecare cu o singură schimbare și mesajul
ei, iar `git status` spune că folderul de lucru e curat.
