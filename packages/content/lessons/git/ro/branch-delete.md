```message
Lukas: Avem prea multe branch-uri vechi. Le poți șterge pe cele cărora li s-a făcut deja merge în main? Experimentul lui Diego nu e unit, pe ăla lasă-l.
```

Odată ce un branch e unit, commit-urile lui fac parte din `main`. Numele branch-ului nu
mai e necesar, iar numele vechi doar lungesc lista. Șterge un branch cu `-d`:

```bash
git branch -d add-note4
```

Pleacă doar eticheta. Commit-urile rămân, pentru că le are `main`. Încearcă în locul de
joacă: în repo-ul lui de exerciții, `add-note4` e unit în `main`, iar Git răspunde
`Deleted branch add-note4 (was 38ebfd2).`, id-ul pe care stătea eticheta.

```playground
branches
```

`-d` e atent: refuză să șteargă un branch ale cărui commit-uri nu le are niciun alt
branch, pentru că acele commit-uri s-ar pierde. În locul de joacă, `try-red` al Camillei
n-a fost unit niciodată, așa că `git branch -d try-red` primește:

```text
error: The branch 'try-red' is not fully merged.
If you are sure you want to delete it, run 'git branch -D try-red'.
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
