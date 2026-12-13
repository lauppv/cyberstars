```message
Oliver: Diego a „sortat” clasamentul după nume și acum scorurile sunt lângă cine nu trebuie. Camille a făcut commit după el, așa că nu putem pur și simplu scoate ultimul commit. Poți aduce clasamentul înapoi cum era înainte de schimbarea lui Diego?
```

`git restore` duce un fișier înapoi la ultimul commit. Cu `--source`, îl duce înapoi la
**orice** commit numești:

```bash
git restore --source 4f1c2d9 menu.css
```

Fișierul din folderul tău devine versiunea din commit-ul ăla. Nimic altceva nu se
schimbă: nici celelalte fișiere, nici istoricul. Apoi te uiți la el, îl pui în staging
și faci commit, ca la orice altă schimbare.

Poți numi commit-ul după id sau numărând înapoi de la HEAD:

```bash
git restore --source HEAD~3 menu.css
```

Ca să găsești commit-ul potrivit, `git log` primește și un nume de fișier și atunci
listează doar commit-urile care au schimbat fișierul ăla:

```bash
git log --oneline menu.css
```

Versiunea pe care o vrei e în commit-ul **dinaintea** celui care a stricat fișierul.

---

## Misiune: Clasamentul vechi

Adu `leaderboard.txt` înapoi cum era înainte de schimbarea lui Diego și fă-i commit.
Stilul Camillei pentru footer trebuie să rămână.

**Rezultat așteptat**

Commit-ul tău nou are clasamentul cum era înainte de commit-ul lui Diego, iar
`style.css` are încă footer-ul Camillei.
