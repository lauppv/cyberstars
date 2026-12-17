```message
Camille: Commit-urile tale wip amestecă file4 cu file1. Poți să le refaci? Aș vrea file4, cel terminat, într-un commit doar al lui, cu un mesaj adevărat. file1 nu e gata încă: ține-i schimbarea în afara istoricului, în folderul tău.
```

Cunoști un fel de `git reset`: `--soft` ia commit-urile înapoi și le păstrează
schimbările în staging, în cutie. Fără nicio opțiune, Git folosește alt fel,
**--mixed**. Și el ia commit-urile înapoi, dar le pune schimbările în fișierele tale,
**nu în staging**. Cutia e goală și alegi din nou de la zero.

```bash
git reset HEAD~2
```

Asta ia înapoi cele mai noi două commit-uri. `main` se mută înapoi cu două commit-uri,
iar tot ce au schimbat ele te așteaptă în folder.

Încearcă în locul de joacă. Repo-ul lui de exerciții se termină cu două commit-uri
numite "wip" și "more wip", care au schimbat `note1` și `note2`.
`git reset HEAD~2` răspunde cu ce a lăsat în fișierele tale:

```playground
wip
```

```text
Unstaged changes after reset:
M	note1
M	note2
```

`M` vine de la „modified” (modificat). `git status` le arată acum pe amândouă la
"Changes not staged for commit".

```places
{
  "steps": [
    {
      "caption": "Două commit-uri încâlcite deasupra.",
      "folder": [],
      "staged": [],
      "history": [
        "more wip",
        "wip",
        "Change note2"
      ]
    },
    {
      "caption": "Schimbările lor sunt înapoi în folder, nimic în staging. Alegi din nou ce intră.",
      "command": "git reset HEAD~2",
      "folder": [
        "note1",
        "note2"
      ],
      "staged": [],
      "history": [
        "Change note2"
      ]
    }
  ]
}
```

| Comandă                   | Commit-urile | Schimbările lor                  |
| ------------------------- | ------------ | -------------------------------- |
| `git reset --soft HEAD~2` | luate înapoi | în staging                       |
| `git reset HEAD~2`        | luate înapoi | în fișierele tale, nu în staging |

Folosește-l când vrei să împarți schimbările în commit-uri altfel. Ca orice reset, doar
pentru commit-uri pe care nu le mai are nimeni.

---

## Misiune: Refă commit-urile wip

Înlocuiește toate commit-urile tale `wip` cu un singur commit care are doar `file4`, cel terminat. Păstrează schimbarea din `file1` în folder, fără commit și fără staging.

**Rezultat așteptat**

Un commit nou peste cele ale echipei, doar cu `file4`; `file1` are tot schimbarea ta, nepusă în staging.
