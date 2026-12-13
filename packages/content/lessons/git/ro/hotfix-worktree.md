```message
Maya: Vești proaste la versiunea 2.1: clasamentul o arată pe margaret cu 95 de puncte, iar ea are 905. Ne scriu studenții.
Maya: Repară scorul pe release-2.1, într-un commit separat, Fix the score of margaret. Folosește un worktree în ~/hotfix: munca ta la profil rămâne exact cum e.
```

Al treilea proiect: **ziua hotfix-ului**. Un bug e live într-un release, iar reparația
trebuie să iasă repede, fără munca făcută pe jumătate de pe branch-ul tău. În trei
lecții îl repari, îl lansezi ca `2.1.1` și aduci reparația și pe `main`.

Ești pe `profile`, cu schimbări fără commit. Un worktree nu se atinge de ele: deschide
`release-2.1` într-un al doilea folder și lucrează acolo.

Deocamdată `release-2.1` e doar pe server, ca `origin/release-2.1`. La fel ca
`git switch`, `git worktree add` cu numele ăsta simplu face un `release-2.1` local care
îl urmărește.

În `~/hotfix`, fișierul de reparat e `leaderboard.txt`; `sed` poate schimba `95` de la
finalul rândului lui margaret.

---

## Misiune: Repari pe release

Deschide `release-2.1` într-un worktree în `~/hotfix`. Acolo, repară scorul lui
margaret în `905` și fă commit doar cu asta, ca `Fix the score of margaret`.

**Rezultat așteptat**

`~/hotfix` e pe `release-2.1`, iar cel mai nou commit al lui repară scorul lui margaret
în `leaderboard.txt`; `~/cyberstars` e tot pe `profile`, cu munca ta neatinsă.
