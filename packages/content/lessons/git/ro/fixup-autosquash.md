```message
Oliver: Review la branch-ul tău quiz: titlul paginii spune "Daliy Quiz". Te rog repară-l în commit-ul care a adăugat pagina, nu într-un al patrulea commit. Vreau trei commit-uri curate.
```

`git commit --amend` repară doar **ultimul** commit. Ca să repari unul mai vechi, o faci
în doi pași: întâi faci un commit mic care spune ce commit repară, apoi lași un rebase
să-l topească în commit-ul acela.

Pasul unu, reparația, marcată cu **--fixup** și commit-ul căruia îi aparține:

```bash
git commit -a --fixup=HEAD~2
```

Git scrie mesajul pentru tine: `fixup! Add the quiz page`, ca toată lumea să vadă la ce
folosește.

Pasul doi, un rebase cu **-i** și **--autosquash**:

```bash
git rebase -i --autosquash main
```

`main` e locul de unde pornește branch-ul tău: rebase-ul face din nou fiecare commit de
după el. `-i` înseamnă „interactiv”: de obicei Git îți arată întâi o listă cu acele
commit-uri, câte unul pe rând, și te lasă s-o schimbi de mână înainte să înceapă. Iată
cum arată lista:

```text
pick 1a2b3c4 Add the quiz page
fixup 9f8e7d6 fixup! Add the quiz page
pick 5d6e7f8 Add the quiz script
pick 0a1b2c3 Link the quiz
```

Fiecare rând e un commit și ce să facă cu el: `pick` înseamnă „păstrează-l”, iar `fixup`
înseamnă „topește-l în commit-ul de deasupra”. `--autosquash` ți-a pregătit lista: a
mutat commit-ul `fixup!` imediat sub ținta lui și l-a marcat `fixup`. Pe calculatorul
tău, lista se deschide într-un editor de text, iar tu o salvezi și închizi editorul.
Terminalul ăsta n-are editor, așa că Git folosește lista exact cum a pregătit-o, și e
deja bună.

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

Rescrie istoricul, așa că folosește-l doar pe commit-uri pe care nu le mai are nimeni,
sau cu `--force-with-lease` pe un branch care e numai al tău.

---

## Misiune: Repari unde trebuie

Schimbă `Daliy` în `Daily` în `quiz/index.html` chiar în commit-ul `Add the quiz page`,
ca branch-ul să aibă tot cele trei commit-uri ale lui.

**Rezultat așteptat**

`quiz` are trei commit-uri deasupra lui `main`, cu aceleași mesaje, în aceeași ordine,
iar primul are deja `Daily Quiz`.
