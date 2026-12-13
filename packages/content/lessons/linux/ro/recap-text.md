Uneltele de text, într-un singur tabel:

| Comandă                                             | Face                                                      |
| --------------------------------------------------- | --------------------------------------------------------- |
| `sort`, `-n -r -k -t -u`                            | pune liniile în ordine: ca numere, invers, după o coloană |
| `uniq -c`                                           | numără repetările care stau împreună: după `sort`         |
| `cut -d , -f 2`                                     | scoate coloane despărțite de un caracter                  |
| `tr`, `base64 -d`                                   | schimbă caractere, decodează                              |
| `sed 's/vechi/nou/g'`                               | înlocuiește text pe fiecare linie                         |
| `awk '{print $2}'`, `awk '{s += $3} END {print s}'` | lucrează cu coloane, le adună                             |
| `diff a b`                                          | liniile care diferă între două fișiere                    |

Cele mai multe răspunsuri vin din trei-patru dintre ele, unite prin pipe-uri.

---

## Misiune: Taxa ascunsă

Halvenor mai ia și o taxă de „card service” cu care nu a fost nimeni de acord. `fees.csv`
listează fiecare taxă: data, clientul, numele taxei și suma ei, despărțite de virgule,
fără linie de titlu. Două răspunsuri, fiecare din fișier:

1. Totalul tuturor taxelor, un număr singur.
2. Cei trei clienți taxați cel mai des: fiecare cu câte taxe, cei mai mulți primii.

**Rezultat așteptat**

Ecranul arată totalul taxelor și pe cei trei clienți taxați cel mai des, fiecare cu
numărul lui, cei mai mulți primii.
