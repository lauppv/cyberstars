```message
You: Am încercat să fac push la pagina mea „Despre” și serverul a zis nu. Am stricat ceva?
Lukas: Deloc, sunt eu, am făcut push acum un minut la o schimbare în README. Dă întâi pull, apoi încearcă din nou push-ul.
```

Iată ce s-a întâmplat. `main`-ul serverului s-a mutat de când ai dat ultima oară pull:
are un commit pe care tu nu-l ai. Dacă push-ul tău ar trece, `main`-ul serverului ar sări
la commit-ul tău, iar commit-ul lui Lukas s-ar pierde. Așa că Git refuză. Încearcă în
locul de joacă: în repo-ul lui de exerciții ai făcut commit la o pagină de contact, iar
Lukas a făcut push la o schimbare în README după ce ai clonat. Rulează `git push`:

```playground
rejected
```

```text
To /home/student/server/practice.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/home/student/server/practice.git'
hint: Updates were rejected because the remote contains work that you do
hint: not have locally. This is usually caused by another repository pushing
hint: to the same ref. You may want to first integrate the remote changes
hint: (e.g., 'git pull ...') before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```

„Rejected” înseamnă refuzat, iar „refs” e cuvântul lui Git pentru numele de branch-uri
și tag-uri. Sfatul (hint) o spune direct: serverul are muncă pe care tu n-o ai încă.

Nimic nu e stricat. Trebuie doar să aduci întâi commit-ul lui Lukas. `main`-ul tău și al
serverului s-au mutat fiecare de când s-au despărțit, așa că pull-ul face un merge
adevărat, cu un **commit de merge**, exact ca la unirea a două branch-uri. Apoi istoricul
tău are ambele commit-uri, iar push-ul trece.

```bash
git pull
git push
```

În locul de joacă, `git pull` răspunde `Merge made by the 'ort' strategy.`, iar al doilea
`git push` trece.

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

Git scrie singur mesajul commit-ului de merge: "Merge branch 'main' of ...". E în regulă
să-l păstrezi.

Nu „repara” niciodată un push refuzat cu `git push --force`. Asta trimite oricum și
aruncă commit-urile pe care nu le aveai, adică munca colegului tău. În lecțiile
următoare vezi cum eviți commit-ul de merge, pe calea sigură.

---

## Misiune: A doua încercare

Pune commit-ul tău `Add the about page` pe serverul echipei, fără să pierzi schimbarea
lui Lukas din README.

**Rezultat așteptat**

`main` de pe server are și commit-ul tău, și pe al lui Lukas, iar `git status` spune
că branch-ul tău e la zi.
