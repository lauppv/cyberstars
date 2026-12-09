Maia are opt ani și îi place să deseneze pe laptopul vechi al tatălui ei, într-un program care pictează cu litere și semne pe o grilă mică. Butonul ei preferat e anularea. Îl apasă tot timpul, uneori o dată în plus, și atunci își vrea desenul înapoi. Tu vei scrie în Java acel program de desenat, cu anulare și refacere pentru fiecare unealtă, așa cum fac editoarele adevărate: fiecare acțiune e un obiect care știe să se facă și să se desfacă.

**Cum funcționează.** Programul citește întâi mărimea planșei, apoi comenzi, și răspunde imediat la fiecare comandă. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După rândurile pe care le tastezi vin răspunsurile programului:

```text
12 6
Plansa 12x6
dreptunghi 1 1 6 4 #
Desenat: dreptunghi 1 1 6 4 #
umple 3 2 o
Desenat: umple 3 2 o
text 8 1 HEI
Desenat: text 8 1 HEI
arata
............
.######.HEI.
.#oooo#.....
.#oooo#.....
.######.....
............
linie 0 5 11 5 =
Desenat: linie 0 5 11 5 =
anuleaza
Anulat: linie 0 5 11 5 =
anuleaza
Anulat: text 8 1 HEI
refa
Refacut: text 8 1 HEI
umple 0 0 ~
Desenat: umple 0 0 ~
arata
~~~~~~~~~~~~
~######~HEI~
~#oooo#~~~~~
~#oooo#~~~~~
~######~~~~~
~~~~~~~~~~~~
istoric
1. dreptunghi 1 1 6 4 #
2. umple 3 2 o
3. text 8 1 HEI
4. umple 0 0 ~
iesire
La revedere
```

Comenzile:

| Comanda                                             | Ce face                                     |
| --------------------------------------------------- | ------------------------------------------- |
| `arata`                                             | afișează planșa                             |
| `dreptunghi <x> <y> <latime> <inaltime> <caracter>` | desenează conturul unui dreptunghi          |
| `linie <x1> <y1> <x2> <y2> <caracter>`              | desenează o linie, orizontală sau verticală |
| `text <x> <y> <cuvant>`                             | scrie un cuvânt                             |
| `umple <x> <y> <caracter>`                          | colorează o zonă, ca o găleată cu vopsea    |
| `anuleaza`                                          | anulează ultimul desen                      |
| `refa`                                              | face din nou ce a anulat `anuleaza`         |
| `istoric`                                           | scrie desenele făcute                       |
| `iesire`                                            | oprește programul                           |

`(x, y)` este o căsuță: `x` e coloana și `y` e rândul, amândouă numărate de la 0, din stânga sus. `<caracter>` e caracterul cu care desenezi.

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește rândurile în caseta cu rezultatul. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur `Main.java`. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele desenează alte imagini, cu multe anulări. Dacă trec toate, ai terminat proiectul.

## Planșa

Citește fiecare rând cu un `Scanner` (`nextLine()`) și împarte-l în cuvinte. Primul rând e lățimea și înălțimea planșei. Planșa este un `char[inaltime][latime]`, cu `.` în fiecare căsuță la început.

Afișează `Plansa 12x6`, apoi citește comenzi până la `iesire`, și atunci afișează `La revedere`. `arata` afișează planșa, câte un rând pe fiecare linie. Pentru orice alt cuvânt, afișează `Comanda necunoscuta: picteaza`.

## O comandă e un obiect

Scrie o interfață cu ce poate face fiecare acțiune de desen:

```java
interface Command {
    void apply();
    void undo();
    String describe();
}
```

Prima unealtă este `dreptunghi <x> <y> <latime> <inaltime> <caracter>`: conturul unui dreptunghi, cu colțul din stânga sus în `(x, y)`. Fă o clasă `Rect` care implementează `Command`. Când se tastează o comandă, fă-i obiectul, cheamă `apply()` și afișează ce s-a desenat cu `describe()`:

```text
dreptunghi 1 1 6 4 #
Desenat: dreptunghi 1 1 6 4 #
```

Căsuțele din afara planșei nu se colorează.

## Linii și cuvinte

Încă două unelte, fiecare cu clasa ei:

- `linie <x1> <y1> <x2> <y2> <caracter>` desenează o linie orizontală sau verticală, cu amândouă capetele. Pentru o linie care ar merge oblic, afișează `Liniile merg drept, orizontal sau vertical`
- `text <x> <y> <cuvant>` scrie un cuvânt de la `(x, y)` spre dreapta

```text
Desenat: linie 0 5 11 5 =
Desenat: text 8 1 HEI
```

## Umple

`umple <x> <y> <caracter>` este găleata cu vopsea. Colorează căsuța din `(x, y)` și fiecare căsuță legată de ea (sus, jos, stânga sau dreapta) prin căsuțe cu același caracter pe care îl avea prima căsuță:

```text
.######.HEI.
.#oooo#.....
.#oooo#.....
.######.....
```

Folosește o coadă (un `ArrayDeque`): colorează prima căsuță și pune-o în coadă. Apoi, cât timp coada nu e goală, scoate o căsuță și colorează și pune în coadă fiecare vecin care are încă vechiul caracter. Dacă umpli cu caracterul pe care căsuța îl are deja, nu se schimbă nimic.

## Anulare

Fiecare comandă trebuie să se poată desface. Cel mai simplu mod, care merge pentru toate: înainte ca o comandă să coloreze o căsuță, ține minte ce era în ea (doar prima dată, dacă colorează aceeași căsuță de două ori). `undo()` pune la loc fiecare căsuță ținută minte. Scrie asta o singură dată, într-o clasă abstractă pe care o extind toate cele patru unelte.

Păstrează comenzile făcute într-o stivă (un `ArrayDeque`, cu `push` și `pop`). `anuleaza` ia ultima comandă de pe stivă și o desface:

```text
anuleaza
Anulat: linie 0 5 11 5 =
```

Când nu e nimic de anulat, afișează `Nu e nimic de anulat`.

## Refacere

Comenzile anulate merg pe o a doua stivă. `refa` o ia pe ultima de pe ea, o aplică din nou și o pune înapoi pe prima stivă: `Refacut: text 8 1 HEI`. Când nu e nimic de refăcut, afișează `Nu e nimic de refacut`.

Un desen nou golește stiva de refacere: când Maia desenează altceva după o anulare, desenele vechi nu se mai pot întoarce, ca în orice editor.

## Istoric

`istoric` scrie comenzile făcute, întâi cea mai veche, cu numere. Apoi, dacă se pot reface niște comenzi, câte:

```text
1. dreptunghi 1 1 6 4 #
2. umple 3 2 o
3. text 8 1 HEI
Se pot reface: 1
```

Când nu s-a făcut nimic, primul rând este `Nimic desenat`.

La final, datele greșite nu trebuie să oprească niciodată programul:

- o comandă cu un număr greșit de cuvinte afișează cum se folosește: `Folosire: dreptunghi <x> <y> <latime> <inaltime> <caracter>`, `Folosire: linie <x1> <y1> <x2> <y2> <caracter>`, `Folosire: text <x> <y> <cuvant>` sau `Folosire: umple <x> <y> <caracter>`
- o coordonată care nu e număr afișează `Nu e numar: doi`
- un caracter de desen mai lung de unul afișează `Deseneaza cu un singur caracter, nu cu ##`

Acum Maia poate anula cât vrea.
