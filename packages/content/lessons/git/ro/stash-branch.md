```message
Diego: Mai ții minte meniul pe care l-ai pus în stash săptămâna trecută? main s-a mutat de atunci, am făcut titlul mai mare. Dacă îi dai pop acum pe main, o să se bată cap în cap. Pune-l mai bine pe un branch separat, numit menu, și fă commit acolo.
```

Un stash ține minte commit-ul pe care a fost făcut. Dacă de atunci branch-ul a mers mult
înainte, `git stash pop` se poate lovi de commit-urile noi și îți poate da un conflict.
**git stash branch** evită asta. Face un branch nou care pornește chiar din commit-ul
stash-ului, trece pe el și dă pop stash-ului acolo, unde se potrivește sigur:

```bash
git stash branch menu
```

```repo
{
  "steps": [
    {
      "caption": "Stash-ul tău a fost făcut pe Add a footer. main are de atunci două commit-uri.",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title louder"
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
        "main": "c3"
      },
      "head": "main"
    },
    {
      "caption": "Branch-ul nou pornește de unde a fost făcut stash-ul și are schimbările lui, fără commit.",
      "command": "git stash branch menu",
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Add the loops lesson"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Make the title louder"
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
        "main": "c3",
        "menu": "c1"
      },
      "head": "menu"
    }
  ]
}
```

Apoi pune schimbările în commit acolo, ca orice muncă pe un branch. Mai târziu branch-ul
e unit sau mutat cu rebase ca oricare altul, iar dacă apare un conflict, îl rezolvi
atunci, liniștit.

Cu mai multe stash-uri, numește-l pe cel pe care îl vrei: `git stash branch menu stash@{1}`.

---

## Misiune: Meniul primește un branch

Transformă meniul din stash într-un branch numit `menu` și fă commit cu el acolo.

**Rezultat așteptat**

Un branch `menu`, care pornește din `Add a footer`, cu un commit nou care are meniul în
`index.html` și `style.css`; `main` e neschimbat, iar grămada de stash-uri e goală.
