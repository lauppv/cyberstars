`tar` pune fișierele la un loc, dar nu le face mai mici. **gzip** le face: textul scade
adesea la o zecime din mărimea lui.

În folderul de exercițiu de mai jos, `big.log` are 400 de linii, 10.400 de bytes; `ls -l`
îl arată. Apoi:

```playground
compress
```

```bash
gzip big.log
```

`ls -l` arată doar `big.log.gz`, de 258 de bytes: aceleași linii se repetă, așa că se
împachetează foarte mic. `zcat big.log.gz | head -n 2` îi citește primele linii, iar
`gunzip big.log.gz` aduce înapoi `big.log`.

`big.log` e **înlocuit** de `big.log.gz`. `gunzip big.log.gz` (sau `gzip -d`) îl aduce
înapoi. `-k` păstrează originalul lângă cel comprimat.

Textul comprimat poate fi citit și fără să-l despachetezi, cu versiunile `z` ale uneltelor
obișnuite:

| Comandă                  | Ca                                                                           |
| ------------------------ | ---------------------------------------------------------------------------- |
| `zcat fișier.gz`         | `cat`                                                                        |
| `zless fișier.gz`        | `less`                                                                       |
| `zgrep cuvânt fișier.gz` | `grep`; la mai multe fișiere, fiecare potrivire vine cu numele fișierului ei |

`tar` și `gzip` sunt folosite împreună atât de des încât `tar` le poate face pe amândouă:
`z` comprimă arhiva pe măsură ce o face și o despachetează din nou.

```playground
tar
```

```bash
tar -czf photos.tar.gz photos
tar -xzf photos.tar.gz
```

Rulează prima linie, apoi `ls`: `photos.tar.gz` e acolo. `tar -tzf photos.tar.gz` o
listează, cu un `z` pentru comprimare.

Un `.tar.gz` (sau `.tgz`) e felul obișnuit de a da cuiva un folder pe Linux.

---

## Misiune: Loguri vechi, dovezi mici

1. Logurile vechi ale aplicației din `halvenor/app/logs/archive` sunt comprimate. Fără să
   le despachetezi, arată fiecare linie din toate care pomenește un cont HX.
2. Comprimă `~/.cache-sync/out/proof.tar` cu `gzip`.

**Rezultat așteptat**

Liniile HX din logurile comprimate sunt pe ecran, fiecare cu fișierul ei, iar
`.cache-sync/out` conține `proof.tar.gz` în loc de `proof.tar`.
