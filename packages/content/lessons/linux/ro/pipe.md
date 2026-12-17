Să salvezi rezultatul într-un fișier doar ca să-l citești cu comanda următoare e încet.
Un **pipe**, `|`, îi dă ce afișează o comandă direct următoarei, ca intrare:

Încearcă în folderul de exercițiu de mai jos:

```playground
count-files
```

```bash
ls | wc -l
```

```text
6
```

`ls` afișează numele, `wc -l` numără liniile primite: aici sunt șase nume. Nu se salvează
nimic nicăieri. Scrie doar `ls` ca să verifici: șase nume, câte unul pe linie.

Comanda din dreapta citește din pipe cum ar citi prin `<`, așa că nu are nevoie de un nume
de fișier:

```playground
first-errors
```

```bash
grep error server.log | head -n 3
```

```text
09:03 error page not found
09:15 error page not found
09:44 error disk full
```

Asta afișează primele trei linii cu erori, oricâte erori ar fi. Rulează doar
`grep error server.log`: afișează patru linii, iar `head` le-a păstrat doar pe primele
trei.

Asta e ideea din inima Linux-ului: unelte mici, fiecare făcând un singur lucru, unite prin
pipe-uri în unealta de care ai nevoie acum.

---

## Misiune: Un singur cont

Două întrebări despre registrul pe noiembrie, fiecare cu răspuns dat de o linie cu un pipe:

1. Câte transferuri au mers în `HX-4471`? Un număr singur.
2. Care sunt primele cinci linii care merg într-un cont HX, oricare?

**Rezultat așteptat**

Numărul transferurilor în `HX-4471` e pe ecran, numărat de `wc` dintr-un pipe, și la fel
primele cinci linii HX din registru.
