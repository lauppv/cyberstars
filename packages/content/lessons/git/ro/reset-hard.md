```message
Camille: Cum merge cu meniul nou?
You: Prost. Două commit-uri și o schimbare căreia nici nu i-am făcut commit, și arată tot mai rău.
Camille: Atunci aruncă tot și ia-o de la capăt de la ultimul commit al echipei. Ni se întâmplă tuturor.
```

`git reset --soft` mută `main` înapoi și păstrează schimbările. `git reset --hard` îl
mută înapoi și **aruncă tot**: commit-urile pe care le lași în urmă, zona de staging și
orice schimbare din fișierele tale.

```bash
git reset --hard 017afad
```

Folderul tău devine exact commit-ul acela, ca și cum nimic nu s-ar fi întâmplat după el.
E cea mai puternică anulare pe care o are Git.

Încearcă în locul de joacă. În repo-ul lui de exerciții ai încercat lime în două
commit-uri, "Try lime" și "Make it bigger", și ai schimbat `home.html` fără commit.
Aruncă totul:

```playground
gone-wrong
```

```text
HEAD is now at 017afad Add a lesson about loops
```

Apoi `git status` spune "nothing to commit, working tree clean", iar `git log` se
termină din nou cu `017afad`.

```repo
{
  "steps": [
    {
      "caption": "Cele două commit-uri ale tale cu lime stau peste ultimul bun.",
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
          "subject": "Try lime"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Add a lesson about loops"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "caption": "main sare înapoi la commit-ul bun. Cele două commit-uri și schimbarea fără commit au dispărut.",
      "command": "git reset --hard 017afad",
      "commits": [
        {
          "id": "c1",
          "parents": [],
          "subject": "Add a lesson about loops"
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

Aruncă ambele commit-uri cu meniul și schimbarea fără commit. `main` trebuie să
ajungă pe ultimul commit al echipei, `Add a footer`.

**Rezultat așteptat**

`git log` începe cu `Add a footer`, iar `git status` spune că folderul de lucru e curat.
