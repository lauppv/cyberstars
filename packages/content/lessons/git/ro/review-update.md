```message
Oliver: Reparațiile arată bine. Dar main s-a mișcat de când ai început, Sofia a dat push la lecția ei despre bucle. Pune quiz-ul peste main-ul de azi, apoi actualizează-ți branch-ul pe server ca să mă mai uit o dată.
```

Branch-ul tău `quiz` e reparat pe calculatorul tău, dar commit-urile lui diferă acum de
cele ale lui `quiz` de pe server, și încă pornește dintr-un `main` mai vechi. Doi pași,
amândoi din părțile de dinainte:

1. iei cel mai nou `main` de pe server și îți faci din nou commit-urile deasupra lui: un
   **rebase**;
2. înlocuiești `quiz` de pe server cu al tău, în siguranță.

`git status` spune deja că branch-ul tău și `origin/quiz` "have diverged": au luat-o pe
drumuri diferite. E de așteptat, pentru că ai rescris commit-uri care fuseseră trimise.
Să le înlocuiești pe server e corect aici, pentru că branch-ul e doar al tău, iar
`--force-with-lease` verifică dacă n-a dat nimeni push pe el între timp.

`git fetch` și apoi `git rebase origin/main` fac pasul 1 fără să atingă `main`-ul tău.

---

## Misiune: La zi pentru review

Pune `quiz` peste cel mai nou `main` de pe server și actualizează cu el `quiz` de pe
server.

**Rezultat așteptat**

`quiz` de pe server e branch-ul tău reparat, cu cele trei commit-uri chiar peste
`Add the loops lesson` al Sofiei.
