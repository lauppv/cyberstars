Unde merge rezultatul, într-un singur tabel:

| Scris              | Face                                             |
| ------------------ | ------------------------------------------------ |
| `cmd > fișier`     | rezultatul într-un fișier, golit întâi           |
| `cmd >> fișier`    | rezultatul adăugat la sfârșitul unui fișier      |
| `cmd < fișier`     | fișierul ca intrare a comenzii                   |
| `cmd1 \| cmd2`     | rezultatul primei ca intrare a celei de-a doua   |
| `cmd 2> fișier`    | erorile într-un fișier; `2> /dev/null` le aruncă |
| `... \| xargs cmd` | liniile ca argumente ale unei comenzi            |

Un raport înseamnă multe comenzi mici care adaugă la un fișier: `>` pentru prima linie,
`>>` pentru fiecare linie de după.

---

## Misiune: Raportul

Construiește raportul pe noiembrie în `~/.cache-sync/proof/report.txt`, așezat exact așa:

```text
HX REPORT, NOVEMBER
moves: (câte transferuri din noiembrie au mers într-un cont HX)
(fiecare transfer din noiembrie în HX-9035, în ordinea timpului)
-- end --
```

Prima și ultima linie le scrii tu. Numărul și transferurile vin din registru, niciodată
scrise de mână.

**Rezultat așteptat**

`.cache-sync/proof/report.txt` are titlul, numărul mutărilor HX, transferurile HX-9035 în
ordinea timpului și linia de final.
