Citește o listă de valori diferite, în ordine crescătoare, construiește din ele un arbore binar de căutare echilibrat și afișează-l.

### Cum se scrie un arbore

Un arbore se scrie pe o singură linie, citit nivel cu nivel, de la stânga la dreapta. După un nod vin două locuri pentru copiii lui, întâi cel stâng, iar un copil care lipsește se scrie `null`. `null`-urile de la sfârșit se lasă deoparte, iar un arbore gol e doar `null`.

```
        8
      /   \
     4     11
    /     /  \
   2     9    15
```

Arborele acesta se scrie `8 4 11 2 null 9 15`: întâi `8`, apoi copiii lui, `4` și `11`, apoi copiii lui `4` (`2` și niciunul), apoi cei ai lui `11` (`9` și `15`). Copiii lui `2`, `9` și `15` ar fi toți `null` la sfârșit, așa că se lasă deoparte.

Într-un **arbore binar de căutare** orice valoare din subarborele stâng al unui nod e mai mică decât valoarea nodului, orice valoare din subarborele drept e mai mare, iar nicio valoare nu se repetă. Arborele de mai sus e unul.

Mulți arbori binari de căutare pot avea aceleași valori. Construiește-l pe acesta: valoarea din mijlocul listei e rădăcina, valorile dinaintea ei construiesc subarborele stâng, iar cele de după ea subarborele drept, la fel. Când o parte are un număr par de valori, are două valori la mijloc: o iei pe cea din stânga. Dacă numeri pozițiile de la 0, rădăcina părții de la poziția `lo` la poziția `hi` e la poziția `(lo + hi) / 2`, rotunjit în jos. Așa, cei doi subarbori ai fiecărui nod diferă ca mărime cu cel mult un nod.

Partea ascunsă a programului citește deja datele, apoi afișează arborele pe care îl întoarce `din_sir_sortat`, scris ca mai sus. Tu scrii `din_sir_sortat`, care primește valorile într-un tablou și numărul lor, `n`, și întoarce rădăcina arborelui. Nodurile sunt `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`: unul nou îl faci cu `nod_nou(valoare)`, pe care partea ascunsă îl are deja.

### Date de intrare

- Linia 1: `n`, câte valori sunt, cu `1 <= n <= 500`.
- Linia 2: `n` valori diferite, în ordine crescătoare, despărțite de spații, fiecare între -10^4 și 10^4.

### Rezultat

Arborele pe o linie, scris ca mai sus, fără `null`-urile de la sfârșit.

### Exemple

```
Intrare:
5
-10 -3 0 5 9

Ieșire:
0 -10 5 null -3 null 9
```

`0` e mijlocul celor cinci valori. Înaintea lui, `-10` și `-3` au două mijloace, așa că cel din stânga, `-10`, e rădăcina lor, iar `-3` merge în dreapta lui. După el, `5` e la fel rădăcina lui `5 9`:

```
       0
     /   \
   -10    5
     \     \
     -3     9
```

```
Intrare:
4
1 2 3 4

Ieșire:
2 1 3 null null null 4
```

Patru valori au două mijloace, `2` și `3`, așa că cel din stânga, `2`, e rădăcina.

```
Intrare:
1
7

Ieșire:
7
```
