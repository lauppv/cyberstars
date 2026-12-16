```message
Maya: Un lucru mic: ultimul tău commit face două lucruri deodată, pagina de contact și reparația din footer. Îl poți împărți în două? E doar pe calculatorul tău, așa că e în regulă să-l refaci.
```

`git revert` repară un commit adăugând un commit nou deasupra. E calea sigură când
echipa are deja commit-ul. Dar un commit care e **doar pe calculatorul tău** e altceva:
nimeni altcineva nu l-a văzut încă. Îl poți lua înapoi de-adevăratelea, ca și cum nu
l-ai fi făcut niciodată. Pentru asta, Git are **git reset**.

Gândește-te la istoric ca la un teanc de pagini de jurnal, cea mai nouă deasupra.
`git reset` ia pagini de deasupra teancului. Cu `--soft`, nu se pierde nimic din ce e
scris pe paginile acelea: toate schimbările lor se întorc în zona de staging, gata
pentru un commit nou.

```bash
git reset --soft HEAD~1
```

Ai cunoscut `HEAD~1` în lecția despre `git show`: înseamnă „cu un commit înainte de
unde sunt acum”. Deci comanda spune: „mută `main` înapoi cu un commit și păstrează
schimbările”.

După ea, două lucruri sunt adevărate:

- ultimul commit a dispărut din istoric, iar `main` stă pe commit-ul de dinaintea lui;
- fiecare schimbare din commit-ul acela e în zona de staging. În lista de
  fișiere, la fișierele lui scrie „staged”.

Încearcă în locul de joacă. În repo-ul lui de exerciții, ultimul tău commit, "Add the
contact page and green colours", face două lucruri deodată. Ia-l înapoi cu
`git reset --soft HEAD~1`, apoi rulează `git status`:

```playground
two-in-one
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   colours.css
	new file:   contact.html
```

Ambele schimbări așteaptă în cutie, iar `git log --oneline -1` arată din nou
`017afad Add a lesson about loops` deasupra.

```guess
{
  "command": "git reset --soft HEAD~1",
  "answer": 0,
  "why": "main se mută înapoi cu un commit. Schimbările din commit-ul lăsat în urmă nu se pierd: așteaptă în zona de staging.",
  "choices": [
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
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the contact page and fix the footer"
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
      "commits": [
        {
          "id": "c0",
          "parents": [],
          "subject": "Make the title bigger"
        }
      ],
      "branches": {
        "main": "c0"
      },
      "head": "main"
    }
  ]
}
```

Acum poți face din nou commit-urile, cum le vrei: ca un singur commit sau ca mai multe.
Atenție: `git commit` ia tot ce e în staging. Ca să pui în commit doar unul dintre
fișiere, scoate-l întâi pe celălalt din zona de staging cu `git restore --staged`, cum
ai învățat acum câteva lecții. Apoi dă-i din nou `git add` pentru commit-ul următor.

### Doar înainte să împarți

De ce doar pe commit-urile tale? Imaginează-ți că Diego are deja commit-ul tău pe
calculatorul lui. Dacă îl scoți din istoricul tău, istoricul lui și al tău nu mai
seamănă, iar să le pui din nou laolaltă devine o încurcătură. Așa că ține minte:

- un commit pe care doar tu îl ai: `git reset` e în regulă;
- un commit pe care echipa îl are deja: folosește `git revert`.

---

## Misiune: O idee, un commit

Ia-ți înapoi ultimul commit și refă-l ca două commit-uri, în ordinea asta:

1. `contact.html`, cu mesajul `Add the contact page`;
2. reparația din footer, în `index.html`, cu mesajul `Fix the footer`.

**Rezultat așteptat**

Cele mai noi două commit-uri sunt ale tale, fiecare cu un fișier, iar commit-ul vechi
a dispărut din istoric.
