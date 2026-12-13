```message
Maya: Vești proaste la versiunea 2.1: clasamentul o arată pe margaret cu 95 de puncte, iar ea are 905. Ne scriu studenții.
Maya: Repară scorul pe release-2.1, într-un commit separat, Fix the score of margaret. Folosește un worktree în ~/hotfix: munca ta la profil rămâne exact cum e.
```

Al treilea proiect: o **zi de hotfix**. Un hotfix e o reparație urgentă pentru o
problemă pe care oamenii o văd chiar acum, într-o versiune lansată. Trebuie să plece
repede, fără munca pe jumătate de pe propriul tău branch. În trei lecții o repari, o
lansezi ca `2.1.1` și aduci reparația și în `main`.

Ești pe `profile`, cu schimbări care nu sunt în commit. Un worktree le lasă în pace:
deschide `release-2.1` într-un al doilea folder și lucrează acolo.

`release-2.1` e deocamdată doar pe server, ca `origin/release-2.1`. La fel ca
`git switch`, `git worktree add` cu numele ăsta simplu face un `release-2.1` local care
îl urmărește.

În `~/hotfix`, `leaderboard.txt` e fișierul de reparat. Îl poți edita în panoul de
fișiere, sau îl poți lăsa pe `sed` din cursul de Linux să schimbe `95` de la finalul
rândului lui margaret.

---

## Misiune: Repari pe release

Deschide `release-2.1` într-un worktree în `~/hotfix`. Acolo, repară scorul lui
margaret în `905` și fă commit doar cu asta, ca `Fix the score of margaret`.

**Rezultat așteptat**

`~/hotfix` e pe `release-2.1`, iar cel mai nou commit al lui repară scorul lui margaret
în `leaderboard.txt`; `~/cyberstars` e tot pe `profile`, cu munca ta neatinsă.
