Tatăl tău are în sfârșit un telefon nou, iar contactele i-au venit în două fișiere: unul de pe telefonul vechi și unul din contul online al telefonului nou. Jumătate dintre oameni sunt în ambele fișiere, cu același număr scris în feluri diferite, iar prietenul lui, Dan, pare să aibă două numere. Vrea o singură listă curată înainte să șteargă lista telefonului vechi.

**Cu ce pornești.** Două fișiere în `~/contacte`: `telefon-vechi.csv` și `telefon-nou.csv`. Fiecare rând e un contact: un nume, o virgulă, un număr de telefon.

**Ce faci.** Fiecare pas scrie un fișier, iar pasul următor îl citește:

| Fișierul       | Ce conține                                                              |
| -------------- | ----------------------------------------------------------------------- |
| `toate.csv`    | ambele liste, una după alta                                             |
| `la-fel.csv`   | aceleași rânduri, cu fiecare număr scris la fel                         |
| `unite.csv`    | fiecare rând o singură dată, sortate după nume                          |
| `final.csv`    | lista fără numărul vechi al omului care și l-a schimbat                 |
| `contacte.csv` | lista gata pentru telefonul nou, cu un prim rând care numește coloanele |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul    | Ce înseamnă                                                                           |
| ----------- | ------------------------------------------------------------------------------------- |
| fișier CSV  | un fișier text în care virgulele despart valorile de pe fiecare rând                  |
| câmp        | o valoare de pe un rând: aici numele e câmpul 1, iar numărul câmpul 2                 |
| duplicat    | un rând care apare de două ori                                                        |
| mobil       | un telefon căruia îi poți trimite mesaje. Aici numărul lui începe cu `07`             |
| telefon fix | un telefon de acasă sau de la birou, cu fir. Aici numărul lui începe cu `02` sau `03` |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când fișierul lui conține ce cere pasul. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Uită-te la ambele liste

Câte contacte are fiecare fișier? Uită-te la primele rânduri din amândouă.

Vei găsi același om în ambele fișiere, cu numărul scris în două feluri. `+40` e prefixul României și ține locul primului `0`. Așa că `+40722111222` și `07 22 11 12 22` sunt același număr.

## Totul într-un fișier

Pune ambele fișiere, unul după altul, în `toate.csv`.

## Un singur fel de a scrie un număr

Ca să găsești duplicatele, fiecare număr trebuie scris la fel: fără spații și cu `0` în loc de `+40`. Doar numerele se schimbă: spațiile din nume rămân. Salvează rezultatul ca `la-fel.csv` și verifică unul dintre oamenii care erau în ambele fișiere.

Un lucru nou: `awk` poate schimba un singur câmp și poate afișa rândul înapoi cu virgulele lui. `-F,` taie rândul la virgule, `-v OFS=,` le pune la loc, iar `gsub` schimbă text doar într-un câmp. De exemplu, asta scrie fiecare prim câmp cu majuscule, într-un fișier în care `:` desparte câmpurile:

```bash
awk -F: -v OFS=: '{$1 = toupper($1); print}' animale.txt
```

## Fiecare o singură dată

Ce rânduri sunt acum exact la fel? Salvează fiecare rând o singură dată, sortate după nume, în `unite.csv`.

## Două numere pentru un nume

Un nume poate fi tot de două ori, cu două numere diferite. Află care nume. Tatăl tău spune că omul acesta și-a schimbat numărul anul trecut, iar cel nou este `0799888777`.

Salvează `unite.csv` fără rândul cu numărul vechi în `final.csv`. Ai grijă ca ce scoți să nu se poată potrivi cu niciun alt rând.

## Numere care lipsesc

Există un contact fără niciun număr? Găsește-l. Numărul acela n-a plecat niciodată de pe telefonul vechi, iar tatăl tău îl va cere din nou. Așa că lasă contactul în listă, ca să-și amintească.

## Mobile și telefoane fixe

Câte mobile sunt în `final.csv`? Și care contacte sunt telefoane fixe, cele cărora nu le poate trimite mesaje?

## Gata de importat

Telefonul nou primește un fișier CSV al cărui prim rând numește coloanele. Fă `contacte.csv`: întâi rândul `nume,telefon`, apoi fiecare contact din `final.csv`.
