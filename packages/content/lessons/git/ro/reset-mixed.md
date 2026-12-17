```message
Camille: Ultimele tale două commit-uri se numesc "wip" și "more wip" și amestecă file4 cu file1. Le poți reface? Aș vrea întâi file4, într-un commit separat. Schimbarea din file1 nu e gata încă, las-o deoparte deocamdată.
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

## Misiune: Refaci commit-urile wip

Ia înapoi cele două commit-uri `wip` și păstrează-le schimbările. Apoi fă commit doar
la schimbarea din `file4`, cu un mesaj bun, iar schimbarea din `file1` las-o
fără commit și în afara zonei de staging.

**Rezultat așteptat**

Un commit nou peste cele ale echipei, care conține doar `file4`; `file1` are încă
schimbarea ta, care nu e în staging.
