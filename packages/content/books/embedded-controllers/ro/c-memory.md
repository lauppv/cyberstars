# Memoria în C {#c-memory}

## 12.1 Introducere {#121-introduction}

Până acum, ori de câte ori am avut nevoie de variabile, le-am declarat pur și simplu, fie global, fie local. Sunt însă situații în care abordarea asta nu e practică. Gândește-te la un program care trebuie să lucreze cu multe date din fișiere externe, cum ar fi un procesor de text sau un editor de grafică ori de sunet. În toate aceste cazuri, aplicația poate avea nevoie să deschidă fișiere foarte mari, uneori de mulți megabytes. Problema nu este doar dimensiunea. La urma urmei, ai putea declara un array foarte mare sau poate mai multe. Problema este că datele sunt și mari, și de dimensiune variabilă. De exemplu, poate editezi un fișier de sunet de 100k bytes, dar poate ai nevoie să editezi și unul de 100 de ori mai mare. Nu ar fi înțelept să declari un array de 10 megabytes când ai nevoie de doar 100k. În plus, poți fi sigur că, dacă declari 10 megabytes, va veni ziua în care vei avea nevoie de 11 megabytes. Ne trebuie un mod de a aloca dinamic memorie, de dimensiunea necesară, atunci când e necesar.

## 12.2 Rezerva de memorie liberă {#122-free-memory-pool}

Într-un calculator, memoria este folosită de sistemul de operare și de aplicațiile care rulează. Memoria care rămâne este considerată parte din „rezerva de memorie liberă” (free memory pool). Rezerva asta nu este neapărat contiguă. Poate fi împărțită în mai multe bucăți de dimensiuni diferite. Totul depinde de aplicațiile care rulează și de cum se descurcă sistemul de operare cu ele. Cantitatea totală de memorie liberă și locurile în care se află diferitele bucăți se schimbă în timp. C oferă moduri de a „cere” sistemului de operare un bloc de memorie din rezerva liberă. Dacă sistemul de operare îți poate îndeplini cererea, vei avea acces la memoria aceea și o poți folosi cum crezi de cuviință. Când ai terminat cu memoria, îi spui sistemului de operare că nu-ți mai trebuie, ca să o poată folosi în altă parte. Sună simplu, nu? Ei bine, chiar este!

## 12.3 Alocarea memoriei {#123-allocating-memory}

Ca să folosești rutinele pentru memorie, include în cod fișierul header `stdlib.h` și ai grijă să faci legătura (link) cu biblioteca standard. Există două funcții principale de alocare a memoriei: `malloc()` și `calloc()`. Iată prototipurile lor:

```c
void * malloc( unsigned int size );
void * calloc( unsigned int num_item, unsigned int item_size );
```

`malloc()` primește un singur argument: numărul de bytes pe care vrei să-i aloci din rezerva liberă. `calloc()` primește două argumente: numărul de elemente pe care vrei să le încapă blocul de memorie și dimensiunea lor în bytes. Practic, `calloc()` doar apelează `malloc()` după ce înmulțește cele două argumente. E folosită pentru comoditate. Ambele funcții returnează un pointer către un tip `void`. Ce mai e și asta? Un pointer `void` poate fi privit ca un pointer generic, mărime universală. Previne eventualele conflicte între dimensiunile tipurilor. Poți atribui un pointer `void` unui alt tip de pointer fără să primești o eroare de nepotrivire de tip. Dacă cererea de memorie nu poate fi îndeplinită (nu e destulă memorie), funcțiile vor returna `NULL`. **Verifică întotdeauna dacă ai primit `NULL`! Nu presupune niciodată că alocarea va reuși!**

Dacă vrei să obții spațiu pentru 100 de bytes, ai face ceva de genul:

```c
char *cp;

cp = malloc( 100 );
if( cp )
{
	/* memory allocated, do stuff... */
}
else
{
	/* not allocated, warn user and fail gracefully... */
}
```

Dacă ai nevoie de spațiu pentru 200 de `double`-uri, ai face ceva de genul:

```c
double *dp;

if( dp = calloc( 200, sizeof(double) ) )	/* assign and if test in 1 */
{
	/* memory allocated, do stuff... */
}
else
{
	/* not allocated, warn user and fail gracefully... */
}
```

Observă folosirea operatorului `sizeof()` mai sus. Dacă ai avea o structură și ar trebui să creezi una (de exemplu, ca s-o adaugi la o listă înlănțuită), ai putea face așa:

```c
struct foo *fp;

if( fp = calloc( 1, sizeof(struct foo) ) )
{
	/* remainder as above ... */
```

## 12.4 Folosirea memoriei {#124-using-memory}

Pointerul returnat de funcția de alocare este folosit ca bază a obiectului sau a array-ului de obiecte care te interesează. Ca să rămână simplu, să zicem că vrei să aloci un array de trei întregi. Dacă vrei să pui primul element pe 0, iar al doilea și al treilea pe 1, fă așa (doar un fragment de cod, tratarea erorilor nu apare):

```c
int *ip;

if( ip = calloc( 3, sizeof(int) ) )
{
	*ip = 0;
	*(ip+1) = 1;	/* could also say ip[1] = 1; */
	*(ip+2) = 1; 	/* could also say ip[2] = 1; */
}
```

Observă ce libertate avem cu pointerul. Poate fi folosit ca un pointer obișnuit sau poate fi privit ca baza unui array și indexat ca atare. La fel, s-ar putea să avem nevoie să alocăm o structură și să-i inițializăm câmpurile. Iată o funcție pe care o putem apela ca să alocăm un `struct foobar`, să inițializăm câteva câmpuri și să returnăm un pointer către el.

```c
struct foobar {
	double d;
	int i;
	char name[20];
};

/* other code... */

struct foobar * alloc_foobar( void )
{
	struct foobar *fp;

	if( fp = malloc( sizeof(struct foobar) ) )
	{
		fp->d = 12.0;	/* just some stuff to show how... */
		fp->i = 17;
		strcpy( fp->name, “Timmy” );
	}
	return( fp );
}
```

## 12.5 Eliberarea memoriei {#125-freeing-memory}

După ce ai terminat de folosit memoria, trebuie s-o dai înapoi rezervei de memorie liberă. Dacă nu o faci, nicio altă aplicație (și nici sistemul de operare) nu o mai poate folosi. Memoria va fi practic pierdută până la repornirea sistemului. Asta se numește pierdere de memorie (memory leak). Ca să dai înapoi memoria de care nu mai ai nevoie, folosește `free()`. Iată prototipul:

```c
int free( void *p );
```

`p` este pointerul pe care l-ai primit inițial fie de la `malloc()`, fie de la `calloc()`. Valoarea returnată de funcția `free()` este 0 pentru succes sau −1 la eroare. În mod normal, funcția asta nu eșuează niciodată dacă primește un pointer valid. Dacă totuși eșuează, nu prea ai ce să-i faci (cel puțin nu la nivelul acesta). **Ține minte: fiecare bloc pe care îl aloci trebuie eliberat până la urmă!** Poate te întrebi de ce funcția `free()` nu are nevoie să știe dimensiunea blocului de eliberat. Asta pentru că, pe lângă memoria pe care ți-o dau, `malloc()` și `calloc()` alocă de fapt încă puțin, pentru sistemul de operare. În această memorie în plus, pe care tu nu o vezi, sunt ținute lucruri precum dimensiunea blocului. Așa scapi de puțină muncă de gospodărie.

## 12.6 Rutine specifice sistemului de operare {#126-operating-system-specific-routines}

Adesea, rutinele standard de mai sus sunt completate cu rutine speciale, proprii unui anumit sistem de operare. Acestea îți pot da control asupra folosirii memoriei virtuale sau a valorilor inițiale din memorie, ori îți pot permite accesul la feluri speciale de memorie (de exemplu, memoria grafică).

## 12.7 Exerciții {#127-exercises}

1. Scrie codul care alocă 1000 de bytes de memorie.

2. Scrie codul care alocă spațiu pentru un array de 500 de valori în virgulă mobilă, simplă precizie.

3. Scrie codul care eliberează memoria alocată la problemele unu și doi.
