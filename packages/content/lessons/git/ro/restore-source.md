```message
Oliver: Diego a schimbat file3 și acum e totul încurcat. Camille a făcut commit după el, așa că nu putem pur și simplu scoate ultimul commit. Poți aduce file3 înapoi cum era înainte de schimbarea lui Diego?
```

`git restore` aduce un fișier înapoi la ultimul commit. Dar dacă fișierul s-a stricat cu
câteva commit-uri în urmă? Cu `--source`, `git restore` îl aduce înapoi la **orice**
commit numești:

```bash
git restore --source 14c016b note3
```

Fișierul din folderul tău devine versiunea din commit-ul acela. Nimic altceva nu se
schimbă: nici celelalte fișiere, nici istoricul. Apoi te uiți la el, îl pui în staging
și îl pui în commit, ca pe orice altă schimbare.

Poți numi commit-ul după id, sau numărând înapoi de la HEAD:

```bash
git restore --source HEAD~7 note3
```

Ca să găsești commit-ul potrivit, `git log` cu numele fișierului arată doar commit-urile
care au schimbat fișierul acela:

```bash
git log --oneline note3
```

Încearcă totul în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```text
7093d0b Fix note3
14c016b Add note3
```

`14c016b` a adăugat fișierul cu `water the plants`, iar `7093d0b` a adăugat
`on Monday`. Rulează `git restore --source 14c016b note3`, apoi `git diff` arată fișierul
din nou cu primul lui rând, încă fără commit:

```text
diff --git a/note3 b/note3
index 7f72b55..b9feddc 100644
--- a/note3
+++ b/note3
@@ -1 +1 @@
-water the plants on Monday
+water the plants
```

Versiunea bună e în commit-ul **de dinaintea** celui care a stricat fișierul.

---

## Misiune: Vechiul file3

Adu `file3` înapoi cum era înainte de schimbarea lui Diego și fă-i commit. Schimbarea
Camillei din `file2` trebuie să rămână.

**Rezultat așteptat**

Commit-ul tău nou are `file3` cum era înainte de commit-ul lui Diego, iar `file2` are
încă footer-ul Camillei.
