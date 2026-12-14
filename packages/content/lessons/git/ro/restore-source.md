```message
Oliver: Diego a „sortat” clasamentul după nume și acum scorurile sunt lângă cine nu trebuie. Camille a făcut commit după el, așa că nu putem pur și simplu scoate ultimul commit. Poți aduce clasamentul înapoi cum era înainte de schimbarea lui Diego?
```

`git restore` aduce un fișier înapoi la ultimul commit. Dar dacă fișierul s-a stricat cu
câteva commit-uri în urmă? Cu `--source`, `git restore` îl aduce înapoi la **orice**
commit numești:

```bash
git restore --source 018aa37 colours.css
```

Fișierul din folderul tău devine versiunea din commit-ul acela. Nimic altceva nu se
schimbă: nici celelalte fișiere, nici istoricul. Apoi te uiți la el, îl pui în staging
și îl pui în commit, ca pe orice altă schimbare.

Poți numi commit-ul după id, sau numărând înapoi de la HEAD:

```bash
git restore --source HEAD~8 colours.css
```

Ca să găsești commit-ul potrivit, `git log` cu numele fișierului arată doar commit-urile
care au schimbat fișierul acela:

```bash
git log --oneline colours.css
```

Încearcă totul în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```text
670c6ab Fix the heading colour
018aa37 Add the colours
```

`018aa37` a adăugat fișierul cu titlul orange, iar `670c6ab` l-a făcut teal. Rulează
`git restore --source 018aa37 colours.css`, apoi `git diff` arată fișierul din nou
orange, încă fără commit:

```text
diff --git a/colours.css b/colours.css
index 24cddd2..722e32a 100644
--- a/colours.css
+++ b/colours.css
@@ -1,3 +1,3 @@
 h1 {
-  color: teal;
+  color: orange;
 }
```

Versiunea bună e în commit-ul **de dinaintea** celui care a stricat fișierul.

---

## Misiune: Clasamentul vechi

Adu `leaderboard.txt` înapoi cum era înainte de schimbarea lui Diego și fă-i commit.
Stilul Camillei pentru footer trebuie să rămână.

**Rezultat așteptat**

Commit-ul tău nou are clasamentul cum era înainte de commit-ul lui Diego, iar
`style.css` are încă footer-ul Camillei.
