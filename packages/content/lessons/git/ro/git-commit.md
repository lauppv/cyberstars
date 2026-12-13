```message
Camille: Mersi! about.html e în staging. Faci tu commit-ul? Pune-i numele "Add the about page", așa denumim lucrurile aici.
```

**git commit** ia tot ce e în zona de staging și salvează totul în istoric ca un
commit nou. Numele și emailul tău vin din `git config`, data din ceas, iar mesajul de la tine:

```bash
git commit -m "Fix the login button"
```

```text
[main 1a2b3c4] Fix the login button
 1 file changed, 2 insertions(+), 1 deletion(-)
```

`-m` vine de la „message”. Fără el, Git îți deschide un editor de text ca să scrii
mesajul. Terminalul ăsta nu are editor, așa că dă mereu `-m`.

### Un mesaj bun

Echipa citește mesajele în `git log` ani de zile, așa că ele contează:

- spune ce face commit-ul și începe cu un verb: "Add the about page", "Fix the
  footer link", nu "changes" sau "stuff";
- ține-l scurt, un rând, cam 50 de caractere;
- un commit, o idee. Două schimbări fără legătură sunt două commit-uri.

La noi, mesajele se scriu în engleză, ca în majoritatea echipelor.

### Ce se întâmplă cu graful

Fiecare commit arată înapoi spre cel dinaintea lui, **părintele** lui. **main** e
numele liniei pe care ești: o etichetă care stă pe cel mai nou commit al ei și urcă
la fiecare commit nou. **HEAD** arată unde ești acum.

```guess
{
  "command": "git commit -m \"Add the about page\"",
  "answer": 0,
  "why": "Un commit e un punct nou deasupra celui dinainte, iar main urcă la el. HEAD stă pe main, așa că urcă și el.",
  "choices": [
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add the about page"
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
          "subject": "Add the first Python lesson"
        }
      ],
      "branches": {
        "main": "c4"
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
          "subject": "Add the first Python lesson"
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
          "subject": "Add the about page"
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
          "subject": "Add the first Python lesson"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "c4"
    }
  ]
}
```

După commit, `git status` spune din nou că folderul de lucru e curat, în afară de
schimbările pe care nu le-ai pus în staging.

---

## Misiune: Primul tău commit

Salvează în istoric `about.html`, care e deja în staging, cu mesajul
`Add the about page`.

**Rezultat așteptat**

Graful are sus un commit nou, făcut de tine (autorul apare ca You), iar în zona de
staging nu a mai rămas nimic.
