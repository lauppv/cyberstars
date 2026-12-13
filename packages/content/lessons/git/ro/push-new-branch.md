```message
Camille: E gata pagina cu quiz-ul? Fă push la branch-ul tău ca s-o încerc, nu o vreau încă pe main.
```

`git push` singur trimite branch-ul pe care ești în branch-ul pe care îl urmărește pe
server. Un branch nou nu urmărește încă nimic: serverul nu îl are. Prima dată, numește
remote-ul și branch-ul:

```bash
git push -u origin search
```

Asta creează `search` pe server, iar `-u` (de la „upstream”) îi spune lui `search` al tău
să urmărească de acum `origin/search`. După asta, `git push` și `git pull` pe branch-ul
ăsta nu mai au nevoie de nume.

Fără `-u`, Git trimite oricum branch-ul, dar branch-ul tău nu îl urmărește, așa că
următorul `git push` simplu te întreabă unde să-l trimită.

`git branch -vv` arată ce branch urmărește fiecare dintre ale tale:

```text
  main    5314f7f [origin/main] Add a footer
* search  a1b2c3d [origin/search] Add a search box
```

---

## Misiune: Pagina cu quiz-ul pentru Camille

Pune branch-ul tău `quiz-page` pe serverul echipei și fă-l să urmărească `quiz-page`
de pe server.

**Rezultat așteptat**

Serverul are un `quiz-page` cu commit-ul tău, iar `git status` spune că branch-ul tău
e la zi cu `origin/quiz-page`.
