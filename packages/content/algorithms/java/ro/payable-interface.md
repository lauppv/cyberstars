Creează o **interfață** `Platibil` cu o singură metodă, `getPlata()`, care returnează câți bani trebuie plătiți. Trei clase o implementează:

- `AngajatSalariat`: primește un salariu fix S
- `AngajatPeOra`: lucrează H ore cu R pe oră. Fiecare oră peste 40 este plătită dublu (2 × R)
- `Factura`: o factură pentru Q bucăți dintr-un produs care costă P pe bucată, deci plata este Q × P

Citește o listă de plăți, păstrează-le pe toate ca obiecte `Platibil` și afișează fiecare plată, apoi totalul.

### Date de intrare

- Linia 1: un număr întreg N, numărul de plăți (1 <= N <= 100)
- Următoarele N linii: câte o plată pe linie, într-una dintre aceste forme:
  - `salariat NUME S` (1 <= S <= 10^6)
  - `peora NUME H R` (0 <= H <= 100, 1 <= R <= 1000)
  - `factura NUME Q P` (1 <= Q <= 1000, 1 <= P <= 10^4)
- NUME are între 1 și 20 de litere englezești

### Rezultat

- N linii, în ordinea de la intrare: `NUME: SUMA`
- O ultimă linie: `Total: X`, suma tuturor plăților

### Exemple

```
Intrare:
4
salariat Alice 3000
peora Bob 45 20
factura Laptop 2 900
peora Chen 10 15

Ieșire:
Alice: 3000
Bob: 1000
Laptop: 1800
Chen: 150
Total: 5950
```

Bob lucrează 5 ore peste 40, așa că primește 40 × 20 = 800 plus 5 × 40 = 200.

```
Intrare:
2
factura Paper 1000 10000
salariat Maria 1000000

Ieșire:
Paper: 10000000
Maria: 1000000
Total: 11000000
```

```
Intrare:
1
peora Zoe 0 50

Ieșire:
Zoe: 0
Total: 0
```

```
Intrare:
2
peora Omar 40 10
peora Lena 41 10

Ieșire:
Omar: 400
Lena: 420
Total: 820
```

Exact 40 de ore sunt plătite normal. Doar a 41-a oră este plătită dublu.
