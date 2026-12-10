Având o listă de cuvinte și un număr `k`, afișează **cele `k` cuvinte care apar cel mai des**.

Afișează întâi cuvântul cel mai frecvent. Când două cuvinte apar de același număr de ori, primul vine cel care este primul în ordine alfabetică.

### Date de intrare

- Linia 1: cuvintele, separate prin câte un spațiu. Sunt între 1 și 10^4 cuvinte, fiecare format din 1 până la 20 de litere mici `a`-`z`.
- Linia 2: un număr întreg `k`, cu 1 <= k <= numărul de cuvinte diferite.

### Rezultat

`k` linii, câte un cuvânt pe fiecare: cele `k` cuvinte cele mai frecvente, de la cel mai frecvent la cel mai puțin frecvent, iar cele cu același număr de apariții în ordine alfabetică.

### Exemple

```
Intrare:
sun rain sun wind rain sun snow rain sun
3

Ieșire:
sun
rain
snow
```

`sun` apare de 4 ori și `rain` de 3 ori. `snow` și `wind` apar amândouă o dată, iar `snow` este primul în ordine alfabetică.

```
Intrare:
red blue green blue red
2

Ieșire:
blue
red
```

`blue` și `red` apar amândouă de două ori. `blue` este primul în ordine alfabetică, deci vine primul.

```
Intrare:
cat dog bird
3

Ieșire:
bird
cat
dog
```

Fiecare cuvânt apare o dată, deci toate trei vin în ordine alfabetică.
