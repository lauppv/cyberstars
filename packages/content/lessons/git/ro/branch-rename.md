```message
Oliver: Două dintre branch-urile tale au o greșeală de scriere în nume, și o să ne bântuie pe server pentru totdeauna. Redenumește-le înainte să le trimiți undeva.
```

Numele unui branch e doar o etichetă pe un commit, așa că redenumirea lui nu schimbă
nimic în istoric. **git branch -m** redenumește branch-ul pe care ești. `m` vine de la
„move” (a muta), ca atunci când muți un fișier la un nume nou:

```bash
git branch -m new-name
```

Ca să redenumești alt branch, dă întâi numele lui vechi:

```bash
git branch -m old-name new-name
```

Commit-urile rămân unde erau, iar tu rămâi pe branch, sub numele lui nou.

Încearcă în locul de joacă. În repo-ul lui de exerciții ești pe un branch numit `edit-ntoe1`,
cu o greșeală de scriere. Rulează `git branch -m edit-note1`, apoi `git branch`:

```playground
typo
```

```text
* edit-note1
  main
```

Odată ce un branch e împărțit cu echipa, redenumirea e mai grea: redenumirea ta nu
schimbă copia echipei. (Înveți cum se împart branch-urile în partea următoare.) Așa că
alege nume bune de la început: scurte, cu litere mici, cuvinte legate cu `-`, care spun
ce muncă e, de exemplu `add-file4` sau `fix-footer-link`.

---

## Misiune: Repară numele

Găsește cele două branch-uri ale tale cu greșeli în nume și redenumește-le cum ar trebui să fie.

**Rezultat așteptat**

`git branch` arată `add-file4`, `fix-file3` și `main`, fiecare branch cu commit-ul lui, și n-a mai rămas niciun nume greșit.
