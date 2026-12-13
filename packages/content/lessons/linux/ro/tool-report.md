Cazul tot întreabă același lucru despre conturi diferite: câte mutări, câți bani. O
unealtă răspunde la fel de fiecare dată.

Îi trebuie doar ce ai folosit deja: argumente, o verificare cu `if`, `$( )` și `awk`. În
`awk`, o valoare din shell intră cu `-v`:

```bash
awk -v who="$2" '$1 == who {print $2}' scores.txt
```

`-v who="$2"` face o variabilă `awk` numită `who` din al doilea argument al scriptului, iar
`$1 == who` păstrează doar liniile a căror primă coloană e exact aceea, nu liniile în care
doar apare.

---

## Misiune: Raportul unui cont

Scrie `.cache-sync/tools/report.sh`. Primește un registru și un cont. Liniile
registrului sunt `dată client -> cont sumă EUR`. Afișează trei linii:

```text
Report for HX-9035
moves: 3
total: 90.5
```

numărând doar liniile a căror coloană de cont e exact cea primită și adunându-le sumele.
Primind un registru care nu există, afișează `No such file: ` și ce a primit și se termină
cu codul 1.

**Rezultat așteptat**

Pentru orice registru și cont, scriptul afișează titlul, numărul mutărilor în acel cont și
totalul lor; pentru un registru care lipsește, `No such file: <nume>` și codul 1.
