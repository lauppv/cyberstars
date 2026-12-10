Creează o clasă **Fractie** care păstrează o fracție ca un numărător și un numitor întregi, de exemplu `3/4`. Clasa trebuie să aibă patru metode. Fiecare primește altă fracție și returnează o fracție **nouă** (`Fractie`) cu rezultatul:

- `aduna(Fractie alta)`
- `scade(Fractie alta)`
- `inmulteste(Fractie alta)`
- `imparte(Fractie alta)`

Fiecare rezultat trebuie să fie **ireductibil**: numărătorul și numitorul nu au niciun divizor comun mai mare decât 1, așa că `2/4` devine `1/2`. Numitorul este mereu pozitiv, iar semnul minus, dacă există, stă la numărător: `-1/2`, niciodată `1/-2`.

Citește două fracții și afișează suma, diferența, produsul și câtul lor.

### Date de intrare

- Linia 1: prima fracție, ca `A/B`
- Linia 2: a doua fracție, ca `C/D`
- Numărătorii și numitorii sunt numere întregi (-1000 <= A, C <= 1000, 1 <= B, D <= 1000). O fracție de la intrare poate să nu fie ireductibilă

### Rezultat

Patru linii: prima fracție plus, minus, ori și împărțit la a doua. Afișează fiecare rezultat ca `A/B`, sau doar ca `A` când numitorul este 1 (deci zero este `0`). Când a doua fracție este zero, nu poți împărți la ea, așa că ultima linie este `Nedefinit`.

### Exemple

```
Intrare:
1/2
1/3

Ieșire:
5/6
1/6
1/6
3/2
```

```
Intrare:
3/4
-3/4

Ieșire:
0
3/2
-9/16
-1
```

```
Intrare:
2/4
0/1

Ieșire:
1/2
1/2
0
Nedefinit
```

`2/4` este același lucru cu `1/2`, iar la zero nu se poate împărți.

```
Intrare:
5/1
2/1

Ieșire:
7
3
10
5/2
```

Rezultatele cu numitorul 1 se afișează ca numere întregi.
