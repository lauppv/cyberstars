Bunica Lucia are în bucătărie un calendar de hârtie pe perete, cu toate zilele de naștere din familie scrise de mână. Magazinul de lângă casa ei nu mai vinde astfel de calendare. Așa că îi vei face tu unul: un program care afișează lunile pe care le cere ea, fiecare ca un calendar adevărat, cu zilele de naștere din familie, sărbătorile legale și câte zile lucrătoare au nepoții ei în acea lună.

Nu folosi `import calendar` sau `import datetime`: ideea e să calculezi singur datele.

**Datele de intrare** încep cu prima lună de afișat: anul, numărul lunii și câte luni să afișezi. Rândul următor spune câte date urmează, apoi câte o dată pe fiecare rând: `Z` pentru o zi de naștere sau `S` pentru o sărbătoare, ziua și luna, și un nume, care poate avea spații:

```text
2026 11 3
5
Z 14.11 Mama
Z 23.11 Ana
S 30.11 Sfantul Andrei
S 25.12 Craciun
Z 2.11 Bunica Ana
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
   Noiembrie 2026
Lu Ma Mi Jo Vi Sa Du
                   1
 2  3  4  5  6  7  8
 9 10 11 12 13 14 15
16 17 18 19 20 21 22
23 24 25 26 27 28 29
30
Zile de nastere: 2 Bunica Ana, 14 Mama, 23 Ana
Sarbatori: 30 Sfantul Andrei
Zile lucratoare: 20

   Decembrie 2026
Lu Ma Mi Jo Vi Sa Du
    1  2  3  4  5  6
 7  8  9 10 11 12 13
14 15 16 17 18 19 20
21 22 23 24 25 26 27
28 29 30 31
Zile de nastere: niciuna
Sarbatori: 25 Craciun
Zile lucratoare: 22

   Ianuarie 2027
Lu Ma Mi Jo Vi Sa Du
             1  2  3
 4  5  6  7  8  9 10
11 12 13 14 15 16 17
18 19 20 21 22 23 24
25 26 27 28 29 30 31
Zile de nastere: niciuna
Sarbatori: niciuna
Zile lucratoare: 21
```

Câteva cuvinte pe care le vei întâlni:

| Cuvântul        | Ce înseamnă                                   |
| --------------- | --------------------------------------------- |
| an bisect       | un an cu 29 februarie, deci are 366 de zile   |
| zi a săptămânii | luni, marți și așa mai departe până duminică  |
| zi lucrătoare   | o zi de luni până vineri care nu e sărbătoare |

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Programul știe câte rânduri să citească, așa că afișează calendarul imediat ce ajunge ultima dată.

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele cer alte luni, și ani bisecți. Dacă trec toate, ai terminat proiectul.

## Ce trebuie afișat

Citește primul rând: anul, luna și câte luni. Apoi citește câte date sunt și datele.

O zi de naștere vine în fiecare an, așa că o dată nu are an. Numele poate avea spații, ca `Bunica Ana`. `input().split(' ', 2)` taie rândul doar la primele două spații, așa că obții trei părți: litera, data și numele întreg:

```python
fel, data, nume = 'Z 2.11 Bunica Ana'.split(' ', 2)
# fel este 'Z', data este '2.11', nume este 'Bunica Ana'
```

## Cât de lungă e o lună

Scrie două funcții:

- `e_bisect(an)` spune dacă un an e bisect. Un an care se împarte la 4 e bisect, dar nu unul care se împarte la 100, decât dacă se împarte și la 400. Deci 2024 și 2000 sunt ani bisecți, dar 1900 și 2026 nu sunt
- `zile_in(an, luna)` dă câte zile are o lună. Aprilie, iunie, septembrie și noiembrie au 30, februarie are 28, sau 29 într-un an bisect, iar celelalte au 31

## Ce zi e pe 1

1 ianuarie 1900 a fost luni. Numără zilele de la acea dată până la 1 ale lunii tale: toate zilele anilor dintre ele, apoi zilele lunilor dinaintea lunii tale din anul ei. Restul împărțirii la 7 este ziua săptămânii:

```python
zi_saptamana = zile % 7
```

0 este luni, 1 este marți și așa mai departe până la 6, duminică. Pentru noiembrie 2026 ar trebui să obții 6: începe într-o duminică.

## Luna de pe perete

Afișează numele lunii și anul în mijlocul a 20 de caractere (`center(20)`, apoi `rstrip()` ca să scoți spațiile de la final). Apoi zilele săptămânii. Apoi zilele, câte un rând pentru fiecare săptămână, de luni până duminică. Fiecare zi e aliniată la dreapta pe 2 caractere, cu un spațiu între zile:

```text
   Noiembrie 2026
Lu Ma Mi Jo Vi Sa Du
                   1
 2  3  4  5  6  7  8
 9 10 11 12 13 14 15
16 17 18 19 20 21 22
23 24 25 26 27 28 29
30
```

Locurile dinainte de 1 sunt câte două spații. Fă o listă de căsuțe (întâi locurile goale, apoi zilele) și afișeaz-o câte 7 deodată. Scoate spațiile de la finalul fiecărui rând.

## Mai multe luni

Afișează lunile una după alta, cu un rând gol între ele. După decembrie vine ianuarie din anul următor.

## Zile de naștere și sărbători

Sub fiecare lună, scrie zilele ei de naștere și sărbătorile ei, fiecare listă ordonată după zi. Scrie ziua înaintea numelui și pune virgule între ele:

```text
Zile de nastere: 2 Bunica Ana, 14 Mama, 23 Ana
Sarbatori: 30 Sfantul Andrei
```

O lună fără zile de naștere afișează `Zile de nastere: niciuna`, iar una fără sărbători afișează `Sarbatori: niciuna`. O zi de naștere pe 29 februarie apare doar în anii bisecți.

## Zile lucrătoare

La final, numără zilele lucrătoare: zilele de luni până vineri, fără sărbătorile din acele zile:

```text
Zile lucratoare: 20
```

O sărbătoare într-o sâmbătă sau o duminică nu schimbă nimic, pentru că acea zi oricum nu era lucrătoare. Calendarul bunicii e din nou pe perete.
