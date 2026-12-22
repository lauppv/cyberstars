# Tabele de căutare în C {#c-look-up-tables}

## 9.1 Introducere {#91-introduction}

Uneori folosim unelte ca să facem lucruri, fără să ne gândim cum sunt făcute uneltele însele. În lumea software-ului, uneori *felul* în care sunt făcute lucrurile (implementarea) poate avea un impact uriaș asupra performanței. Se dovedește că, uneori, putem da performanță dintr-o parte ca să câștigăm în alta. De exemplu, o anumită tehnică poate fi foarte economică cu memoria, dar destul de lentă la execuție, sau invers. O să ne uităm la o tehnică de programare des întâlnită, care este foarte rapidă (adică „eficientă din punct de vedere computațional”). Uneori poate cere multă memorie, alteori nu. Se numește tabel de căutare (look-up table).

## 9.2 „Da, aș dori o masă (table) pentru 360, vă rog” {#92-yes-id-like-a-table-for-360-please}

Să luăm funcția trigonometrică obișnuită din C, `sin()`. Nu e mare lucru de capul ei, serios. Îi dai un argument și primești înapoi sinusul argumentului. Dar cum e implementată? Ar putea fi implementată ca o dezvoltare în serie Taylor, care cere mai multe înmulțiri și adunări. Un singur calcul de sinus nu durează mult, dar ce faci dacă ai nevoie de milioane? Toate înmulțirile și adunările acelea se adună, ca să zicem așa. Gândește-te la următoarea problemă: ai nevoie de sinusul unui unghi dat la cel mai apropiat grad, și îți trebuie *repede*. Practic, ai 360 de răspunsuri posibile (de la 0 grade la 359 de grade)[^1]. Acum să zicem că faci un array de 360 de valori, cu sinusul fiecărui unghi din grad în grad, începând de la 0 grade și urcând până la 359 de grade. Ar putea arăta cam așa:

```c
double sine_table[] = { 0.0, 0.01745, 0.034899,  0.05234,
 /* and so on to the last entry */ -0.01745 };
```

Acum poți „calcula” sinusul așa, dat fiind argumentul `angle`:

```c
answer = sine_table[ angle ];
```

Fiindcă array-urile și pointerii sunt două fețe ale aceluiași lucru, poți scrie asta și așa:

```c
answer = *(sine_table + angle);
```

Fără un compilator care optimizează, a doua formă va genera probabil un cod mașină mai eficient. În ambele cazuri, e foarte rapid, pentru că nu e nimic mai mult decât o citire dintr-o locație de memorie, cu un offset. Rezultatul este o singură adunare plus accesul, în loc de vreo douăsprezece înmulțiri/adunări. Prețul este de 360 de valori double în virgulă mobilă, care, la opt bytes fiecare, înseamnă aproape 3k de memorie. Dacă observi că funcția sinus are simetrie de sfert de undă, poți adăuga puțin cod care verifică cadranul și poți reduce tabelul la doar 90 de intrări. În plus, `float`-urile ar putea avea destulă precizie pentru aplicație, ceea ce mai înjumătățește o dată memoria necesară, față de `double`-uri.

Ca să facem codul de mai sus un pic mai arătos, îl putem face oricând să arate ca o funcție, printr-un `#define`, după cum urmează:

```c
#define fast_sin(a)  (*(sine_table+(a)))
```

Desigur, un dezavantaj al operației ăsteia este că lucrează doar cu un argument întreg și are o precizie de doar un grad. Poți modifica definiția ca să accepte un argument în virgulă mobilă și să-l rotunjească la cel mai apropiat grad întreg, după cum urmează:

```c
#define fast_sin(a)  (*(sine_table+(int)((a)+0.5)))
```

Ai putea și să transformi totul într-o funcție adevărată și să adaugi cod care interpolează între intrările vecine, de grade întregi, pentru un rezultat mai exact. La un moment dat, rafinările în plus vor încetini funcția până acolo încât un calcul mai direct începe să-i facă concurență.

## 9.3 Unde la viteză (waving) {#93-waving-quickly}

Deci ce e cu toată povestea asta, că trebuie să facem astfel de lucruri foarte repede? O aplicație ar putea fi sinteza digitală directă a unor forme de undă arbitrare. Ideea este să creezi o formă de undă oarecare, nu doar obișnuitele sinusuri, dreptunghiuri și triunghiuri (deși și ele sunt posibile). Formele de undă arbitrare se pot obține cu tehnici de oscilatoare analogice, împreună cu circuite de modelare a undei, dar poate fi greu să iasă bine. În schimb, gândește-te să creezi un tabel mare de valori întregi. De obicei, dimensiunea tabelului ar fi o putere frumoasă a lui doi, cum ar fi 256. Fiecare intrare din tabel ar fi valoarea digitizată a formei de undă dorite. O rampă simplă ar putea arăta așa:

```c
unsigned short int ramp_table[] = { 0, 1, 2, 3, /* and so on */};
```

O undă mai complicată ar putea arăta așa:

```c
unsigned short int squiggly_table[] = { 0, 21, 15, 33, /* etc */};
```

Valorile acestea ar putea fi trimise apoi, una după alta, la un convertor digital-analog (DAC), ca să obținem forma de undă dorită. Când ajungem la capătul tabelului, ne întoarcem pur și simplu la început ca să facem ciclul următor. La un tabel cu 256 de intrări, putem folosi un `unsigned char` ca index în tabel: după ce ajunge la 255, încă o incrementare îl întoarce automat la 0. Operatorul de post-incrementare este ideal pentru asta. În codul de mai jos, presupunem că PORT este locația din memorie a DAC-ului în care scriem.

```c
unsigned char i = 0;

// loop forever
while ( 1 )
{
	PORT = ramp_table[i++];

	// now wait between each value, dependent on sample rate
	delay();
}
```

## 9.4 Corectarea erorilor prin traducere cu un tabel {#94-error-correction-via-table-translation}

O altă utilizare posibilă a unui tabel de căutare este corectarea erorilor. Și aici, hai să ne limităm la un tabel frumos, de 256 de intrări. Să zicem că citești un senzor cu un convertor analog-digital (ADC) pe 8 biți (256 de niveluri). Poate că e un senzor de temperatură și, la extremele intervalului de temperatură, tinde să se decalibreze. Poți folosi valoarea de intrare de la senzor (poate scalată cum trebuie și apoi transformată în întreg) ca index într-un tabel de 256 de elemente, care conține valorile corectate.

Ca exemplu, ca să rămână simplu, să zicem că senzorul citește o temperatură între 0 ºC și 250ºC. Îl calibrezi punându-l într-un cuptor despre care știi că are 150ºC, iar senzorul arată 145º, în loc de valoarea ideală de 150º. Repeți procesul la alte câteva temperaturi și descoperi că arată 166º când sunt de fapt 170º, 188º când sunt de fapt 195º și așa mai departe. Așa că faci un tabel în care intrarea 145 este 150, intrarea 166 este 170, intrarea 188 este 195 etc. Acum folosești valoarea senzorului ca index în array. Valoarea pe care o citești de acolo este rezultatul corectat. Tabelul îți traduce, de fapt, intrarea într-o ieșire calibrată.

```c
corrected_temp = calibration_array[ sensor_value ];
```

Procesul acesta este foarte rapid și la fel de exact ca măsurătorile tale de calibrare. Cât timp datele senzorului sunt repetabile (de exemplu, arată întotdeauna 145ºC într-un cuptor de 150ºC), o să obții rezultate bune.

[^1]: În afara acestor limite, poți face oricând puțin calcul cu întregi ca să ajungi înapoi între ele (de exemplu, dacă unghiul este 370, faci mod 360 ca să obții restul de 10 grade, adică „o iei de la capăt”).
