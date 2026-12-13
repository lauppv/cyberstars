```message
Lukas: Avem prea multe branch-uri vechi. Le poți șterge pe cele cărora li s-a făcut deja merge în main? Experimentul lui Diego nu e unit, pe ăla lasă-l.
```

După ce faci merge la un branch, commit-urile lui fac parte din `main`. Numele
branch-ului nu mai trebuie, iar numele vechi doar încurcă. Îl ștergi cu `-d`:

```bash
git branch -d search
```

Pleacă doar eticheta. Commit-urile rămân, pentru că le are `main`.

`-d` e prudent: refuză să șteargă un branch care are commit-uri pe care nu le are
niciun alt branch, pentru că acele commit-uri s-ar pierde:

```text
error: The branch 'search' is not fully merged.
```

`-D`, cu D mare, îl șterge oricum. Folosește-l doar când chiar vrei să arunci munca.

Ca să vezi ce branch-uri sunt unite în cel pe care ești, întreabă:

```bash
git branch --merged
```

Nu poți șterge branch-ul pe care ești. Treci întâi pe altul.

---

## Misiune: Curățenie de primăvară

Șterge toate branch-urile care sunt deja unite în `main`. Păstrează `experiment` al
lui Diego.

**Rezultat așteptat**

`git branch` arată doar `experiment` și `main`.
