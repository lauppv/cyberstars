```message
Maya: Mersi pentru hotfix! Acum poți închide al doilea folder, și-a făcut treaba.
```

Când munca dintr-un worktree e în commit-uri, șterge-l:

```bash
git worktree remove ../hotfix
```

Comanda șterge folderul și notița lui Git despre el. Commit-urile rămân, bineînțeles:
sunt în repository, nu în folder. Git refuză când folderul are schimbări fără commit;
`--force` îl șterge oricum, cu schimbări cu tot.

Nu șterge doar folderul cu `rm -r`: Git ar crede în continuare că worktree-ul există
și ar ține `main` „deschis” acolo. Dacă se întâmplă, `git worktree prune` curăță
notițele despre folderele care nu mai există.

`git worktree list` îți arată ce a rămas.

---

## Misiune: Închizi folderul de hotfix

Șterge worktree-ul din `~/hotfix`. Commit-ul lui trebuie să rămână pe `main`.

**Rezultat așteptat**

`~/hotfix` nu mai există, Git nu-l mai arată în listă, iar `main` are încă commit-ul
făcut acolo.
