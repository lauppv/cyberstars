Ieri după-amiază, timp de vreo douăzeci de minute, nimeni n-a putut plăti pe site-ul unei librării online. Pagina de plată arăta o eroare, plățile nu mergeau, iar librăria a primit patruzeci de emailuri supărate. Acum echipa vrea un post-mortem: un raport care spune ce s-a stricat întâi, ce a urmat și când s-a terminat. Trei servicii au fost implicate (site-ul, serviciul de plăți și baza de date), iar fiecare și-a ținut propriul jurnal. Vei pune jurnalele împreună într-o singură cronologie și vei găsi cauza.

**Cu ce pornești.** Trei jurnale în `~/incident`: `web.log`, `plati.log` și `db.log`. Fiecare rând începe la fel: data, ora și un nivel:

```text
2026-11-05 13:40:28 INFO GET /plata 200
```

**Ce faci.**

| Fișierul         | Ce conține                                                                                    |
| ---------------- | --------------------------------------------------------------------------------------------- |
| `cronologie.txt` | rândurile din toate cele trei jurnale, în ordinea timpului, fiecare cu numele serviciului lui |
| `interval.txt`   | doar rândurile de la 14:00 la 14:30                                                           |
| `cauza.txt`      | prima eroare, cea care a pornit totul                                                         |
| `postmortem.txt` | raportul, în șase rânduri                                                                     |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul    | Ce înseamnă                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------- |
| serviciu    | un program al librăriei: site-ul, plățile, baza de date                                               |
| jurnal      | un fișier în care un serviciu scrie un rând de fiecare dată când se întâmplă ceva                     |
| nivel       | cât de grav e un rând: `INFO` (totul e bine), `WARN` (ceva pare în neregulă), `ERROR` (ceva n-a mers) |
| pană        | timpul în care ceva nu funcționează                                                                   |
| post-mortem | un raport scris după o pană: ce s-a întâmplat și cum o oprești data viitoare                          |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Bifează un pas când ai răspunsul lui sau când fișierul lui conține ce cere pasul. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Uită-te la jurnale

Câte rânduri are fiecare jurnal? Uită-te la câteva rânduri din fiecare.

## Erori pe serviciu

Câte rânduri `ERROR` are fiecare jurnal? Serviciul cu cele mai multe erori nu e mereu cauza: ai nevoie de ordinea în care s-au întâmplat lucrurile.

## Spune de unde vine fiecare rând

Când cele trei jurnale sunt amestecate, nu vei ști ce serviciu a scris un rând. Așa că adaugă numele serviciului la sfârșitul fiecărui rând, după un spațiu, între paranteze drepte. Un rând din `web.log` se termină cu ` [web]`, unul din `plati.log` cu ` [plati]`, iar unul din `db.log` cu ` [db]`.

Un lucru nou: într-un model pentru `sed`, `$` se potrivește cu sfârșitul unui rând, ca la `grep`.

## O singură cronologie

Fiecare rând începe cu data și ora lui, scrise așa încât o oră mai devreme vine și ea prima de la A la Z. Pune cele trei jurnale cu numele serviciilor lor împreună, în ordinea timpului, în `cronologie.txt`.

Păstrează dosarul în ordine: la final, `incident` conține cele trei jurnale și fișierele pe care le cer pașii, fără fișiere făcute doar ca să te ajute.

## Jumătatea de oră care contează

Problema a fost între 14:00 și 14:30. Salvează rândurile din cronologie de la `14:00:00` până la `14:30:00`, fără ora aceasta din urmă, în `interval.txt`. O oră scrisă ca `14:03:12` poate fi comparată ca un text.

## Ce s-a stricat întâi

Ascunde rândurile despre lucrul obișnuit și uită-te la primele rânduri care rămân. Ce serviciu a dat primul un avertisment și despre ce? Salvează primul rând `ERROR` din interval, cel care a pornit totul, în `cauza.txt`.

## Cât de departe s-a întins

Câte rânduri `ERROR` are intervalul pentru fiecare serviciu? Serviciul e acum ultimul câmp de pe fiecare rând.

Un lucru nou: în `awk`, `$NF` e ultimul câmp al unui rând, oricâte câmpuri ar avea rândul.

## Când s-a terminat

Când a început pana și când s-a terminat? Primul și ultimul `ERROR` din interval îți spun. Apoi găsește ce a reparat-o: caută în interval ceva care a fost șters sau care a repornit.

Scrie post-mortemul în `postmortem.txt`, cu ce ai găsit, câte un rând pentru fiecare:

```text
Inceput: <ora>, <ce n-a mers>
Raspandire: <ce servicii au cazut apoi, si de cand>
Remediere: <ora>, <ce a reparat-o>
Sfarsit: <ora>, <ultima eroare>
Erori: <cate randuri ERROR are intervalul>
Data viitoare: <ce ar fi avertizat echipa la timp>
```
