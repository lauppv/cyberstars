```message
Maya: Ai scris pagina de contact, super. Pune-o pe un branch separat, contact-page, și fă-i commit acolo. "Add the contact page", te rog. main rămâne cum e până ne uităm pe ea.
```

De obicei, să faci un branch și să treci pe el merg împreună, așa că `git switch` le
poate face pe amândouă deodată, cu `-c`, de la „create” (a crea):

```bash
git switch -c search
```

Asta face `search` pe commit-ul pe care ești și mută HEAD pe el, dintr-un singur pas.
Schimbările tale care nu sunt în commit vin cu tine, așa că poți începe un branch chiar
și după ce ai început munca.

Commit-urile pe care le faci acum merg pe branch-ul nou. `main` rămâne unde era.

Încearcă în locul de joacă. În repo-ul lui de exerciții ai început o casetă de căutare
pe pagina principală, încă pe `main` și fără commit:

```playground
started
```

```text
Switched to a new branch 'search'
```

Asta răspunde `git switch -c search`. `git status --short` arată încă ` M home.html`:
schimbarea ta a venit cu tine pe branch-ul nou.

```guess
{
  "command": "git switch -c contact-page",
  "answer": 1,
  "why": "Un branch nou pornește de pe commit-ul pe care ești, iar -c mută și HEAD pe el. Încă nu s-a făcut niciun commit.",
  "choices": [
    {
      "commits": [
        {
          "id": "c2",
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
        "main": "c1",
        "contact-page": "c2"
      },
      "head": "contact-page"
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
        "main": "c1",
        "contact-page": "c1"
      },
      "head": "contact-page"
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
        "main": "c1",
        "contact-page": "c1"
      },
      "head": "main"
    }
  ]
}
```

`git checkout -b search` e felul mai vechi de a spune același lucru.

---

## Misiune: Pagina de contact pe linia ei

Fă un branch `contact-page` și fă commit la `contact.html` pe el, cu mesajul
`Add the contact page`. `main` nu trebuie să se miște.

**Rezultat așteptat**

HEAD e pe `contact-page`, cu un commit înaintea lui `main`, iar commit-ul ăla conține
`contact.html`.
