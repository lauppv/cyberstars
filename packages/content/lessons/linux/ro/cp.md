Înainte să schimbi un fișier, îl copiezi, ca vechea versiune să fie acolo dacă
schimbarea iese prost. O copie e și felul în care iei ceva cu tine.

**cp** (copy) primește fișierul, apoi locul unde merge copia:

```bash
cp report.txt report-old.txt
```

Dacă ultimul nume este un folder, copia ajunge în el și își păstrează numele. Numește
mai multe fișiere, iar ultimul nume trebuie să fie un folder:

```bash
cp a.txt b.txt backup/
```

Un folder se copiază doar cu `-r` (recursive), care îl copiază cu tot ce are în el:

```bash
cp -r photos backup/
```

Acum `backup/photos` conține aceleași fișiere ca `photos`.

Ai grijă: dacă există deja un fișier cu numele copiei, `cp` scrie peste el fără să
întrebe. `-i` (interactive) întreabă înainte, iar `-v` (verbose) spune fiecare fișier pe
care îl copiază.

Originalul nu e atins niciodată: după `cp` există două fișiere cu același conținut.

---

## Misiune: Ia-le cu tine

Copiază în folderul tău ce ai găsit până acum și lasă originalele unde sunt:

- ambele jumătăți ale notiței lui Owen Pryce, din folderul cu notițele adminilor, în
  `.cache-sync/proof`;
- tot folderul `finance`, care stă lângă notițe, în `.cache-sync/proof`, astfel încât să
  devină `.cache-sync/proof/finance`.

**Rezultat așteptat**

`.cache-sync/proof` conține cele două jumătăți ale notiței și folderul `finance` cu
toate fișierele lui, iar originalele sunt tot la locul lor.
