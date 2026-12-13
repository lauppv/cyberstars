`tar` pune fișierele la un loc, dar nu le face mai mici. **gzip** le face: textul scade
adesea la o zecime din mărimea lui.

```bash
gzip big.log
```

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

```bash
tar -czf photos.tar.gz photos
tar -xzf photos.tar.gz
```

Un `.tar.gz` (sau `.tgz`) e felul obișnuit de a da cuiva un folder pe Linux.

---

## Misiune: Loguri vechi, dovezi mici

1. Logurile vechi ale aplicației din `halvenor/app/logs/archive` sunt comprimate. Fără să
   le despachetezi, arată fiecare linie din toate care pomenește un cont HX.
2. Comprimă `~/.cache-sync/out/proof.tar` cu `gzip`.

**Rezultat așteptat**

Liniile HX din logurile comprimate sunt pe ecran, fiecare cu fișierul ei, iar
`.cache-sync/out` conține `proof.tar.gz` în loc de `proof.tar`.
