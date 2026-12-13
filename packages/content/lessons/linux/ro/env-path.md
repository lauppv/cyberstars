Unele variabile sunt setate înainte să scrii ceva, iar orice program pe care îl pornești le
poate citi: **mediul** (environment). Câteva pe care le vei întâlni des:

| Variabilă | Ține                                     |
| --------- | ---------------------------------------- |
| `HOME`    | folderul tău                             |
| `PWD`     | folderul în care ești                    |
| `SHELL`   | calea shell-ului tău                     |
| `PATH`    | folderele în care sunt căutate comenzile |

`env` le listează pe toate; `echo "$HOME"` afișează una. `export NUME=valoare` face dintr-o
variabilă a ta o parte a mediului, ca programele pe care le pornești s-o vadă și ele.

**PATH** e motivul pentru care `ls` merge fără calea lui completă: e o listă de foldere
despărțite de `:`, iar shell-ul caută prin ele, în ordine, un program cu numele scris de
tine.

```bash
echo "$PATH"
```

```text
/usr/local/bin:/usr/bin:/bin
```

Ca să-ți rulezi scripturile după nume, adaugă folderul lor la listă, păstrând ce e acolo:

```bash
export PATH="$PATH:$HOME/bin"
```

Schimbarea ține până se închide terminalul. Scrisă în `~/.bashrc`, e făcută din nou în
fiecare terminal nou.

---

## Misiune: Unelte după nume

Scripturile tale stau în `~/.cache-sync/tools`, iar `look.sh` de acolo e gata de rulat.
Adaugă acel folder la `PATH`, păstrând tot ce e deja în el. Apoi, în folderul de loguri al
Halvenor, rulează `look.sh` doar după nume.

**Rezultat așteptat**

`look.sh`, scris singur, fără cale, a rulat în folderul de loguri și a afișat lista lui și
finalul logului de acces.
