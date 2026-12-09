Clubul de economie al unui liceu din Cluj joacă un joc de bursă. Fiecare membru primește acțiuni de jucărie la o firmă inventată și le schimbă cu ceilalți. Până acum, o profesoară găsea de mână cumpărătorul pentru fiecare vânzător, pe o tablă albă. Tu vei scrie în Java chiar bursa: registrul de ordine. El păstrează fiecare ofertă de cumpărare și de vânzare, face o tranzacție de îndată ce un cumpărător și un vânzător se înțeleg asupra prețului și le spune tuturor ce au.

**Cum funcționează.** Programul citește comenzi și răspunde imediat la fiecare. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După fiecare comandă pe care o tastezi vine răspunsul:

```text
Bursa s-a deschis
vinde Dan 10 105
Ordinul 1: Dan vinde 10 la 105
vinde Eva 5 103
Ordinul 2: Eva vinde 5 la 103
vinde Radu 8 103
Ordinul 3: Radu vinde 8 la 103
cumpara Ana 4 100
Ordinul 4: Ana cumpara 4 la 100
registru
Vanzare:
  103 x 5  (Eva, ordinul 2)
  103 x 8  (Radu, ordinul 3)
  105 x 10  (Dan, ordinul 1)
Cumparare:
  100 x 4  (Ana, ordinul 4)
cumpara Mara 12 104
Ordinul 5: Mara cumpara 12 la 104
  Tranzactie: 5 la 103, Mara cumpara de la Eva
  Tranzactie: 7 la 103, Mara cumpara de la Radu
registru
Vanzare:
  103 x 1  (Radu, ordinul 3)
  105 x 10  (Dan, ordinul 1)
Cumparare:
  100 x 4  (Ana, ordinul 4)
vinde Ana 20 99
Ordinul 6: Ana vinde 20 la 99
  Ordinul 4 a fost anulat, Ana nu poate tranzactiona cu propriul ordin
registru
Vanzare:
  99 x 20  (Ana, ordinul 6)
  103 x 1  (Radu, ordinul 3)
  105 x 10  (Dan, ordinul 1)
Cumparare:
anuleaza 4
Ordinul 4 nu e in registru
piata Mara cumpara 20
Ordinul 7: Mara cumpara 20 la orice pret
  Tranzactie: 20 la 99, Mara cumpara de la Ana
jucatori
Ana: actiuni: -20, bani: 1980
Dan: actiuni: 0, bani: 0
Eva: actiuni: -5, bani: 515
Mara: actiuni: 32, bani: -3216
Radu: actiuni: -7, bani: 721
statistici
Ultimul pret: 99
Actiuni tranzactionate: 32
Pret mediu: 100.50
inchide
Bursa s-a inchis
```

Comenzile:

| Comanda                                        | Ce face                                                                     |
| ---------------------------------------------- | --------------------------------------------------------------------------- |
| `cumpara <jucator> <cantitate> <pret>`         | o ofertă de a cumpăra atâtea acțiuni, plătind cel mult acel preț pe fiecare |
| `vinde <jucator> <cantitate> <pret>`           | o ofertă de a vinde atâtea acțiuni, pe cel puțin acel preț fiecare          |
| `registru`                                     | arată ofertele care așteaptă                                                |
| `anuleaza <ordin>`                             | scoate o ofertă                                                             |
| `piata <jucator> <cumpara\|vinde> <cantitate>` | cumpără sau vinde la orice preț                                             |
| `jucatori`                                     | ce are fiecare jucător                                                      |
| `statistici`                                   | numere despre tranzacții                                                    |
| `inchide`                                      | oprește programul                                                           |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul   | Ce înseamnă                                                                              |
| ---------- | ---------------------------------------------------------------------------------------- |
| acțiune    | o mică parte dintr-o firmă, pe care oamenii o cumpără și o vând                          |
| ordin      | o ofertă de a cumpăra sau de a vinde acțiuni                                             |
| tranzacție | un cumpărător și un vânzător se înțeleg, iar acțiunile își schimbă stăpânul              |
| registru   | toate ordinele care așteaptă o tranzacție, cumpărătorii pe o parte și vânzătorii pe alta |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește comenzile în caseta cu rezultatul. `inchide` oprește programul.

Construiește programul pas cu pas, într-un singur `Main.java`. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele fac tranzacții în alte zile. Dacă trec toate, ai terminat proiectul.

## Ordine

Citește fiecare rând cu un `Scanner` (`nextLine()`) și împarte-l în cuvinte. Afișează `Bursa s-a deschis`, apoi citește comenzi până la `inchide`, și atunci afișează `Bursa s-a inchis`. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: striga`.

`cumpara <jucator> <cantitate> <pret>` și `vinde <jucator> <cantitate> <pret>` fac un ordin. Cantitățile și prețurile sunt numere întregi mai mari ca 0. Ordinele sunt numerotate de la 1:

```text
vinde Dan 10 105
Ordinul 1: Dan vinde 10 la 105
```

Fă o clasă `Order` cu numărul, jucătorul, partea (cumpărare sau vânzare), cantitatea și prețul lui.

## Registrul

Ordinele care așteaptă o tranzacție sunt în registru, cu o parte pentru cumpărători și una pentru vânzători. Fiecare parte are nevoie mereu de cel mai bun ordin al ei primul:

- pentru cumpărători, cel care plătește cel mai mult
- pentru vânzători, cel care cere cel mai puțin
- la același preț, ordinul mai vechi

Un `PriorityQueue` cu un `Comparator` face exact asta. Pentru cumpărători:

```java
Comparator.comparingInt((Order o) -> -o.price).thenComparingInt(o -> o.id)
```

`registru` arată amândouă părțile, fiecare cu cel mai bun ordin primul:

```text
Vanzare:
  103 x 5  (Eva, ordinul 2)
  103 x 8  (Radu, ordinul 3)
  105 x 10  (Dan, ordinul 1)
Cumparare:
  100 x 4  (Ana, ordinul 4)
```

Un `PriorityQueue` ține în față doar cel mai bun ordin. Ca să le scrii pe toate în ordine, copiază-le într-o listă și sorteaz-o cu același comparator.

## Potrivirea

Când vine un ordin nou, întâi face tranzacții cu cele mai bune ordine de pe partea cealaltă, cât timp prețurile se potrivesc:

- o cumpărare face tranzacții cu vânzătorii care nu cer mai mult decât prețul ei
- o vânzare face tranzacții cu cumpărătorii care nu plătesc mai puțin decât prețul ei

Tranzacția se face la prețul ordinului care aștepta deja:

```text
cumpara Mara 12 104
Ordinul 5: Mara cumpara 12 la 104
  Tranzactie: 5 la 103, Mara cumpara de la Eva
  Tranzactie: 7 la 103, Mara cumpara de la Radu
```

Un ordin care nu face nicio tranzacție intră în registru.

## O parte dintr-un ordin

Cantitățile nu sunt aproape niciodată aceleași. O tranzacție se face pentru cea mai mică dintre cele două cantități. Ordinul care nu mai are nimic iese din registru (sau nu mai intră), iar celălalt păstrează ce i-a rămas. Cele 8 acțiuni ale lui Radu de mai sus sunt acum 1 în registru.

Un ordin nou căruia îi mai rămân acțiuni după tranzacții intră în registru cu ele și spune asta: `  Raman in registru: 4`.

Încă o regulă: nimeni nu face tranzacții cu el însuși. Când cel mai bun ordin care așteaptă e al aceluiași jucător ca ordinul nou, ordinul vechi e anulat întâi: `  Ordinul 4 a fost anulat, Ana nu poate tranzactiona cu propriul ordin`.

## Anulări și ordine la piață

- `anuleaza <ordin>` scoate un ordin din registru: `Ordinul 4 a fost anulat`. Dacă nu e în registru, afișează `Ordinul 4 nu e in registru`
- `piata <jucator> <cumpara|vinde> <cantitate>` face tranzacții la orice preț are registrul, întâi cel mai bun, până își ia toate acțiunile: `Ordinul 7: Mara cumpara 20 la orice pret`. Un ordin la piață nu așteaptă niciodată în registru. Ce nu poate lua se pierde: `  Neexecutate: 5, nu mai e nimeni cu care sa tranzactioneze`

## Cine ce are

Fiecare jucător pornește cu 0 acțiuni și 0 bani. Cumpărarea adaugă acțiuni și ia bani, iar vânzarea face invers. Amândouă pot coborî sub 0: e un joc.

`jucatori` scrie pe toți cei care au făcut un ordin, după nume:

```text
Ana: actiuni: -20, bani: 1980
Dan: actiuni: 0, bani: 0
```

`statistici` arată prețul ultimei tranzacții, câte acțiuni s-au tranzacționat și prețul mediu plătit, cu două zecimale. Înainte de orice tranzacție, afișează `Inca nu sunt tranzactii`.

La final, datele greșite:

- `cumpara`, `vinde`, `piata` și `anuleaza` cu cuvinte greșite afișează cum se folosesc: `Folosire: cumpara <jucator> <cantitate> <pret>` și așa mai departe
- un număr care nu e număr afișează `Nu e numar: zece`
- 0 sau mai puțin afișează `Cantitatile si preturile sunt numere intregi mai mari ca 0`

Profesoara nu mai are nevoie de tabla albă.
