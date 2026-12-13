```message
Oliver: Reparațiile arată bine. Dar main s-a mișcat de când ai început, Sofia a dat push la lecția ei despre bucle. Pune quiz-ul peste main-ul de azi, apoi actualizează-ți branch-ul pe server ca să mă mai uit o dată.
```

`quiz` e reparat aici, dar acum commit-urile lui diferă de cele din `quiz` de pe
server, iar el pornește dintr-un `main` mai vechi. Doi pași, amândoi din părțile
dinainte:

1. iei cel mai nou `main` de pe server și refaci `quiz` peste el, un **rebase**;
2. înlocuiești `quiz` de pe server cu al tău, în siguranță.

`git status` spune deja că branch-ul și `origin/quiz` s-au despărțit. E normal: ai
rescris commit-uri cărora le dăduseși push. Aici e corect să le înlocuiești pe server,
pentru că branch-ul e doar al tău, iar `--force-with-lease` verifică dacă nu cumva a
dat altcineva push pe el între timp.

`git fetch` și apoi `git rebase origin/main` fac pasul 1 fără să se atingă de `main`-ul
tău local.

---

## Misiune: La zi pentru review

Pune `quiz` peste cel mai nou `main` de pe server și actualizează cu el `quiz` de pe
server.

**Rezultat așteptat**

`quiz` de pe server e branch-ul tău reparat, cu cele trei commit-uri chiar peste
`Add the loops lesson` al Sofiei.
