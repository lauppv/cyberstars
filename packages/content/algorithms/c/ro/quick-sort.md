Citește un întreg **N**, apoi citește **N** numere întregi. Sortează-le folosind algoritmul **quick sort** și afișează rezultatul sortat.

Quick sort este un algoritm de tip „divide și stăpânește”. Alege un element, **pivotul**. Mută elementele mai mici decât pivotul în stânga lui și pe celelalte în dreapta: acest pas este **partiționarea**, iar după el pivotul este pe locul lui final. Apoi sortează la fel partea din stânga și partea din dreapta, recursiv. O parte cu 0 sau 1 elemente este deja sortată.

O partiționare simplă ia ultimul element ca pivot. Un indice `i` marchează sfârșitul zonei „mai mici decât pivotul” din față. Parcurge cu `j` celelalte elemente și, când `a[j]` este mai mic decât pivotul, mută-l în zonă printr-o interschimbare. La final, interschimbă pivotul cu elementul de imediat după zonă.

În medie, quick sort rulează în timp O(N log N). Un pivot prost de fiecare dată, ca ultimul element al unui array deja sortat, îl face O(N^2).

### Date de intrare

- Prima linie: un întreg `N` (1 <= N <= 5000)
- Următoarele `N` linii: câte un număr întreg (-10^9 <= x <= 10^9)

### Rezultat

Cele `N` numere întregi sortate crescător, separate prin spații, pe o singură linie.

### Exemple

```
Intrare:
5
38
27
43
3
9
Ieșire: 3 9 27 38 43
```

```
Intrare:
6
4
-1
4
0
-1
2
Ieșire: -1 -1 0 2 4 4
```

Numerele negative și duplicatele se sortează la fel ca orice alți întregi.

```
Intrare:
1
42
Ieșire: 42
```

Cazul de bază: un singur element este deja sortat.

Nu folosi `qsort`: scrie singur partiționarea și recursivitatea.
