Familia Popescu și-a pus prize inteligente, becuri inteligente și un termostat pentru calorifer prin tot apartamentul, iar acum fiecare are aplicația lui. Vor un singur hub: un program care știe fiecare dispozitiv și fiecare cameră, pornește dispozitivele după nume sau o cameră întreagă deodată, face luminile mai slabe, setează caloriferul și la sfârșitul lunii spune câtă electricitate s-a dus și unde. Dispozitive diferite pot face lucruri diferite, iar exact pentru asta sunt interfețele din Java.

**Cum funcționează.** Programul citește întâi dispozitivele, apoi comenzi, și răspunde imediat la fiecare comandă. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După rândurile pe care le tastezi vin răspunsurile hubului:

```text
6
lumina plafoniera sufragerie 60
lumina veioza sufragerie 40
incalzitor calorifer sufragerie 2000
priza tv sufragerie 120
lumina lampa birou 30
priza frigider bucatarie 150
Dispozitive: 6, camere: 3
stare
sufragerie:
  plafoniera (lumina): oprit
  veioza (lumina): oprit
  calorifer (incalzitor): oprit
  tv (priza): oprit
birou:
  lampa (lumina): oprit
bucatarie:
  frigider (priza): oprit
porneste plafoniera
plafoniera: pornit
porneste plafoniera
plafoniera: deja pornit
intensitate veioza 50
veioza la 50%
intensitate tv 50
tv nu are reglaj de intensitate
porneste calorifer
calorifer: pornit
seteaza calorifer 24
calorifer: setat la 24 C
porneste frigider
frigider: pornit
stare
sufragerie:
  plafoniera (lumina): pornit la 100%
  veioza (lumina): pornit la 50%
  calorifer (incalzitor): pornit, setat la 24 C
  tv (priza): oprit
birou:
  lampa (lumina): oprit
bucatarie:
  frigider (priza): pornit
asteapta 60
Dupa 60 min, consum 2230 W
opreste calorifer
calorifer: oprit
camera sufragerie opreste
sufragerie: dispozitive oprite: 2
asteapta 120
Dupa 120 min, consum 150 W
energie
sufragerie: 2.08 kWh
birou: 0.00 kWh
bucatarie: 0.45 kWh
Total: 2.53 kWh, 3.04 lei
Cel mai mare consumator: calorifer
iesire
Hub oprit
```

Comenzile:

| Comanda                                         | Ce face                                                     |
| ----------------------------------------------- | ----------------------------------------------------------- |
| `stare`                                         | fiecare cameră și dispozitivele ei                          |
| `porneste <dispozitiv>`, `opreste <dispozitiv>` | pornește sau oprește un dispozitiv                          |
| `intensitate <dispozitiv> <procent>`            | face o lumină mai slabă                                     |
| `seteaza <incalzitor> <temperatura>`            | setează temperatura unui încălzitor                         |
| `camera <camera> <porneste\|opreste>`           | pornește sau oprește luminile și încălzitoarele unei camere |
| `asteapta <minute>`                             | lasă timpul să treacă, în care dispozitivele consumă curent |
| `energie`                                       | câtă electricitate a consumat fiecare cameră și cât costă   |
| `iesire`                                        | oprește programul                                           |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul           | Ce înseamnă                                                                             |
| ------------------ | --------------------------------------------------------------------------------------- |
| watt (W)           | câtă putere folosește un dispozitiv cât timp e pornit                                   |
| kilowatt-oră (kWh) | o cantitate de electricitate: 1000 de wați timp de o oră                                |
| intensitate        | cât de tare luminează o lumină, de la 10 la 100%                                        |
| termostat          | partea unui încălzitor care ține camera la o temperatură                                |
| interfață          | o listă de metode pe care o clasă promite că le are. O clasă poate implementa mai multe |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește rândurile în caseta cu rezultatul. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur `Main.java`. Fiecare pas adaugă o comandă sau o regulă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele încearcă alte apartamente. Dacă trec toate, ai terminat proiectul.

## Dispozitivele

Citește fiecare rând cu un `Scanner` (`nextLine()`) și împarte-l în cuvinte. Hubul citește întâi dispozitivele: câte sunt, apoi câte un rând pentru fiecare, cu felul lui, numele, camera și puterea în wați:

```text
6
lumina plafoniera sufragerie 60
lumina veioza sufragerie 40
incalzitor calorifer sufragerie 2000
priza tv sufragerie 120
lumina lampa birou 30
priza frigider bucatarie 150
```

Scrie o clasă abstractă `Device` cu ce au toate dispozitivele (nume, cameră, wați) și trei clase care o extind: `Light`, `Heater` și `Plug`. Păstrează dispozitivele într-un `LinkedHashMap`, cu numele drept cheie, și păstrează camerele în ordinea în care apar prima dată.

Afișează `Dispozitive: 6, camere: 3`, apoi citește comenzi până când cineva tastează `iesire`, și atunci afișează `Hub oprit`. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: gateste`.

## Starea

`stare` scrie fiecare cameră, în ordine, și dispozitivele ei cu felul și starea lor, cu două spații în față:

```text
stare
sufragerie:
  plafoniera (lumina): oprit
  veioza (lumina): oprit
  calorifer (incalzitor): oprit
  tv (priza): oprit
birou:
  lampa (lumina): oprit
bucatarie:
  frigider (priza): oprit
```

Fiecare fel își descrie singur starea, așa că dă-i lui `Device` o metodă `state()` pe care fiecare clasă o suprascrie.

## Pornit și oprit

Orice dispozitiv poate fi pornit și oprit. Așa că scrie o interfață `Switchable` cu `setOn(boolean)` și `isOn()` și fă ca `Device` s-o implementeze. `porneste <dispozitiv>` și `opreste <dispozitiv>` pornesc sau opresc un dispozitiv:

```text
porneste plafoniera
plafoniera: pornit
porneste plafoniera
plafoniera: deja pornit
```

Pentru un nume care nu e un dispozitiv, afișează `Nu exista dispozitivul canapea`. În `stare`, o lumină pornită arată `pornit la 100%`, iar orice alt dispozitiv pornit arată doar `pornit`.

## Intensitatea

Doar luminile își pot schimba intensitatea. Scrie o a doua interfață, `Dimmable`, cu `dim(int percent)`, și fă ca doar `Light` s-o implementeze. `intensitate <dispozitiv> <procent>` setează intensitatea unei lumini și o pornește:

```text
intensitate veioza 50
veioza la 50%
intensitate tv 50
tv nu are reglaj de intensitate
```

Folosește `instanceof Dimmable` ca să știi dacă un dispozitiv are reglaj de intensitate, în loc să-i verifici felul după nume.

Luminile merg de la 10 la 100%. Pentru orice altă valoare, afișează `Intensitatea luminilor merge de la 10 la 100%`. O lumină la o intensitate mai mică arată `pornit la 50%` și folosește doar acea parte din wații ei.

## Termostatul

`seteaza <incalzitor> <temperatura>` setează termostatul unui încălzitor, de la 5 la 30 de grade. Pornește de la 21:

```text
seteaza calorifer 24
calorifer: setat la 24 C
```

Pentru un dispozitiv fără termostat, afișează `veioza nu are termostat`. Pentru o temperatură în afara intervalului de la 5 la 30, afișează `Incalzitoarele merg de la 5 la 30 C`. În `stare`, un încălzitor pornit arată `pornit, setat la 24 C`.

## O cameră întreagă

`camera <camera> <porneste|opreste>` pornește sau oprește fiecare lumină și fiecare încălzitor dintr-o cameră, dar nu și prizele: nimeni nu vrea frigiderul oprit din greșeală. Spune câte dispozitive s-au schimbat cu adevărat:

```text
camera sufragerie opreste
sufragerie: dispozitive oprite: 2
```

Pentru o cameră care nu există, afișează `Nu exista camera pod`.

## Timp și energie

`asteapta <minute>` lasă timpul să treacă. Fiecare dispozitiv pornit își folosește puterea atât timp (o lumină la intensitate mai mică, partea ei din putere), iar hubul spune câtă putere folosea apartamentul:

```text
asteapta 60
Dupa 60 min, consum 2230 W
```

Ține energia folosită de fiecare dispozitiv în wați-oră: wații înmulțiți cu minutele, împărțit la 60.

## Factura lunii

`energie` arată ce a consumat fiecare cameră în kilowați-oră (wați-oră împărțit la 1000), cu două zecimale. Apoi totalul și costul lui, la 1.20 lei pentru fiecare kWh, și dispozitivul care a consumat cel mai mult:

```text
energie
sufragerie: 2.08 kWh
birou: 0.00 kWh
bucatarie: 0.45 kWh
Total: 2.53 kWh, 3.04 lei
Cel mai mare consumator: calorifer
```

Înainte ca vreun dispozitiv să fi consumat energie, ultimul rând este `Cel mai mare consumator: niciunul`.

La final, ai grijă ca programul să nu se oprească niciodată cu o excepție:

- o comandă cu un număr greșit de cuvinte afișează cum se folosește: `Folosire: porneste <dispozitiv>`, `Folosire: intensitate <dispozitiv> <procent>`, `Folosire: seteaza <incalzitor> <temperatura>`, `Folosire: camera <camera> <porneste|opreste>` sau `Folosire: asteapta <minute>`
- un număr care nu e număr afișează `Nu e numar: jumatate`
