Primești două liste de numere întregi. Fiecare listă este deja **sortată** de la cel mai mic la cel mai mare. **Interclasează-le** într-o singură listă sortată, care conține toate numerele din ambele liste.

Ambele liste sunt deja în ordine, deci nu trebuie să sortezi din nou. Parcurge cele două liste în paralel: la fiecare pas, ia-l pe cel mai mic dintre cele două numere din față.

### Date de intrare

- Linia 1: un număr întreg `n`, câte numere are prima listă (1 <= n <= 10^4).
- Linia 2: `n` numere întregi separate prin spații, sortate de la cel mai mic la cel mai mare.
- Linia 3: un număr întreg `m`, câte numere are a doua listă (1 <= m <= 10^4).
- Linia 4: `m` numere întregi separate prin spații, sortate de la cel mai mic la cel mai mare.
- Fiecare valoare este între -10^9 și 10^9.

### Rezultat

Cele `n + m` numere în ordine sortată, separate prin spații.

### Exemple

```
Intrare:
3
1 4 7
4
2 3 8 10

Ieșire:
1 2 3 4 7 8 10
```

```
Intrare:
2
5 5
3
1 5 9

Ieșire:
1 5 5 5 9
```

Un număr care apare în ambele liste, sau de mai multe ori în aceeași listă, se păstrează de fiecare dată.

```
Intrare:
3
1 2 3
2
10 20

Ieșire:
1 2 3 10 20
```

Când o listă se termină prima, restul celeilalte liste vine la final.
