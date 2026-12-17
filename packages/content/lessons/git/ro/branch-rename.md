```message
Oliver: Branch-ul tău se numește add-flie4. Cu o greșeală de scriere, o să ne bântuie pe vecie în istoricul de pe server. Redenumește-l înainte să-i dai push undeva.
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

## Misiune: Repari numele

Redenumește branch-ul tău `add-flie4` în `add-file4`.

**Rezultat așteptat**

Ești pe `add-file4`, cu commit-ul tău pe el, iar `add-flie4` nu mai există.
