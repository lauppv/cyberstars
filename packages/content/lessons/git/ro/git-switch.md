```message
Diego: Am pus link-uri într-unul dintre fișiere, pe un branch de-al meu. Poți să te uiți înainte să-l bag în main? Am uitat cum am numit branch-ul... Camille are unul care seamănă, ai grijă.
```

Ca să lucrezi pe un branch, sau doar ca să te uiți la el, **treci** pe el (switch).
Încearcă în locul de joacă: în repo-ul lui de exerciții, Sofia a adăugat `note4` pe un
branch numit `add-note4`:

```playground
search-branch
```

```bash
git switch add-note4
```

```text
Switched to branch 'add-note4'
```

Se întâmplă două lucruri. HEAD se mută pe branch-ul acela: `git status` începe acum cu
`On branch add-note4`. Iar Git schimbă fișierele din folderul tău ca să se potrivească
cu cel mai nou commit al branch-ului. Un fișier pe care branch-ul l-a schimbat arată
acum cum îl are branch-ul. Treci înapoi și arată din nou cum îl are `main`. În locul de
joacă, `ls` pe `add-note4` arată și `note4` al Sofiei, iar după `git switch main` a
dispărut. E ca un singur birou pe care Git îți schimbă hârtiile.

De aceea Git îți cere să pui în commit, sau deoparte, schimbările înainte să treci pe alt
branch: ar putea fi suprascrise. Cu un `git status` curat, trecerea e mereu sigură.

```repo
{
  "steps": [
    {
      "caption": "HEAD e pe main. Commit-ul Sofiei e pe add-note4, cu un pas înainte.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "c1",
        "add-note4": "c2"
      },
      "head": "main"
    },
    {
      "caption": "HEAD se mută pe add-note4, iar folderul are acum fișierele Sofiei.",
      "command": "git switch add-note4",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "c1",
        "add-note4": "c2"
      },
      "head": "add-note4"
    }
  ]
}
```

În ghidurile mai vechi vei vedea `git checkout add-note4`. Face același lucru, dar
`checkout` face și multe alte lucruri. `git switch` face doar asta, așa că e mai greu să
greșești.

---

## Misiune: Link-urile lui Diego

Găsește branch-ul lui Diego, mută-te pe el și afișează fișierul cu link-urile lui. Apoi întoarce-te pe `main`.

**Rezultat așteptat**

Ai afișat link-urile lui Diego de pe branch-ul lui, iar HEAD e din nou pe `main`.
