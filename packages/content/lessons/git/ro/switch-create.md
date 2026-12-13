```message
Maya: Ai scris pagina de contact, super. Pune-o pe un branch separat, contact-page, și fă-i commit acolo. "Add the contact page", te rog. main rămâne cum e până ne uităm pe ea.
```

De obicei faci un branch și treci pe el în același timp, așa că `git switch` le face pe
amândouă cu `-c`, de la „create”:

```bash
git switch -c search
```

Asta face `search` pe commit-ul pe care ești și mută HEAD pe el, dintr-odată.
Schimbările tale fără commit vin cu tine, așa că poți porni un branch chiar și după ce
ai început munca.

Commit-urile pe care le faci acum merg pe branch-ul nou. `main` rămâne unde era.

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

`git checkout -b search` e varianta mai veche pentru același lucru.

---

## Misiune: Pagina de contact pe linia ei

Fă un branch `contact-page` și fă commit la `contact.html` pe el, cu mesajul
`Add the contact page`. `main` nu trebuie să se miște.

**Rezultat așteptat**

HEAD e pe `contact-page`, cu un commit înaintea lui `main`, iar commit-ul ăla conține
`contact.html`.
