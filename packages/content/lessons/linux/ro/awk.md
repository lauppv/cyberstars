`cut` desparte după un singur caracter. Textul adevărat e des aliniat cu multe spații sau
îi trebuie coloanele într-o ordine nouă. **awk** citește fiecare linie, o desparte în
coloane după orice șir de spații și face cu ele ce îi spui.

Coloanele sunt `$1`, `$2`, `$3`...; `$0` e toată linia, `NF` numărul de coloane.

Încearcă în folderul de exercițiu de mai jos:

```playground
columns
```

```bash
awk '{print $2, $1}' names.txt
```

```text
Pop Ana
Ilie Dan
```

`cat names.txt` arată cum își aliniază fișierul numele, cu alt număr de spații pe
fiecare linie; pe `awk` nu l-a deranjat.

Programul stă între ghilimele simple, ca shell-ul să lase `$`-ul în pace. Între `{ }` e
ce se întâmplă pe fiecare linie; virgula din `print` pune un spațiu între coloane.

O condiție în fața lui `{ }` alege întâi liniile:

```playground
condition
```

```bash
awk '$3 > 100 {print $1}' scores.txt
```

```text
Ana
Ion
```

`cat scores.txt` arată trei linii: Ana are 120, Dan 80 și Ion 150, așa că Dan rămâne
pe dinafară.

`-F` spune ce desparte coloanele, cum face `-d` la `cut`: `awk -F ',' '{print $2}'
people.csv`.

---

## Misiune: Cine pe cine a plătit

Liniile din `transfers.log` sunt: data, ora, clientul, `->`, contul, suma și `EUR`.
Salvează, pentru fiecare transfer într-un cont HX, două coloane, contul HX apoi clientul
de la care a venit, în `~/.cache-sync/proof/hx-pairs.txt`.

**Rezultat așteptat**

`.cache-sync/proof/hx-pairs.txt` are o linie pentru fiecare transfer HX, în ordinea din
registru: contul HX, un spațiu, clientul.
