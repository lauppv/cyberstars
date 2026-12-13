Să salvezi rezultatul într-un fișier doar ca să-l citești cu comanda următoare e încet.
Un **pipe**, `|`, îi dă ce afișează o comandă direct următoarei, ca intrare:

```bash
ls | wc -l
```

```text
12
```

`ls` afișează numele, `wc -l` numără liniile primite: aici sunt douăsprezece fișiere. Nu
se salvează nimic nicăieri.

Comanda din dreapta citește din pipe cum ar citi prin `<`, așa că nu are nevoie de un nume
de fișier:

```bash
grep error server.log | head -n 3
```

Asta afișează primele trei linii cu erori, oricâte erori ar fi.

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
