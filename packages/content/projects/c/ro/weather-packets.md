Pe dealurile din jurul unui parc național stau mici stații meteo. Merg cu o baterie și un radio minuscul, așa că fiecare mesaj trebuie să fie cât se poate de scurt: fiecare stație își trimite tot raportul ca un singur număr de 32 de biți, cu fiecare măsurătoare strânsă în câțiva dintre acești biți. Tu vei scrie în C receptorul de la biroul parcului. El despachetează fiecare raport cu operații pe biți, aruncă rapoartele stricate, ține un rezumat pentru fiecare stație și poate și să împacheteze un raport, ca să testeze stații noi.

**Cum funcționează.** Programul citește comenzi și răspunde imediat la fiecare. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După fiecare comandă pe care o tastezi vine răspunsul:

```text
Receptor pornit
pachet 399E0060
Pachetul 1 de la statia 3
0011 1001100111 1000000 00001100 000
Temperatura 21.5 C, umiditate 64%, vant 12 km/h
pachet 359AC0F6
Pachetul 2 de la statia 3
0011 0101100110 1011000 00011110 110
Temperatura -4.2 C, umiditate 88%, vant 30 km/h
Ploua
Baterie descarcata
pachet 7BB8A028
Pachetul 3 de la statia 7
0111 1011101110 0010100 00000101 000
Temperatura 35.0 C, umiditate 20%, vant 5 km/h
pachet 3A3E0000
Pachetul 4 de la statia 3
0011 1010001111 1000000 00000000 000
Temperatura 25.5 C, umiditate 64%, vant 0 km/h
pachet 3A1C0001
Pachetul 5 de la statia 3
0011 1010000111 0000000 00000000 001
Respins: eroare de senzor
pachet 7BBBC028
Pachetul 6 de la statia 7
0111 1011101110 1111000 00000101 000
Respins: umiditate 120
pachet 399A4084
Pachetul 7 de la statia 3
0011 1001100110 1001000 00010000 100
Temperatura 21.4 C, umiditate 72%, vant 16 km/h
Ploua
statii
Statia 3: 4 pachete, intre -4.2 si 25.5 C, cu ploaie: 2
Statia 7: 1 pachet, intre 35.0 si 35.0 C, cu ploaie: 0
codifica 3 21.5 64 12 0 0
0x399E0060
codifica 16 20 50 5 0 0
In afara limitelor
codifica 3 -4.2 88 30 1 1
0x359AC0F6
pachet zz
Folosire: pachet <hex>
asculta
Comanda necunoscuta: asculta
iesire
Receptor oprit
```

Comenzile:

| Comanda                                                                 | Ce face                                  |
| ----------------------------------------------------------------------- | ---------------------------------------- |
| `pachet <hex>`                                                          | primește un pachet, scris în hexazecimal |
| `statii`                                                                | un rezumat al fiecărei stații            |
| `codifica <statie> <temperatura> <umiditate> <vant> <ploaie> <baterie>` | împachetează un raport într-un pachet    |
| `iesire`                                                                | oprește programul                        |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul    | Ce înseamnă                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------- |
| bit         | un 0 sau un 1. Un număr de 32 de biți are bitul 31 în stânga și bitul 0 în dreapta           |
| câmp        | un grup de biți care ține o măsurătoare                                                      |
| indicator   | un singur bit care spune da (1) sau nu (0)                                                   |
| mască       | un număr cu 1 acolo unde vrei să păstrezi biții: `p & masca` îi păstrează doar pe aceia      |
| hexazecimal | numere scrise cu 16 cifre: de la `0` la `9`, apoi de la `A` la `F`. Fiecare cifră are 4 biți |

**Ca să încerci programul**, apasă Rulează și tastează comenzile în caseta cu rezultatul, câte una pe fiecare rând. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur fișier C. Fiecare pas adaugă o comandă sau o regulă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele trimit alte pachete. Dacă trec toate, ai terminat proiectul.

## Pachetul

Un pachet are 32 de biți. Acestea sunt câmpurile lui:

| Biții          | Ce țin                                   |
| -------------- | ---------------------------------------- |
| de la 31 la 28 | numărul stației, de la 0 la 15           |
| de la 27 la 18 | temperatura, în zecimi de grad, plus 400 |
| de la 17 la 11 | umiditatea, în procente                  |
| de la 10 la 3  | viteza vântului, în km/h                 |
| 2              | 1 când plouă                             |
| 1              | 1 când bateria e descărcată              |
| 0              | 1 când un senzor e stricat               |

Afișează `Receptor pornit` la început. Apoi citește comenzi până când cineva tastează `iesire`, și atunci afișează `Receptor oprit`. Citește fiecare cuvânt de comandă cu `scanf("%s", cmd)` și folosește `strcmp` ca să vezi care este. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: asculta` și sari peste restul rândului lui cu `scanf("%*[^\n]")`.

## Primește un pachet

`pachet <hex>` primește un pachet scris în hexazecimal, ca `399E0060`. `scanf("%x", &p)` îl citește într-un `unsigned int`. Folosește numere fără semn pentru tot în acest proiect: atunci o mutare la dreapta nu aduce niciodată un bit de semn.

Numerotează pachetele de la 1. Afișează al câtelea pachet este și ce stație l-a trimis, apoi cei 32 de biți ai lui, cu un spațiu între câmpuri:

```text
pachet 399E0060
Pachetul 1 de la statia 3
0011 1001100111 1000000 00001100 000
```

Bitul `b` din `p` este `(p >> b) & 1`. Pentru stație, mută pachetul cu 28 de biți la dreapta: rămân doar cei patru biți din stânga.

## Temperatură, umiditate, vânt

Un câmp din mijlocul pachetului iese în două mișcări. Întâi mută-l în jos până la bitul 0, apoi păstrează doar biții lui cu o mască. Temperatura are 10 biți, așa că masca ei este `0x3FF` (zece de 1): `(p >> 18) & 0x3FF`. Apoi scade 400 și împarte la zece.

Umiditatea are 7 biți, iar vântul 8, așa că le afli măștile la fel.

```text
Temperatura 21.5 C, umiditate 64%, vant 12 km/h
```

Afișează temperaturile cu o zecimală. Ține minte că `%` se scrie `%%` în `printf`.

## Indicatori

Cei trei biți de jos sunt indicatori. `p & 4` nu e zero exact atunci când bitul 2 e 1. După măsurători, afișează câte un rând pentru fiecare indicator care e 1:

```text
pachet 359AC0F6
Pachetul 2 de la statia 3
0011 0101100110 1011000 00011110 110
Temperatura -4.2 C, umiditate 88%, vant 30 km/h
Ploua
Baterie descarcata
```

## Pachete stricate

Un mesaj radio poate ajunge stricat, iar un senzor se poate opri. După ce afișezi biții, refuză un pachet când:

- umiditatea lui e peste 100: `Respins: umiditate 120`
- bitul lui de senzor (bitul 0) e 1: `Respins: eroare de senzor`

Verifică-le în ordinea asta. Atunci nu afișa nicio măsurătoare și nu păstra nimic din pachet. Un pachet respins își primește totuși numărul.

## Rezumatul stațiilor

`statii` scrie fiecare stație care a trimis cel puțin un pachet bun, după număr. Pentru fiecare: câte pachete bune, temperatura ei cea mai mică și cea mai mare și câte pachete au spus că plouă:

```text
statii
Statia 3: 4 pachete, intre -4.2 si 25.5 C, cu ploaie: 2
Statia 7: 1 pachet, intre 35.0 si 35.0 C, cu ploaie: 0
```

Pentru un singur pachet scrie `1 pachet`, iar de la 20 în sus punem „de”: `20 de pachete`. Regula ține de ultimele două cifre: `101 pachete`, dar `120 de pachete`.

Înainte de orice pachet bun, afișează `Inca nu sunt pachete`. Pot exista doar 16 stații, așa că ajunge un tablou de 16 structuri, câte una pentru fiecare număr de stație.

## Împachetează un raport

Ca să testeze stații noi, biroul împachetează rapoarte în sens invers. `codifica <statie> <temperatura> <umiditate> <vant> <ploaie> <baterie>` construiește pachetul și îl afișează în hexazecimal cu opt cifre (`0x%08X`):

```text
codifica 3 21.5 64 12 0 0
0x399E0060
codifica 3 -4.2 88 30 1 1
0x359AC0F6
```

Transformă temperatura în zecimi plus 400, rotunjită la cea mai apropiată zecime. Apoi mută fiecare câmp în sus la locul lui cu `<<` și pune-le împreună cu `|`.

O valoare prea mare sau prea mică pentru câmpul ei afișează `In afara limitelor`: o stație peste 15, o temperatură sub -40.0 sau peste 62.3, o umiditate peste 100, un vânt peste 255 sau un indicator care nu e 0 sau 1.

Dă hexazecimalul primit înapoi lui `pachet` (cu `0x` sau fără: `%x` le ia pe amândouă) și ies aceleași valori.

La final, două comenzi greșite:

- un `pachet` fără un număr hexazecimal afișează `Folosire: pachet <hex>`
- un `codifica` fără șase numere afișează `Folosire: codifica <statie> <temperatura> <umiditate> <vant> <ploaie> <baterie>`
