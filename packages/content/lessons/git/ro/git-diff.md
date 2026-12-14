```message
Camille: Ieri am schimbat două lucruri în style.css și nu mai țin minte care. Te uiți tu? Nu face încă niciun commit.
```

`git status` îți spune **care** fișiere s-au schimbat. Nu-ți spune **ce** s-a schimbat
în ele. Pentru asta există **git diff**.

Știi jocul „găsește diferențele”, cu două poze una lângă alta? `git diff` îl joacă
pentru tine. Compară fiecare fișier cu ultimul commit și arată doar rândurile care sunt
diferite.

Încearcă în locul de joacă. În repo-ul lui de exerciții cineva a schimbat o culoare din
`colours.css` și n-a făcut încă commit:

```playground
new-colour
```

```bash
git diff
```

```text
diff --git a/colours.css b/colours.css
index 722e32a..6345fd3 100644
--- a/colours.css
+++ b/colours.css
@@ -1,3 +1,3 @@
 h1 {
-  color: orange;
+  color: green;
 }
```

Arată înfricoșător prima dată, așa că hai să-l citim rând cu rând:

- `diff --git a/colours.css b/colours.css` numește fișierul. `a/` e versiunea veche, iar `b/`
  cea nouă;
- `index 722e32a..6345fd3 100644` e mai mult pentru Git: id-urile scurte ale versiunii
  vechi și noi a fișierului, și `100644`, care înseamnă „un fișier obișnuit”. Poți sări
  peste rândul ăsta;
- `--- a/colours.css` e fișierul așa cum era în ultimul commit, iar `+++ b/colours.css`
  fișierul așa cum e acum;
- `@@ -1,3 +1,3 @@` spune unde ești în fișier. `-1,3` înseamnă „în fișierul vechi,
  începând de la rândul 1, 3 rânduri”, iar `+1,3` înseamnă același lucru pentru
  fișierul nou;
- apoi vin rândurile propriu-zise. Un rând care începe cu `-` a fost șters, iar unul
  care începe cu `+` a fost adăugat. Un rând care începe cu un spațiu nu s-a schimbat:
  Git arată câteva dintre ele ca să vezi unde e schimbarea.

Deci aici, în `colours.css`, rândul `color: orange;` a devenit `color: green;`. Când schimbi
un rând, Git îl arată de două ori: rândul vechi șters și rândul nou adăugat. În
terminal, rândurile șterse sunt roșii, iar cele adăugate verzi, așa că le vezi ușor.

Două lucruri de știut:

- `git diff` arată doar schimbările care **nu sunt încă în staging**. Odată ce dai
  `git add` unui fișier, schimbările lui ies din `git diff`. Lecția următoare arată cum
  le vezi din nou;
- un fișier nou pe care Git nu-l urmărește încă nu apare nici el în `git diff`.

Ca să vezi un singur fișier, dă-i numele: `git diff colours.css`.

---

## Misiune: Ce a schimbat Camille?

Arată schimbările din `cyberstars` care încă nu sunt în niciun commit, ca să-i poți
spune Camillei ce două rânduri a schimbat.

**Rezultat așteptat**

Vezi două rânduri din `style.css` șterse și două rânduri adăugate în locul lor.
