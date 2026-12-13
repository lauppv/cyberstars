```message
Maya: O mică rugăminte: ne place un istoric drept pe main, fără commit-uri "Merge branch 'main' of..." peste tot. Data viitoare când dai pull, fă rebase în loc de merge.
```

Când s-au mutat și branch-ul tău `main`, și cel de pe server, un pull simplu face un
commit de merge. E corect, dar într-o echipă ocupată main se umple de commit-uri de
merge care nu spun nimic.

`git pull --rebase` face altfel: îți ia commit-urile deoparte, aduce `main` la cel de
pe server, apoi îți pune commit-urile înapoi **deasupra**, unul câte unul.

```repo
{
  "steps": [
    {
      "caption": "Commit-ul tău și cel al lui Oliver pornesc amândouă din Add a footer.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c1"
          ],
          "subject": "Add margaret to the leaderboard"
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
      "caption": "Commit-ul tău e făcut din nou deasupra celui al lui Oliver. Istoricul e o singură linie dreaptă.",
      "command": "git pull --rebase",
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
            "c1"
          ],
          "subject": "Add margaret to the leaderboard"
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

Commit-ul tău primește un id nou, pentru că părintele lui s-a schimbat, dar are aceeași
schimbare și același mesaj. Apoi `git push` trece ca fast-forward.

Rebase-ul îți rescrie commit-urile, așa că fă-l doar cu commit-uri la care nu ai dat
încă push. Aici nu au fost niciodată trimise: dai pull pentru că push-ul ți-a fost
refuzat, sau înainte să dai push.

`git config --global pull.rebase true` face ca fiecare `git pull` să dea rebase, ca să
nu mai fie nevoie să-l scrii.

---

## Misiune: O linie dreaptă

Adu commit-ul lui Oliver fără un commit de merge, cu commit-ul tău deasupra lui, și
trimite rezultatul pe server.

**Rezultat așteptat**

`main` de pe server se termină cu commit-ul lui Oliver și apoi cu al tău, și nu s-a
făcut niciun commit de merge.
