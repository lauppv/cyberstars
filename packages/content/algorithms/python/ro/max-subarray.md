Având o listă de numere întregi, găsește **cea mai mare sumă** a unui grup de numere care stau **unul lângă altul** în listă.

Grupul trebuie să conțină cel puțin un număr. Poate fi și întreaga listă.

### Date de intrare

- O singură linie: `n` numere întregi separate prin spații, cu 1 <= n <= 3·10^4 și fiecare valoare între -10^4 și 10^4.

### Rezultat

Cea mai mare sumă a unui grup nevid de numere vecine.

### Exemple

```
Intrare:
3 -4 5 -1 2 -6 1

Ieșire:
6
```

Cel mai bun grup este `5 -1 2`. Merită să adăugăm `-1`, pentru că `2` de după el aduce mai mult înapoi.

```
Intrare:
-3 -1 -2

Ieșire:
-1
```

Când toate numerele sunt negative, cel mai bun rezultat este cel mai mare număr singur. Grupul nu poate fi gol, deci răspunsul nu este `0`.

```
Intrare:
1 2 3

Ieșire:
6
```

```
Intrare:
7

Ieșire:
7
```
