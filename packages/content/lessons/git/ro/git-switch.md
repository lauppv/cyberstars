```message
Diego: Am pus linkuri în footer, pe branch-ul meu new-footer. Poți să te uiți înainte să-i fac merge?
```

Ca să lucrezi pe un branch sau doar să te uiți la el, **treci** pe el (switch):

```bash
git switch search
```

```text
Switched to branch 'search'
```

HEAD se mută pe branch-ul ăla, iar Git schimbă fișierele din folderul tău ca să fie ca
în cel mai nou commit al lui. Un fișier pe care branch-ul l-a schimbat arată acum cum
îl are branch-ul. Treci înapoi și arată cum îl are `main`.

De asta Git îți cere să faci commit sau să pui deoparte schimbările înainte să treci pe
alt branch: ar putea fi suprascrise. Cu un `git status` curat, poți trece oricând fără
grijă.

```repo
{
  "steps": [
    {
      "caption": "HEAD e pe main. Commit-ul lui Diego e pe new-footer, cu un pas înainte.",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add links to the footer"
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
        "main": "c1",
        "new-footer": "c2"
      },
      "head": "main"
    },
    {
      "caption": "HEAD se mută pe new-footer, iar în folder sunt acum fișierele lui Diego.",
      "command": "git switch new-footer",
      "commits": [
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Add links to the footer"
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
        "main": "c1",
        "new-footer": "c2"
      },
      "head": "new-footer"
    }
  ]
}
```

În ghidurile mai vechi o să vezi și `git checkout search`. Face același lucru, dar
`checkout` face și multe alte lucruri. `git switch` face doar asta, așa că e mai greu
să greșești.

---

## Misiune: Footer-ul lui Diego

Treci pe branch-ul lui Diego, `new-footer`, și uită-te la footer-ul lui din
`index.html`.

**Rezultat așteptat**

HEAD e pe `new-footer`, iar footer-ul pe care l-ai afișat are linkurile spre paginile
„Despre” și de contact.
