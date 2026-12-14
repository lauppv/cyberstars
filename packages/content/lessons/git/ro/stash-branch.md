```message
Diego: Mai ții minte meniul pe care l-ai pus în stash săptămâna trecută? main s-a mutat de atunci, am făcut titlul mai mare. Dacă îi dai pop acum pe main, o să se bată cap în cap. Pune-l mai bine pe un branch separat, numit menu, și fă commit acolo.
```

Un stash ține minte commit-ul pe care a fost făcut. Dacă de atunci branch-ul a mers mult
înainte, `git stash pop` se poate lovi de commit-urile noi și îți poate da un conflict.
**git stash branch** evită asta. Face un branch nou care pornește chiar din commit-ul
stash-ului, trece pe el și dă pop stash-ului acolo, unde se potrivește sigur:

```bash
git stash branch search
```

```repo
{
  "steps": [
    {
      "caption": "Stash-ul tău a fost făcut pe Say hello on the home page. main are de atunci un commit.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Make the title louder"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Say hello on the home page"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add the scores"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add the colours"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "caption": "Branch-ul nou pornește de unde a fost făcut stash-ul și are schimbările lui, fără commit.",
      "command": "git stash branch search",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Make the title louder"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Say hello on the home page"
        },
        {
          "id": "c1",
          "parents": [
            "c0"
          ],
          "subject": "Add the scores"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Add the colours"
        }
      ],
      "branches": {
        "main": "c3",
        "search": "c2"
      },
      "head": "search"
    }
  ]
}
```

Încearcă în locul de joacă. În repo-ul lui de exerciții, un stash a schimbat titlul
paginii principale, iar Diego a făcut între timp același titlu mai apăsat pe `main`.
`git stash pop` se oprește acolo la un conflict în `home.html` (și păstrează stash-ul).
`git stash branch search` răspunde în schimb:

```playground
old-stash
```

```text
Switched to a new branch 'search'
On branch search
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   home.html

no changes added to commit (use "git add" and/or "git commit -a")
```

Ultimul rând, `Dropped refs/stash@{0}` și un id, spune că stash-ul a ieșit din teanc.

Apoi pune schimbările în commit acolo, ca orice muncă pe un branch. Mai târziu branch-ul
e unit sau mutat cu rebase ca oricare altul, iar dacă apare un conflict, îl rezolvi
atunci, liniștit.

Cu mai multe stash-uri, numește-l pe cel pe care îl vrei: `git stash branch search stash@{1}`.

---

## Misiune: Meniul primește un branch

Transformă meniul din stash într-un branch numit `menu` și fă commit cu el acolo.

**Rezultat așteptat**

Un branch `menu`, care pornește din `Add a footer`, cu un commit nou care are meniul în
`index.html` și `style.css`; `main` e neschimbat, iar grămada de stash-uri e goală.
