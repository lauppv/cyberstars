Forno e o pizzerie mică, cu un singur scuter de livrare. Primește comenzi la telefon și le scrie într-un carnețel. Bucătarul calculează în cap prețurile celor trei mărimi, uită de oferta pentru comenzile mari, iar seara nimeni nu știe ce pizza s-a vândut cel mai bine. Tu vei scrie în Java programul de comenzi de la tejghea. El știe meniul și mărimile, face fiecare comandă cu tot cu extra, aplică oferta, adaugă livrarea și face un raport la închidere.

**Cum funcționează.** Programul citește întâi meniul, apoi comenzi, și răspunde imediat la fiecare comandă. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După rândurile pe care le tastezi vin răspunsurile programului:

```text
4
Margherita 25
Diavola 32
Funghi 28
Quattro 35
Pizze in meniu: 4
meniu
Margherita mica 20.00 medie 25.00 mare 32.50
Diavola mica 25.60 medie 32.00 mare 41.60
Funghi mica 22.40 medie 28.00 mare 36.40
Quattro mica 28.00 medie 35.00 mare 45.50
comanda Ana
Comanda 1 pentru Ana
adauga 1 Margherita mare
Am adaugat Margherita mare la comanda 1, 32.50
adauga 1 Diavola mica ardei
Am adaugat Diavola mica +ardei la comanda 1, 28.60
adauga 1 Hawaii mare
Hawaii nu e in meniu
adauga 1 Funghi medie cascaval masline
Am adaugat Funghi medie +cascaval +masline la comanda 1, 34.00
arata 1
Comanda 1 pentru Ana
  Margherita mare 32.50
  Diavola mica +ardei 28.60
  Funghi medie +cascaval +masline 34.00
  Oferta: cea mai ieftina pizza gratis -28.60
Total: 66.50
trimite 1 5
Comanda 1 a plecat la Ana, livrare 7.00, total 73.50
comanda Dan
Comanda 2 pentru Dan
adauga 2 Quattro mare
Am adaugat Quattro mare la comanda 2, 45.50
adauga 2 Quattro medie sunca
Am adaugat Quattro medie +sunca la comanda 2, 38.00
trimite 2 2.5
Comanda 2 a plecat la Dan, livrare 5.00, total 88.50
raport
Comenzi trimise: 2
Incasari: 162.00
Quattro: 2
Diavola: 1
Funghi: 1
Margherita: 1
inchide
Inchis pentru azi
```

Comenzile:

| Comanda                                        | Ce face                                 |
| ---------------------------------------------- | --------------------------------------- |
| `meniu`                                        | arată fiecare pizza în cele trei mărimi |
| `comanda <client>`                             | deschide o comandă                      |
| `adauga <comanda> <pizza> <marime> [extra...]` | adaugă o pizza la o comandă             |
| `arata <comanda>`                              | arată o comandă și totalul ei           |
| `trimite <comanda> <km>`                       | trimite o comandă cu scuterul           |
| `raport`                                       | ce s-a vândut azi                       |
| `inchide`                                      | oprește programul                       |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul | Ce înseamnă                                                                       |
| -------- | --------------------------------------------------------------------------------- |
| extra    | ceva în plus pe o pizza: `cascaval`, `masline`, `ardei` sau `sunca`, 3.00 fiecare |
| ofertă   | la trei pizza sau mai multe, cea mai ieftină e gratis                             |
| încasări | toți banii aduși de comenzi                                                       |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește rândurile în caseta cu rezultatul. `inchide` oprește programul.

Construiește programul pas cu pas, într-un singur `Main.java`. Fiecare pas adaugă o comandă sau o regulă, iar comenzile de la pașii de dinainte merg în continuare. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele joacă alte seri de comenzi. Dacă trec toate, ai terminat proiectul.

## Meniul

Citește fiecare rând cu un `Scanner` (`nextLine()`) și împarte-l în cuvinte. Programul citește întâi meniul. Primul rând spune câte pizza sunt. Apoi vine câte un rând pentru fiecare pizza: numele ei (un cuvânt) și prețul ei la mărimea medie:

```text
4
Margherita 25
Diavola 32
Funghi 28
Quattro 35
```

Păstrează meniul într-un `Map` de la nume la preț. Un `LinkedHashMap` păstrează ordinea în care au venit pizzele. Afișează `Pizze in meniu: 4`, apoi citește comenzi până când bucătarul tastează `inchide`, și atunci afișează `Inchis pentru azi`. Pentru orice alt cuvânt, afișează `Nu inteleg: coace`.

## Trei mărimi

O pizza are trei mărimi, care fac un `enum` bun:

| Mărimea | Prețul                          |
| ------- | ------------------------------- |
| `MICA`  | de 0.8 ori prețul mărimii medii |
| `MEDIE` | prețul mărimii medii            |
| `MARE`  | de 1.3 ori prețul mărimii medii |

Dă-i enumului un câmp pentru acel număr, pus în constructorul lui.

`meniu` afișează fiecare pizza cu prețul ei la fiecare mărime, cu două zecimale:

```text
meniu
Margherita mica 20.00 medie 25.00 mare 32.50
Diavola mica 25.60 medie 32.00 mare 41.60
Funghi mica 22.40 medie 28.00 mare 36.40
Quattro mica 28.00 medie 35.00 mare 45.50
```

Mărimea se afișează cu litere mici: `name()` dă `MARE`, iar o metodă a enumului o poate face `mare`.

## Comenzi

`comanda <client>` deschide o comandă. Comenzile sunt numerotate de la 1:

```text
comanda Ana
Comanda 1 pentru Ana
```

`adauga <comanda> <pizza> <marime> [extra...]` adaugă o pizza la o comandă. Fiecare extra costă 3.00:

```text
adauga 1 Margherita mare
Am adaugat Margherita mare la comanda 1, 32.50
adauga 1 Diavola mica ardei
Am adaugat Diavola mica +ardei la comanda 1, 28.60
```

Refuză, fără să adaugi nimic, când:

| Răspunsul                           | Când                                                                                                                             |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `Nu exista comanda 3`               | comanda nu există                                                                                                                |
| `Hawaii nu e in meniu`              | pizza nu e în meniu                                                                                                              |
| `Marimile sunt mica, medie si mare` | mărimea nu e una dintre cele trei. `Size.valueOf` aruncă o `IllegalArgumentException` pentru orice altceva, iar tu o poți prinde |
| `Nu avem ananas ca extra`           | un extra nu e unul dintre cele patru                                                                                             |

Mărimea poate fi tastată cu litere mici sau mari.

Fă o clasă `Order` care își păstrează elementele și o clasă pentru un element care își știe pizza, mărimea, lista de extra și prețul. Dă-i elementului un `toString()` care îl scrie așa cum se afișează.

## Arată o comandă

`arata <comanda>` afișează comanda, câte un element pe fiecare rând cu două spații în față, și totalul:

```text
arata 1
Comanda 1 pentru Ana
  Margherita mare 32.50
  Diavola mica +ardei 28.60
Total: 61.10
```

## Oferta

La trei pizza sau mai multe într-o comandă, cea mai ieftină e gratis. `arata` adaugă un rând pentru ea înainte de total, iar totalul e mai mic:

```text
arata 1
Comanda 1 pentru Ana
  Margherita mare 32.50
  Diavola mica +ardei 28.60
  Funghi medie +cascaval +masline 34.00
  Oferta: cea mai ieftina pizza gratis -28.60
Total: 66.50
```

Prețul care contează e prețul întreg al elementului, cu tot cu extra. Lasă clasa `Order` să-și calculeze singură subtotalul, oferta și totalul, în metode.

## Livrarea

`trimite <comanda> <km>` trimite comanda cu scuterul. Livrarea costă 5.00, plus 1.00 pentru fiecare kilometru sau parte de kilometru după primii 3. E gratis când comanda costă 100.00 sau mai mult după ofertă:

```text
trimite 1 5
Comanda 1 a plecat la Ana, livrare 7.00, total 73.50
```

După ce o comandă a fost trimisă, nu se mai poate schimba: `adauga` și `trimite` afișează `Comanda 1 e deja pe drum`. O comandă fără nicio pizza nu poate fi trimisă: `Comanda 2 e goala`. După ce e trimisă, `arata` scrie livrarea înainte de total: `  Livrare 7.00`.

## La închidere

`raport` numără comenzile trimise, banii aduși de ele (totalurile, cu livrare) și câte pizza din fiecare au plecat, întâi cea mai vândută, și după nume când două sunt la egalitate:

```text
raport
Comenzi trimise: 2
Incasari: 162.00
Quattro: 2
Diavola: 1
Funghi: 1
Margherita: 1
```

Contează doar pizzele din comenzile trimise. Un `HashMap` de la pizza la număr, cu `merge`, le ține. Apoi o listă a numelor, sortată cu un comparator, le afișează în ordine.

## Date greșite

Telefonul sună în timp ce bucătarul tastează. Programul tău nu trebuie să se oprească niciodată cu o excepție:

- o comandă cu prea puține cuvinte afișează cum se folosește: `Folosire: comanda <client>`, `Folosire: adauga <comanda> <pizza> <marime> [extra]`, `Folosire: arata <comanda>` sau `Folosire: trimite <comanda> <km>`
- un număr de comandă sau o distanță care nu e număr afișează `Nu e numar: doi`, cu cuvântul așa cum a fost tastat
- un rând gol e sărit

Prinde `NumberFormatException` acolo unde citești numere. Poți și să arunci o `IllegalArgumentException` cu rândul de afișat și s-o prinzi o singură dată în jurul întregii comenzi: atunci toate mesajele sunt într-un singur loc.
