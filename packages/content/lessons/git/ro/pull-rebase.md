```message
Maya: O mică rugăminte: ne place un istoric drept pe main, fără commit-uri "Merge branch 'main' of..." peste tot. Data viitoare când dai pull, fă rebase în loc de merge.
```

Când `main`-ul tău și al serverului s-au mutat amândouă, un pull simplu face un commit de
merge. E corect, dar într-o echipă ocupată `main` se umple de commit-uri de merge care nu
spun nimic folositor.

`git pull --rebase` o face altfel. Îți dă la o parte commit-urile pentru o clipă, aduce
`main` la nivelul serverului, apoi îți pune commit-urile înapoi **deasupra**, unul câte
unul. E ca atunci când lași pe cineva să treacă înaintea ta la coadă: intră el, iar tu
stai imediat în spatele lui.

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

Commit-ul tău primește un id nou, pentru că i s-a schimbat părintele (ține minte: id-ul
e calculat din tot ce e în commit, inclusiv părintele). Dar conține aceeași schimbare și
același mesaj. După asta, `git push` trece fără commit de merge.

Rebase-ul îți rescrie commit-urile, așa că folosește-l doar pe commit-uri care nu sunt
încă trimise pe server. Aici nu sunt niciodată: dai pull pentru că push-ul ți-a fost
refuzat, sau înainte să faci push.

`git config --global pull.rebase true` face ca fiecare `git pull` să facă rebase, ca să
nu mai trebuiască să-l scrii.

---

## Misiune: O linie dreaptă

Adu commit-ul lui Oliver fără un commit de merge, cu commit-ul tău deasupra lui, și
trimite rezultatul pe server.

**Rezultat așteptat**

`main` de pe server se termină cu commit-ul lui Oliver și apoi cu al tău, și nu s-a
făcut niciun commit de merge.
