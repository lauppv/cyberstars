```message
Camille: Ultimele tale două commit-uri se numesc "wip" și "more wip" și amestecă stilul meniului cu meniul în sine. Le poți reface? Aș vrea întâi stilul, într-un commit separat. Meniul din index.html nu e gata încă, lasă-l deoparte deocamdată.
```

Știi deja un fel de `git reset`: `--soft` ia înapoi commit-uri și le păstrează
schimbările în staging. Fără niciun flag, Git folosește alt fel, **--mixed**: ia înapoi
commit-urile și le păstrează schimbările în fișierele tale, dar **nu în staging**.

```bash
git reset HEAD~2
```

```places
{
  "steps": [
    {
      "caption": "Două commit-uri încâlcite peste cele ale echipei.",
      "folder": [],
      "staged": [],
      "history": [
        "more wip",
        "wip",
        "Add a footer"
      ]
    },
    {
      "caption": "Schimbările lor sunt înapoi în folder, nimic în staging. Alegi din nou ce intră.",
      "command": "git reset HEAD~2",
      "folder": [
        "index.html",
        "style.css"
      ],
      "staged": [],
      "history": [
        "Add a footer"
      ]
    }
  ]
}
```

| Comanda                   | Commit-urile | Schimbările lor                  |
| ------------------------- | ------------ | -------------------------------- |
| `git reset --soft HEAD~2` | luate înapoi | în staging                       |
| `git reset HEAD~2`        | luate înapoi | în fișierele tale, nu în staging |

Îl folosești când vrei să împarți altfel schimbările în commit-uri. Ca orice reset,
doar pentru commit-uri pe care nu le are nimeni altcineva.

---

## Misiune: Refaci commit-urile meniului

Ia înapoi cele două commit-uri `wip` și păstrează-le schimbările. Apoi fă commit doar
la schimbarea din `style.css`, cu un mesaj bun, iar schimbarea din `index.html` las-o
fără commit și în afara zonei de staging.

**Rezultat așteptat**

Un commit nou peste cele ale echipei, care conține doar `style.css`; `index.html` are
încă meniul, care nu e în staging.
