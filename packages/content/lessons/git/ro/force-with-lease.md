```message
Oliver: Branch-ul tău search e pe server, dar a pornit înainte de lecția Sofiei despre bucle. Poți să-l pui peste main-ul de azi înainte să-i fac review? E branch-ul tău, nimeni altcineva nu lucrează pe el.
```

Știi că `git pull --rebase` îți pune commit-urile deasupra celor de pe server. Pe
propriul tău branch, un pull al `main`-ului de pe server cu `--rebase` îți mută
commit-urile branch-ului deasupra celui mai nou `main`:

Încearcă în locul de joacă. În repo-ul lui de exerciții, branch-ul tău `lists` e deja pe
server, iar Sofia a făcut între timp push la o reparație pe `main`. Pe `lists`, rulează
`git pull --rebase origin main`, apoi un `git push` simplu:

```playground
old-base
```

```bash
git pull --rebase origin main
```

Dar branch-ul ăsta era deja pe server, iar commit-urile lui au acum id-uri noi. Serverul
le are încă pe cele vechi, așa că un push simplu e refuzat:

```text
 ! [rejected]        lists -> lists (non-fast-forward)
```

„Non-fast-forward” înseamnă că branch-ul de pe server nu poate pur și simplu să înainteze
până la al tău.

Asta e singura dată când înlocuiești un branch pe server, și doar un branch care e numai
al tău. `git push --force` l-ar înlocui orice ar fi. **--force-with-lease** e varianta
atentă: înlocuiește branch-ul doar dacă copia de pe server e încă unde ai văzut-o ultima
dată. Așa nu ștergi niciodată un commit pe care l-a trimis între timp un coleg.

```bash
git push --force-with-lease
```

În locul de joacă răspunde cu un `+` și `(forced update)`: `lists` de pe server a fost
înlocuit cu al tău.

Nu forța niciodată push-ul pe `main` sau pe vreun branch pe care lucrează și alții.

---

## Misiune: La zi, în siguranță

Mută branch-ul tău `search` deasupra celui mai nou `main` de pe server și actualizează
cu el `search` de pe server, în siguranță.

**Rezultat așteptat**

`search` de pe server are cele două commit-uri ale tale deasupra commit-ului Sofiei,
iar `main` de pe server nu s-a schimbat.
