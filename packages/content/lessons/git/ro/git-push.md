```message
Maya: Pagina ta „Despre” arată super. Trimite-o pe server, ca s-o primim toți!
```

Commit-urile tale rămân pe calculatorul tău până le trimiți. Nimeni altcineva nu le
poate vedea încă. **git push** trimite commit-urile branch-ului tău pe server:

Încearcă în locul de joacă. În copia lui a repo-ului de exerciții, commit-ul tău "Add
the contact page" nu e încă pe server:

```playground
ahead
```

```bash
git push
```

```text
To /home/student/server/practice.git
   017afad..61728fc  main -> main
```

Hai să-l citim: `main -> main` înseamnă că `main`-ul tău a ajuns la `main`-ul de pe
server, iar `017afad..61728fc` spune că `main`-ul serverului s-a mutat de la primul
commit la al doilea.

### origin/main

Repository-ul tău mai ține minte și unde erau branch-urile serverului ultima dată când
ai vorbit cu el. Acestea sunt **branch-urile de urmărire a remote-ului**
(remote-tracking branches), numite după remote: `origin/main` înseamnă „`main`, așa cum
îl avea `origin`”. Gândește-te la el ca la o fotografie a branch-ului de pe server: se
schimbă doar când vorbești din nou cu serverul. În panou, etichetele astea apar lângă
branch-urile tale, iar un al doilea graf, mai jos, arată istoricul serverului.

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

Înainte de un push, `git status` îți spune cu cât ești înaintea serverului: "Your branch
is ahead of 'origin/main' by 1 commit." După push, îți spune că ești la zi.

---

## Misiune: Împarte-o cu echipa

Trimite commit-ul tău `Add the about page` pe serverul echipei.

**Rezultat așteptat**

`main` de pe server are commit-ul tău, iar `git status` spune că branch-ul tău e la zi
cu `origin/main`.
