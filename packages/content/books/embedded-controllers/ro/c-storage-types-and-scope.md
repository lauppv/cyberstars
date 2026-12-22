# Tipuri de stocare și domeniu de vizibilitate în C {#c-storage-types-and-scope}

## 5.1 Tipuri {#51-types}

C are mai multe moduri de a stoca variabilele sau de a se referi la ele. Ele influențează felul în care se comportă variabilele. Câteva dintre cele mai întâlnite sunt: auto, register și static.

Variabilele auto sunt variabile declarate în interiorul funcțiilor, care nu sunt de tip static sau register. Adică `auto` e cuvântul cheie implicit. În mod normal, variabilele auto sunt create pe stiva aplicației, deși C nu cere asta. Stiva e practic o bucată de memorie alocată pentru uzul aplicației când aceasta e pornită. E un loc de stocare temporară, în care valorile sunt puse și din care sunt scoase în ordinea primul intrat, ultimul ieșit (ca la o stivă de farfurii). Dacă nu inițializezi o variabilă auto, habar n-ai ce valoare are când o folosești prima oară. Valoarea ei e ce s-a nimerit să fie în acea locație de memorie data trecută când a fost folosită. E important să înțelegi că asta include și apelurile ulterioare ale unei funcții (adică valoarea dinainte nu e „ținută minte” data viitoare când apelezi funcția). Asta pentru că un apel ulterior al funcției nu trebuie să dea aceleași locații de memorie pentru aceste variabile, la fel cum nici tu nu nimerești mereu aceeași farfurie de fiecare dată când mergi la cantină.

Variabilele register se comportă asemănător cu cele auto, dar în locul metodei obișnuite cu stiva se folosește un registru al CPU-ului (dacă e disponibil). Implementarea exactă depinde de CPU și de compilator. În unele cazuri, cuvântul cheie `register` e ignorat și se folosește un simplu tip auto. Registrele CPU-ului oferă un acces mai rapid decât memoria normală, așa că variabilele register se folosesc pentru ca porțiunile critice de cod să se execute mai repede. De obicei e vorba de contoare sau de pointeri incrementați în interiorul buclelor. O declarație ar arăta cam așa:

```c
register int x;
```

Variabilele statice se folosesc când ai nevoie de o variabilă care își păstrează valoarea între apelurile funcției. Așadar, dacă avem nevoie de o variabilă care „să arate cum am lăsat-o” la ultimul apel, am putea folosi ceva de genul:

```c
static char y;
```

Între tipurile auto și static există o diferență importantă în privința inițializării. Dacă o variabilă auto e inițializată într-o funcție astfel:

```c
char a=1;
```

atunci `a` primește valoarea `1` de fiecare dată când se intră în funcție. Dacă faci aceeași inițializare cu una statică, ca aici:

```c
static char b=1;
```

atunci `b` primește valoarea `1` **doar** la primul apel. Intrările ulterioare în funcție nu mai fac inițializarea. Dacă ar reinițializa-o, ce rost ar mai avea un tip static? Explicația e că o variabilă statică nu folosește de obicei stocarea pe stivă, ci e pusă la o locație fixă de memorie. Din nou, C nu *cere* folosirea unei stive, ci aceasta e doar o implementare tipică.

Doi modificatori utili, dar nu foarte des întâlniți, sunt `volatile` și `const`. O variabilă `volatile` e una care poate fi accesată sau modificată de un alt proces sau de o altă sarcină. Are câteva întrebuințări foarte speciale (de obicei, ca să împiedice un compilator care optimizează să fie prea agresiv cu optimizările; mai multe despre asta mai târziu). Modificatorul `const` se folosește ca să declari constante, adică variabile care nu ar trebui să-și schimbe valoarea. În unele cazuri e de preferat față de `#define`, pentru că acum ai și verificarea tipurilor (dar cele două nu sunt interschimbabile).

## 5.2 Domeniul de vizibilitate {#52-scope}

Domeniul de vizibilitate (scope) ține de locurile în care variabilele sunt „văzute”. Am pomenit deja ideea de global și local, dar e timpul să săpăm puțin mai adânc. În general, variabilele există doar în blocul în care sunt declarate. Deși e permis să declari variabile în interiorul unui bloc condițional sau al unei bucle, în mod normal declarăm variabilele chiar la începutul unei funcții. Prin urmare, aceste variabile sunt cunoscute în interiorul funcției. Adică domeniul lor de vizibilitate e în interiorul funcției. Nimic din afara funcției nu știe nimic despre ele. De aceea spunem că sunt locale funcției sau, poate, localizate în ea. De exemplu, uită-te la cele două fragmente de funcții de mai jos:

```c
void func1( void )
{
	int x;
	int y;
	//...some code here...
}

void func2( void )
{
	int y;
	int z;
	//...some other code here...
}
```

Nu există o cale directă de a accesa variabila `z` a lui `func2()` din `func1()`. La fel, nu există o cale directă de a accesa variabila `x` a lui `func1()` din `func2()`. Și mai interesant, variabilele `y` din `func1()` și `func2()` sunt cu totul diferite! Ele **nu** se referă la aceeași variabilă. Uneori asta îi poate încurca pe programatorii începători, dar e esențial pentru programele mari. Imaginează-ți că ai lucra cu o echipă la un program foarte mare, poate de zeci de mii de linii. Dacă n-ar exista ideea de domeniu de vizibilitate local, ar trebui să te asiguri că fiecare variabilă din program are un nume unic! Ar ieși o harababură de coșmar. Când folosești domeniul local, spui: „Am nevoie de variabila asta doar pentru o treabă din această funcție. Pentru că trebuie să existe doar în această funcție, numele ei are sens doar în această funcție.”

Dacă e nevoie de o formă de date „cunoscute de toată lumea”, putem recurge la variabila *globală*. Variabilele globale se comportă cam ca cele statice și de obicei sunt stocate la fel. Dacă ai un program format dintr-un singur fișier, îți poți declara variabilele globale enumerându-le la începutul programului, înaintea (și în afara) oricărei funcții. Așa vor fi citite primele de compilator și deci vor fi „cunoscute” de toate funcțiile care urmează. Nu-ți face un obicei din a declara toate variabilele ca globale. Se consideră un mod de programare prost și ineficient. Obișnuiește-te să folosești variabile locale ca regulă și recurge la cele globale doar când e cazul.

Dacă ai un proiect cu mai multe fișiere, cum faci ca funcțiile din al doilea fișier să recunoască variabilele globale declarate în primul? În acest caz, vei crea un fișier header și vei folosi directiva `#include`. De exemplu, să presupunem că proiectul tău constă din două fișiere sursă C, numite foo.c și bar.c.

În foo.c declari următoarea variabilă globală:

```c
int m;
```

Pentru ca funcțiile din bar.c să-l „vadă” pe `m`, vei crea un fișier header, numit poate foo.h. foo.h va conține următoarele:

```c
extern int m;
```

Adică un întreg numit `m` a fost declarat extern (în alt fișier). La începutul lui bar.c vei adăuga linia:

```c
#include <foo.h>
```

Așadar, când se compilează bar.c, compilatorul va deschide mai întâi foo.h. Va vedea că variabila `m` a fost declarată în altă parte și o va pune într-o „listă de variabile cunoscute”. Apoi continuă să compileze restul codului tău. Când dă peste `m` într-o funcție, compilatorul „înțelege” că e o variabilă declarată în alt fișier. Nicio problemă!

Acum poți vedea deci că fișierele header sunt alcătuite în mare parte din definiții și declarații din alte locuri, adică date externe și prototipuri de funcții.

## 5.4 Exerciții {#54-exercises}

1. Presupune că o funcție declară o variabilă astfel: `static int x=0;` Funcția incrementează variabila și apoi îi afișează valoarea. Ce afișează funcția la al zecelea apel? Ce s-ar schimba dacă nu s-ar folosi cuvântul cheie `static`?

2. Uită-te la următorul fragment de cod:

   ```c
   void doug( void )
   {
   	int x=0;

   	x=x+1;
   	printf( “%d\n”, x );
   }
   void dinsdale( void )
   {
   	int x=20;

   	x=x+1;
   	printf( “%d\n”, x );
   }
   ```

   Să presupunem că apelezi `doug()` de cinci ori la rând și apoi `dinsdale()` de cinci ori la rând. Cum ar arăta ce se afișează?
