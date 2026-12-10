Un **drum** într-un arbore merge de la un nod la altul pe legăturile dintre părinți și copii, trecând prin fiecare nod cel mult o dată. Un singur nod e și el un drum, iar un drum nu trebuie să treacă prin rădăcină. Citește un arbore binar și afișează cea mai mare sumă a valorilor de pe un drum.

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

Partea ascunsă a programului citește deja datele și construiește arborele din `struct Nod`-uri cu `valoare`, `stanga` și `dreapta`, apoi afișează ce întoarce `suma_maxima_pe_drum`. Tu scrii `suma_maxima_pe_drum`.

### Date de intrare

- Linia 1: arborele, scris ca mai sus. Arborele are între 1 și 500 de noduri, fiecare valoare între -10^4 și 10^4.

### Rezultat

Un număr întreg: cea mai mare sumă pe care o poate avea un drum.

### Exemple

```
Intrare:
8 4 11 2 null 9 15

Ieșire:
40
```

Drumul `2`, `4`, `8`, `11`, `15` are suma `40`. Nu îl poate lua și pe `9`: ajunge la `11` venind de la `8`, deci merge mai departe doar la unul dintre copiii lui `11`.

```
Intrare:
-10 9 20 null null 15 7

Ieșire:
42
```

`15 + 20 + 7` face `42`. Dacă ar lua și rădăcina, ar adăuga `-10`, așa că cel mai bun drum o lasă deoparte.

```
Intrare:
-3 -1 -2

Ieșire:
-1
```

Toate valorile sunt negative, deci cel mai bun drum e doar nodul `-1`.
