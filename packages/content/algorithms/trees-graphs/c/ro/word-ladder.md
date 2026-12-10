O **scară de cuvinte** merge de la un cuvânt la altul schimbând câte o literă. Fiecare pas schimbă exact o literă, lasă celelalte litere pe locurile lor și trebuie să ajungă pe un cuvânt dintr-o listă. Citește un cuvânt de început `inceput`, un cuvânt de sfârșit `sfarsit` și lista, apoi afișează câte cuvinte are cea mai scurtă scară de la `inceput` la `sfarsit`, numărând și `inceput`, și `sfarsit`. Afișează `-1` dacă nu există nicio scară.

`inceput` nu trebuie să fie în listă, dar fiecare alt cuvânt al scării trebuie să fie, inclusiv `sfarsit`.

### Cuvintele ca graf

Gândește-te la fiecare cuvânt ca la un nod, cu o muchie între două cuvinte care diferă prin exact o literă. O scară e un drum de la `inceput` la `sfarsit`, iar lungimea ei numără cuvintele de pe drum, nu pașii. Aceasta e cea mai scurtă scară din primul exemplu de mai jos:

```
cold --- cord --- card --- ward --- warm
```

Partea ascunsă a programului citește deja datele în variabilele globale `inceput`, `sfarsit`, `n` și `cuvinte`, unde `cuvinte[i]` e cuvântul `i` din listă, apoi afișează ce întoarce `lungime_scara`. Tu scrii `lungime_scara`.

### Date de intrare

- Linia 1: `inceput` și `sfarsit`, două cuvinte diferite.
- Linia 2: `n`, numărul de cuvinte din listă, între 1 și 500.
- Următoarele `n` linii: cuvintele din listă, toate diferite.

Toate cuvintele, inclusiv `inceput` și `sfarsit`, au aceeași lungime, între 1 și 10, și folosesc doar literele mici de la `a` la `z`.

### Rezultat

Numărul de cuvinte din cea mai scurtă scară, sau `-1`.

### Exemple

```
Intrare:
cold warm
8
cord
lord
lard
card
ward
warm
word
worm

Ieșire:
5
```

`cold`, `cord`, `card`, `ward`, `warm` e una dintre cele mai scurte scări. Există și scări mai lungi, ca `cold`, `cord`, `lord`, `lard`, `ward`, `warm`, dar ele nu contează.

```
Intrare:
cold warm
4
cord
card
ward
word

Ieșire:
-1
```

`ward` e la o literă distanță de `warm`, dar `warm` nu e în listă, așa că niciun pas nu poate ajunge pe el.

```
Intrare:
a c
3
a
b
c

Ieșire:
2
```

Un singur pas îl schimbă pe `a` direct în `c`.
