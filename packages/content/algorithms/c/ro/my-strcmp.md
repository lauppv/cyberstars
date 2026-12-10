Scrie propria ta versiune de `strcmp`: o funcție `int strcmp_propriu(const char *a, const char *b)` care compară două cuvinte așa cum le ordonează un dicționar. Ea întoarce un număr negativ dacă `a` vine primul, `0` dacă cuvintele sunt egale și un număr pozitiv dacă `b` vine primul.

Parcurge ambele cuvinte în același timp, câte un caracter. La prima poziție unde caracterele sunt diferite, cuvântul cu caracterul mai mic vine primul (`'c' < 'd'`, deci `cat` vine înainte de `dog`). Dacă un cuvânt se termină (`'\0'`) și toate caracterele lui s-au potrivit, cuvântul mai scurt vine primul: `car` vine înainte de `cart`.

`main` citește cele două cuvinte, apelează `strcmp_propriu` și afișează semnul rezultatului.

### Date de intrare

- Linia 1: primul cuvânt, între 1 și 100 de litere mici.
- Linia 2: al doilea cuvânt, între 1 și 100 de litere mici.

### Rezultat

- `-1` dacă primul cuvânt vine primul, `0` dacă cuvintele sunt egale, `1` dacă al doilea cuvânt vine primul.

### Exemple

```
Intrare:
apple
banana
Ieșire:
-1
```

```
Intrare:
cart
car
Ieșire:
1
```

`car` se termină primul și toate literele lui se potrivesc, deci `car` vine primul, iar `cart` al doilea.

```
Intrare:
code
code
Ieșire:
0
```

Nu folosi `strcmp`, `strncmp` sau `memcmp`: ideea este să scrii comparația singur.
