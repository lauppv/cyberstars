`ps` e o fotografie; **top** e o imagine în direct. Se reîmprospătează la câteva secunde,
cu procesele cele mai ocupate sus, iar deasupra lor un rezumat al mașinii: de cât timp
merge, cât e de încărcată, câtă memorie are.

```bash
top
```

În el, `M` sortează după memorie, `P` după procesor, iar `q` iese.

Într-un script, sau aici, ecranul în direct încurcă. `-b` (batch) afișează în loc să
redeseneze, `-n 1` se oprește după o tură, iar `-o %MEM` sortează după memorie:

Încearcă în terminalul de exercițiu de mai jos:

```playground
view
```

```bash
top -b -n 1 -o %MEM | head -n 12
```

Numerele se schimbă la fiecare rulare. Printre procese, `music-p+` vine primul:
playerul de muzică ține cea mai multă memorie, iar `top` taie numele lungi ca să încapă,
cu un `+`. Încearcă și `ps aux --sort=-%mem | head -n 4`: același player sus, cu
comanda lui completă.

Primele linii sunt rezumatul, apoi numele coloanelor, apoi procesele, cel cu cea mai multă
memorie primul.

Și `ps` poate sorta: `ps aux --sort=-%mem` listează procesele de la cea mai multă memorie
la cea mai puțină. `-` din fața lui `%mem` înseamnă „cel mai mare primul”.

---

## Misiune: Cel greu

Ceva mănâncă memoria serverului. Uită-te în două feluri:

1. O tură de `top`, sortată după memorie.
2. O listă `ps` sortată de la cea mai multă memorie în jos, tăiată la numele coloanelor
   și la singurul proces care folosește cea mai multă.

**Rezultat așteptat**

Imaginea lui `top` sortată după memorie e pe ecran, la fel și linia procesului care
folosește cea mai multă memorie, sub numele coloanelor.
