Un părinte și copilul lui vorbesc în ambele sensuri. Un pipe duce datele într-un singur sens, așa că au nevoie de **două pipe-uri**: `spre_copil` duce datele de la părinte la copil, iar `spre_parinte` le aduce înapoi.

Părintele citește `N` numere și le trimite copilului prin `spre_copil`. Copilul le citește, le adună și trimite suma înapoi prin `spre_parinte`. Părintele citește suma și o afișează.

Trimite un `int` ca octeții lui: `write(fd, &x, sizeof(x))` la un capăt și `read(fd, &x, sizeof(x))` la celălalt. Copilul trebuie să știe câte numere vin, așa că trimite mai întâi `N`.

Fiecare proces închide capetele de pipe pe care nu le folosește: părintele păstrează doar capătul de scriere din `spre_copil` și capătul de citire din `spre_parinte`, iar copilul pe celelalte două.

### Date de intrare

- Prima linie: un întreg `N` (1 <= N <= 1000)
- Următoarele `N` linii: câte un număr întreg (-10^6 <= x <= 10^6)

### Rezultat

- O singură linie: suma celor `N` numere, afișată de părinte.

### Exemple

```
Intrare:
3
1
2
3
Ieșire:
6
```

```
Intrare:
4
10
-20
30
-5
Ieșire:
15
```

```
Intrare:
1
-7
Ieșire:
-7
```

Folosește **pipe()** de două ori, **fork()**, **read()** și **write()** din `unistd.h` și **wait(NULL)** din `sys/wait.h`.
