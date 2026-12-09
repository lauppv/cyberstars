RoadMate închiriază mașini, o dubă și două scutere de la un birou mic de lângă aeroport. Fiecare fel are prețul lui: o mașină include niște kilometri în fiecare zi, duba costă ceva pentru fiecare kilometru, iar scuterele sunt ieftine, dar trebuie aduse înapoi în trei zile. Azi angajații calculează totul cu un calculator și o listă de prețuri tipărită. Tu vei scrie în Java programul biroului, iar moștenirea face cea mai mare parte din calculul prețurilor în locul tău.

**Cum funcționează.** Programul citește întâi vehiculele, apoi comenzi, și răspunde imediat la fiecare comandă. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După rândurile pe care le tastezi vin răspunsurile programului:

```text
3
masina CD-1 Polo 100
duba CD-2 Transit 150
scuter CD-3 Vespa 40
Flota: 1 masina, 1 duba, 1 scuter
inchiriaza CD-3 Ana 1
Ana inchiriaza Vespa (CD-3) din ziua 1
returneaza CD-3 3 10
Ana returneaza CD-3 dupa 2 zile si 10 km, plateste 80.00
inchiriaza CD-3 Ana 5
Ana inchiriaza Vespa (CD-3) din ziua 5
returneaza CD-3 5 0
Ana returneaza CD-3 dupa 1 zi si 0 km, plateste 40.00
inchiriaza CD-2 Dan 2
Dan inchiriaza Transit (CD-2) din ziua 2
returneaza CD-2 1 10
Verifica ziua si kilometrii
returneaza CD-2 2 2600
Dan returneaza CD-2 dupa 1 zi si 2600 km, plateste 1190.00
CD-2 are 2600 km de la ultima revizie, merge la service
lista
CD-1 masina Polo 100.00/zi, la birou
CD-2 duba Transit 150.00/zi, in revizie
CD-3 scuter Vespa 40.00/zi, la birou
inchiriaza CD-2 Eva 3
CD-2 e in revizie
revizuit CD-2
CD-2 s-a intors
inchiriaza CD-1 Eva 10
Eva inchiriaza Polo (CD-1) din ziua 10
returneaza CD-1 11 150
Eva returneaza CD-1 dupa 1 zi si 150 km, plateste 100.00
returneaza CD-1 11 0
CD-1 nu e inchiriat
client Ana
Vespa (CD-3), 2 zile, 80.00
Vespa (CD-3), 1 zi, 40.00
Total: 120.00
client Dan
Transit (CD-2), 1 zi, 1190.00
Total: 1190.00
libere duba
CD-2 Transit 150.00/zi
libere masina
CD-1 Polo 100.00/zi
raport
masini: 100.00
dube: 1190.00
scutere: 120.00
Total: 1410.00
Cel mai inchiriat: CD-3 (2)
inchide
Biroul s-a inchis
```

Comenzile:

| Comanda                            | Ce face                                       |
| ---------------------------------- | --------------------------------------------- |
| `lista`                            | arată fiecare vehicul și dacă e liber         |
| `inchiriaza <numar> <client> <zi>` | un client ia un vehicul                       |
| `returneaza <numar> <zi> <km>`     | un client aduce înapoi un vehicul și plătește |
| `libere <masina\|duba\|scuter>`    | vehiculele libere de un fel                   |
| `revizuit <numar>`                 | un vehicul se întoarce de la service          |
| `client <nume>`                    | ce a închiriat și ce a plătit un client       |
| `raport`                           | cât a încasat biroul                          |
| `inchide`                          | oprește programul                             |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul  | Ce înseamnă                                                                                        |
| --------- | -------------------------------------------------------------------------------------------------- |
| flotă     | toate vehiculele biroului                                                                          |
| număr     | numărul de înmatriculare, ca `CD-1`: fiecare vehicul are numărul lui                               |
| revizie   | o vizită la service, ca vehiculul să fie verificat                                                 |
| moștenire | o clasă care extinde o altă clasă primește tot ce are cealaltă și poate adăuga sau schimba lucruri |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește rândurile în caseta cu rezultatul. `inchide` oprește programul.

Construiește programul pas cu pas, într-un singur `Main.java`. Fiecare pas adaugă o comandă sau o regulă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele joacă alte luni la birou. Dacă trec toate, ai terminat proiectul.

## Flota

Citește fiecare rând cu un `Scanner` (`nextLine()`) și împarte-l în cuvinte. Programul citește întâi flota. Primul rând spune câte vehicule sunt. Apoi vine câte un rând pentru fiecare vehicul: felul lui, numărul, modelul și prețul pentru o zi:

```text
5
masina AB-101-AA Honda 120
masina AB-102-BB Skoda 160
duba AB-201-VN Ford 200
scuter AB-301-SC Vespa 50
scuter AB-302-SC Piaggio 45
```

Scrie o clasă **abstractă** `Vehicle` cu ce are fiecare vehicul (număr, model, preț pentru o zi) și trei clase care o extind: `Car`, `Van` și `Scooter`. Fiecare spune ce fel este cu o metodă a ei. Păstrează vehiculele într-un `LinkedHashMap`, cu numărul drept cheie.

Afișează câte sunt din fiecare fel: `Flota: 2 masini, 1 duba, 2 scutere`. De la 20 în sus punem „de”: `20 de masini`. Apoi citește comenzi până când cineva tastează `inchide`, și atunci afișează `Biroul s-a inchis`. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: conduce`.

## Lista vehiculelor

`lista` afișează fiecare vehicul în ordinea în care a fost citit, cu felul lui, modelul, prețul pentru o zi și dacă e liber:

```text
lista
AB-101-AA masina Honda 120.00/zi, la birou
AB-102-BB masina Skoda 160.00/zi, la birou
AB-201-VN duba Ford 200.00/zi, la birou
AB-301-SC scuter Vespa 50.00/zi, la birou
AB-302-SC scuter Piaggio 45.00/zi, la birou
```

## Închiriază

`inchiriaza <numar> <client> <zi>` dă un vehicul unui client. Zilele sunt numere, de la 1:

```text
inchiriaza AB-101-AA Ana 3
Ana inchiriaza Honda (AB-101-AA) din ziua 3
```

Acum `lista` scrie `la Ana` pentru el. Pentru un număr care nu e în flotă, afișează `Nu exista vehiculul AB-999-XX`. Pentru un vehicul pe care îl are deja cineva, afișează `AB-101-AA e la Ana`.

## Returnează și plătește

`returneaza <numar> <zi> <km>` aduce un vehicul înapoi, iar clientul plătește. Închirierea ține zilele de la închiriere până la returnare, cel puțin 1. Fiecare fel are prețul lui:

| Felul  | Prețul                                                                                                     |
| ------ | ---------------------------------------------------------------------------------------------------------- |
| mașină | prețul pentru o zi, pentru fiecare zi. Sunt incluși 150 km pe zi, iar fiecare kilometru în plus costă 0.25 |
| dubă   | prețul pentru o zi, pentru fiecare zi, plus 0.40 pentru fiecare kilometru                                  |
| scuter | prețul pentru o zi, pentru fiecare zi, plus 20 pentru fiecare zi de după a treia                           |

```text
returneaza AB-101-AA 6 520
Ana returneaza AB-101-AA dupa 3 zile si 520 km, plateste 377.50
```

Aici: 3 zile × 120 = 360, iar 3 zile includ 450 km, așa că cei 70 km în plus costă 17.50.

Pentru o singură zi scrie `1 zi`, iar de la 20 în sus punem „de”: `20 de zile`.

Scrie `price(int days, int km)` ca metodă abstractă în `Vehicle` și scrie-o o dată în fiecare clasă care o extinde. Atunci comanda `returneaza` cheamă `price` fără să întrebe ce fel de vehicul este: Java o cheamă pe cea potrivită. Asta se numește polimorfism.

Pentru un vehicul pe care nu-l are nimeni, afișează `AB-301-SC nu e inchiriat`. Pentru o zi de returnare dinaintea zilei de închiriere sau pentru kilometri negativi, afișează `Verifica ziua si kilometrii`.

## Ce e liber

Un client de la ghișeu cere un scuter. `libere <masina|duba|scuter>` scrie vehiculele de acel fel care sunt libere, întâi cel mai ieftin (și după număr când prețul e același):

```text
libere scuter
AB-302-SC Piaggio 45.00/zi
AB-301-SC Vespa 50.00/zi
```

Când niciunul nu e liber, afișează `Niciun vehicul liber de tip duba`.

## Revizia

Fiecare vehicul merge la service după 1000 km. Ține minte kilometrii fiecărui vehicul de la ultima lui revizie. Când o returnare îi duce la 1000 sau mai mult, afișează un al doilea rând, iar vehiculul nu poate fi închiriat până nu se întoarce:

```text
returneaza AB-102-BB 14 1100
Ana returneaza AB-102-BB dupa 4 zile si 1100 km, plateste 765.00
AB-102-BB are 1100 km de la ultima revizie, merge la service
```

Un vehicul în revizie arată `in revizie` în `lista`, nu apare în `libere` și nu poate fi închiriat: `AB-102-BB e in revizie`.

`revizuit <numar>` îl aduce înapoi, `AB-102-BB s-a intors`, cu kilometrii din nou la 0. Pentru un vehicul care nu e în revizie, afișează `AB-102-BB nu e in revizie`.

## Clienții

`client <nume>` scrie închirierile terminate ale unui client și cât a plătit în total:

```text
client Ana
Honda (AB-101-AA), 3 zile, 377.50
Skoda (AB-102-BB), 4 zile, 765.00
Total: 1142.50
```

Pentru cineva fără nicio închiriere terminată, afișează `Nicio inchiriere pentru Radu`.

## Raportul lunii

`raport` arată cât a încasat fiecare fel de vehicul, totalul și vehiculul închiriat de cele mai multe ori (când două sunt la egalitate, primul din flotă):

```text
raport
masini: 1142.50
dube: 252.00
scutere: 290.00
Total: 1684.50
Cel mai inchiriat: AB-101-AA (1)
```

Înainte de orice returnare, ultimul rând este `Cel mai inchiriat: niciunul`.

La final, ai grijă ca programul să nu se oprească niciodată cu o excepție:

- o comandă cu un număr greșit de cuvinte afișează cum se folosește: `Folosire: inchiriaza <numar> <client> <zi>`, `Folosire: returneaza <numar> <zi> <km>`, `Folosire: libere <masina|duba|scuter>`, `Folosire: revizuit <numar>` sau `Folosire: client <nume>`
- o zi sau o distanță care nu e număr afișează `Nu e numar: curand`
