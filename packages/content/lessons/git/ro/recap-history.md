```message
Maya: Am nevoie de trei răspunsuri pentru raportul lunar, iar tu ești acum expertul în istoric.
Maya: Cine a făcut fișierele noastre dark, și când? Ce scria file3 chiar înainte de ultima reparație a lui Oliver? Și ce fișiere s-au schimbat în ultimele cinci commit-uri?
```

Acum poți pune istoricului aproape orice întrebare. Iată ce filtru răspunde la ce
întrebare:

- **cine** cu `--author`, **când** cu `--since` și `--until`, **de ce** cu `--grep`;
- **unde** cu o cale după `--`, și `--follow` prin redenumiri;
- **ce** cu `-S`, `git grep`, `git show <commit>:<file>` și `git diff`;
- **care commit-uri** cu nume ca `HEAD~3` și intervale ca `A..B`.

Filtrele se combină între ele, și fiecare merge cu `--oneline`.

---

## Misiune: Raportul Mayei

Răspunde la cele trei întrebări ale Mayei din istoric, pe rând.

**Rezultat așteptat**

Trei răspunsuri pe ecran: commit-ul care a adus dark, cu autorul și data lui, vechiul `file3` și o listă de nume de fișiere.
