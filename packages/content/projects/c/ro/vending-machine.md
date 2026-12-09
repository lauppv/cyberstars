Automatul de gustări din holul unei clădiri a universității primește un creier nou. Cel vechi lua monede și nu dădea niciodată rest. Tu vei scrie în C programul din cel nou. El își știe produsele și prețurile, ia monede, dă gustarea și restul în monede adevărate din tuburile lui de monede și îi spune tehnicianului ce s-a vândut.

**Cum funcționează.** Programul citește întâi produsele, apoi comenzi, și răspunde imediat la fiecare comandă. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După rândurile pe care le tastezi vin răspunsurile automatului:

```text
2
A1 Guma 150 3
A2 Ceai 330 1
Produse incarcate: 2
moneda 500
Credit: 5.00
cumpara A2
Monede date: 100 50 10 10
Poftim: Ceai
moneda 500
Credit: 5.00
cumpara A2
Ceai s-a terminat
restituie
Monede date: 500
moneda 10
Credit: 0.10
moneda 10
Credit: 0.20
moneda 50
Credit: 0.70
cumpara A1
Guma costa 1.50, credit 0.70
moneda 100
Credit: 1.70
cumpara A1
Monede date: 10 10
Poftim: Guma
raport
Guma: vandute 1
Ceai: vandute 1
Incasat: 4.80
Monede: 6x500 5x100 5x50 3x10
iesire
La revedere
```

Comenzile:

| Comanda                  | Ce face                                                           |
| ------------------------ | ----------------------------------------------------------------- |
| `lista`                  | arată produsele, prețurile lor și câte au mai rămas               |
| `moneda <valoare>`       | introduce o monedă                                                |
| `cumpara <cod>`          | cumpără produsul din acel loc                                     |
| `restituie`              | dă banii înapoi                                                   |
| `reumple <cod> <bucati>` | tehnicianul adaugă produse într-un loc                            |
| `raport`                 | ce s-a vândut, cât a încasat automatul și ce monede sunt înăuntru |
| `iesire`                 | oprește programul                                                 |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul | Ce înseamnă                                                                |
| -------- | -------------------------------------------------------------------------- |
| loc      | locul unui produs în automat, cu un cod ca `A1`                            |
| credit   | banii introduși și încă necheltuiți                                        |
| rest     | banii pe care automatul îi dă înapoi când creditul e mai mare decât prețul |
| tub      | locul din automat pentru un fel de monedă                                  |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește rândurile în caseta cu rezultatul. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur fișier C. Fiecare pas adaugă o comandă sau o regulă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele încearcă alte automate. Dacă trec toate, ai terminat proiectul.

## Încarcă produsele

Automatul citește întâi ce are înăuntru. Primul rând spune câte produse sunt (cel mult 20). Apoi vine câte un rând pentru fiecare produs: codul locului, numele (un singur cuvânt), prețul și câte bucăți sunt în loc:

```text
3
A1 Apa 250 2
A2 Chipsuri 380 1
B1 Cafea 420 3
```

Prețurile sunt în bani, ca numere întregi: `250` înseamnă 2.50 lei. Banii ca numere întregi sunt mereu exacți, în timp ce numerele `float` se rotunjesc uneori. Păstrează produsele într-un tablou de structuri.

Afișează `Produse incarcate: 3`. Apoi citește comenzi până când tehnicianul tastează `iesire`, și atunci afișează `La revedere`. Citește fiecare cuvânt de comandă cu `scanf("%s", cmd)` și folosește `strcmp` ca să vezi care este. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: danseaza`.

## Arată produsele

`lista` afișează fiecare produs în ordinea în care a fost încărcat, cu prețul în lei cu două zecimale și câte bucăți au mai rămas:

```text
lista
A1 Apa 2.50 (ramase: 2)
A2 Chipsuri 3.80 (ramase: 1)
B1 Cafea 4.20 (ramase: 3)
```

Un loc gol arată `(epuizat)` în locul numărului de bucăți rămase.

Scrie o funcție care afișează banii ca lei: `%d.%02d`, cu o împărțire și un rest la 100. Fiecare pas următor o folosește.

## Introdu monede

`moneda <valoare>` ia o monedă. Automatul cunoaște patru valori: 10, 50, 100 și 500 de bani. Fiecare monedă pe care o ia se adună la credit:

```text
moneda 100
Credit: 1.00
moneda 20
Moneda refuzata: 20
moneda 100
Credit: 2.00
```

## Cumpără

`cumpara <cod>` vinde un produs când creditul ajunge pentru prețul lui. Deocamdată, spune doar asta și folosește tot creditul (restul vine la pasul următor):

```text
cumpara A1
Poftim: Apa
```

Locul are un produs mai puțin, iar creditul e din nou 0. Refuză, fără să schimbi nimic, când:

- niciun loc nu are acel cod: `Nu exista produsul A9`
- locul e gol: `Chipsuri s-a terminat`
- creditul e prea mic: `Chipsuri costa 3.80, credit 2.00`

Verifică-le în ordinea asta.

## Restul, în monede adevărate

Automatul are câte un tub pentru fiecare fel de monedă, iar fiecare tub pornește cu 5 monede. Fiecare monedă introdusă intră în tubul ei, iar restul iese din tuburi, întâi monedele cele mai mari: câte monede de 500 încap și are tubul, apoi de 100, apoi de 50, apoi de 10. Înainte de `Poftim: ...`, afișează monedele care ies:

```text
moneda 500
Credit: 5.00
cumpara A2
Monede date: 100 10 10
Poftim: Chipsuri
```

Când nu e rest, nu afișa niciun rând `Monede date`.

Când tuburile nu pot da restul exact, automatul nu vinde nimic. Spune asta, dă înapoi tot creditul în monede și păstrează produsul:

```text
cumpara B1
Doar suma exacta, returnez 5.00
Monede date: 500
```

Calculează întâi ce monede ai folosi și scoate-le din tuburi doar când știi că restul iese.

## Dă banii înapoi

`restituie` dă creditul înapoi în monede, ca pe un rest:

```text
moneda 50
Credit: 0.50
restituie
Monede date: 50
```

Fără credit, afișează `Nu ai credit`.

## Vizita tehnicianului

Două comenzi sunt pentru tehnician:

- `reumple <cod> <bucati>` adaugă produse într-un loc și afișează `Chipsuri: ramase 4`. Pentru un cod care nu e un loc, afișează `Nu exista produsul A9`
- `raport` scrie fiecare produs vândut cel puțin o dată de la pornire, cu câte bucăți. Apoi cât a încasat automatul și câte monede sunt în fiecare tub:

```text
raport
Apa: vandute 1
Chipsuri: vandute 1
Cafea: vandute 1
Incasat: 10.50
Monede: 7x500 6x100 5x50 0x10
```

Tubul de 10 bani e gol: tehnicianul va aduce altele înainte ca automatul să înceapă să refuze.

## Date greșite

Oamenii dintr-un hol apasă orice. Programul tău nu trebuie să se oprească niciodată cu o eroare sau să se învârtă la nesfârșit:

- o `moneda` cu o valoare care nu e număr: afișează `Folosire: moneda <valoare>` și sari peste acel cuvânt
- un `reumple` fără un cod și un număr întreg de cel puțin 1: afișează `Folosire: reumple <cod> <bucati>` și sari peste un număr de bucăți care nu e număr
- citește numele și codurile cu o lățime, ca `%31s`, ca un cuvânt lung să nu treacă de capătul tabloului lui

`scanf` dă înapoi câte valori a citit. Când sunt mai puține decât ai cerut, datele de intrare nu au fost cum te așteptai. Când primul `scanf` din buclă nu citește nimic, datele de intrare s-au terminat: oprește-te ca și cum s-ar fi tastat `iesire`.
