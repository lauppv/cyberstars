Creează o clasă **final** `Bani` pentru o sumă de bani într-o monedă. Câmpurile ei sunt și ele `final`, deci un obiect `Bani` nu se schimbă niciodată după ce este creat. În loc de asta, metodele lui returnează un nou obiect `Bani`:

- `plus(Bani altii)`: un nou `Bani` cu cele două sume adunate
- `minus(Bani altii)`: un nou `Bani` din care s-a scăzut cealaltă sumă
- `ori(int k)`: un nou `Bani` cu suma înmulțită cu k

Păstrează suma ca un număr întreg de cenți (un `long`), nu ca un `double`, ca să nu se piardă niciun cent la rotunjire.

Poți aduna sau scădea bani doar în aceeași monedă. Pornește de la o sumă, citește comenzile și afișează banii când se cere.

### Date de intrare

- Linia 1: banii de la început, ca `SUMA MONEDA`
- Linia 2: un număr întreg N, numărul de comenzi (1 <= N <= 2·10^4)
- Următoarele N linii: câte o comandă pe linie:
  - `plus SUMA MONEDA`: adună suma
  - `minus SUMA MONEDA`: scade suma. Banii pot ajunge sub zero
  - `ori K`: înmulțește banii cu K (0 <= K <= 10)
  - `arata`: afișează banii
- SUMA are exact două cifre după punct (0.00 <= SUMA <= 10^6)
- MONEDA are 3 litere englezești mari, cum ar fi `EUR` sau `USD`
- Banii rămân mereu între -10^12 și 10^12

### Rezultat

- Pentru fiecare `arata`: banii ca `SUMA MONEDA`, cu două cifre după punct și cu `-` în față când sunt sub zero, de exemplu `-0.50 EUR`
- Pentru un `plus` sau `minus` într-o altă monedă: `Monede diferite`. Banii nu se schimbă

### Exemple

```
Intrare:
10.00 EUR
5
plus 2.50 EUR
arata
ori 3
minus 40.00 EUR
arata

Ieșire:
12.50 EUR
-2.50 EUR
```

```
Intrare:
5.00 USD
4
plus 1.00 EUR
arata
minus 5.00 USD
arata

Ieșire:
Monede diferite
5.00 USD
0.00 USD
```

Nu poți aduna euro la dolari, așa că banii rămân 5.00 USD.

```
Intrare:
0.00 GBP
2
minus 0.05 GBP
arata

Ieșire:
-0.05 GBP
```

```
Intrare:
999999.99 CHF
4
ori 10
arata
ori 0
arata

Ieșire:
9999999.90 CHF
0.00 CHF
```
