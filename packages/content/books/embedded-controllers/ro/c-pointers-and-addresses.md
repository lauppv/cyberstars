# Pointeri și adrese în C {#c-pointers-and-addresses}

## 8.1 Introducere {#81-introduction}

După cum poate îți amintești din cursurile anterioare, fiecare byte de memorie dintr-un calculator este identificat printr-o adresă unică. C lucrează direct cu adrese și ăsta e unul dintre motivele pentru care poți scrie cu el cod eficient și puternic. Poți obține adresa aproape oricărei variabile sau date cu operatorul „adresa lui” (address of), `&`. O excepție sunt variabilele din clasa `register`. Asta pentru că registrele procesorului nu au o adresă, ca memoria obișnuită. În plus, cum funcțiile sunt doar locații de memorie pline cu opcode-uri de microprocesor/microcontroler, C îți permite să obții și adresa de început a funcțiilor.

## 8.2 Cum folosim adresele și pointerii {#82-using-addresses-and-pointers}

Dacă declarăm o variabilă așa:

```c
char a;
```

atunci, când scriem `a`, obținem valoarea stocată în `a`, ca în codul `b=a;`. Cu operatorul *adresa lui*, ca în `&a`, obținem locația din memorie a lui `a`, nu valoarea sau conținutul lui `a`. E genul de lucru pe care l-am folosit cu `scanf()` și `strcpy()`. Se pot declara variabile făcute special ca să țină astfel de adrese. Ele se numesc *pointeri*. Ca să declari un pointer, pui un asterisc în fața variabilei, așa:

```c
char *pc;
```

Variabila `pc` nu este un `char`, este un pointer către un `char`. Adică ea conține adresa unei variabile `char`. Conținutul *oricărui* pointer este o adresă. Acesta e un lucru foarte important. Uită-te la următoarele fragmente de cod, bazate pe declarațiile de mai sus:

```c
pc = a;	/* unhappy */
pc = &a;	/* just fine */
```

Prima linie nu are sens, fiindcă încercăm, cum s-ar zice, să atribuim mere unor portocale. A doua linie are perfect sens, fiindcă atât `pc`, cât și `&a` sunt același fel de lucru, adică adresa unei variabile care ține un `char`. Ce facem dacă vrem pointeri către alte feluri de lucruri? Nicio problemă, urmează exemplele de mai jos:

```c
float *pf;		/* pointer to a float */
long int *pl;	/* pointer to a long int */
double *pd, *p2;	/* two pointers to doubles */
short int *ps, i;	/* ps is a pointer to a short int */
			/* i is just a short int */
```

Cum am spus, toți pointerii conțin adrese. De aceea, **indiferent către ce arată pointerul, toți pointerii au aceeași dimensiune (același număr de bytes)**. Pe majoritatea sistemelor moderne, pointerii au fie 32 de biți (4 bytes), fie 64 de biți (8 bytes), deși unele controllere mici folosesc adresare pe 16 biți. Când nu ești sigur, poți verifica în cod cu `sizeof()`. Dacă toți pointerii au aceeași dimensiune, atunci de ce declarăm tipuri diferite de pointeri? Din două motive. În primul rând, ajută la verificarea tipurilor. Funcțiile care primesc pointeri ca argumente sau care returnează pointeri folosesc anumite feluri de date. Nu ai vrea, de exemplu, să trimiți din greșeală un pointer către un `float` când funcția așteaptă adresa unui `short int`. În al doilea rând, dacă precizăm tipul lucrului către care arată pointerul, ne putem baza pe compilator să genereze corect *aritmetica pointerilor* (mai multe despre asta imediat).

## 8.3 Dereferențierea pointerilor {#83-pointer-dereferencing}

Să zicem că ai următorul fragment de cod:

```c
char *pc, c, b;

c = 1;
pc = &c;
```

Am declarat două variabile, un `char` și un pointer către un `char`. Apoi am pus în `char` valoarea 1, iar în pointer adresa lui `char`. Nu avem neapărat nevoie să știm care e adresa asta, dar, de dragul discuției, să zicem că `c` se află la adresa de memorie 2000, iar `pc` la adresa de memorie 3000. Dacă am căuta prin memoria calculatorului, la adresa 2000 am găsi numărul 1. La adresa 3000 am găsi numărul 2000, adică adresa variabilei `char`. Pe un sistem obișnuit, valoarea asta ar putea ocupa 32 de biți, adică 4 bytes. Cu alte cuvinte, memoria folosită de `pc` este la adresele 3000, 3001, 3002 și 3003. În schimb, pe un sistem pe 16 biți, `pc` ar ocupa doar 3000 și 3001 (de două ori mai puțini bytes, dar mult mai puține adrese posibile).

Fiindcă conținutul (adică valoarea) lui `pc` ne spune unde stă un `char`, putem ajunge la locația aceea și, deci, la valoarea variabilei `char` `c`. Ca să facem asta, *dereferențiem* pointerul cu un asterisc. Am putea scrie:

```c
b = *pc;
```

Citește asta ca „`b` primește valoarea de la adresa dată de `pc`”. Adică `pc` nu ne dă valoarea, ci ne spune unde să mergem ca s-o luăm. E ca și cum te-ai duce la profesor în birou să-ți ceri nota, iar el, în loc să ți-o spună, ți-ar da o foaie pe care scrie „Ți-o trimit pe e-mail”. Foaia nu îți spune nota, dar îți arată unde o găsești. La început poate părea complicat degeaba, dar se dovedește că are o mulțime de utilizări. Apropo, în exemplul acesta valoarea lui `b` va fi `1`, pentru că `pc` arată către `c`, căruia i s-a atribuit valoarea `1` la început. Adică `b` primește valoarea de la adresa către care arată `pc`, care este pur și simplu `c`.

## 8.4 Aritmetica pointerilor {#84-pointer-math}

Unul dintre lucrurile chiar faine la pointeri este aritmetica pointerilor. Ne întoarcem la exemplul nostru cu `pc` la adresa 3000: dacă incrementezi `pc`, ca în `pc++;`, obții 3001. Nicio surpriză, nu? Dacă, în schimb, ai avea un pointer către un `double`, `pd`, la adresa 3000 și l-ai incrementa, nu ai ajunge la 3001. Ai ajunge, de fapt, la 3008. De ce? Totul ține de cât de mare este lucrul către care arătăm. `double`-urile au câte 8 bytes fiecare. Dacă ai avea mai multe, ca într-un array, incrementarea pointerului te-ar duce la următorul element din array. E extrem de util. Reține că are perfect sens să aduni la pointeri și să scazi din ei, dar înmulțirea, împărțirea și operațiile mai complicate nu au în general niciun sens și trebuie evitate.

## 8.5 Pointeri și array-uri {#85-pointers-and-arrays}

Folosim foarte des pointeri cu array-uri. Un exemplu este folosirea string-urilor. Am observat asta și mai devreme. Amintește-ți că „adresa lui” și indexul unui array „se anulează reciproc”, așa că următoarele sunt echivalente:

```c
&somestring[0] 	somestring
```

Hai să vedem un exemplu în care ai putea folosi pointeri în locul indexării obișnuite a unui array. O să scriem propria noastră versiune de `strcpy()`, ca să copiem un string în altul. Funcția primește două argumente, adresa unui string sursă și adresa unui string destinație. O să copiem câte un caracter pe rând, până ajungem la caracterul nul de la sfârșit. Mai întâi, felul obișnuit, cu index de array:

```c
void strcpy1( char dest[], char source[] )
{
	int i=0;			/* index variable, init to first char */

	while( source[i] != 0 )		/* if it’s not null...*/
	{
		dest[i] = source[i];	/* copy the char */
		i++;				/* increment index */
	}
	dest[i] = 0;			/* null terminate */
}
```

Pare destul de simplu, nu? Se pot face câteva mici îmbunătățiri, cum ar fi să schimbi bucla în `while( source[i] )`, dar nu e mare lucru. Acum, prin contrast, hai să scriem același lucru cu pointeri.

```c
void strcpy2( char *dest, char *source )
{
	while( *dest++ = *source++ );
}
```

Asta e tot. Iată cum funcționează. `dest` și `source` sunt adresele de început ale string-urilor. Dacă scrii:

```c
*dest = *source;
```

atunci valoarea către care arată `source` este copiată la adresa din `dest`. Așa se copiază un caracter. Acum adăugăm la asta operatorul de post-incrementare `++`:

```c
*dest++ = *source++;
```

Linia aceasta copiază primul caracter, ca mai sus, apoi incrementează fiecare pointer. Astfel, fiecare pointer conține adresa următorului caracter din array (cum să nu iubești aritmetica asta a pointerilor, merge cu date de orice dimensiune). Fiindcă am pus codul în bucla `while()`, bucla continuă dacă conținutul (adică caracterul copiat) este diferit de zero. Bucla nu se oprește până când nu e copiat și caracterul nul de la sfârșit. După cum îți poți imagina, codul mașină din spatele lui `strcpy2()` va fi mult mai simplu, mai compact și mai rapid la execuție decât cel al lui `strcpy1()`. Cum spuneam la începutul cursului, în C poți face multe cu foarte puțin cod!

## 8.6 Exerciții {#86-exercises}

1. Declară un pointer către o variabilă în virgulă mobilă și numește-l `fptr`.

2. Declară un pointer către o variabilă caracter cu semn și numește-l `cptr`.

3. Uită-te la următorul fragment de cod:

   ```c
   unsigned char c, *p;
   ```

   Explică diferența dintre `c` și `p`.

4. Uită-te la următorul fragment de cod:

   ```c
   unsigned char *p;
   double *p2;
   ```

   Presupune că valoarea lui `p` este acum 1000, iar valoarea lui `p2` este 2000. Ce valori au după ce se execută următoarea bucată de cod?

   ```c
   p++;
   p2++;
   ```

5. Explică diferența dintre operatorii `*` și `&` atunci când e vorba de pointeri.

6. Uită-te la linia de cod de mai jos.

   ```c
   a = b*c;
   ```

   Operatorul `*` este aici o dereferențiere de pointer sau o înmulțire? De unde știm?

7. Uită-te la linia de cod de mai jos.

   ```c
   a = b**c;
   ```

   Ce crezi că face linia aceasta? Cum ai putea s-o modifici, ca intenția să fie mai clară și să fie mai greu de greșit sau de înțeles altfel?

8. Explică diferența dintre cele două linii de cod de mai jos.

   ```c
   a*=b;
   a=*b;
   ```
