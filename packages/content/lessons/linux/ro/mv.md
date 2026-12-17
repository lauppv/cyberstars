Pentru Linux, să redenumești un fișier și să-l muți sunt același lucru: fișierul
primește o cale nouă. **mv** (move) le face pe amândouă și cu el fișierele primesc nume
ordonate în locuri ordonate.

Redenumești un fișier în același folder. Încearcă în folderul de exercițiu de mai jos,
apoi scrie `ls` ca să vezi ce s-a schimbat:

```playground
rename
```

```bash
mv draft.txt final.txt
```

`mv` nu afișează nimic când merge, așa că vezi schimbarea cu `ls`:

```text
archive
final.txt
reports
```

`draft.txt` a dispărut și `final.txt` i-a luat locul: același fișier, cu un nume nou.

Îl muți într-un folder, cu numele lui. Folderul ăsta de exercițiu începe de unde s-a
oprit cel de dinainte, cu `final.txt`:

```playground
into-folder
```

```bash
mv final.txt reports/
```

Acum `ls` nu mai arată `final.txt`, dar `ls reports` îl arată:

```text
final.txt
```

Muți și redenumești dintr-o mișcare:

```playground
move-rename
```

```bash
mv reports/final.txt archive/report-2026.txt
```

`ls reports` nu mai afișează nimic: folderul e gol. `ls archive` arată fișierul sub
numele lui nou:

```text
report-2026.txt
```

`cat archive/report-2026.txt` îți arată că textul dinăuntru a rămas același.

Spre deosebire de `cp`, `mv` mută foldere fără nicio opțiune, cu tot ce au în ele:

```playground
folder
```

```bash
mv photos old-photos
```

`ls` arată `old-photos` în locul lui `photos`, iar `ls old-photos` arată aceleași două
poze:

```text
beach.jpg
mountains.jpg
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
