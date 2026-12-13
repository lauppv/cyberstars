Grija pentru o mașină, într-un singur tabel:

| Comandă                                      | Face                                                |
| -------------------------------------------- | --------------------------------------------------- |
| `ps aux`, `pgrep -af nume`                   | ce rulează, cu liniile de comandă complete          |
| `top -b -n 1 -o %MEM`, `ps aux --sort=-%mem` | cine folosește cel mai mult                         |
| `kill PID`, `kill -9 PID`                    | cere unui proces să se oprească, îl încheie imediat |
| `df -h`, `du -sh *`                          | spațiul liber, ce îl ocupă                          |
| `date +%F`, `history`                        | când și ce ai făcut                                 |

O notă de sănătate le pune una lângă alta, ca următorul om să vadă mașina cum ai văzut-o
tu.

---

## Misiune: Nota de sănătate

Scrie `~/.cache-sync/notes/health.txt` din trei părți, fiecare dintr-o comandă:

1. Prima ei linie: data de azi ca `YYYY-MM-DD`.
2. Apoi linia fiecărui proces Halvenor, cu PID-ul și linia de comandă completă (liniile
   lor de comandă conțin toate `halvenor`).
3. La final, linia pe care o afișează `df -h` pentru discul folderului tău, fără numele
   coloanelor.

**Rezultat așteptat**

`health.txt` începe cu data de azi, listează fiecare proces Halvenor cu linia lui de
comandă și se termină cu linia `df -h` a discului folderului tău.
