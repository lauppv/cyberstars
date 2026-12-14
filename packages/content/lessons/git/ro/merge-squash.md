```message
Maya: Branch-ul tău quiz funcționează, dar "js" și "remove console.log oops" n-au ce căuta în istoricul lui main. Adu quiz-ul în main ca un singur commit curat, "Add the daily quiz".
```

Un merge aduce fiecare commit al unui branch, și pe cele cu mesaje bune, și pe cele cu
mesaje proaste. Uneori ai prefera ca munca branch-ului să sosească într-un singur commit
ordonat. **git merge --squash** face asta. „Squash” înseamnă a turti: ia tot ce a
schimbat branch-ul, pune în staging și te lasă să faci din asta un singur commit nou.

```bash
git merge --squash lists
git commit -m "Add a lesson about lists"
```

```repo
{
  "steps": [
    {
      "caption": "Branch-ul tău lists are trei commit-uri încâlcite peste main.",
      "commits": [
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "typo oops"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "more"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "wip"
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
        "lists": "q3"
      },
      "head": "main"
    },
    {
      "caption": "Squash pune în staging ce au schimbat cele trei, iar un singur commit le ia pe toate. lists își păstrează commit-urile lui.",
      "command": "git commit -m \"Add a lesson about lists\"",
      "commits": [
        {
          "id": "s1",
          "parents": [
            "c1"
          ],
          "subject": "Add a lesson about lists"
        },
        {
          "id": "q3",
          "parents": [
            "q2"
          ],
          "subject": "typo oops"
        },
        {
          "id": "q2",
          "parents": [
            "q1"
          ],
          "subject": "more"
        },
        {
          "id": "q1",
          "parents": [
            "c1"
          ],
          "subject": "wip"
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
        "main": "s1",
        "lists": "q3"
      },
      "head": "main"
    }
  ]
}
```

Încearcă în locul de joacă. În repo-ul lui de exerciții, branch-ul tău `lists` ține o
lecție nouă în trei commit-uri numite "wip", "more" și "typo oops". Pe `main`, rulează
`git merge --squash lists`:

```playground
messy-branch
```

```text
Updating 017afad..906b095
Fast-forward
Squash commit -- not updating HEAD
 lessons/lists.md | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 lessons/lists.md
```

"not updating HEAD" înseamnă că nu s-a făcut încă niciun commit: lecția așteaptă în zona
de staging. `git commit` al tău face din ea un singur commit, iar `git log --oneline -2`
îl arată deasupra lui `main`.

Multe echipe fac merge așa: o funcție nouă, un commit pe `main`. Există totuși un preț.
Git nu mai vede branch-ul ca unit, pentru că niciunul dintre commit-urile lui nu e pe
`main`. Așa că atunci când ștergi mai târziu branch-ul cu `git branch -d lists`, Git
refuză, ca să protejeze munca pe care o crede neunită. Când ești sigur, `-D` îl șterge
oricum. Afli mai multe despre ștergerea branch-urilor în lecția următoare.

---

## Misiune: Un singur commit curat

Adu tot ce e pe `quiz` în `main` ca un singur commit, cu mesajul
`Add the daily quiz`, fără commit de merge.

**Rezultat așteptat**

`main` are un commit nou peste cel al Sofiei, care conține pagina quiz-ului și
scriptul ei, și niciun commit de merge.
