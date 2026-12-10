Creează o clasă **NumaratorCuvinte** care numără de câte ori apare fiecare cuvânt într-un text. Clasa trebuie să aibă:

- `adaugaLinie(String linie)`: numără cuvintele dintr-o linie de text
- `primele(int k)`: returnează cele k cuvinte care apar cel mai des

Literele mari și mici contează ca aceeași literă, deci `The` și `the` sunt același cuvânt.

Citește N linii de text și afișează cele mai frecvente K cuvinte.

### Date de intrare

- Linia 1: două numere întregi N și K separate printr-un spațiu (1 <= N <= 1000, 1 <= K <= 100)
- Următoarele N linii: textul. Fiecare linie are între 0 și 200 de caractere
- Un cuvânt este format din litere englezești (de la `a` la `z`, de la `A` la `Z`). Între două cuvinte sunt unul sau mai multe spații. O linie poate și să înceapă sau să se termine cu spații, sau poate fi goală
- Textul are cel puțin un cuvânt

### Rezultat

- Cele mai frecvente K cuvinte, câte unul pe linie, ca `cuvant numar`, cu cuvântul scris cu litere mici
- Un cuvânt care apare mai des vine primul. Cuvintele care apar de același număr de ori vin în ordine alfabetică
- Dacă textul are mai puțin de K cuvinte diferite, afișează-le pe toate

### Exemple

```
Intrare:
3 3
the dog and the cat
The Dog
a cat

Ieșire:
the 3
cat 2
dog 2
```

`cat` și `dog` apar amândouă de 2 ori, așa că vin în ordine alfabetică: `cat` înainte de `dog`.

```
Intrare:
2 5
Hello   world
hello

Ieșire:
hello 2
world 1
```

Textul are doar 2 cuvinte diferite, deci rezultatul are doar 2 linii.

```
Intrare:
2 2

  Zebra apple

Ieșire:
apple 1
zebra 1
```

Liniile goale și spațiile în plus nu conțin cuvinte.

```
Intrare:
1 1
b a b a c

Ieșire:
a 2
```
