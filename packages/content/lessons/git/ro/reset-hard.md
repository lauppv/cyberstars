```message
Camille: Cum merge cu file4?
You: Prost. Două commit-uri și o schimbare căreia nici nu i-am făcut commit, și arată tot mai rău.
Camille: Atunci aruncă tot și ia-o de la capăt de la ultimul commit al echipei. Ni se întâmplă tuturor.
```

`git reset --soft` mută `main` înapoi și păstrează schimbările. `git reset --hard` îl
mută înapoi și **aruncă tot**: commit-urile pe care le lași în urmă, zona de staging și
orice schimbare din fișierele tale.

```bash
git reset --hard 2580377
```

Folderul tău devine exact commit-ul acela, ca și cum nimic nu s-ar fi întâmplat după el.
E cea mai puternică anulare pe care o are Git.

Încearcă în locul de joacă. În repo-ul lui de exerciții ai încercat roz în două
commit-uri, "Try pink" și "Make it bigger", și ai schimbat `note2` fără commit.
Aruncă totul:

```playground
gone-wrong
```

```text
HEAD is now at 2580377 Change note2
```

Apoi `git status` spune "nothing to commit, working tree clean", iar `git log` începe
din nou cu `2580377`.

```repo
{
  "steps": [
    {
      "caption": "Cele două commit-uri ale tale cu roz stau peste ultimul bun.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Make it bigger"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Try pink"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Change note2"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "caption": "main sare înapoi la commit-ul bun. Cele două commit-uri și schimbarea fără commit au dispărut.",
      "command": "git reset --hard 2580377",
      "commits": [
        {
          "id": "c1",
          "parents": [],
          "subject": "Change note2"
        }
      ],
      "branches": {
        "main": "c1"
      },
      "head": "main"
    }
  ]
}
```

Acum le cunoști pe toate trei:

| Comandă                   | Commit-urile | Schimbările lor                  |
| ------------------------- | ------------ | -------------------------------- |
| `git reset --soft HEAD~2` | luate înapoi | în staging                       |
| `git reset HEAD~2`        | luate înapoi | în fișierele tale, nu în staging |
| `git reset --hard HEAD~2` | luate înapoi | dispărute                        |

### Gândește-te de două ori

Schimbările pe care nu le-ai pus niciodată în commit dispar definitiv după un `--hard`.
Commit-urile însele mai pot fi găsite o vreme (vezi cum mai târziu în curs), dar doar
dacă știi unde să cauți. Așa că înainte de un `--hard`, rulează `git status` și
`git log`, și fii sigur.

Fișierele neurmărite nu sunt atinse: `git reset` lucrează doar cu fișierele pe care Git
le urmărește.

---

## Misiune: O iei de la capăt

Aruncă ambele commit-uri cu file4 și schimbarea fără commit. `main` trebuie să
ajungă pe ultimul commit al echipei, `Change file2`.

**Rezultat așteptat**

`git log` începe cu `Change file2`, iar `git status` spune că folderul de lucru e curat.
