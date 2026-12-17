Uneori nu știi textul pe care îl cauți, doar forma lui: „un cod din patru cifre”, „o
adresă care se termină în .ro”. O **expresie regulată** (regular expression) descrie acea
formă, iar `grep -E` o caută.

| Bucată     | Înseamnă                                                           |
| ---------- | ------------------------------------------------------------------ |
| `.`        | orice caracter, unul singur                                        |
| `[0-9]`    | o cifră; `[A-Z]` o literă mare; `[abc]` una dintre acestea         |
| `{4}`      | bucata dinaintea ei, de patru ori: `[0-9]{4}` înseamnă patru cifre |
| `+`        | bucata dinaintea ei, o dată sau de mai multe ori                   |
| `*`        | bucata dinaintea ei, de oricâte ori, chiar și deloc                |
| `^` și `$` | începutul și sfârșitul liniei                                      |
| `\.`       | un punct adevărat, nu „orice caracter”                             |

Încearcă în folderul de exercițiu de mai jos:

```playground
shape
```

```bash
grep -E '[0-9]{3}-[0-9]{4}' contacts.txt
```

```text
Office: 555-0142
Shop: 555-0199
```

Trei cifre, o liniuță, patru cifre: se potrivesc două linii. `Old code: 55-01` are prea
puține cifre, așa că rămâne pe dinafară. Scrie `cat contacts.txt` ca să vezi toate
liniile.

Pune mereu modelul între ghilimele simple, ca shell-ul să-i lase semnele lui `grep`. Și
ține minte că nu sunt wildcard-urile din numele de fișiere: aici `*` înseamnă „bucata
dinainte, de oricâte ori”, iar `.` înseamnă orice caracter.

`-o` afișează doar partea din linie care s-a potrivit, nu toată linia. Încearcă
`grep -oE '[0-9]{3}-[0-9]{4}' contacts.txt`: doar `555-0142` și `555-0199`.

---

## Misiune: În formă de cheie

`dump.txt` e o copie a tabelului sistemului de plăți, 800 de rânduri. Cheile adevărate
de transfer arată așa: `HXK-`, patru cifre, o liniuță, patru litere mari, o liniuță și
patru cifre. Fișierul are și chei vechi, scurte, și chei de test care nu au această formă.

Arată fiecare rând care conține o cheie adevărată de transfer și niciun alt rând.

**Rezultat așteptat**

Pe ecran sunt exact rândurile care conțin o cheie de forma completă, în ordinea din
fișier.
