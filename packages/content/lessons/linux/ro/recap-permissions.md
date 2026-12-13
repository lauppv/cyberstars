Permisiunile, într-un singur tabel:

| Comandă                         | Face                                                     |
| ------------------------------- | -------------------------------------------------------- |
| `ls -l`, `ls -ld dir`           | arată drepturile: felul, apoi utilizator, grup, ceilalți |
| `chmod u+rwx f`, `chmod go-r f` | adaugă sau ia drepturi cu litere                         |
| `chmod 700 dir`, `chmod 600 f`  | pune toate drepturile deodată cu numere                  |
| `whoami`, `id`                  | ce cont ești, din ce grupuri face parte                  |

`r` = 4, `w` = 2, `x` = 1. Un folder are nevoie de `x` ca să intri și de `r` ca să-l
listezi. Proprietarul poate mereu să pună drepturile înapoi.

---

## Misiune: Intri și ieși nevăzut

Ultima cameră încuiată e `halvenor/legal`, iar fișierul din ea e și el încuiat. Amândouă
aparțin contului tău, ca la `hr`. Scoate fișierul fără să lași urme:

1. Deschide folderul și fișierul doar pentru tine.
2. Copiază fișierul în `~/.cache-sync/proof/corvel-contract.txt` și fă copia citibilă și
   modificabilă doar de tine (`600`).
3. Pune încuietorile la loc: folderul și fișierul din el rămân fără **niciun** drept pentru
   nimeni, cum le-ai găsit.

**Rezultat așteptat**

`.cache-sync/proof/corvel-contract.txt` conține contractul și e `600`, iar `halvenor/legal`
și fișierul lui nu au niciun drept, ca înainte.
