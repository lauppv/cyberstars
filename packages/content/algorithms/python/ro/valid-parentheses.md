Având un șir de paranteze, verifică dacă este **valid**. Există trei tipuri de paranteze: `()`, `[]` și `{}`. Un șir este valid când:

- fiecare paranteză deschisă este închisă de o paranteză de același tip;
- parantezele sunt închise în ordinea corectă: paranteza deschisă ultima se închide prima;
- fiecare paranteză închisă are înaintea ei o paranteză deschisă.

### Date de intrare

O singură linie de 1 până la 10^5 caractere, fiecare fiind unul dintre `(`, `)`, `[`, `]`, `{`, `}`.

### Rezultat

Afișează `True` dacă șirul este valid, `False` altfel.

### Exemple

```
Intrare:  ()[]{}
Ieșire: True
```

```
Intrare:  ([)]
Ieșire: False
```

Fiecare tip are o paranteză deschisă și una închisă, dar `[` este deschisă ultima, iar `)` încearcă să închidă `(` înaintea ei.

```
Intrare:  {[]}
Ieșire: True
```

Parantezele pot sta în interiorul altor paranteze.

```
Intrare:  ((
Ieșire: False
```

O paranteză deschisă care nu este închisă niciodată face șirul invalid.
