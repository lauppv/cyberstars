Un script, bucată cu bucată:

| Bucată                            | Face                                    |
| --------------------------------- | --------------------------------------- |
| `#!/bin/bash`, `chmod +x`         | scriptul pornește după calea lui        |
| `nume=valoare`, `"$nume"`         | ține o valoare, o citește               |
| `$1`, `$#`, `"$@"`                | argumentele primite                     |
| `$(comandă)`                      | pune răspunsul unei comenzi în locul ei |
| `for f in dir/*.txt; do ... done` | aceiași pași pentru fiecare fișier      |
| `if [ -d "$1" ]; then ... fi`     | verifică înainte să acționeze           |
| `exit 1`                          | se oprește și spune că a eșuat          |

Testează o unealtă pe un folder pe care îl știi, apoi pe unul unde ar trebui să spună nu.

---

## Misiune: Colectorul

Să scrii același `cp` pe fiecare server e încet. Scrie `.cache-sync/tools/collect.sh`,
care strânge fișierele de configurare pentru tine:

- Primește un folder ca prim argument.
- Dacă nu e un folder, afișează `No such folder: ` și ce a primit și se termină cu codul 1.
- Altfel copiază fiecare fișier `.conf` din acel folder în `~/.cache-sync/proof/configs`
  (creând folderul dacă nu există) și afișează `took ` și numele fișierului pentru
  fiecare, în ordinea numelor: `took db.conf`.

Apoi rulează-l pe folderul de configurare al Halvenor.

**Rezultat așteptat**

Scriptul face ce spune lista pe orice folder, iar cele patru fișiere de configurare ale
Halvenor sunt în `.cache-sync/proof/configs`.
