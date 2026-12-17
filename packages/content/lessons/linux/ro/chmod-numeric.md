Adminii scriu rar litere. Scriu trei cifre, câte una pentru fiecare grupă: utilizatorul,
grupul, ceilalți. Fiecare cifră își adună drepturile:

| Drept       | Valoare |
| ----------- | ------- |
| `r` citire  | 4       |
| `w` scriere | 2       |
| `x` rulare  | 1       |

Așa că `7` înseamnă `rwx` (4+2+1), `6` înseamnă `rw-` (4+2), `5` înseamnă `r-x` (4+1), `4`
înseamnă `r--`, iar `0` nimic.

| Număr | Litere      | Folosit pentru                                                      |
| ----- | ----------- | ------------------------------------------------------------------- |
| `755` | `rwxr-xr-x` | un script sau folder pe care îl pot folosi toți, doar tu îl schimbi |
| `644` | `rw-r--r--` | un fișier pe care îl poate citi oricine                             |
| `700` | `rwx------` | un folder sau script privat                                         |
| `600` | `rw-------` | un fișier privat: parole, chei                                      |

În folderul de exercițiu de mai jos, `ls -l secrets.txt` arată `-rw-r--r--`: oricine îl
poate citi. Apoi:

```playground
number
```

```bash
chmod 600 secrets.txt
```

`ls -l secrets.txt` arată acum `-rw-------`, iar `stat -c %a secrets.txt` afișează `600`.
Înainte de schimbare afișa `644`.

Spre deosebire de `u+x`, un număr pune **toate** drepturile deodată: ce era înainte e
înlocuit.

`stat -c %a fișier` afișează drepturile unui fișier ca număr.

---

## Misiune: Închide-ți ascunzătoarea

Deocamdată `.cache-sync` e deschis pentru orice cont de pe server. Încuie-l cu numere:

- folderul `.cache-sync`: totul pentru tine, nimic pentru altcineva;
- fișierele de dovezi `hx-moves.txt` și `report.txt`: tu le citești și le schimbi, nimeni
  altcineva nimic;
- scriptul tău `tools/collect.sh`: tu îl citești, îl schimbi și îl rulezi, nimeni
  altcineva nimic.

**Rezultat așteptat**

`.cache-sync` e `700`, cele două fișiere de dovezi sunt `600`, iar `collect.sh` e `700`,
toate puse cu numere.
