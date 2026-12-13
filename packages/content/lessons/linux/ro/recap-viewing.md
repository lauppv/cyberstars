Cinci moduri de a citi un fișier, fiecare pentru cazul lui:

| Comandă          | Când                                               |
| ---------------- | -------------------------------------------------- |
| `cat file`       | un fișier scurt, sau mai multe legate într-un text |
| `cat -n file`    | când contează numărul liniei                       |
| `head -n N file` | ce este un fișier: primele lui linii               |
| `tail -n N file` | ce s-a întâmplat ultima dată: ultimele lui linii   |
| `wc -l file`     | câte linii, deci câte lucruri                      |
| `less file`      | un fișier lung, citit câte un ecran pe rând        |

---

## Misiune: Prima dovadă

Lângă notițe există un folder `finance` pe care Owen Pryce, directorul financiar, îl
ține pentru el. Trei dintre fișierele lui formează prima ta dovadă:

1. Tabelul conturilor HX: numele coloanelor lui și conturile din el.
2. Logul banilor mutați: cele mai noi cinci mutări.
3. Lista tuturor mutărilor făcute anul acesta, câte una pe linie: câte sunt.

**Rezultat așteptat**

Pe ecran sunt trei răspunsuri, fiecare din fișierul lui: numele coloanelor tabelului HX
cu cele trei conturi, cele mai noi cinci mutări și numărul mutărilor de anul acesta, cu
numele listei.
