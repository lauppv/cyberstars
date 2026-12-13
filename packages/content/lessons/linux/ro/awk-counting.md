`awk` poate ține numere de la o linie la alta, ceea ce îl face un calculator pentru
coloane.

O variabilă nu trebuie pregătită: pornește de la 0. `+=` adună la ea. Iar un bloc
`END { }` rulează o singură dată, după ultima linie:

```bash
awk '{total += $2} END {print total}' sales.txt
```

```text
1250
```

Fiecare linie își adună a doua coloană la `total`; la sfârșit, `total` e afișat.

O variabilă poate ține și mai multe numere, câte unul pe nume, scrisă `sum[nume]`. Asta
numără sau adună pe grupe, iar `for (k in sum)` trece prin nume la sfârșit:

```bash
awk '{sum[$1] += $2} END {for (k in sum) print k, sum[k]}' sales.txt
```

```text
Ana 700
Dan 550
```

Numele ies într-o ordine oarecare; adaugă `| sort` dacă îți trebuie una.

---

## Misiune: Cât

Două numere pentru raport, ambele din transferurile registrului pe noiembrie în conturi
HX (suma e a șasea coloană):

1. Suma totală mutată în conturi HX, un număr singur.
2. Totalul pentru fiecare cont HX: o linie pe cont, contul și totalul lui.

**Rezultat așteptat**

Ecranul arată totalul mutat în conturi HX în noiembrie și totalul fiecăruia dintre cele
trei conturi HX, fiecare calculat de `awk`.
