```message
Oliver: Review la branch-ul tău quiz: titlul paginii spune "Daliy Quiz". Te rog repară-l în commit-ul care a adăugat pagina, nu într-un al patrulea commit. Vreau trei commit-uri curate.
```

`git commit --amend` repară doar **ultimul** commit. Ca să repari unul mai vechi, o faci
în doi pași: întâi faci un commit mic care spune ce commit repară, apoi lași un rebase
să-l topească în commit-ul acela.

Încearcă în locul de joacă. În repo-ul lui de exerciții, branch-ul tău `lists` are trei
commit-uri, iar primul a scris titlul lecției "Lsits". Reparația e deja în fișier, încă
fără commit:

```playground
old-typo
```

Pasul unu, reparația, marcată cu **--fixup** și commit-ul căruia îi aparține, aici cu
două înaintea celui mai nou:

```bash
git commit -a --fixup=HEAD~2
```

Git scrie mesajul pentru tine: `fixup! Add a lesson about lists`, ca toată lumea să vadă la ce
folosește.

Pasul doi, un rebase cu **-i** și **--autosquash**:

```bash
git rebase -i --autosquash main
```

`main` e locul de unde pornește branch-ul tău: rebase-ul face din nou fiecare commit de
după el. `-i` înseamnă „interactiv”: de obicei Git îți arată întâi o listă cu acele
commit-uri, câte unul pe rând, și te lasă s-o schimbi de mână înainte să înceapă. Iată
cum arată lista în locul de joacă (id-ul commit-ului tău fixup e altul):

```text
pick 1831c7b Add a lesson about lists
fixup 60d9542 fixup! Add a lesson about lists
pick 66c2a44 Add an example list
pick 6be8f88 Link the lists lesson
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
      "caption": "Un commit fixup deasupra, care țintește Add a lesson about lists.",
      "command": "git commit -a --fixup=HEAD~2",
      "commits": [
        {
          "id": "f1",
          "parents": [
            "q3"
          ],
          "subject": "fixup! Add a lesson about lists"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "Link the lists lesson"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "Add an example list"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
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
        "lists": "f1",
        "main": "c1"
      },
      "head": "lists"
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
          "subject": "Link the lists lesson"
        },
        {
          "id": "q5",
          "parents": [
            "q4"
          ],
          "subject": "Add an example list"
        },
        {
          "id": "q4",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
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
        "lists": "q6",
        "main": "c1"
      },
      "head": "lists"
    }
  ]
}
```

Rebase-ul răspunde `Successfully rebased and updated refs/heads/lists.`, iar
`git log --oneline -4` arată din nou trei commit-uri deasupra lui `main`, cu titlul
reparat în primul.

Rescrie istoricul, așa că folosește-l doar pe commit-uri pe care nu le mai are nimeni,
sau cu `--force-with-lease` pe un branch care e numai al tău.

---

## Misiune: Repari unde trebuie

Schimbă `Daliy` în `Daily` în `quiz/index.html` chiar în commit-ul `Add the quiz page`,
ca branch-ul să aibă tot cele trei commit-uri ale lui.

**Rezultat așteptat**

`quiz` are trei commit-uri deasupra lui `main`, cu aceleași mesaje, în aceeași ordine,
iar primul are deja `Daily Quiz`.
