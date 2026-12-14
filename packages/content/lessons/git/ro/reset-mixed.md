```message
Camille: Ultimele tale două commit-uri se numesc "wip" și "more wip" și amestecă stilul meniului cu meniul în sine. Le poți reface? Aș vrea întâi stilul, într-un commit separat. Meniul din index.html nu e gata încă, lasă-l deoparte deocamdată.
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
numite "wip" și "more wip", care au schimbat `colours.css` și `home.html`.
`git reset HEAD~2` răspunde cu ce a lăsat în fișierele tale:

```playground
wip
```

```text
Unstaged changes after reset:
M	colours.css
M	home.html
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
        "Add a lesson about loops"
      ]
    },
    {
      "caption": "Schimbările lor sunt înapoi în folder, nimic în staging. Alegi din nou ce intră.",
      "command": "git reset HEAD~2",
      "folder": [
        "colours.css",
        "home.html"
      ],
      "staged": [],
      "history": [
        "Add a lesson about loops"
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

## Misiune: Refaci commit-urile meniului

Ia înapoi cele două commit-uri `wip` și păstrează-le schimbările. Apoi fă commit doar
la schimbarea din `style.css`, cu un mesaj bun, iar schimbarea din `index.html` las-o
fără commit și în afara zonei de staging.

**Rezultat așteptat**

Un commit nou peste cele ale echipei, care conține doar `style.css`; `index.html` are
încă meniul, care nu e în staging.
