Având un string, află lungimea celei mai lungi **secvențe fără caractere care se repetă**.

O secvență este un grup de caractere aflate unul lângă altul în string. În `kaabxa`, `abx` este o secvență, dar `kabx` nu este, pentru că literele ei nu stau una lângă alta.

### Date de intrare

- O singură linie: stringul `s`, cu 1 <= lungimea lui `s` <= 10^5. Conține doar litere mici `a`-`z` și cifre `0`-`9`.

### Rezultat

Un singur număr întreg: lungimea celei mai lungi secvențe din `s` în care niciun caracter nu apare de două ori.

### Exemple

```
Intrare:
xyzxyzyy

Ieșire:
3
```

De exemplu `xyz`, cu lungimea 3.

```
Intrare:
qqqq

Ieșire:
1
```

Orice secvență mai lungă de un caracter repetă `q`, deci cea mai lungă secvență este `q`, iar răspunsul este 1.

```
Intrare:
kaabxa

Ieșire:
3
```

Cele mai lungi sunt `abx` și `bxa`, cu lungimea 3. Stringul `kabx` este mai lung, dar nu este o secvență.

```
Intrare:
abba

Ieșire:
2
```

Când vine al doilea `a`, primul `a` a ieșit deja din fereastra `ba`, așa că fereastra nu trebuie să se mute înapoi.
