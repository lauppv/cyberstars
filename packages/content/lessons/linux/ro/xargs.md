Unele comenzi nu-și citesc deloc intrarea: `rm`, `cp`, `wc` cu nume de fișiere, `grep`
care caută prin fișiere. Ele vor numele ca **argumente**, pe linia lor de comandă. `find`
afișează nume; cum i le dai?

**xargs** citește linii din intrarea lui și le pune la capătul unei comenzi, ca argumente:

```bash
find . -name '*.txt' | xargs wc -l
```

```text
  12 ./notes.txt
  40 ./old/todo.txt
  52 total
```

E la fel ca și cum ai scrie tu `wc -l ./notes.txt ./old/todo.txt`, oricât de lungă ar fi
lista.

`grep -l cuvânt` afișează doar numele fișierelor care conțin `cuvânt`, ceea ce face din
`find ... | xargs grep -l cuvânt` o pereche des folosită: find restrânge fișierele, grep se
uită în ele.

O capcană: un nume cu un spațiu în el e rupt în două nume. `find -print0 | xargs -0` dă
numele despărțite de un caracter invizibil, așa că spațiile nu mai sunt o problemă.

---

## Misiune: Toate urmele

Ce fișiere `.csv` din folderele Halvenor pomenesc `HX-9035`, fondul Pryce? Lasă-l pe `find`
să listeze fișierele CSV și dă-i lista lui `grep` cu `xargs`.

**Rezultat așteptat**

Pe ecran sunt căile exact ale fișierelor CSV care pomenesc `HX-9035`, găsite de `find` și
căutate de `grep` prin `xargs`.
