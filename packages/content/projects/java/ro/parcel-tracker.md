Colet Rapid e o firmă mică ce duce colete între orașe din țară, prin depozitele ei. Azi drumul unui colet e o listă de ștampile pe o foaie de hârtie. Când un client sună să întrebe unde e coletul lui, cineva trebuie să meargă să găsească foaia. Tu vei scrie în Java programul de urmărire. Fiecare colet are o stare, fiecare scanare la un depozit îl duce mai departe (doar în feluri care au sens) și oricine îi poate vedea tot drumul.

**Cum funcționează.** Programul citește comenzi și răspunde imediat la fiecare. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După fiecare comandă pe care o tastezi vine răspunsul:

```text
Urmarire pornita
trimite A1 Oradea Pitesti 10 3
A1: din Oradea spre Pitesti, 10 kg, 25.00
trimite A2 Pitesti Oradea 10.5 3
A2: din Pitesti spre Oradea, 10.5 kg, 27.00
scaneaza A1 plecare 3
A1 a plecat din Oradea
scaneaza A1 sosire 4 Pitesti
A1 a ajuns in Pitesti
scaneaza A1 plecare 4
A1 a plecat din Pitesti
scaneaza A1 sosire 5 Oradea
A1 a ajuns in Oradea
scaneaza A1 livrare 5
A1 e la depozit in Oradea, nu poate iesi la livrare
scaneaza A1 plecare 5
A1 a plecat din Oradea
scaneaza A1 sosire 6 Pitesti
A1 a ajuns in Pitesti
scaneaza A1 livrare 6
A1 a iesit la livrare
scaneaza A1 predare 6
A1 a fost livrat in ziua 6
urmareste A1
A1 e livrat
  Ziua 3: inregistrat in Oradea
  Ziua 3: a plecat din Oradea
  Ziua 4: a ajuns in Pitesti
  Ziua 4: a plecat din Pitesti
  Ziua 5: a ajuns in Oradea
  Ziua 5: a plecat din Oradea
  Ziua 6: a ajuns in Pitesti
  Ziua 6: a iesit la livrare
  Ziua 6: livrat
scaneaza A1 esec 7
A1 e livrat, nu poate rata o livrare
depozit Pitesti
Pitesti: A2
intarziate 6
Nimic intarziat in ziua 6
intarziate 8
A2 trimis in ziua 3, inregistrat
raport
inregistrat: 1
livrat: 1
Taxe postale: 52.00
Timp mediu de livrare: 3.0 zile
iesire
La revedere
```

Comenzile:

| Comanda                                | Ce face                                            |
| -------------------------------------- | -------------------------------------------------- |
| `trimite <id> <din> <spre> <kg> <zi>`  | un client trimite un colet                         |
| `scaneaza <id> <eveniment> <zi> [loc]` | un angajat scanează un colet: i s-a întâmplat ceva |
| `urmareste <id>`                       | starea coletului și tot drumul lui                 |
| `depozit <oras>`                       | coletele care așteaptă într-un oraș                |
| `intarziate <zi>`                      | coletele care au întârziere în acea zi             |
| `raport`                               | numere despre toate coletele                       |
| `iesire`                               | oprește programul                                  |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul     | Ce înseamnă                                                                    |
| ------------ | ------------------------------------------------------------------------------ |
| depozit      | o clădire dintr-un oraș în care coletele așteaptă între drumuri                |
| taxă poștală | prețul trimiterii unui colet                                                   |
| stare        | unde a ajuns coletul pe drumul lui: înregistrat, în tranzit și așa mai departe |
| scanare      | un angajat citește codul coletului când i se întâmplă ceva                     |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește comenzile în caseta cu rezultatul. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur `Main.java`. Fiecare pas adaugă o comandă sau o regulă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele trimit alte colete. Dacă trec toate, ai terminat proiectul.

## Trimite un colet

Citește fiecare rând cu un `Scanner` (`nextLine()`) și împarte-l în cuvinte. Afișează `Urmarire pornita` la început. Apoi citește comenzi până când cineva tastează `iesire`, și atunci afișează `La revedere`. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: zboara`.

`trimite <id> <din> <spre> <kg> <zi>` înregistrează un colet pe care un client îl aduce la ghișeu într-un oraș. Zilele sunt numere, de la 1. Taxa poștală depinde de greutate:

| Greutatea     | Taxa poștală                                                            |
| ------------- | ----------------------------------------------------------------------- |
| până la 1 kg  | 12.00                                                                   |
| până la 5 kg  | 18.00                                                                   |
| până la 10 kg | 25.00                                                                   |
| peste 10 kg   | 25.00, plus 2.00 pentru fiecare kilogram sau parte de kilogram peste 10 |

```text
trimite P1 Iasi Brasov 2.5 1
P1: din Iasi spre Brasov, 2.5 kg, 18.00
```

Refuză, în ordinea asta, când:

- id-ul e deja folosit: `P1 exista deja`
- greutatea nu e peste 0 și cel mult 30: `Coletele cantaresc peste 0 si cel mult 30 kg`
- coletul merge în orașul lui: `Un colet merge in alt oras`

Fă o clasă `Parcel`. Constructorul ei poate calcula taxa poștală.

## Stări

Un colet are mereu exact o stare, așa că stările formează un `enum`: `REGISTERED`, `IN_TRANSIT`, `AT_DEPOT`, `OUT_FOR_DELIVERY`, `DELIVERED` și `RETURNED`. Dă-i fiecăreia cuvintele pe care le afișează: `inregistrat`, `in tranzit`, `la depozit`, `in livrare`, `livrat`, `returnat expeditorului`.

Fiecare colet știe și orașul în care e, la început orașul `din`. Și își păstrează un istoric: o listă de rânduri ca `Ziua 1: inregistrat in Iasi`, cu un rând nou de fiecare dată când i se întâmplă ceva.

## Scanări

De fiecare dată când cineva se ocupă de un colet, îl scanează: `scaneaza <id> <eveniment> <zi> [loc]`. Fiecare eveniment e permis doar din anumite stări:

| Evenimentul    | Permis când                         | Devine                    | Afișează                     |
| -------------- | ----------------------------------- | ------------------------- | ---------------------------- |
| `plecare`      | înregistrat sau la un depozit       | în tranzit                | `P1 a plecat din Iasi`       |
| `sosire <loc>` | în tranzit                          | la depozitul din acel loc | `P1 a ajuns in Sibiu`        |
| `livrare`      | la depozitul orașului de destinație | în livrare                | `P1 a iesit la livrare`      |
| `predare`      | în livrare                          | livrat                    | `P1 a fost livrat in ziua 4` |

Un eveniment care nu e permis nu schimbă nimic și spune de ce, cu ce n-a putut face:

```text
scaneaza P1 livrare 2
P1 e la depozit in Sibiu, nu poate iesi la livrare
```

Pentru celelalte evenimente, cuvintele sunt `pleca`, `ajunge` și `fi predat`. Pentru un eveniment care nu e unul dintre acestea, afișează `Evenimentele sunt plecare, sosire, livrare, predare si esec`. Pentru un colet care nu există, afișează `Nu exista coletul P9`.

Un `switch` după eveniment, care verifică starea, ține toate regulile într-un singur loc. Fiecare scanare care merge își adaugă rândul în istoric: `a plecat din Iasi`, `a ajuns in Sibiu`, `a iesit la livrare`, `livrat`.

## Urmărește

`urmareste <id>` îi răspunde clientului la telefon: starea, apoi istoricul, cu două spații în fața fiecărui rând:

```text
urmareste P1
P1 e livrat
  Ziua 1: inregistrat in Iasi
  Ziua 1: a plecat din Iasi
  Ziua 2: a ajuns in Sibiu
  Ziua 2: a plecat din Sibiu
  Ziua 3: a ajuns in Brasov
  Ziua 3: a iesit la livrare
  Ziua 3: nimeni acasa
  Ziua 4: a iesit la livrare
  Ziua 4: livrat
```

## Nimeni acasă

`esec` înseamnă că șoferul a încercat să predea coletul, dar nu era nimeni acasă. E permis doar când coletul e în livrare. Coletul se întoarce la depozit, ca să se încerce altă zi, iar istoricul lui spune `nimeni acasa`:

```text
scaneaza P2 esec 2
P2: nimeni acasa, incercarea 1 din 3
```

A treia oară, se întoarce la cel care l-a trimis, de tot, iar istoricul lui spune `a treia livrare ratata, returnat expeditorului`:

```text
scaneaza P2 esec 4
P2: a treia livrare ratata, inapoi la Iasi
```

Când un `esec` nu e permis, cuvintele sunt `rata o livrare`.

## Ce e la depozit

`depozit <oras>` scrie coletele care așteaptă într-un oraș, înregistrate acolo sau la depozitul lui, sortate după id:

```text
depozit Iasi
Iasi: P1, P2
```

Când nu așteaptă niciunul, afișează `Nimic in Iasi`.

## Colete întârziate și raportul

Firma promite livrarea în 3 zile. `intarziate <zi>` scrie coletele care nu sunt livrate sau returnate și au fost trimise cu mai mult de 3 zile înainte de acea zi, în ordinea în care au fost trimise, cu starea lor:

```text
intarziate 7
P3 trimis in ziua 2, inregistrat
```

Când niciunul nu are întârziere, afișează `Nimic intarziat in ziua 7`.

`raport` numără coletele din fiecare stare care are vreunul (în ordinea din enum), adună taxele poștale și dă numărul mediu de zile de la trimitere la livrare, pentru coletele livrate:

```text
raport
inregistrat: 1
livrat: 1
returnat expeditorului: 1
Taxe postale: 63.00
Timp mediu de livrare: 3.0 zile
```

Fără nimic livrat, ultimul rând este `Timp mediu de livrare: niciunul`. Un `EnumMap` numără după stare, în ordinea din enum.

La final, ai grijă ca programul să nu se oprească niciodată cu o excepție:

- o comandă cu un număr greșit de cuvinte afișează cum se folosește: `Folosire: trimite <id> <din> <spre> <kg> <zi>`, `Folosire: scaneaza <id> <eveniment> <zi> [loc]`, `Folosire: scaneaza <id> sosire <zi> <loc>` (când `sosire` nu are loc), `Folosire: urmareste <id>`, `Folosire: depozit <oras>` sau `Folosire: intarziate <zi>`
- o greutate sau o zi care nu e număr afișează `Nu e numar: greu`
