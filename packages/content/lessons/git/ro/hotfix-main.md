```message
Maya: 2.1.1 e live, mersi! Doar că main are același scor greșit. Adu reparația, doar reparația: main nu are fișier VERSION și nici nu trebuie să primească unul.
Maya: Apoi închide folderul de hotfix. Apropo, Camille a dat push pe main acum o clipă.
```

Dacă ai uni `release-2.1` în `main`, ai aduce tot ce e pe el, inclusiv `VERSION`. Ca să
iei un singur commit, îi faci **cherry-pick**.

Dar pentru asta `main` trebuie să fie deschis într-un folder, iar `~/cyberstars` e ocupat
cu munca ta pe `profile`. Un worktree ajută încă o dată: un worktree poate trece de pe un
branch pe altul ca orice folder, iar `~/hotfix` e liber acum, că versiunea a plecat. În
el, `git switch main` merge, pentru că niciun alt folder nu are `main` deschis.

Reparația e commit-ul de dinaintea celui mai nou de pe `release-2.1`: `release-2.1~1`,
sau id-ul lui din `git log --oneline release-2.1`.

După ce dai push lui `main`, întoarce-te în `~/cyberstars` și scoate worktree-ul de
acolo: nu poți scoate folderul în care stai.

---

## Misiune: Reparația pe main

Adu de pe server cel mai nou `main`, pune pe el doar reparația
`Fix the score of margaret` și dă-i push. Apoi șterge worktree-ul `~/hotfix` și lasă-ți
munca la `profile` cum e.

**Rezultat așteptat**

`main` de pe server se termină cu reparația ta peste commit-ul Camillei, tot fără
fișier `VERSION`; `~/hotfix` nu mai există, iar `~/cyberstars` e tot pe `profile`, cu
munca ta.
