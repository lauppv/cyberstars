Un cuvânt într-un fișier de mii de linii: asta e căutarea pe care o scrie orice
utilizator de Linux în fiecare zi. **grep** afișează doar liniile care conțin textul pe
care îl ceri.

Încearcă în folderul de exercițiu de mai jos:

```playground
search
```

```bash
grep error server.log
```

```text
10:02 error disk full
11:40 error mail server down
```

`server.log` are șase linii; scrie `cat server.log` ca să le vezi pe toate. Două conțin
`error`.

Orice linie care conține `error` e afișată; toate celelalte sunt lăsate deoparte.
Textul poate fi oriunde în linie, și în interiorul unui cuvânt mai lung: `grep port`
găsește și `report`. Încearcă `grep port server.log` mai sus: afișează
`10:15 info report sent to Ana`.

Dacă textul are spații, pune-l între ghilimele:

```playground
phrase
```

```bash
grep "disk full" server.log
```

```text
10:02 error disk full
```

O linie: singura cu cele două cuvinte unul lângă altul.

Când nicio linie nu îl conține, `grep` nu afișează nimic și promptul revine. Nu e o
eroare: înseamnă „negăsit”.

`grep` face diferența între literele mari și cele mici: `grep Error` nu găsește `error`.
Încearcă `grep Error server.log`: afișează doar `10:30 Error in the payments page`.
Lecția următoare arată cum treci peste asta.

---

## Misiune: Lăsate la vedere

Adminii scriu în loguri mai mult decât ar trebui. Logul aplicației Halvenor are 1.500 de
linii: arată doar liniile care pomenesc o parolă (password).

**Rezultat așteptat**

Pe ecran sunt doar liniile din logul aplicației care pomenesc `password`, toate.
