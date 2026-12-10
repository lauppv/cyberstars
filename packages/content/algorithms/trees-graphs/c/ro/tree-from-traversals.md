Un arbore binar poate fi scris ca listă în mai multe ordini. Citește două astfel de liste ale aceluiași arbore, **preordinea** și **inordinea** lui, construiește arborele și afișează-l.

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

**Preordinea** scrie întâi un nod, apoi tot subarborele lui stâng, apoi tot subarborele drept, fiecare subarbore tot în preordine. **Inordinea** scrie întâi tot subarborele stâng, apoi nodul, apoi tot subarborele drept, fiecare subarbore tot în inordine. Pentru arborele de mai sus, preordinea e `8 4 2 11 9 15`, iar inordinea e `2 4 8 9 11 15`. Când toate valorile sunt diferite, cele două liste se potrivesc cu un singur arbore.

Partea ascunsă a programului citește deja datele, apoi afișează arborele pe care îl întoarce `din_parcurgeri`, scris ca mai sus. Tu scrii `din_parcurgeri`, care primește cele două liste ca tablouri și lungimea lor, `n`, și întoarce rădăcina arborelui. Nodurile sunt `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`: unul nou îl faci cu `nod_nou(valoare)`, pe care partea ascunsă îl are deja.

### Date de intrare

- Linia 1: `n`, numărul de noduri, cu `1 <= n <= 500`.
- Linia 2: preordinea, `n` valori despărțite de spații.
- Linia 3: inordinea, aceleași `n` valori despărțite de spații.

Toate valorile sunt diferite, fiecare între -10^4 și 10^4.

### Rezultat

Arborele pe o linie, scris ca mai sus, fără `null`-urile de la sfârșit.

### Exemple

```
Intrare:
6
8 4 2 11 9 15
2 4 8 9 11 15

Ieșire:
8 4 11 2 null 9 15
```

Preordinea începe cu rădăcina, `8`. În inordine, `2` și `4` vin înaintea lui `8`, așa că formează subarborele stâng, iar `9 11 15` pe cel drept. Fiecare parte se construiește apoi la fel: iese arborele desenat mai sus.

```
Intrare:
3
1 2 3
3 2 1

Ieșire:
1 2 null 3
```

`2` vine înaintea lui `1` în inordine, așa că e în subarborele stâng al lui `1`. La fel, `3` e în subarborele stâng al lui `2`.

```
Intrare:
1
5
5

Ieșire:
5
```
