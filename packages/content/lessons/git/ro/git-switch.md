```message
Diego: Am pus linkuri în footer, pe branch-ul meu new-footer. Poți să te uiți înainte să-i fac merge?
```

Ca să lucrezi pe un branch, sau doar ca să te uiți la el, **treci** pe el (switch).
Încearcă în locul de joacă: în repo-ul lui de exerciții, Sofia a pus o casetă de căutare
pe pagina principală, pe un branch numit `search`:

```playground
search-branch
```

```bash
git switch search
```

```text
Switched to branch 'search'
```

Se întâmplă două lucruri. HEAD se mută pe branch-ul acela: lângă cuvântul Fișiere, deasupra
terminalului, scrie acum `search`. Iar Git schimbă fișierele din folderul tău ca să se potrivească cu
cel mai nou commit al branch-ului. Un fișier pe care branch-ul l-a schimbat arată acum
cum îl are branch-ul. Treci înapoi și arată din nou cum îl are `main`. În locul de joacă,
`cat home.html` pe `search` arată `<input placeholder="Search">` al Sofiei, iar după
`git switch main` a dispărut. E ca un singur birou pe care Git îți schimbă hârtiile.

De aceea Git îți cere să pui în commit, sau deoparte, schimbările înainte să treci pe alt
branch: ar putea fi suprascrise. Cu un `git status` curat, trecerea e mereu sigură.

```repo
{
  "steps": [
    {
      "caption": "HEAD e pe main. Commit-ul Sofiei e pe search, cu un pas înainte.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add a search box"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c1",
        "search": "c2"
      },
      "head": "main"
    },
    {
      "caption": "HEAD se mută pe search, iar folderul are acum fișierele Sofiei.",
      "command": "git switch search",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add a search box"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add a lesson about loops"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Say hello on the home page"
        }
      ],
      "branches": {
        "main": "c1",
        "search": "c2"
      },
      "head": "search"
    }
  ]
}
```

În ghidurile mai vechi vei vedea `git checkout search`. Face același lucru, dar
`checkout` face și multe alte lucruri. `git switch` face doar asta, așa că e mai greu să
greșești.

---

## Misiune: Footer-ul lui Diego

Treci pe branch-ul lui Diego, `new-footer`, și uită-te la footer-ul lui din
`index.html`.

**Rezultat așteptat**

HEAD e pe `new-footer`, iar footer-ul pe care l-ai afișat are linkurile spre paginile
„Despre” și de contact.
