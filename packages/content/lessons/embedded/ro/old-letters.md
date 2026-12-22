```message
Omar: Am trimis FFFFFF, iar Dusty a făcut șase pași, până la stâncă. Foarte bine. Apoi am trimis BB, ca să dea înapoi. Dusty a spus „Route: BBFFFF”, a făcut doi pași înapoi și apoi patru pași înainte, direct în stâncă. Eu n-am trimis niciodată acei patru F!
```

Nu i-a trimis nimeni. Dar uită-te la cele două trasee, unul sub altul:

```text
F F F F F F
B B F F F F
```

Vezi? Primele două litere sunt noi. Ultimele patru sunt vechi. `BB` a fost scris peste `FF`,
iar `FFFF` era încă acolo de data trecută.

### Un array nu face curat după el

Când scrii un traseu nou în array, cipul schimbă doar cutiile în care scrii. Toate celelalte
păstrează ce aveau. E ca o tablă pe care cineva a scris ieri un cuvânt lung, iar azi tu
scrii unul scurt în același loc, fără s-o ștergi întâi.

E asta o problemă? Deloc, cât timp toată lumea știe **unde se termină traseul nou**.

### Cine spune unde se termină?

`Serial.print` nu numără literele, și nici bucla care face pașii. Amândouă iau o cutie după
alta și se opresc când găsesc un anumit semn. Ai aflat care e în lecția trecută. În
programul acesta, semnul e găsit, dar nu acolo unde ar trebui să fie. El vine chiar de la
început: un array global e plin cu zerouri înainte să scrie cineva în el.

De aceea primul traseu e mereu corect și de aceea greșeala se ascunde atât de bine. Dacă
testezi cu un singur traseu, totul e bine. Dacă testezi cu un traseu scurt și apoi cu unul
mai lung, tot bine. Doar unul lung **și apoi** unul scurt o arată. Pe Marte, asta înseamnă o
stâncă.

Ține minte asta pentru testele tale. Nu încerca un singur lucru. Încearcă un lucru **după**
altul.

---

## Misiune: Doar pașii noi

Iată programul din lecția trecută. Ar trebui să repete fiecare traseu exact cum a venit și
să-l parcurgă doar pe acela. Găsește ce lipsește și adaugă. Ajunge un singur rând.

**Rezultat așteptat**

`BB` îl duce pe Dusty doi pași înapoi, orice ar fi venit înainte, iar el rămâne departe de
stâncă.

```found-in
Datele vechi care ies la suprafață au făcut multe necazuri.
- phone: Telefoanele vechi arătau bucăți dintr-un mesaj anterior la sfârșitul unuia scurt.
- train: Dacă panoul unei gări nu e șters, un nume scurt primește sfârșitul unuia lung.
```
