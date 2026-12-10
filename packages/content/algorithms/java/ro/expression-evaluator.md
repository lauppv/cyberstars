Creează o clasă **EvaluatorExpresii** cu o metodă `evalueaza(String expresie)` care calculează valoarea unei expresii matematice, cum ar fi `2 + 3 * 4`.

O expresie are numere întregi, operatorii `+`, `-`, `*`, `/` și paranteze. Regulile sunt cele obișnuite:

- Parantezele se calculează primele.
- `*` și `/` vin înaintea lui `+` și `-`.
- Operatorii de același nivel merg de la stânga la dreapta: `10 - 4 - 3` este `(10 - 4) - 3`, adică 3.
- `/` este împărțirea cu numere întregi care elimină partea de după virgulă, cum face `/` pentru `int` în Java: `7 / 2` este 3, iar `(1 - 8) / 2` este -3.

Dacă expresia împarte la zero undeva, afișează `Impartire la zero` în loc de o valoare.

Nu folosi un motor de scripturi gata făcut (`ScriptEngineManager`) ca să facă treaba.

### Date de intrare

- Linia 1: un număr întreg N, numărul de expresii (1 <= N <= 100)
- Următoarele N linii: câte o expresie pe linie, lungă de 1 până la 200 de caractere
- Numerele sunt întregi de la 0 la 10^4. Nu există semnul minus în fața unui număr: o valoare negativă apare doar dintr-o scădere.
- Spațiile pot apărea oriunde între numere, operatori și paranteze, sau pot lipsi
- Fiecare expresie este scrisă corect, iar fiecare valoare calculată pe parcurs rămâne între -10^9 și 10^9

### Rezultat

- N linii: valoarea fiecărei expresii, sau `Impartire la zero`

### Exemple

```
Intrare:
3
2 + 3 * 4
(2 + 3) * 4
10 - 4 - 3

Ieșire:
14
20
3
```

```
Intrare:
2
7 / 2
(1 - 8) / 2

Ieșire:
3
-3
```

`(1 - 8) / 2` înseamnă -7 / 2, adică -3,5. Dacă eliminăm partea de după virgulă rămâne -3, nu -4.

```
Intrare:
2
5 / (2 - 2)
42

Ieșire:
Impartire la zero
42
```

```
Intrare:
2
100 / 10 / 5
2*(3+(4-1))*2

Ieșire:
2
24
```
