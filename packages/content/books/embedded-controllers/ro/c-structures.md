# Structuri în C {#c-structures}

## 10.1 Introducere {#101-introduction}

C permite date compuse numite structuri, pe scurt `struct`. Ideea este să folosești mai multe tipuri de date de bază, cum ar fi `float` sau `int`, ca să descrii un obiect de un fel sau altul. Structurile pot conține mai multe date din fiecare tip, împreună cu pointeri, array-uri și chiar alte structuri. O asemenea construcție are multe utilizări, iar structurile sunt foarte des întâlnite în codul C din producție.

De exemplu, poate vrem să descriem o componentă electronică, cum ar fi un tranzistor. De ce fel de lucruri avem nevoie? Există mai mulți parametri de performanță care pot fi folosiți, cum ar fi câștigul în curent, tensiunea de străpungere și puterea maximă disipată. Toate acestea pot fi reprezentate ca variabile `double`. Va exista un număr de model. Acesta va fi probabil un string, fiindcă poate conține litere (cum ar fi „2N3904”). Va trebui să existe un cod al producătorului. Acesta ar putea fi un `int`. O componentă din lumea reală are mult mai mulți parametri decât aceștia cinci, dar pentru noi sunt de ajuns. Dacă ai de-a face cu un singur tranzistor, nu e mare lucru să ții evidența a cinci variabile separate. Pe de altă parte, ce faci dacă ai foarte multe piese, ca într-o bază de date? Poate că sunt 1000 de componente. Să creezi 5000 de variabile separate și să nu le încurci e o mică provocare. Ar fi frumos dacă am putea aduna cele cinci elemente într-o „super-variabilă”. Atunci tot ce ne-ar rămâne de făcut ar fi să creăm 1000 de astfel de variabile pentru baza de date (poate cu un array, deși există și alte tehnici). Nu ar mai trebui să fie nicio problemă că încurcăm câștigul în curent al unei componente cu al alteia. Aici intră în scenă structurile. Mai jos este un exemplu de cum am defini structura pentru tranzistor și instanțele ei.

```c
struct transistor {
	double 	currentgain;
	double 	breakdown;
	double 	maxpower;
	short int   manufacturer;
	char		model[20];
};

struct transistor my_transistor;
struct transistor *ptransistor;
```

Am definit o structură de tipul `transistor`. Am declarat și o instanță de `struct transistor` numită *`my_transistor`*, împreună cu un pointer către un `struct transistor` numit *`ptransistor`*. Cele cinci elemente se numesc *câmpurile* structurii (de exemplu, câmpul `currentgain`). Observă că structura conține un array de caractere pentru numele/numărul modelului. Modelul nu poate avea mai mult de 19 caractere (19 plus caracterul nul de la sfârșit fac cele 20 declarate). E puțin probabil să avem vreodată un nume/număr de model atât de lung, dar dacă, din întâmplare, avem, va trebui să-l trunchiem.

Ca să punem sau să citim valori dintr-o instanță, folosim un punct care desparte numele structurii de câmpul care ne interesează. Iată câteva exemple:

```c
my_transistor.currentgain = 200.0;
my_transistor.maxpower = 50.0;
my_transistor.manufacturer = 23;
```

La ultima atribuire, ar putea fi mai bine să folosim un `#define` în locul unui număr scris direct. De exemplu, pune următoarea definiție într-un fișier header și apoi folosește atribuirea de mai jos:

```c
#define MOTOROLA 23

my_transistor.manufacturer = MOTOROLA;
```

Ca să setezi câmpul model, ai putea face ceva de genul:

```c
strcpy( my_transistor.model, “2N3904” );
```

Amintește-ți că `strcpy()` are nevoie de adrese. String-ul literal dintre ghilimele duble produce adresa automat. Pentru câmpul model, folosim scurtătura descrisă mai devreme. Linia de mai sus este echivalentă cu:

```c
strcpy( &(my_transistor.model[0]), “2N3904” );
```

Dacă ai nevoie să folosești un câmp într-un calcul sau într-o comparație, accesul rămâne la fel:

```c
if( my_transistor.breakdown > 75.0 )
	printf(“Breakdown voltage is at least 75 volts!\n”);
```

O întrebare bună în acest moment este dacă ordinea în care sunt declarate câmpurile contează sau nu. Depinde de compilator și de hardware-ul țintă. Pe unele procesoare, variabilele cu mai mulți bytes, cum ar fi întregii long și short, float-urile și pointerii, trebuie să fie *aliniate la cuvânt* (word aligned). De exemplu, un short int poate fi obligat să înceapă la o adresă pară, iar un float la o adresă divizibilă cu patru. Pe un astfel de sistem, o structură declarată în ordinea char, float, char, int va avea nevoie de *bytes de umplere* (pad bytes) între unele câmpuri, ca să fie asigurată alinierea, și va ocupa mai multă memorie decât dacă structura ar fi organizată ca float, int, char, char. Lucrul acesta e important mai ales dacă urmează să folosești array-uri mari de structuri.

## 10.2 Pointeri și structuri {#102-pointers-and-structures}

În general, nu e o practică bună să trimiți structuri întregi ca argumente la funcții. Motivul este că ajungi să copiezi o mulțime de date. Structura pentru tranzistor de mai sus conține trei `double`-uri de câte 8 bytes, un `short int` de 2 bytes și 20 de bytes pentru array-ul de `char`, adică în total 46 de bytes de memorie care trebuie copiați dacă o trimitem unei funcții. Ar fi mult mai eficient dacă i-am trimite funcției pur și simplu adresa de început a structurii. Adică îi spunem funcției unde să găsească structura, folosind un pointer (asta se numește „transmitere prin referință”, față de mai cunoscuta „transmitere prin valoare”). De aceea am declarat `ptransistor`. Îl inițializăm așa:

```c
ptransistor = &my_transistor;
```

Ca să accesăm diferitele câmpuri, nu mai putem folosi punctul, pentru că nu mai avem un `struct transistor`, ci un pointer către unul. La pointeri, accesăm câmpurile cu simbolul pentru pointeri, format dintr-o liniuță urmată de semnul mai mare: `->` Astfel, am putea scrie:

```c
ptransistor->currentgain = 200.0;
strcpy( ptransistor->model, “2N3904” );
```

Mai jos este o funcție care afișează pur și simplu valorile diferitelor câmpuri.

```c
void print_transistor( struct transistor *pt )
{
	printf(“For model: %s\n”, pt->model );
	printf(“Current gain is %lf\n”, pt->currentgain );
	printf(“Breakdown voltage is %lf\n”, pt->breakdown );
	printf(“Maximum power is %lf\n”, pt->maxpower );
}
/* note use of %s for string and %lf for “long float” i.e., double */
```

Îi trimitem funcției un pointer către o structură transistor, așa:

```c
print_transistor( &my_transistor );

/* we could also use print_transistor( ptransistor );
   if we initialized it as above */
```

## 10.3 Structuri, array-uri și așa mai departe {#103-structures-arrays-and-so-on}

Am văzut că putem avea array-uri în structuri. Putem avea și structuri în structuri, și pointeri în structuri. Iată câteva exemple:

```c
/* The structure definitions */
struct foo {
	float x;
	float y;
};

struct bar {
	double *pd;
	struct foo littlefoo;
	struct foo *pf;
};

/* The variable declarations */
struct foo my_foo;
struct bar my_bar;
struct bar *pbar = &my_bar;
double z=1.0;
```

Structura `bar` conține un pointer către un `double`, un pointer către `struct foo` și un `struct foo`. Le-am accesa astfel:

```c
my_bar.pd = &z; /* pd isn’t a double but the address of one, hence & */
my_bar.littlefoo.x = 2.2;
pbar->littlefoo.y = 3.3;
pbar->pf = &my_foo;
pbar->pf->x = 4.4;
```

Observă că, dacă nu ai scrie mai întâi `pbar->pf = &my_foo;`, atunci `pbar->pf->x = 4.4;` ar fi ceva foarte rău! Fără să-i atribuim `my_foo` lui `pf`, pointerul acesta ar conține un număr oarecare. A doua instrucțiune ar folosi atunci numărul acela ca adresă de început pentru `struct foo` și ar scrie numărul 4.4 acolo unde ar trebui să fie câmpul `x`. Cum e foarte puțin probabil ca numărul acela oarecare să fie adresa de început a unui `struct foo`, numărul 4.4 suprascrie altceva. Asta poate însemna că sunt distruse alte date sau chiar cod. Programul tău se poartă haotic sau crapă.

**Regula numărul unu a pointerilor: nu dereferenția**[^1] **niciodată un pointer neinițializat!**

O să se întâmple doar lucruri rele, malefice, și o să ajungi un programator foarte trist.

La începutul exemplului cu tranzistorul spuneam că poate vrem să creăm o grămadă de tranzistoare. O posibilitate este să folosim un array. Există și alte feluri, după cum vom vedea. Iată cum ai declara un array de 1000 de structuri transistor, cu definiția de mai sus:

```c
struct transistor transistors[1000];
```

Ai accesa câmpul astfel:

```c
transistors[0].currentgain = 200.0; /* set 1st device’s gain to 200 */
transistors[2].breakdown = 85.0; /* set 3rd device’s breakdown to 85 */
```

În sfârșit, se poate crea și un array de pointeri către structuri transistor:

```c
struct transistor *ptarray[1000];
```

Observă că nu avem 1000 de structuri transistor, ci 1000 de pointeri. Fiecare dintre ei ar trebui să arate către o structură transistor potrivită. Dacă ai declarat una numită `my_transistor`, cum am făcut mai devreme, ai putea scrie:

```c
ptarray[0] = &my_transistor;
```

Și ai putea accesa câmpurile așa:

```c
ptarray[0]->maxpower = 25.0;
```

Deși la început poate părea puțin ciudat, genul acesta de construcție are câteva utilizări bune în aplicații mai avansate. Ca să-ți întinzi mintea încă un pic, C face posibil ceva de genul unui array de pointeri către structuri care conțin o structură care, la rândul ei, conține un array de pointeri către alte și alte structuri. Mai citește o dată, imaginează-ți cum ar arăta asta ca hartă a memoriei, apoi scrie câteva definiții/declarații posibile. Dacă poți face asta, cam stăpânești ideea.

## 10.4 Exerciții {#104-exercises}

1. Declară o structură de tipul `Quest` numită `Grail`, care conține un float numit `X`, un întreg long numit `Y` și un caracter fără semn numit `Z`.

2. La structura de la problema unu, ordinea celor trei câmpuri are vreun efect sau vreo importanță? Cum am putea afla dacă are?

[^1]: adică să încerci să accesezi câmpurile lui.
