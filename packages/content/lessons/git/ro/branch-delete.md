```message
Lukas: Avem prea multe branch-uri vechi. Le poți șterge pe cele cărora li s-a făcut deja merge în main? Experimentul lui Diego nu e unit, pe ăla lasă-l.
```

Odată ce un branch e unit, commit-urile lui fac parte din `main`. Numele branch-ului nu
mai e necesar, iar numele vechi doar lungesc lista. Șterge un branch cu `-d`:

```bash
git branch -d search
```

Pleacă doar eticheta. Commit-urile rămân, pentru că le are `main`.

`-d` e atent: refuză să șteargă un branch ale cărui commit-uri nu le are niciun alt
branch, pentru că acele commit-uri s-ar pierde:

```text
error: The branch 'search' is not fully merged.
```

Așa că `-d` e sigur de încercat: pe un branch unit șterge, pe unul neunit spune nu. `-D`,
cu D mare, șterge branch-ul oricum. Folosește-l doar când chiar vrei să arunci munca.

Nu poți șterge branch-ul pe care ești. Treci întâi pe altul.

---

## Misiune: Curățenie de primăvară

Șterge toate branch-urile care sunt deja unite în `main`. Păstrează `experiment` al
lui Diego.

**Rezultat așteptat**

`git branch` arată doar `experiment` și `main`.
