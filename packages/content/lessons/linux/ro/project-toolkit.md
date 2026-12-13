Ultimul proiect cere o unealtă pe care ai folosi-o mai departe: una care îți spune dacă
dovezile sunt încă exact cum le-ai strâns. Adună scripturile cursului: argumente, `if`,
`$( )`, pipe-uri, `while read`, coduri de ieșire și sume de control.

O unealtă pe care se bazează alții răspunde în două feluri deodată: cu cuvinte pentru
oameni și cu un cod de ieșire pentru alte scripturi. `0` totul e în regulă, `1` ceva s-a
schimbat, `2` unealta nici n-a putut verifica.

---

## Misiune: Încă întregi?

Scrie `.cache-sync/tools/verify.sh`. Primind un folder care conține fișiere și un
`SHA256SUMS` al lor:

- dacă folderul nu are `SHA256SUMS`, afișează `No checksums in ` și folderul și se termină
  cu codul 2;
- dacă fiecare fișier trece verificarea, afișează `all N files intact` (N numărul de linii
  din `SHA256SUMS`) și se termină cu codul 0;
- altfel afișează `changed: nume` pentru fiecare fișier care nu trece, în ordinea din
  `SHA256SUMS`, și se termină cu codul 1.

Apoi rulează-l pe `~/.cache-sync/out`.

**Rezultat așteptat**

Scriptul răspunde cum spune lista pe orice folder, iar rularea lui pe `.cache-sync/out` a
afișat că fiecare fișier de acolo e întreg.
