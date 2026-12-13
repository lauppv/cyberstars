`cut` desparte după un singur caracter. Textul adevărat e des aliniat cu multe spații sau
îi trebuie coloanele într-o ordine nouă. **awk** citește fiecare linie, o desparte în
coloane după orice șir de spații și face cu ele ce îi spui.

Coloanele sunt `$1`, `$2`, `$3`...; `$0` e toată linia, `NF` numărul de coloane.

```bash
awk '{print $2, $1}' names.txt
```

```text
Pop Ana
Ilie Dan
```

Programul stă între ghilimele simple, ca shell-ul să lase `$`-ul în pace. Între `{ }` e
ce se întâmplă pe fiecare linie; virgula din `print` pune un spațiu între coloane.

O condiție în fața lui `{ }` alege întâi liniile:

```bash
awk '$3 > 100 {print $1}' scores.txt
```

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
