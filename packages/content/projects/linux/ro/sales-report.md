Colțul Verde vinde plante de apartament online și le trimite în toată țara. Site-ul magazinului salvează fiecare comandă a lunii într-un fișier CSV. La sfârșitul lui octombrie, proprietara, Sara, vrea răspunsuri: câți bani au intrat, ce plante se vând și ce orașe comandă cel mai mult. Serverul magazinului nu are niciun program de tabele, doar un terminal. E de ajuns.

**Cu ce pornești.** `~/magazin/comenzi.csv`, comenzile din octombrie. Primul rând numește coloanele. Fiecare alt rând e o comandă, cu virgule între câmpurile ei. `pret` e prețul unei plante, în lei, iar `cant` e câte au fost cumpărate.

**Ce faci.**

| Fișierul         | Ce conține                                   |
| ---------------- | -------------------------------------------- |
| `date.csv`       | comenzile, fără primul rând                  |
| `curat.csv`      | comenzile, cu o greșeală de tastare reparată |
| `pe-orase.txt`   | câți bani a adus fiecare oraș                |
| `pe-produse.txt` | câte bucăți s-au vândut din fiecare plantă   |
| `raport.txt`     | cifrele lunii, în cinci rânduri              |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul       | Ce înseamnă                                                          |
| -------------- | -------------------------------------------------------------------- |
| fișier CSV     | un fișier text în care virgulele despart valorile de pe fiecare rând |
| antet          | primul rând al unui fișier CSV, cu numele coloanelor                 |
| câmp           | o valoare de pe un rând, ca orașul sau prețul                        |
| încasări       | toți banii care au intrat                                            |
| cel mai vândut | produsul vândut cel mai mult                                         |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când ai cifrele lui sau când fișierul lui conține ce cere pasul. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Uită-te la fișier

Pornești din `~/magazin`. Uită-te la primele rânduri din `comenzi.csv`. Câte comenzi a avut octombrie?

## Doar comenzile

Antetul ar încurca fiecare numărătoare. Salvează fiecare rând în afară de primul în `date.csv`.

Un lucru nou: `tail` poate afișa un fișier de la un anumit rând până la sfârșit, în loc să numere rândurile de la sfârșit. `tail --help` îți spune cum.

## Repară greșeala

Numără comenzile pentru fiecare plantă. Unul dintre numele de plante nu e o plantă: cineva l-a tastat greșit când a luat o comandă la telefon. Salvează `date.csv`, cu numele acela reparat, în `curat.csv`. Schimbă doar câmpul acela, niciodată aceleași litere din alt câmp. Numără din nou ca să verifici.

Fiecare pas următor citește `curat.csv`.

## Ce a intrat

Câți bani a adus octombrie? O comandă aduce cantitatea ei înmulțită cu prețul. Și câte plante a trimis Colțul Verde cu totul?

Un lucru nou: `awk` taie rândurile la spații, dacă nu-i dai alt separator cu `-F`.

## Cele mai mari comenzi

Care trei comenzi au adus cei mai mulți bani și cine le-a făcut? Sara îi va trimite o felicitare de mulțumire clientului de pe primul loc.

## Bani pe oraș

Salvează în `pe-orase.txt` câți bani a adus fiecare oraș: câte un oraș pe fiecare rând, întâi suma și apoi orașul, cel mai mare primul.

Un lucru nou: o variabilă din `awk` poate ține câte o valoare pentru fiecare nume, ca un dicționar, iar blocul `END` poate trece prin fiecare nume pe care l-a văzut. De exemplu, asta ține ultimul scor al fiecărui jucător:

```bash
awk '{ultim[$1] = $2} END {for (j in ultim) print j, ultim[j]}' scoruri.txt
```

`awk` trece prin nume fără o ordine anume.

## Plante care se vând

Fă la fel pentru fiecare plantă, dar adună plantele vândute în loc de bani și salvează în `pe-produse.txt`: întâi numărul de plante și apoi planta, cea mai vândută prima.

Numărarea comenzilor și numărarea plantelor nu dau aceeași ordine a câștigătorilor. Pe care ar trebui s-o folosească Sara când cumpără plante pentru noiembrie?

## Prima jumătate, a doua jumătate

Au crescut vânzările în timpul lunii? Adună banii din comenzile de până pe 15 octombrie, apoi pe cei din comenzile de după. Datele scrise ca `2026-10-15` pot fi comparate ca un text, așa că `awk` le poate compara ca text.

Apoi scrie cifrele lunii în `raport.txt` din terminal, câte una pe fiecare rând, cu ce ai găsit:

```text
Comenzi: <cate comenzi>
Plante trimise: <cate plante cu totul>
Incasari: <cati bani au intrat>
Cel mai bun oras: <orasul care a adus cei mai multi bani>
Cea mai vanduta: <planta vanduta cel mai mult, numarata in plante>
```
