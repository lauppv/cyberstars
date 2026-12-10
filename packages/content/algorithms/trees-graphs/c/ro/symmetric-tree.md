Un arbore binar e **simetric** când e propria lui imagine în oglindă: dacă îl pliezi pe o linie dreaptă care coboară prin rădăcină, fiecare nod ajunge peste un nod cu aceeași valoare. Citește un arbore binar și afișează `true` dacă e simetric, `false` dacă nu. Un arbore gol e simetric.

### Cum se scrie un arbore

Un arbore vine pe o singură linie, citit nivel cu nivel, de la stânga la dreapta. După un nod vin două locuri pentru copiii lui, întâi cel stâng, iar un copil care lipsește se scrie `null`. `null`-urile de la sfârșit se lasă deoparte, iar un arbore gol e doar `null`.

```
        8
      /   \
     4     11
    /     /  \
   2     9    15
```

Arborele acesta se scrie `8 4 11 2 null 9 15`: întâi `8`, apoi copiii lui, `4` și `11`, apoi copiii lui `4` (`2` și niciunul), apoi cei ai lui `11` (`9` și `15`). Copiii lui `2`, `9` și `15` ar fi toți `null` la sfârșit, așa că se lasă deoparte.

Partea ascunsă a programului citește deja datele și construiește arborele din `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`, apoi afișează `true` sau `false` după ce întoarce `este_simetric`. Tu scrii `este_simetric`.

### Date de intrare

- Linia 1: arborele, scris ca mai sus. Arborele are cel mult 500 de noduri, fiecare valoare între -10^4 și 10^4.

### Rezultat

`true` dacă arborele e simetric, altfel `false`.

### Exemple

```
Intrare:
1 2 2 3 4 4 3

Ieșire:
true
```

Partea stângă, văzută în oglindă, e exact partea dreaptă:

```
        1
      /   \
     2     2
    / \   / \
   3   4 4   3
```

```
Intrare:
1 2 2 null 3 null 3

Ieșire:
false
```

Fiecare nivel se citește la fel din ambele capete, dar formele nu se potrivesc. `2`-ul din stânga are un copil drept, deci în oglindă `2`-ul din dreapta ar avea nevoie de un copil stâng, iar el are unul drept.

```
Intrare:
2 3 3 4 null null 4

Ieșire:
true
```

`3`-ul din stânga are copilul stâng `4`, iar `3`-ul din dreapta are copilul drept `4`, deci fiecare parte e oglinda celeilalte.

```
Intrare:
null

Ieșire:
true
```

Un arbore gol e simetric.
