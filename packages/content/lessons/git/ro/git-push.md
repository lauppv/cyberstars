```message
Maya: Pagina ta „Despre” arată super. Trimite-o pe server, ca s-o primim toți!
```

Commit-urile tale stau pe calculatorul tău până le trimiți. **git push** trimite pe
server commit-urile branch-ului tău:

```bash
git push
```

```text
To https://github.com/example/shop.git
   5314f7f..112055c  main -> main
```

Rândul `main -> main` înseamnă că branch-ul tău `main` a ajuns în `main` de pe
server, care s-a mutat de la primul commit la al doilea.

### origin/main

Repository-ul tău mai ține minte și unde erau branch-urile serverului ultima dată când
ai vorbit cu el. Acestea sunt **branch-urile remote-tracking**, numite după remote:
`origin/main` înseamnă „main, așa cum îl avea origin”. Se mută doar când vorbești cu
serverul. În graful de deasupra terminalului apar lângă branch-urile tale.

```guess
{
  "command": "git push",
  "answer": 1,
  "why": "Un push îți trimite commit-ul pe server, așa că main-ul serverului, și origin/main al tău, urcă la el. main-ul tău era deja acolo.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the about page"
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
        "main": "c2"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c1"
      }
    },
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the about page"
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
        "main": "c2"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c2"
      }
    },
    {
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
      "head": "main",
      "remotes": {
        "origin/main": "c1"
      }
    }
  ]
}
```

Înainte de un push, `git status` îți spune cu cât ești înainte: "Your branch is ahead
of 'origin/main' by 1 commit."

---

## Misiune: Împarte-o cu echipa

Trimite commit-ul tău `Add the about page` pe serverul echipei.

**Rezultat așteptat**

`main` de pe server are commit-ul tău, iar `git status` spune că branch-ul tău e la zi
cu `origin/main`.
