```message
Maya: Mersi pentru hotfix! Poți să închizi folderul acum, și-a făcut treaba. Folderul de review al lui Oliver rămâne, totuși: el n-a terminat.
```

Când munca dintr-un worktree e în commit-uri, scoate worktree-ul:

Încearcă în locul de joacă. Repo-ul lui de exerciții are un al doilea folder,
`~/practice-fix`, un worktree pe `main`, iar `git worktree list` le arată pe amândouă:

```playground
second-folder
```

```bash
git worktree remove ../practice-fix
```

Șterge folderul și notița lui Git despre el. Commit-urile rămân, desigur: sunt în
repository, nu în folder. Git refuză când folderul are schimbări care nu sunt în commit,
așa că nu se pierde nimic din greșeală. `--force` îl scoate oricum, cu schimbări cu tot.

Nu șterge pur și simplu folderul cu `rm -r`: Git ar crede în continuare că worktree-ul
există și ar ține `main` „ocupat” de el. Dacă se întâmplă, `git worktree prune` curăță
notițele folderelor care nu mai există.

`git worktree list` arată ce a rămas, aici un singur rând:

```text
/home/student/practice  4917e06 [lists]
```

---

## Misiune: Închide folderul de hotfix

Închide worktree-ul făcut pentru hotfix. Commit-ul lui trebuie să rămână pe `main`, iar celălalt worktree rămâne cum e.

**Rezultat așteptat**

`~/hotfix` a dispărut și Git nu-l mai arată, `main` are încă commit-ul făcut acolo, iar `~/review` e tot acolo.
