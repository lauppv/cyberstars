Codificarea pe secvențe (run-length encoding) este un mod simplu de a scurta un text. O **secvență** este un grup format din aceeași literă repetată una lângă alta. Scrie fiecare secvență ca litera ei urmată de numărul de repetări.

De exemplu, `aaabcc` are trei secvențe: `aaa`, `b` și `cc`, deci devine `a3b1c2`.

### Date de intrare

- Linia 1: un string `s` format din litere mici `a`-`z`, cu 1 <= lungimea lui `s` <= 10^5.

### Rezultat

String-ul codificat: pentru fiecare secvență, în ordine, litera ei și apoi lungimea ei. O secvență de o singură literă primește și ea `1`.

### Exemple

```
Intrare:
aaabcc

Ieșire:
a3b1c2
```

```
Intrare:
wwwwwwwwwwwwb

Ieșire:
w12b1
```

O secvență poate avea mai mult de 9 litere. Afișează lungimea ei întreagă, aici `12`.

```
Intrare:
aabaa

Ieșire:
a2b1a2
```

Aceeași literă poate apărea în mai multe secvențe. Fiecare secvență se numără separat.

```
Intrare:
z

Ieșire:
z1
```
