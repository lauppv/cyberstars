Un fișier CSV, un log, lista utilizatorilor sistemului: multe fișiere sunt coloane
despărțite de un caracter. **cut** păstrează doar coloanele pe care le ceri.

`-d` spune ce desparte coloanele (delimitatorul), `-f` pe care le păstrezi (câmpurile):

Încearcă în folderul de exercițiu de mai jos:

```playground
columns
```

```bash
cut -d ',' -f 2 people.csv
```

```text
name
Ana Pop
Dan Ilie
```

A doua coloană a fiecărei linii, inclusiv titlul ei. Încearcă
`cut -d ',' -f 1,3 people.csv`: `id,city`, apoi fiecare id cu orașul lui.

| Scris    | Păstrează                                                 |
| -------- | --------------------------------------------------------- |
| `-f 2`   | a doua coloană                                            |
| `-f 1,3` | prima și a treia                                          |
| `-f 2-4` | de la a doua la a patra                                   |
| `-c 1-5` | primele cinci caractere de pe fiecare linie, fără coloane |

Fără `-d`, `cut` desparte după Tab. Și desparte după **un singur** caracter: două spații
la rând fac o coloană goală între ele, așa că pentru text aliniat cu multe spații `awk`
(peste două lecții) e unealta mai bună.

Linux își ține utilizatorii în `/etc/passwd`, câte unul pe linie, coloanele despărțite de
`:`. Prima coloană e numele utilizatorului.

---

## Misiune: Cine locuiește aici, cine a fost păgubit

Două liste:

1. Arată pe ecran numele fiecărui utilizator de pe acest server, din `/etc/passwd`, câte
   unul pe linie.
2. `data/exports/victims.csv` listează clienții care au pierdut bani. Jurnalistul are
   nevoie doar de numele și emailurile lor. Salvează acele două coloane, cu tot cu linia
   de titlu, în `~/.cache-sync/proof/contacts.csv`.

**Rezultat așteptat**

Numele utilizatorilor serverului sunt pe ecran, câte unul pe linie, iar
`.cache-sync/proof/contacts.csv` conține coloanele `name,email` din lista victimelor.
