`>` ia fișierul de la capăt de fiecare dată. Ca să adaugi la sfârșitul unui fișier și să
păstrezi ce conține deja, folosește `>>`:

Încearcă cele trei linii una câte una în folderul de exercițiu de mai jos:

```playground
append
```

```bash
echo "Monday: checked" >> diary.txt
echo "Tuesday: checked" >> diary.txt
cat diary.txt
```

```text
Monday: checked
Tuesday: checked
```

Ambele linii sunt acolo, în ordinea în care le-ai scris. Rulează din nou linia de marți
și `cat diary.txt`: o a treia linie, încă o dată `Tuesday: checked`.

Fiecare `>>` scrie după ultima linie. Dacă fișierul nu există, `>>` îl creează, ca `>`.

Așa cresc logurile și așa construiești un fișier din mai multe comenzi: fiecare își
adaugă partea.

Greșeala de evitat: un singur `>` unde voiai `>>` golește fișierul. Nu există undo, așa
că citește linia înainte să apeși Enter.

---

## Misiune: Încă două luni

`hx-moves.txt` conține mutările HX din noiembrie. Registrele mai vechi ale Halvenor sunt
în `archive`: `2026-09.log` și `2026-10.log`. Adaugă liniile HX din septembrie la
sfârșitul fișierului, apoi pe cele din octombrie, și păstrează-le pe cele din noiembrie
unde sunt.

**Rezultat așteptat**

`.cache-sync/proof/hx-moves.txt` conține liniile HX din noiembrie, apoi pe cele din
septembrie, apoi pe cele din octombrie, fiecare în ordinea registrului ei.
