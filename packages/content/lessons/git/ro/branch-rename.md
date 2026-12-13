```message
Oliver: Branch-ul tău se numește serch-page. Cu o greșeală de scriere, o să ne bântuie pe vecie în istoricul de pe server. Redenumește-l înainte să-i dai push undeva.
```

Numele unui branch e doar o etichetă pe un commit, așa că dacă îl redenumești nu se
schimbă nimic în istoric. **git branch -m** (de la „move”) redenumește branch-ul pe
care ești:

```bash
git branch -m new-name
```

Sau orice alt branch, dacă dai întâi numele vechi:

```bash
git branch -m old-name new-name
```

Commit-urile tale rămân unde erau, iar tu rămâi pe branch, sub numele lui nou.

Un branch care e deja pe server e altă poveste: dacă îl redenumești pe calculatorul
tău, nu se redenumește și acolo. Alege nume bune înainte să le împarți cu alții: scurte,
cu litere mici, cuvinte legate cu `-`, care spun ce muncă e acolo (`search-page`,
`fix-footer-link`).

---

## Misiune: Repari numele

Redenumește branch-ul tău `serch-page` în `search-page`.

**Rezultat așteptat**

Ești pe `search-page`, cu commit-ul tău pe el, iar `serch-page` nu mai există.
