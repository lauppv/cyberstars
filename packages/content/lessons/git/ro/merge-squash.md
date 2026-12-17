```message
Maya: Branch-ul tău new-files merge, dar commit-uri ca "more" și "remove debug oops" n-au ce căuta în istoricul lui main. Adu-l în main ca un singur commit curat, cu un mesaj care spune ce face.
```

Un merge aduce fiecare commit al unui branch, și pe cele cu mesaje bune, și pe cele cu
mesaje proaste. Uneori ai prefera ca munca branch-ului să sosească într-un singur commit
ordonat. **git merge --squash** face asta. „Squash” înseamnă a turti: ia tot ce a
schimbat branch-ul, pune în staging și te lasă să faci din asta un singur commit nou.

```bash
git merge --squash add-note4
git commit -m "Add note4"
```

```repo
{
  "steps": [
    {
      "caption": "Branch-ul tău add-note4 are trei commit-uri încâlcite peste main.",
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
        "add-note4": "q3"
      },
      "head": "main"
    },
    {
      "caption": "Squash pune în staging ce au schimbat cele trei, iar un singur commit le ia pe toate. add-note4 își păstrează commit-urile lui.",
      "command": "git commit -m \"Add note4\"",
      "commits": [
        {
          "id": "s1",
          "parents": [
            "c1"
          ],
          "subject": "Add note4"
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
          "subject": "Change note2"
        },
        {
          "id": "c0",
          "parents": [],
          "subject": "Change note1"
        }
      ],
      "branches": {
        "main": "s1",
        "add-note4": "q3"
      },
      "head": "main"
    }
  ]
}
```

Încearcă în locul de joacă. În repo-ul lui de exerciții, branch-ul tău `add-note4` ține o
notiță nouă în trei commit-uri numite "wip", "more" și "typo oops". Pe `main`, rulează
`git merge --squash add-note4`:

```playground
messy-branch
```

```text
Updating 2580377..f71c1a1
Fast-forward
Squash commit -- not updating HEAD
 note4 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 note4
```

"not updating HEAD" înseamnă că nu s-a făcut încă niciun commit: `note4` așteaptă în zona
de staging. `git commit` al tău face din el un singur commit, iar `git log --oneline -2`
îl arată deasupra lui `main`.

Multe echipe fac merge așa: o funcție nouă, un commit pe `main`. Există totuși un preț.
Git nu mai vede branch-ul ca unit, pentru că niciunul dintre commit-urile lui nu e pe
`main`. Așa că atunci când ștergi mai târziu branch-ul cu `git branch -d add-note4`, Git
refuză, ca să protejeze munca pe care o crede neunită. Când ești sigur, `-D` îl șterge
oricum. Afli mai multe despre ștergerea branch-urilor în lecția următoare.

---

## Misiune: Un singur commit curat

Adu tot ce e pe `new-files` în `main` ca un singur commit cu un mesaj bun, fără commit de merge.

**Rezultat așteptat**

`main` are un commit nou peste al Sofiei, cu `file4` și `file5`, fără rândul de debug, și niciun commit de merge.
