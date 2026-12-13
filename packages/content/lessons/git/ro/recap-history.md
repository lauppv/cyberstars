```message
Maya: Am nevoie de trei răspunsuri pentru raportul meu lunar, iar tu ești acum expertul în istoric.
Maya: Unu, ce a pus Diego în commit-uri de pe 12 martie încoace. Doi, fiecare reparație a fișierului cu clasamentul. Trei, ce fișiere s-au schimbat în ultimele cinci commit-uri.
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

Răspunde la cele trei întrebări ale Mayei, fiecare cu o singură comandă:

1. Commit-urile lui Diego de pe 12 martie 2026 încoace, fiecare pe un rând.
2. Commit-urile care au schimbat `leaderboard.txt` și al căror mesaj conține `Fix`,
   fiecare pe un rând.
3. Numele fișierelor care s-au schimbat între commit-ul cu cinci înaintea celui mai
   nou și cel mai nou.

**Rezultat așteptat**

Trei răspunsuri pe ecran: două liste de commit-uri, fiecare pe un rând, și o listă de
nume de fișiere.
