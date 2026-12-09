Supermarketul de lângă casa Anei pune case de autoservire, la care clienții scanează și plătesc fără casier. O astfel de casă spune nu foarte des: codul acela nu există, pune întâi bananele pe cântar, un angajat trebuie să-ți verifice vârsta înainte de vin, cardul tău a fost refuzat. Tu vei scrie în Java programul casei, iar fiecare dintre acele „nu” va fi o excepție a ei: aruncată acolo unde e găsită problema și prinsă acolo unde i se spune clientului.

**Cum funcționează.** Programul citește întâi produsele, apoi comenzi, și răspunde imediat la fiecare comandă. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După rândurile pe care le tastezi vin răspunsurile casei:

```text
5
101 Lapte 6.50 bucata
102 Paine 4.20 bucata
201 Banane 7.90 kg
301 Bere 5.00 alcool
302 Vin 32.00 alcool
Casa e gata, produse: 5
scaneaza 101 2
Lapte x2 13.00
scaneaza 999
Produs necunoscut: 999
scaneaza 201
Pune intai pe cantar: Banane
cantareste 201 1250
Banane 1250 g 9.88
cantareste 101 300
Lapte: nu se vinde la kilogram
scaneaza 301 2
Asteapta un angajat care sa-ti verifice varsta
total
De plata: 22.88, asteapta un angajat: 2
plateste numerar 50
Asteapta un angajat care sa-ti verifice varsta
angajat 25
Bere x1 5.00 (varsta verificata)
Bere x1 5.00 (varsta verificata)
scaneaza 302
Asteapta un angajat care sa-ti verifice varsta
angajat 16
Ne pare rau, fara Vin sub 18 ani
total
De plata: 32.88
plateste numerar 20
Mai lipsesc 12.88
plateste card 12
Un PIN are 4 cifre
plateste card 1234
Platit 32.88 cu cardul
Bon:
  Lapte x2 13.00
  Banane 1250 g 9.88
  Bere x1 5.00
  Bere x1 5.00
  Total 32.88
plateste card 1234
Nu e nimic de plata
iesire
Vanzari: 1, incasari: 32.88, incercari de plata: 5
```

Comenzile:

| Comanda                      | Ce face                                      |
| ---------------------------- | -------------------------------------------- |
| `scaneaza <cod> [cantitate]` | scanează un produs, o dată sau de atâtea ori |
| `cantareste <cod> <grame>`   | pune pe cântar un produs vândut la kilogram  |
| `angajat <varsta>`           | un angajat verifică vârsta clientului        |
| `total`                      | cât are clientul de plătit până acum         |
| `plateste numerar <suma>`    | plătește cu bani                             |
| `plateste card <PIN>`        | plătește cu un card și PIN-ul lui            |
| `iesire`                     | oprește programul                            |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul            | Ce înseamnă                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| cod de bare         | numărul de pe un produs, aici ca `101`                                                              |
| coș                 | produsele scanate și încă neplătite                                                                 |
| PIN                 | codul secret de 4 cifre al unui card                                                                |
| excepție            | un obiect pe care Java îl aruncă atunci când ceva merge prost și pe care un `catch` îl poate prinde |
| excepție verificată | o excepție pe care Java te obligă fie s-o prinzi, fie s-o numești cu `throws`                       |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește rândurile în caseta cu rezultatul. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur `Main.java`. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îți trimit alți clienți la casă. Dacă trec toate, ai terminat proiectul.

## Produsele

Citește fiecare rând cu un `Scanner` (`nextLine()`) și împarte-l în cuvinte. Casa citește întâi produsele: câte sunt, apoi câte un rând pentru fiecare: codul de bare, numele, prețul și cum se vinde: `bucata` (la bucată), `kg` (prețul e pentru un kilogram) sau `alcool`:

```text
5
101 Lapte 6.50 bucata
102 Paine 4.20 bucata
201 Banane 7.90 kg
301 Bere 5.00 alcool
302 Vin 32.00 alcool
```

Ține prețurile în bani, ca `int` (`Math.round(pret * 100)`), ca toate sumele să fie exacte. Afișează `Casa e gata, produse: 5`, apoi citește comenzi până la `iesire`. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: danseaza`.

## Scanarea și prima ta excepție

`scaneaza <cod> [cantitate]` pune un produs în coș, o dată, sau de atâtea ori cât spune cantitatea de după el. Afișează rândul cu prețul lui:

```text
scaneaza 101 2
Lapte x2 13.00
```

Un cod de bare care nu există e prima problemă și primește clasa ei: `UnknownProductException`. Ea extinde o clasă a ta, `KioskException`, care extinde `Exception`.

Scrie metoda care găsește un produs așa încât să **arunce** această excepție. E o excepție verificată, așa că metoda are nevoie de `throws UnknownProductException` în semnătura ei. Apoi prinde `KioskException` o singură dată, în jurul întregii comenzi, și afișează-i mesajul:

```text
scaneaza 999
Produs necunoscut: 999
```

Fiecare problemă următoare e o altă clasă care extinde `KioskException`, așa că un singur `catch` se ocupă de toate.

## Produse vândute la kilogram

Scanarea unui produs `kg` aruncă o `WeighFirstException`: `Pune intai pe cantar: Banane`.

`cantareste <cod> <grame>` îl pune pe cântar în schimb. Prețul lui e prețul pe kilogram înmulțit cu gramele și împărțit la 1000, rotunjit la cel mai apropiat ban (o jumătate se rotunjește în sus, cum face `Math.round`):

```text
cantareste 201 1250
Banane 1250 g 9.88
```

Cântărirea unui produs care nu se vinde la kilogram afișează `Lapte: nu se vinde la kilogram`.

## Verificarea vârstei

Scanarea unui produs `alcool` îl pune deoparte, să aștepte un angajat, și aruncă o `StaffNeededException`: `Asteapta un angajat care sa-ti verifice varsta`. Cu o cantitate, așteaptă atâtea bucăți, fiecare separat.

`angajat <varsta>` e angajatul care verifică buletinul clientului:

- de la 18 ani în sus, fiecare produs care așteaptă intră în coș, fiecare cu `Bere x1 5.00 (varsta verificata)`
- mai mic, fiecare afișează `Ne pare rau, fara Vin sub 18 ani` și rămâne afară
- când nu așteaptă nimic, afișează `Nimic nu are nevoie de un angajat`

`total` arată cât are clientul de plătit până acum și câte produse așteaptă, dacă așteaptă vreunul: `De plata: 22.88, asteapta un angajat: 2`.

## Plata

`plateste numerar <suma>` și `plateste card <PIN>` încheie cumpărăturile. Fiecare problemă e o `PaymentException` cu mesajul ei. Dar dacă niște produse așteaptă un angajat, `plateste` aruncă din nou `StaffNeededException`.

| Mesajul                             | Când                                   |
| ----------------------------------- | -------------------------------------- |
| `Nu e nimic de plata`               | coșul e gol                            |
| `Mai lipsesc 12.88`                 | numerarul e mai puțin decât totalul    |
| `Un PIN are 4 cifre`                | PIN-ul nu are 4 cifre                  |
| `Card refuzat: peste 500.00`        | o plată cu cardul de peste 500.00      |
| `Plateste cu numerar sau cu cardul` | orice în afară de `numerar` sau `card` |

O plată care merge afișează ce s-a plătit (și restul, pentru numerar), apoi bonul. Coșul e apoi gol pentru clientul următor:

```text
Platit 32.88 cu cardul
Bon:
  Lapte x2 13.00
  Banane 1250 g 9.88
  Bere x1 5.00
  Bere x1 5.00
  Total 32.88
```

Cu numerar, primul rând e ca `Platit 20.00 cu numerar, rest 4.69`.

## Numără fiecare încercare

Supermarketul vrea să știe cât de des merge prost plata. Numără fiecare `plateste`, fie că merge, fie că nu, într-un bloc `finally`: el rulează și când plata merge, și când aruncă o excepție. La `iesire`, afișează ziua:

```text
Vanzari: 1, incasari: 32.88, incercari de plata: 5
```

La final, excepțiile pe care Java le aruncă singur. O cantitate, o greutate sau o vârstă care nu e număr aruncă `NumberFormatException`, care nu e verificată. Prinde-o lângă ale tale și afișează `Nu e numar: doi`.

O comandă cu un număr greșit de cuvinte afișează cum se folosește: `Folosire: scaneaza <cod> [cantitate]`, `Folosire: cantareste <cod> <grame>`, `Folosire: angajat <varsta>` sau `Folosire: plateste <numerar|card> <suma sau PIN>`. Casele se deschid luni.
