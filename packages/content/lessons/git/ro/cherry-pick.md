```message
Diego: Branch-ul meu experiments e un amestec de teste de culori, dar un commit de acolo e adevărat: margaret în clasament. Poți să-l iei doar pe ăla în main?
```

Uneori vrei un singur commit de pe un branch, nu tot branch-ul. **git cherry-pick**
copiază un singur commit pe branch-ul pe care ești:

```bash
git cherry-pick a1b2c3d
```

Git ia schimbarea făcută de commit-ul ăla și face cu ea un commit nou, cu același
mesaj și același autor, deasupra locului unde ești. Originalul rămâne pe branch-ul lui.

Ca să găsești id-ul, afișează commit-urile celuilalt branch: `git log` primește și un
nume de branch.

```bash
git log --oneline experiments
```

```guess
{
  "command": "git cherry-pick fbc9a3f",
  "answer": 0,
  "why": "Cherry-pick copiază acel singur commit pe main, ca un commit nou. Branch-ul experiments le păstrează pe toate trei.",
  "choices": [
    {
      "commits": [
        {
          "id": "m2",
          "parents": [
            "c1"
          ],
          "subject": "Add margaret to the leaderboard"
        },
        {
          "id": "e3",
          "parents": [
            "e2"
          ],
          "subject": "Try a blue theme"
        },
        {
          "id": "e2",
          "parents": [
            "e1"
          ],
          "subject": "Add margaret to the leaderboard"
        },
        {
          "id": "e1",
          "parents": [
            "c1"
          ],
          "subject": "Try a red theme"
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
        "main": "m2",
        "experiments": "e3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "e3",
          "parents": [
            "e2"
          ],
          "subject": "Try a blue theme"
        },
        {
          "id": "e2",
          "parents": [
            "e1"
          ],
          "subject": "Add margaret to the leaderboard"
        },
        {
          "id": "e1",
          "parents": [
            "c1"
          ],
          "subject": "Try a red theme"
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
        "main": "e3",
        "experiments": "e3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "e3",
          "parents": [
            "e2"
          ],
          "subject": "Try a blue theme"
        },
        {
          "id": "e2",
          "parents": [
            "e1"
          ],
          "subject": "Add margaret to the leaderboard"
        },
        {
          "id": "e1",
          "parents": [
            "c1"
          ],
          "subject": "Try a red theme"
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
        "main": "e2",
        "experiments": "e3"
      },
      "head": "main"
    }
  ]
}
```

Copia primește un id nou: aceeași schimbare, dar alt părinte. Și un cherry-pick poate
avea un conflict, pe care îl rezolvi ca de obicei și îl termini cu
`git cherry-pick --continue`.

---

## Misiune: Doar pe ăla

Adu în `main` commit-ul lui Diego `Add margaret to the leaderboard` și nimic altceva
din `experiments`.

**Rezultat așteptat**

`main` are deasupra acel singur commit nou, iar `style.css` de pe main nu are niciunul
dintre testele de temă.
