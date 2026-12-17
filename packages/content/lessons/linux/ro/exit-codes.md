Orice comandă se termină cu un număr, **codul ei de ieșire** (exit status): `0` când a
mers, orice altceva când nu. `$?` îl ține pe ultimul:

Încearcă în folderul de exercițiu de mai jos:

```playground
status
```

```bash
grep -q apple fruits.txt
echo $?
```

```text
0
```

`fruits.txt` conține `apple`, deci `0`. Încearcă `grep -q mango fruits.txt` și `echo $?`: `1`.

`grep -q` nu afișează nimic și răspunde doar cu codul lui: `0` găsit, `1` negăsit.

Două semne leagă comenzile după acel răspuns:

| Scris      | Rulează a doua comandă |
| ---------- | ---------------------- |
| `a && b`   | doar dacă `a` a mers   |
| `a \|\| b` | doar dacă `a` a eșuat  |

Împreună dau un da sau nu rapid:

```playground
yes-no
```

```bash
grep -q apple fruits.txt && echo "yes" || echo "no"
```

```text
yes
```

Schimbă `apple` în `mango`, iar aceeași linie afișează `no`.

`mkdir backup && cp notes.txt backup/` copiază doar dacă folderul a fost făcut, de aceea
scripturile sunt pline de `&&`.

---

## Misiune: Da sau nu

Cazul are nevoie de două răspunsuri rapide, fiecare de la o linie care afișează `FOUND`
sau `CLEAN` și nimic altceva:

1. Pomenește `halvenor/data/ledger/transfers.log` contul `HX-9035`?
2. Îl pomenește `halvenor/data/ledger/payroll.log`?

**Rezultat așteptat**

Ecranul arată `FOUND` pentru registrul de transferuri și `CLEAN` pentru logul de salarii,
fiecare afișat de o linie făcută cu `grep -q`, `&&` și `||`.
