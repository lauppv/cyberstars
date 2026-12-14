```message
Oliver: Branch-ul tău search a pornit înainte de commit-urile Sofiei și ale Camillei. Înainte să-i fac review, poți să-l muți peste main-ul de azi? Fără commit de merge, te rog.
```

Știi că `git pull --rebase` îți mută commit-urile deasupra celor de pe server.
**git rebase** face același lucru cu orice branch. Ia commit-urile pe care le-a făcut
branch-ul tău de când s-a despărțit și le face din nou, unul câte unul, deasupra
branch-ului pe care îl numești. „Rebase” înseamnă a da ceva o bază nouă, un punct de
pornire nou.

```bash
git switch lists
git rebase main
```

Încearcă în locul de joacă. În repo-ul lui de exerciții ești pe `lists`, care a pornit
înaintea celor mai noi commit-uri ale Sofiei și ale lui Diego de pe `main`.
`git rebase main` răspunde `Successfully rebased and updated refs/heads/lists.`, iar
`git log --oneline --graph --all -4` desenează apoi o singură linie dreaptă, cu lecția ta
deasupra:

```playground
behind-branch
```

```guess
{
  "command": "git rebase main",
  "answer": 1,
  "why": "Rebase-ul îți face din nou cele două commit-uri deasupra celui mai nou commit din main. main nu se mută și nu se face niciun commit de merge.",
  "choices": [
    {
      "commits": [
        {
          "id": "m1",
          "parents": [
            "s2",
            "c3"
          ],
          "subject": "Merge branch 'main' into search"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Style the footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "s2",
          "parents": [
            "s1"
          ],
          "subject": "Link the search page"
        },
        {
          "id": "s1",
          "parents": [
            "c1"
          ],
          "subject": "Add a search page"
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
        "main": "c3",
        "search": "m1"
      },
      "head": "search"
    },
    {
      "commits": [
        {
          "id": "s4",
          "parents": [
            "s3"
          ],
          "subject": "Link the search page"
        },
        {
          "id": "s3",
          "parents": [
            "c3"
          ],
          "subject": "Add a search page"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Style the footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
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
        "main": "c3",
        "search": "s4"
      },
      "head": "search"
    },
    {
      "commits": [
        {
          "id": "s4",
          "parents": [
            "s3"
          ],
          "subject": "Link the search page"
        },
        {
          "id": "s3",
          "parents": [
            "c3"
          ],
          "subject": "Add a search page"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Style the footer"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add the loops lesson"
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
        "main": "s4",
        "search": "s4"
      },
      "head": "search"
    }
  ]
}
```

Rezultatul se citește ca și cum ai fi început munca azi, de la cel mai nou `main`: o
singură linie dreaptă, ușor de verificat și ușor de unit mai târziu ca fast-forward.

### Merge sau rebase?

Ambele aduc împreună două linii de muncă. Un merge păstrează ce s-a întâmplat de fapt,
cu un commit de merge acolo unde se unesc liniile. Un rebase îți rescrie commit-urile
într-o linie dreaptă, ca și cum liniile nu s-ar fi despărțit niciodată. Echipele aleg un
stil. Multe fac rebase pe branch-urile lor înainte să le unească.

Regula de dinainte rămâne: fă rebase doar pe commit-uri pe care nu le mai are nimeni. Un
branch pe care lucrează și alții se unește cu merge, niciodată cu rebase.

---

## Misiune: Peste main

Mută branch-ul tău `search` deasupra celui mai nou `main`, fără commit de merge.

**Rezultat așteptat**

`git log --oneline --graph --all` arată cele două commit-uri ale tale de search chiar
deasupra lui `Style the footer`, într-o singură linie dreaptă.
