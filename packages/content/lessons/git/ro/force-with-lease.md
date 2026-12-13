```message
Oliver: Branch-ul tău search e pe server, dar a pornit înainte de lecția Sofiei despre bucle. Poți să-l pui peste main-ul de azi înainte să-i fac review? E branch-ul tău, nimeni altcineva nu lucrează pe el.
```

Știi deja că `git pull --rebase` păstrează o linie dreaptă. Pe branch-ul tău, când
aduci `main` de pe server cu `--rebase`, commit-urile branch-ului tău se mută deasupra
lui:

```bash
git pull --rebase origin main
```

Dar branch-ul tău era deja trimis cu push, iar commit-urile lui au acum id-uri noi.
Copia de pe server le are pe cele vechi, așa că un push simplu e refuzat:

```text
 ! [rejected]        search -> search (non-fast-forward)
```

E singura dată când înlocuiești un branch de pe server, și doar un branch care e numai
al tău. `git push --force` l-ar înlocui orice ar fi. **--force-with-lease** îl
înlocuiește doar dacă branch-ul de pe server e tot unde l-ai văzut ultima dată, așa că
nu ștergi niciodată un commit la care un coleg a dat push între timp:

```bash
git push --force-with-lease
```

Nu da niciodată force-push pe `main` sau pe vreun branch pe care lucrează și alții.

---

## Misiune: La zi, în siguranță

Mută branch-ul tău `search` deasupra celui mai nou `main` de pe server și actualizează
cu el `search` de pe server, în siguranță.

**Rezultat așteptat**

`search` de pe server are cele două commit-uri ale tale deasupra commit-ului Sofiei,
iar `main` de pe server nu s-a schimbat.
