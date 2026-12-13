```message
Oliver: Branch-ul tău search a pornit înainte de commit-urile Sofiei și ale Camillei. Înainte să-i fac review, poți să-l muți peste main-ul de azi? Fără commit de merge, te rog.
```

`git pull --rebase` îți mută commit-urile deasupra celor de pe server. **git rebase**
face același lucru cu orice branch: ia commit-urile branch-ului tău de când s-a
despărțit și le face din nou, unul câte unul, deasupra branch-ului pe care îl numești.

```bash
git switch search
git rebase main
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

Rezultatul arată ca și cum ai fi început munca azi: o singură linie dreaptă, ușor de
citit la review și ușor de unit printr-un merge fast-forward.

### Merge sau rebase?

Amândouă unesc două linii de muncă. Un merge păstrează ce s-a întâmplat de fapt, cu
un commit de merge. Un rebase îți rescrie commit-urile într-o linie dreaptă. Echipele
aleg un stil; multe fac rebase pe branch-urile lor înainte să le facă merge.

Regula de mai devreme rămâne: fă rebase doar pe commit-uri pe care nu le mai are
nimeni altcineva. Un branch pe care lucrează și alții primește merge, nu rebase.

---

## Misiune: Peste main

Mută branch-ul tău `search` deasupra celui mai nou `main`, fără commit de merge.

**Rezultat așteptat**

`git log --oneline --graph --all` arată cele două commit-uri ale tale de search chiar
deasupra lui `Style the footer`, într-o singură linie dreaptă.
