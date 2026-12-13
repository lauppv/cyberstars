Pentru Linux, să redenumești un fișier și să-l muți sunt același lucru: fișierul
primește o cale nouă. **mv** (move) le face pe amândouă și cu el fișierele primesc nume
ordonate în locuri ordonate.

Redenumești un fișier în același folder:

```bash
mv draft.txt final.txt
```

Îl muți într-un folder, cu numele lui:

```bash
mv final.txt reports/
```

Muți și redenumești dintr-o mișcare:

```bash
mv reports/final.txt archive/report-2026.txt
```

Spre deosebire de `cp`, `mv` mută foldere fără nicio opțiune, cu tot ce au în ele:

```bash
mv photos old-photos
```

Ca `cp`, scrie peste un fișier cu același nume fără să întrebe; `-i` întreabă înainte,
iar `-n` (no clobber) nu scrie niciodată peste nimic.

După `mv`, numele vechi a dispărut: există tot un singur fișier, sub numele nou.

---

## Misiune: Nume care nu bat la ochi

Oricine îți listează folderul ar observa nume ca `lantern-part1.txt` sau `finance`. În
`.cache-sync/proof`, dă-le nume care arată ca memoria cache a unui program:

| Acum                | Devine           |
| ------------------- | ---------------- |
| `lantern-part1.txt` | `cache-0001.tmp` |
| `lantern-part2.txt` | `cache-0002.tmp` |
| folderul `finance`  | folderul `blobs` |

**Rezultat așteptat**

`.cache-sync/proof` conține `cache-0001.tmp`, `cache-0002.tmp` și folderul `blobs`, cu
același conținut ca înainte, iar numele vechi au dispărut.
