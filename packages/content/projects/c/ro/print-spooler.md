Un mic birou de arhitectură are două imprimante comune: o imprimantă laser rapidă și una inkjet lentă. Toți își trimit planurile în același timp, planurile urgente așteaptă în spatele unui raport de 200 de pagini, iar când hârtia se blochează într-o imprimantă, lucrarea se pierde pur și simplu. Tu vei scrie în C spoolerul de tipărire: programul dintre calculatoare și imprimante. El pune lucrările într-o coadă în ordinea bună, o dă pe fiecare unei imprimante libere, se descurcă cu hârtia blocată și cu lucrările anulate și îi spune șefei biroului cine ce a tipărit.

**Cum funcționează.** Programul citește întâi imprimantele, apoi comenzi, și răspunde imediat la fiecare comandă. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După rândurile pe care le tastezi vin răspunsurile programului:

```text
1
Birou 10
Imprimante pregatite: 1
trimite ana 25 normal
Lucrarea 1: 25 de pagini pentru ana, 1 in coada
trimite dan 5 urgent
Lucrarea 2: 5 pagini pentru dan, 2 in coada
trimite eva 5 urgent
Lucrarea 3: 5 pagini pentru eva, 3 in coada
asteapta 1
Minutul 1: Birou incepe lucrarea 2 (dan)
Minutul 1: Birou a terminat lucrarea 2 (dan)
coada
Birou: libera
Lucrarea 3: eva, 5 pagini, urgenta
Lucrarea 1: ana, 25 de pagini
blocaj Birou
Birou s-a blocat
coada
Birou: blocata
Lucrarea 3: eva, 5 pagini, urgenta
Lucrarea 1: ana, 25 de pagini
reparat Birou
Birou merge din nou
asteapta 5
Minutul 2: Birou incepe lucrarea 3 (eva)
Minutul 2: Birou a terminat lucrarea 3 (eva)
Minutul 3: Birou incepe lucrarea 1 (ana)
Minutul 5: Birou a terminat lucrarea 1 (ana)
raport
Minute: 6
Birou: 35 de pagini
ana: 25 de pagini
dan: 5 pagini
eva: 5 pagini
Timp mediu de tiparire: 2.7 min
Inca asteapta: 0
iesire
Spooler oprit
```

Comenzile:

| Comanda                                          | Ce face                                                    |
| ------------------------------------------------ | ---------------------------------------------------------- |
| `trimite <utilizator> <pagini> <normal\|urgent>` | trimite o lucrare la tipărit                               |
| `coada`                                          | arată imprimantele și lucrările care așteaptă              |
| `asteapta <minute>`                              | lasă să treacă niște minute, în care imprimantele tipăresc |
| `anuleaza <lucrare>`                             | scoate o lucrare                                           |
| `blocaj <imprimanta>`                            | hârtia s-a blocat într-o imprimantă                        |
| `reparat <imprimanta>`                           | imprimanta merge din nou                                   |
| `raport`                                         | cine cât a tipărit                                         |
| `iesire`                                         | oprește programul                                          |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul         | Ce înseamnă                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| lucrare          | un lucru de tipărit: cine l-a trimis și câte pagini are                                                   |
| coadă            | lucrările care așteaptă, în ordinea în care se vor tipări                                                 |
| blocaj           | hârtie blocată într-o imprimantă: se oprește până e reparată                                              |
| listă înlănțuită | o listă în care fiecare element arată spre următorul, făcută cu `malloc`, ca să poată crește cât e nevoie |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește rândurile în caseta cu rezultatul. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur fișier C. Fiecare pas adaugă o comandă sau o regulă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele joacă alte zile la birou. Dacă trec toate, ai terminat proiectul.

## Imprimantele

Programul citește întâi imprimantele: câte sunt (cel mult 10), apoi numele fiecăreia și câte pagini tipărește într-un minut:

```text
2
Laser 20
Inkjet 5
```

Afișează `Imprimante pregatite: 2`. Apoi citește comenzi până când cineva tastează `iesire`, și atunci afișează `Spooler oprit`. Citește fiecare cuvânt de comandă cu `scanf("%s", cmd)` și folosește `strcmp` ca să vezi care este. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: tipareste` și sari peste restul rândului lui.

## Trimite o lucrare

`trimite <utilizator> <pagini> <normal|urgent>` trimite o lucrare spoolerului. Lucrările sunt numerotate de la 1:

```text
trimite ana 30 normal
Lucrarea 1: 30 de pagini pentru ana, 1 in coada
```

Pentru o singură pagină scrie `1 pagina`, iar de la 20 în sus punem „de”: `8 pagini`, dar `30 de pagini`. Regula ține de ultimele două cifre: `101 pagini`, dar `120 de pagini`. O funcție mică ce dă cuvântul potrivit pentru un număr te ajută peste tot în program.

Nimeni nu știe câte lucrări vor veni, așa că nu le pune într-un tablou de mărime fixă. Fă fiecare lucrare un struct cu `malloc` și păstrează coada ca **listă înlănțuită**: fiecare lucrare arată spre următoarea cu un `struct Job *next`. Un pointer spre prima lucrare este toată coada.

## Ordinea din coadă

Lucrările urgente trec înaintea celor normale. Din două lucrări de același fel, prima trece cea trimisă prima. Pune fiecare lucrare nouă direct la locul ei în listă, în loc s-o ordonezi mai târziu.

`coada` arată fiecare imprimantă, apoi lucrările care așteaptă, în ordinea în care se vor tipări:

```text
coada
Laser: libera
Inkjet: libera
Lucrarea 3: ioana, 12 pagini, urgenta
Lucrarea 1: ana, 30 de pagini
Lucrarea 2: dan, 8 pagini
Lucrarea 4: radu, 50 de pagini
```

Când nu așteaptă nicio lucrare, ultimul rând este `Coada e goala`.

Ca să găsești unde intră o lucrare în listă, folosește un pointer la pointer, `struct Job **p = &queue`. Atunci același cod pune o lucrare la început, la mijloc sau la final.

## Tipărirea

`asteapta <minute>` lasă timpul să treacă, câte un minut odată. În fiecare minut, fiecare imprimantă, în ordinea în care au fost date:

1. dacă e liberă și așteaptă o lucrare, scoate prima lucrare din coadă
2. tipărește din lucrarea ei câte pagini poate într-un minut (mai puține dacă lucrarea mai are mai puține)
3. dacă lucrarea e gata, o predă și îi eliberează memoria

Spune când o imprimantă începe o lucrare și când termină una:

```text
asteapta 2
Minutul 1: Laser incepe lucrarea 3 (ioana)
Minutul 1: Laser a terminat lucrarea 3 (ioana)
Minutul 1: Inkjet incepe lucrarea 1 (ana)
Minutul 2: Laser incepe lucrarea 2 (dan)
Minutul 2: Laser a terminat lucrarea 2 (dan)
```

`coada` arată acum și cât a ajuns o imprimantă ocupată: `Inkjet: lucrarea 1, 10 din 30 de pagini`.

## Anulează

`anuleaza <lucrare>` scoate o lucrare, oriunde ar fi:

- dacă încă așteaptă în coadă, iese din listă: `Lucrarea 4 a fost anulata`
- dacă o imprimantă o tipărește, imprimanta se oprește și e liberă: `Lucrarea 4 a fost anulata dupa 20 din 50 de pagini`
- în orice alt caz (terminată, anulată înainte, netrimisă niciodată): `Nu exista lucrarea 4`

Oricum ar fi, dă-i memoria înapoi cu `free`. Ca să scoți o lucrare din mijlocul unei liste înlănțuite, fă lucrarea dinaintea ei să arate spre lucrarea de după ea.

## Hârtie blocată

`blocaj <imprimanta>` spune că hârtia s-a blocat într-o imprimantă. Imprimanta se oprește. Dacă tipărea o lucrare, lucrarea se întoarce în coadă și se va tipări din nou de la pagina 1. Ea trece **înaintea** celorlalte lucrări de felul ei, pentru că a fost acolo prima:

```text
blocaj Inkjet
Inkjet s-a blocat, lucrarea 1 se intoarce in coada
```

O imprimantă fără lucrare afișează doar `Birou s-a blocat`.

O imprimantă blocată nu ia lucrări, iar `coada` o arată ca `Inkjet: blocata`. `reparat <imprimanta>` o face să meargă din nou: `Inkjet merge din nou`. Pentru un nume care nu e o imprimantă, afișează `Nu exista imprimanta Plotter`.

## Raportul biroului

`raport` arată:

- minutele de până acum
- câte pagini a tipărit fiecare imprimantă
- câte pagini a tipărit fiecare utilizator, ordonați după nume
- timpul mediu de la trimiterea unei lucrări până la ultima ei pagină, pentru lucrările terminate, cu o cifră după punct
- câte lucrări încă așteaptă

```text
raport
Minute: 7
Laser: 76 de pagini
Inkjet: 14 pagini
ana: 40 de pagini
dan: 8 pagini
ioana: 12 pagini
mara: 6 pagini
radu: 20 de pagini
sara: 4 pagini
Timp mediu de tiparire: 1.8 min
Inca asteapta: 0
```

Contează fiecare pagină care a ieșit, așa că se numără și cele 10 pagini din lucrarea Anei stricate de blocaj: hârtia aceea e folosită. Înainte să se termine vreo lucrare, afișează `Timp mediu de tiparire: niciunul`.

## Curățenie

Un spooler merge luni întregi, așa că nu trebuie să piardă niciodată memorie. Înainte să se termine programul, eliberează cu `free` fiecare lucrare rămasă în coadă și fiecare lucrare rămasă într-o imprimantă.

Mai trebuie să se descurce și cu datele greșite:

- un `trimite` fără un utilizator, un număr întreg de cel puțin 1 pagină și `normal` sau `urgent`: afișează `Folosire: trimite <utilizator> <pagini> <normal|urgent>` și sari peste restul rândului
- un `asteapta` fără un număr întreg de cel puțin 1: afișează `Folosire: asteapta <minute>`
- un `anuleaza` fără un număr întreg: afișează `Folosire: anuleaza <lucrare>`
- când se termină datele de intrare, oprește-te ca și cum s-ar fi tastat `iesire`
