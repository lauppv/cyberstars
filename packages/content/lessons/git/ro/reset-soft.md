```message
Maya: Un lucru mic: ultimul tău commit face două lucruri deodată, pagina de contact și reparația din footer. Îl poți împărți în două? E doar pe calculatorul tău, așa că e în regulă să-l refaci.
```

`git revert` adaugă un commit. Când un commit e **doar pe calculatorul tău**, nu-l are
încă nimeni, așa că îl poți și lua înapoi de-a binelea, cu **git reset**.

`git reset` mută branch-ul tău înapoi la un commit mai vechi. Cu `--soft`, schimbările
din commit-urile pe care le lași în urmă se păstrează și sunt în staging:

```bash
git reset --soft HEAD~1
```

Ultimul commit dispare din istoric, dar toate schimbările lui sunt în zona de staging,
gata de un commit nou, unul singur sau mai multe.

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

### Doar înainte să le împarți cu alții

Folosește `git reset` doar pe commit-uri pe care nu le are nimeni altcineva. Un coleg care
are deja commit-ul ar ajunge cu un istoric care nu se mai potrivește cu al tău. Pentru
commit-urile împărțite cu echipa, folosește `git revert`.

---

## Misiune: O idee, un commit

Ia-ți înapoi ultimul commit și refă-l ca două commit-uri, în ordinea asta:

1. `contact.html`, cu mesajul `Add the contact page`;
2. reparația din footer, în `index.html`, cu mesajul `Fix the footer`.

**Rezultat așteptat**

Cele mai noi două commit-uri sunt ale tale, fiecare cu un fișier, iar commit-ul vechi
a dispărut din istoric.
