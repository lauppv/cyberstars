```message
You: Am încercat să fac push la pagina mea „Despre” și serverul a zis nu. Am stricat ceva?
Lukas: Deloc, sunt eu, am făcut push acum un minut la o schimbare în README. Dă întâi pull, apoi încearcă din nou push-ul.
```

`main` de pe server s-a mutat de la ultimul tău pull, așa că are un commit pe care tu
nu îl ai. Dacă push-ul tău ar trece, commit-ul lui Lukas s-ar pierde. Git refuză:

```text
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs
hint: Updates were rejected because the remote contains work that you do
hint: not have locally.
```

Nu s-a stricat nimic. Trebuie doar să aduci întâi commit-ul lui Lukas. Branch-ul tău
`main` și cel de pe server s-au mutat fiecare de când s-au despărțit, așa că
merge-ul din pull e un merge adevărat, cu un **commit de merge**, ca atunci când
unești două branch-uri. Apoi istoricul tău are ambele commit-uri, iar push-ul trece.

```bash
git pull
git push
```

```guess
{
  "command": "git pull",
  "answer": 2,
  "why": "main-ul tău și cel de pe server au primit fiecare câte un commit, așa că pull-ul face un commit de merge cu amândouă ca părinți. Încă nu s-a trimis nimic cu push.",
  "choices": [
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Update the README"
        },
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
        "main": "c3"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Update the README"
        },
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
        "origin/main": "c3"
      }
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c2",
            "c3"
          ],
          "subject": "Merge branch 'main' of the server"
        },
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Update the README"
        },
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
        "main": "c4"
      },
      "head": "main",
      "remotes": {
        "origin/main": "c3"
      }
    }
  ]
}
```

Mesajul commit-ului de merge îl scrie Git: "Merge branch 'main' of ...". E în regulă
să-l păstrezi.

Nu „repara” niciodată un push refuzat cu `git push --force`. Asta face push oricum și
aruncă commit-urile pe care nu le aveai. În lecțiile următoare vei vedea cum să eviți
commit-ul de merge, pe calea sigură.

---

## Misiune: A doua încercare

Pune commit-ul tău `Add the about page` pe serverul echipei, fără să pierzi schimbarea
lui Lukas din README.

**Rezultat așteptat**

`main` de pe server are și commit-ul tău, și pe al lui Lukas, iar `git status` spune
că branch-ul tău e la zi.
