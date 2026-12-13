```message
Maya: 2.1.1 e live, mersi! Doar că main are același scor greșit. Adu reparația, doar reparația: main nu are fișier VERSION și nici nu trebuie să primească unul.
Maya: Apoi închide folderul de hotfix. Apropo, Camille a dat push pe main acum o clipă.
```

Un merge la `release-2.1` în `main` ar aduce tot ce e pe el, inclusiv `VERSION`. Ca să
iei un singur commit, fă-i **cherry-pick**.

Dar pentru asta trebuie să ai `main` deschis, iar `~/cyberstars` e ocupat cu munca ta
la `profile`. Un worktree te ajută încă o dată: un folder poate schimba branch-ul ca
oricare altul, iar `~/hotfix` e liber acum, că release-ul a ieșit. Acolo,
`git switch main` merge, pentru că niciun alt folder nu are `main` deschis.

Reparația e commit-ul dinaintea celui mai nou de pe `release-2.1`: `release-2.1~1`, sau
id-ul lui din `git log --oneline release-2.1`.

După ce dai push la `main`, întoarce-te în `~/cyberstars` și șterge worktree-ul: nu
poți șterge folderul în care ești.

---

## Misiune: Reparația pe main

Adu de pe server cel mai nou `main`, pune pe el doar reparația
`Fix the score of margaret` și dă-i push. Apoi șterge worktree-ul `~/hotfix` și lasă-ți
munca la `profile` cum e.

**Rezultat așteptat**

`main` de pe server se termină cu reparația ta peste commit-ul Camillei, tot fără
fișier `VERSION`; `~/hotfix` nu mai există, iar `~/cyberstars` e tot pe `profile`, cu
munca ta.
