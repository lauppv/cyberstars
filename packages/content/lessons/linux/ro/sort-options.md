`sort` simplu compară text, caracter cu caracter, ceea ce merge prost cu numerele: `100`
vine înaintea lui `9`, pentru că `1` vine înaintea lui `9`. Și compară linii întregi,
când pe tine te interesează adesea o singură coloană.

| Opțiune  | Face                                                                |
| -------- | ------------------------------------------------------------------- |
| `-n`     | compară numerele ca numere: `9` înaintea lui `100`                  |
| `-k 3`   | sortează după a treia coloană (coloanele sunt despărțite de spații) |
| `-t ','` | coloanele sunt despărțite de virgule, ca într-un CSV                |
| `-u`     | păstrează doar câte una din fiecare linie                           |
| `-h`     | înțelege mărimi ca `4K`, `2M`, `1G`                                 |

Se combină: `sort -t ',' -k 2 -n` sortează un CSV după a doua coloană, ca numere.

Încearcă în folderul de exercițiu de mai jos:

```playground
numbers
```

```bash
sort -k 2 -n scores.txt
```

```text
Ana 9
Dan 41
Ion 100
```

Acum lasă deoparte `-n`, `sort -k 2 scores.txt`: `Ion 100` vine primul, pentru că,
ca text, `1` vine înaintea lui `4` și `9`.

Cu `-r`, cel mai mare număr vine primul.

---

## Misiune: Cele mai mari mutări

`payouts.txt` conține 60 de plăți în conturi HX: contul, clientul de la care a venit și
suma, despărțite de spații. Salvează **cele mai mari cinci** plăți, cea mai mare prima,
în `~/.cache-sync/proof/biggest.txt`.

**Rezultat așteptat**

`.cache-sync/proof/biggest.txt` conține cele cinci plăți cu cele mai mari sume, de la cea
mai mare în jos.
