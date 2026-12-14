```message
Maya: Mersi pentru hotfix! Acum poți închide al doilea folder, și-a făcut treaba.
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

## Misiune: Închizi folderul de hotfix

Șterge worktree-ul din `~/hotfix`. Commit-ul lui trebuie să rămână pe `main`.

**Rezultat așteptat**

`~/hotfix` nu mai există, Git nu-l mai arată în listă, iar `main` are încă commit-ul
făcut acolo.
