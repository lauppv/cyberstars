```message
Diego: Am lucrat tot weekendul la pagina de profil, pe un branch numit weekend. Azi-dimineață l-am șters din greșeală. În repo-ul tău. Scuze!
Maya: Îl poți salva? Adu-l înapoi, pune-l peste main-ul de azi și fă-i merge, fără commit de merge. Ai culorile aurii din style.css pe jumătate gata, nici pe alea să nu le pierzi.
Diego: A, și titlul paginii zice "Yuor profile". Repară-l chiar în Add the profile page al meu, te rog, nu într-un commit separat.
```

Partea asta ți-a dat uneltele care salvează ziua. Iată-le:

| Comandă                                             | Te salvează când                                             |
| --------------------------------------------------- | ------------------------------------------------------------ |
| `git stash`, `git stash pop`                        | ai nevoie de un folder curat pentru o clipă                  |
| `git commit --amend`                                | ultimul commit are o greșeală                                |
| `git commit --fixup` + `git rebase -i --autosquash` | un commit mai vechi are o greșeală                           |
| `git rebase <branch>`                               | branch-ul tău ar trebui să pornească dintr-un commit mai nou |
| `git cherry-pick <commit>`                          | vrei un singur commit, nu tot branch-ul                      |
| `git reflog`                                        | un commit pare pierdut                                       |
| `git blame <file>`                                  | vrei să știi de unde vine un rând                            |
| `git bisect`                                        | ai nevoie de commit-ul care a stricat ceva                   |

---

## Misiune: Weekendul pierdut

1. Pune-ți deoparte culorile aurii.
2. Adu înapoi branch-ul lui Diego, `weekend`.
3. Repară `Yuor` în `Your` în `profile.html`, chiar în commit-ul lui Diego `Add the profile page`.
4. Mută branch-ul peste `main`.
5. Adu-l în `main` fără commit de merge și șterge `weekend`.
6. Adu-ți înapoi culorile aurii.

**Rezultat așteptat**

`main` se termină cu cele două commit-uri ale lui Diego peste ale Sofiei, primul cu
`Your profile`, fără commit de merge și fără branch-ul `weekend`; culorile tale aurii
sunt din nou în `style.css`, fără commit.
