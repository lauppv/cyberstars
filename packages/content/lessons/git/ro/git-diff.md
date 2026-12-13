```message
Camille: Ieri am schimbat două lucruri în style.css și nu mai țin minte care. Te uiți tu? Nu face încă niciun commit.
```

`git status` îți spune ce fișiere s-au schimbat. **git diff** îți arată cum: fiecare
rând care e diferit față de ultimul commit.

```bash
git diff
```

```text
diff --git a/menu.css b/menu.css
index 3b18e51..a4c2f0d 100644
--- a/menu.css
+++ b/menu.css
@@ -1,3 +1,3 @@
 nav {
-  color: white;
+  color: gold;
 }
```

Cum îl citești:

- `--- a/menu.css` e fișierul așa cum era în ultimul commit, `+++ b/menu.css` e
  fișierul așa cum e acum;
- `@@ -1,3 +1,3 @@` spune unde e schimbarea: de la rândul 1, 3 rânduri;
- un rând care începe cu `-` a fost șters, un rând care începe cu `+` a fost adăugat.
  Un rând schimbat apare de două ori: cel vechi șters, cel nou adăugat;
- rândurile cu un spațiu în față nu s-au schimbat. Git le arată ca să vezi unde ești.

În terminal, rândurile șterse sunt roșii, iar cele adăugate verzi.

`git diff` arată doar schimbările care **nu sunt în staging**. Nici un fișier nou de
care Git încă nu are grijă nu apare în el. Dă-i un nume de fișier ca să vezi doar
fișierul ăla: `git diff menu.css`.

---

## Misiune: Ce a schimbat Camille?

Arată schimbările din `cyberstars` care încă nu sunt în niciun commit, ca să-i poți
spune Camillei ce două rânduri a schimbat.

**Rezultat așteptat**

Vezi două rânduri din `style.css` șterse și două rânduri adăugate în locul lor.
