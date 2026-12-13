```message
Camille: Ultimul tău commit zice "pgae" și nu are contact.css, așa că pagina n-are stil. Încă nu i-ai dat push, nu? Atunci repară pur și simplu commit-ul ăla.
```

Ai făcut un commit și imediat după ai văzut greșeala: o greșeală de scriere în mesaj sau
un fișier uitat. Cât timp commit-ul e doar al tău, îl poți reface cu
**git commit --amend**. „Amend” înseamnă a corecta:

```bash
git add footer.css
git commit --amend -m "Add the footer style"
```

Git face un commit nou în locul ultimului: tot ce era în el, plus ce e acum în staging,
cu mesajul nou. Commit-ul vechi pleacă de pe branch.

```repo
{
  "steps": [
    {
      "caption": "Commit-ul tău are o greșeală de scriere și îi lipsește contact.css.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the contact pgae"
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
      "head": "main"
    },
    {
      "caption": "--amend îl înlocuiește cu un commit nou. Tot un singur commit peste cele ale echipei.",
      "command": "git commit --amend -m \"Add the contact page\"",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add the contact page"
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
        "main": "c3"
      },
      "head": "main"
    }
  ]
}
```

Fără `-m`, Git păstrează mesajul vechi. E util când lipsea doar un fișier.

Ca `git reset`, amend rescrie istoricul: commit-ul nou are un id nou, pentru că id-ul e
calculat din ce conține commit-ul. Așa că corectează doar commit-uri pe care nu le-ai
trimis pe server.

---

## Misiune: Repară ultimul commit

Repară-ți ultimul commit: mesajul lui trebuie să fie `Add the contact page` și
trebuie să conțină și `contact.css`. Trebuie să rămână un singur commit.

**Rezultat așteptat**

`git log` arată `Add the contact page` chiar deasupra lui `Add a footer`, cu
`contact.html` și `contact.css`.
