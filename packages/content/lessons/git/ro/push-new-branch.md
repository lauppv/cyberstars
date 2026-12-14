```message
Camille: E gata pagina cu quiz-ul? Fă push la branch-ul tău ca s-o încerc, nu o vreau încă pe main.
```

`git push` singur trimite branch-ul pe care ești la branch-ul pe care îl urmează pe
server. Dar un branch nou nu urmează nimic încă: serverul nici nu-l are. Așa că prima
dată, numește remote-ul și branch-ul:

```bash
git push -u origin search
```

Încearcă în locul de joacă. În copia lui a repo-ului de exerciții ești pe un branch nou,
`search`, cu un commit pe care serverul nu-l are:

```playground
new-branch
```

```text
To /home/student/server/practice.git
 * [new branch]      search -> search
branch 'search' set up to track 'origin/search'.
```

Asta face `search` pe server. `-u` (de la „upstream”, branch-ul pe care îl urmează al
tău) îi spune lui `search` al tău să urmeze `origin/search` de acum înainte. După asta,
un simplu `git push` pe branch-ul ăsta nu mai are nevoie de nume, și nici `git pull`, pe
care îl cunoști peste câteva lecții.

Fără `-u`, Git trimite totuși branch-ul, dar branch-ul tău nu-l urmează, așa că
următorul `git push` simplu te întreabă unde să-l trimită.

`git branch -vv` arată pe care branch îl urmează fiecare dintre ale tale, între paranteze
pătrate:

```text
  main   017afad [origin/main] Add a lesson about loops
* search 45b0a15 [origin/search] Add a search box
```

---

## Misiune: Pagina cu quiz-ul pentru Camille

Pune branch-ul tău `quiz-page` pe serverul echipei și fă-l să urmărească `quiz-page`
de pe server.

**Rezultat așteptat**

Serverul are un `quiz-page` cu commit-ul tău, iar `git status` spune că branch-ul tău
e la zi cu `origin/quiz-page`.
