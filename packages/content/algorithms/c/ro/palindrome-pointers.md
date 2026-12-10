Citește un cuvânt și verifică dacă este **palindrom**: un cuvânt care se citește la fel de la stânga la dreapta și de la dreapta la stânga, ca `level` sau `racecar`.

Folosește **doi pointeri**. `stanga` pornește de la primul caracter, iar `dreapta` de la ultimul. Compară caracterele spre care arată. Dacă sunt egale, mută `stanga` un pas la dreapta și `dreapta` un pas la stânga. Oprește-te când pointerii se întâlnesc. Dacă două caractere sunt diferite, cuvântul nu este palindrom.

În C, un pointer la caracter (`char *`) poate parcurge un string: `*stanga` este caracterul spre care arată, iar `stanga++` îl mută la următorul.

### Date de intrare

- Linia 1: un cuvânt de 1 până la 10^5 litere mici (fără spații).

### Rezultat

- `true` dacă cuvântul este palindrom, `false` dacă nu este.

### Exemple

```
Intrare:
level
Ieșire:
true
```

```
Intrare:
hello
Ieșire:
false
```

```
Intrare:
abba
Ieșire:
true
```

Un cuvânt cu un număr par de litere nu are literă de mijloc: pointerii trec unul pe lângă altul între cei doi `b`.

```
Intrare:
x
Ieșire:
true
```

O singură literă este un palindrom.

Folosește câte un pointer `char *` pentru fiecare capăt și `*` ca să citești caracterul spre care arată.
