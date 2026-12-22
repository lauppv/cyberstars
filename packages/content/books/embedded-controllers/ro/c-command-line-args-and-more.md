# Argumente în linia de comandă și altele, în C {#c-command-line-args-and-more}

## 14.1 Argumente în linia de comandă {#141-command-line-arguments}

Întrebare: cum „citesc” diferitele utilitare argumentele pe care le pui după ele în linia de comandă? De exemplu, poate ai un utilitar care arhivează (comprimă) un fișier, creând un fișier nou (comprimat). L-ai putea folosi așa, dintr-un prompt de DOS sau de shell:

```text
C:>archive foo.txt foo.arc
```

Programul se numește `archive (archive.exe)`, iar tu îi spui să comprime fișierul `foo.txt` și să creeze un fișier nou numit `foo.arc`. E mult mai rapid decât să citești cu ceva de genul `scanf()` din interiorul programului (adică utilizatorul să ruleze programul, iar programul să-i ceară apoi cele două nume de fișiere). C permite un mod foarte simplu de a obține aceste argumente din linia de comandă. Pentru asta trebuie modificată declarația lui `main():`

```c
void main( int argc, char *argv[] )
```

Primul parametru se numește numărul de argumente (argument count) și îți spune câte elemente (string-uri) au fost introduse în linia de comandă. În exemplul de mai sus, `argc` ar fi 3. Al doilea parametru se numește vectorul de argumente (argument vector). Este un array de pointeri către string-uri. String-urile acestea sunt elementele introduse în linia de comandă. Astfel, `argv[0]` arată către „archive”, `argv[l]` arată către „foo.txt”, iar `argv[2]` arată către „foo.arc”.

Dacă `argc` este 1, atunci nu s-a adăugat niciun argument după numele executabilului. Mai jos este un exemplu simplu de ecou. El repetă orice s-a scris în linia de comandă.

```c
void main( int argc, char *argv[] )
{
 	int x;

	for( x=0; x<argc; x++ )
		printf( "Argument %d is %s\n", x, argv[x] );
}
```

Observă că, din moment ce `argv` este un array de pointeri, `argv[x]` este și el un pointer și este tratat ca orice alt pointer către caractere. Prin urmare, poți folosi pe el funcții precum `strcpy()` sau `strcmp()`. Pentru argumente numerice (cum ar fi „archive blah 23”), poți converti string-ul ASCII („23”) într-un întreg, un întreg long sau un float cu funcțiile `atoi()`, `atol()` și, respectiv, `atof()`.

Printre alte posibilități, poți afișa instrucțiuni de folosire dacă `argc` este 1 sau dacă singurul argument adăugat este „`?`”. Se poate merge și mai departe, adăugând „comutatoare” (switches) sau „flag-uri” în lista de argumente, astfel încât argumentele să poată fi date în orice ordine. Exact asta se face când compilatorul sau linker-ul este rulat direct, nu prin IDE.

Pe scurt, argumentele din linia de comandă sunt un mod foarte comod și rapid de a trimite valori într-un program. Ca exercițiu, modifică unul dintre programele tale anterioare ca să folosească argumente din linia de comandă în loc de varianta cu `scanf()`.

## 14.2 Compilare condiționată {#142-conditional-compilation}

Să presupunem pentru o clipă că vrei să creezi două sau mai multe versiuni ale unui program, care diferă doar puțin între ele. Se poate să ții câte un set de cod sursă pentru fiecare, dar devine o bătaie de cap când trebuie să repari un bug sau să adaugi ceva nou, fiindcă modificările trebuie făcute în fiecare dintre fișierele sursă. Ar fi mult mai ușor să „marchezi” cumva părți din codul sursă ca aparținând unor versiuni diferite ale programului și apoi să lași compilatorul sau preprocesorul să facă treaba în locul tău. Exact asta este compilarea condiționată. Ca s-o facem, profităm de puterea preprocesorului. Am văzut deja directiva `#define` ca mod de a defini constante sau de a crea macro-uri, dar putem merge mai departe. Uită-te la următorul fragment:

```c
#define VERSION_A

#ifdef VERSION_A
char title[] = "This is version A";
#else
char title[] = "This is some other version”;
#endif
```

Directivele `#if/#else/#endif` funcționează asemănător cu comenzile `if/else`. Observă că nu se folosesc paranteze ca să delimiteze secțiunile de mai multe linii (de aici nevoia de directiva `#endif`). În exemplul de mai sus, array-ul de `char` title este inițializat cu `"This is version A"`. Dacă am comenta linia `#define VERSION A`, atunci `title` ar fi inițializat cu `"This is some other version"`. În unele IDE-uri se pot crea variante ale proiectelor. În fiecare proiect poți defini anumite simboluri (cum ar fi `VERSION_A`). Așa nici nu ar mai trebui să comentezi/decomentezi linia cu `#define`, ci doar să alegi varianta de proiect dorită. Reține că directivele `#if/else` pot fi imbricate. În plus, nu ești limitat la a modifica declarații globale. Tehnica asta se poate folosi și pe cod, nu doar pe date. De fapt, funcții întregi pot fi adăugate sau excluse în felul acesta. Iată o altă utilizare tipică:

```c
void some func( void )
{
	//...code stuff...

#ifdef DEBUG
    printf("Error in some_func, x=%d\n", x );
#endif

//...rest of function...
}
```

Dacă `DEBUG` este definit, apelul `printf()` va fi inclus în executabil. Dacă nu este definit, e ca și cum apelul `printf()` nu ar fi existat niciodată.

## 14.3 Exercițiu {#143-exercise}

Adaugă instrucțiuni `DEBUG printf()` în oricare dintre programele tale existente. Compilează cu și fără directiva `DEBUG`.
