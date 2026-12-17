```message
Camille: Ieri am schimbat două fișiere și nu mai țin minte ce am scris. Te uiți tu? Nu face încă niciun commit.
```

`git status` îți spune **care** fișiere s-au schimbat. Nu-ți spune **ce** s-a schimbat
în ele. Pentru asta există **git diff**.

Știi jocul „găsește diferențele”, cu două poze una lângă alta? `git diff` îl joacă
pentru tine. Compară fiecare fișier cu ultimul commit și arată doar rândurile care sunt
diferite.

Încearcă în locul de joacă. În repo-ul lui de exerciții cineva a schimbat rândul din
`note1` și n-a făcut încă commit:

```playground
new-colour
```

```bash
git diff
```

```text
diff --git a/note1 b/note1
index 8d958c4..e1bd44e 100644
--- a/note1
+++ b/note1
@@ -1 +1 @@
-buy milk and bread
+buy milk and eggs
```

Arată înfricoșător prima dată, așa că hai să-l citim rând cu rând:

- `diff --git a/note1 b/note1` numește fișierul. `a/` e versiunea veche, iar `b/` cea
  nouă;
- `index 8d958c4..e1bd44e 100644` e mai mult pentru Git: id-urile scurte ale versiunii
  vechi și noi a fișierului, și `100644`, care înseamnă „un fișier obișnuit”. Poți sări
  peste rândul ăsta;
- `--- a/note1` e fișierul așa cum era în ultimul commit, iar `+++ b/note1` fișierul
  așa cum e acum;
- `@@ -1 +1 @@` spune unde ești în fișier: rândul 1 din fișierul vechi și rândul 1 din
  cel nou;
- apoi vin rândurile propriu-zise. Un rând care începe cu `-` a fost șters, iar unul
  care începe cu `+` a fost adăugat. Într-un fișier mai lung, Git arată și câteva
  rânduri din jurul schimbării care nu s-au schimbat, fiecare începând cu un spațiu, ca
  să vezi unde e schimbarea.

Deci aici, în `note1`, rândul `buy milk and bread` a devenit `buy milk and eggs`. Când
schimbi un rând, Git îl arată de două ori: rândul vechi șters și rândul nou adăugat. În
terminal, rândurile șterse sunt roșii, iar cele adăugate verzi, așa că le vezi ușor.

Două lucruri de știut:

- `git diff` arată doar schimbările care **nu sunt încă în staging**. Odată ce dai
  `git add` unui fișier, schimbările lui ies din `git diff`. Lecția următoare arată cum
  le vezi din nou;
- un fișier nou pe care Git nu-l urmărește încă nu apare nici el în `git diff`.

Ca să vezi un singur fișier, dă-i numele: `git diff note1`.

---

## Misiune: Ce a schimbat Camille?

Arată schimbările din `cyberstars` care încă nu sunt în niciun commit, ca să-i poți
spune Camillei ce două rânduri a schimbat.

**Rezultat așteptat**

Vezi un rând șters și un rând adăugat în locul lui în `file1`, și la fel în `file3`.
