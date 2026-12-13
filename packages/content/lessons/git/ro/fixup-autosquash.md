```message
Oliver: Review la branch-ul tău quiz: titlul paginii spune "Daliy Quiz". Te rog repară-l în commit-ul care a adăugat pagina, nu într-un al patrulea commit. Vreau trei commit-uri curate.
```

`git commit --amend` repară **ultimul** commit. Ca să repari unul mai vechi, faci un
commit mic care spune ce commit repară, apoi lași un rebase să-l topească în el.

Întâi fix-ul, marcat cu **--fixup** și cu commit-ul căruia îi aparține:

```bash
git commit -a --fixup=HEAD~2
```

Git îi scrie mesajul pentru tine: `fixup! Add the quiz page`. Apoi un rebase interactiv
cu **--autosquash** mută fiecare commit `fixup!` imediat după ținta lui și le topește
împreună:

```bash
git rebase -i --autosquash main
```

`-i` deschide lista commit-urilor într-un editor, ca s-o schimbi de mână. Terminalul
ăsta nu are editor, așa că Git păstrează lista cum a scris-o, iar ea e deja bună. Pe
calculatorul tău, salvează lista și închide editorul. `main` e locul de unde pornește
branch-ul tău: rebase-ul rescrie commit-urile de după el.

```repo
{
  "steps": [
    {
      "caption": "Un commit fixup deasupra, care țintește Add the quiz page.",
      "command": "git commit -a --fixup=HEAD~2",
      "commits": [
        {
          "id": "f1",
          "parents": [
            "q3"
          ],
          "subject": "fixup! Add the quiz page"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "Link the quiz"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "Add the quiz script"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "Add the quiz page"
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
        "quiz": "f1",
        "main": "c1"
      },
      "head": "quiz"
    },
    {
      "caption": "Din nou trei commit-uri, cu fix-ul în primul. Toate trei au id-uri noi.",
      "command": "git rebase -i --autosquash main",
      "commits": [
        {
          "id": "q6",
          "parents": [
            "q5"
          ],
          "subject": "Link the quiz"
        },
        {
          "id": "q5",
          "parents": [
            "q4"
          ],
          "subject": "Add the quiz script"
        },
        {
          "id": "q4",
          "parents": [
            "c1"
          ],
          "subject": "Add the quiz page"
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
        "quiz": "q6",
        "main": "c1"
      },
      "head": "quiz"
    }
  ]
}
```

Rescrie istoricul, așa că fă-l doar pe commit-uri pe care nu le mai are nimeni
altcineva, sau cu `--force-with-lease` pe un branch care e numai al tău.

---

## Misiune: Repari unde trebuie

Schimbă `Daliy` în `Daily` în `quiz/index.html` chiar în commit-ul `Add the quiz page`,
ca branch-ul să aibă tot cele trei commit-uri ale lui.

**Rezultat așteptat**

`quiz` are trei commit-uri deasupra lui `main`, cu aceleași mesaje, în aceeași ordine,
iar primul are deja `Daily Quiz`.
