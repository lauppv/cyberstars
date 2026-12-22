# Bazele limbajului C {#c-language-basics}

## 3.1 Introducere {#31-introduction}

C e un limbaj concis. E conceput pentru programatori profesioniști, care au nevoie să facă multe cu puțin cod și repede. Spre deosebire de BASIC sau Python, C e un limbaj compilat. Asta înseamnă că, după ce ai scris un program, trebuie să-l dai unui compilator, care transformă instrucțiunile tale din C în codul mașină pe care îl poate executa microprocesorul sau microcontrolerul. E un pas în plus, dar rezultă un program mai eficient decât cu un interpretor. Un interpretor îți transformă codul în limbaj mașină în timp ce rulează, practic linie cu linie. De aici vine o execuție mai lentă. În plus, ca să-ți rulezi programul pe altă mașină, și mașina aceea trebuie să aibă un interpretor. Te poți gândi la compilator ca la cineva care face toată traducerea odată, nu linie cu linie.

Spre deosebire de multe limbaje, C nu e orientat pe linii, ci are o formă liberă. Un program poate fi văzut ca având trei componente principale: variabile, instrucțiuni și funcții. Variabilele sunt doar locuri în care ții lucruri, la fel ca în orice alt limbaj. Pot fi numere întregi, numere în virgulă mobilă (reale) sau de alt tip. Instrucțiunile cuprind lucruri precum operații cu variabile și atribuiri (de ex. pune în x de 5 ori y), teste (de ex. este x mai mare decât 10?) și așa mai departe. Funcțiile conțin instrucțiuni și pot apela și alte funcții.

## 3.2 Numele, tipurile și declararea variabilelor {#32-variable-naming-types-and-declaration}

Denumirea variabilelor e destul de simplă. Numele de variabile sunt o combinație de litere, cifre și liniuță de subliniere (underscore). Literele mari și mici pot fi amestecate, iar lungimea e de obicei de cel mult 31 de caractere, dar limita reală depinde de compilatorul de C folosit. În plus, numele variabilei nu poate fi un cuvânt rezervat (cuvânt cheie) și nici nu poate conține caractere speciale precum `. ; , * -` și așa mai departe. Așadar, nume permise sunt, de exemplu, `x`, `volts`, `resistor7` sau chiar `I_Wanna_Go_Home_Now`.

C are câteva tipuri de variabile. Printre ele sunt numerele în virgulă mobilă, adică reale, în două variante de bază: `float`, un număr pe 32 de biți, și `double`, o versiune cu precizie mai mare, care folosește 64 de biți. Mai sunt și câteva tipuri întregi, printre care `char`, pe 8 biți, `short int`, pe 16 biți, și `long int`, pe 32 de biți. Pentru că `char` are 8 biți, poate ține 2 la puterea a 8-a combinații, adică 256 de valori diferite. Ajunge pentru un singur caracter ASCII, de unde și numele. La fel, un `short int` (sau `short`, pe scurt!) poate ține 2 la puterea a 16-a combinații, adică 65.536 de valori. Tipurile `char` și `int` pot fi `signed` sau `unsigned` (implicit sunt `signed`, care permite valori negative). Mai există și simplul `int`, care poate avea fie 16, fie 32 de biți, în funcție de ce e mai eficient pentru compilator (ca să fii în siguranță, nu folosi niciodată simplul `int` dacă valoarea ar putea avea nevoie de mai mult de 16 biți).

Uneori s-ar putea să dai și peste întregi speciali, de două ori mai lungi decât long (numiți și long long), care ocupă 8 bytes, precum și peste numere în virgulă mobilă cu precizie extinsă, pe 80 de biți (așa cum le definește IEEE).

Iată un tabel care rezumă dimensiunile și domeniile de valori ale variabilelor:

| Tipul variabilei | Bytes folosiți | Minim | Maxim |
| --- | --- | --- | --- |
| char | 1 | −128 | 127 |
| unsigned char | 1 | 0 | 255 |
| short int | 2 | −32768 | 32767 |
| unsigned short int | 2 | 0 | 65535 |
| long int | 4 | ≈ −2 miliarde | ≈ 2 miliarde |
| unsigned long int | 4 | 0 | ≈ 4 miliarde |
| float<br>(6 cifre semnificative) | 4 | ± 1.2 E −38 | ± 3.4 E +38 |
| double<br>(15 cifre semnificative) | 8 | ± 2.3 E −308 | ± 1.7 E +308 |

*Figura 3.1, tipurile numerice și domeniile lor de valori*

C are și array-uri și tipuri de date compuse. Le vom examina într-o secțiune ulterioară.

Variabilele trebuie declarate înainte să fie folosite. Nu pot fi create din senin, ca să zicem așa, cum se întâmplă în Python. O declarație constă din tipul variabilei, urmat de numele variabilei și, opțional, de o valoare inițială. Sunt permise și declarațiile multiple. Iată câteva exemple:

|  |  |
| --- | --- |
| `char x;` | declară un întreg cu semn pe 8 biți, numit x |
| `unsigned char y;` | declară un întreg fără semn pe 8 biți, numit y |
| `short z, a;` | declară doi întregi cu semn pe 16 biți, numiți z și a |
| `float b =1.0;` | declară un număr real numit b și îi dă valoarea inițială 1.0 |

Observă că fiecare dintre aceste declarații se încheie cu punct și virgulă. Punct și virgulă e felul limbajului C de a spune „Instrucțiunea asta se termină aici”. De aceea poți fi puțin neglijent (sau original) în felul în care pui spațiile. Toate variantele următoare sunt echivalente și permise:

```c
float b = 1.0;
float b=1.0;
float    b   =   1.0 ;
```

## 3.3 Funcții {#33-functions}

Funcțiile urmează aceleași reguli de denumire ca variabilele. Toate funcțiile folosesc același șablon, care arată cam așa:

```c
return_value function_name( function argument list )
{
	statement(s)
}
```

*Figura 3.1, șablonul de bază al unei funcții*

Te poți gândi la funcție în sens matematic. Adică îi dai una sau mai multe valori și ea îți dă înapoi o valoare. De exemplu, calculatorul tău de buzunar are o funcție sinus. Îi trimiți un unghi și îți dă înapoi o valoare. În C, funcțiile pot avea mai multe argumente, nu doar unul. S-ar putea nici să nu aibă vreun argument. De asemenea, funcțiile din C pot returna o valoare, dar nu sunt obligate. „Măruntaiele” funcției sunt definite între perechea de acolade, cea de deschidere și cea de închidere, `{}`. Așadar, o funcție care primește ca argumente doi întregi, x și y, și returnează o valoare în virgulă mobilă va arăta cam așa:

```c
float my_function( int x, int y )
{
	//...appropriate statements here...
}
```

Dacă funcția nu primește sau nu returnează valori, se folosește cuvântul `void`. O funcție care nici nu cere valori, nici nu returnează vreuna ar arăta așa:

```c
void other_function( void )
{
	//...appropriate statements here...
}
```

La început poate părea o muncă migăloasă în plus, dar enumerarea tipurilor de date are mult sens, pentru că C are ceva numit *verificarea tipurilor* (type checking). Asta înseamnă că, dacă încerci să trimiți unei funcții un tip greșit de variabilă sau chiar un număr greșit de variabile, compilatorul te va avertiza că ai făcut o greșeală! Deci, dacă încerci să-i trimiți lui `my_function()` de mai sus două numere float sau trei întregi, compilatorul se va plânge și te va scuti de o mare bătaie de cap la testare.

Toate programele trebuie să înceapă de undeva, iar în C execuția programului începe cu o funcție numită `main`. Nu trebuie să fie prima funcție scrisă sau listată, dar toate programele trebuie să aibă o funcție numită `main`. Iată primul nostru program, în Figura 3.2, care urmează:

```c
/* Our first program */

void main( void )
{
	float x = 2.0;
	float y = 3.0;
	float z;

	z = x*y/(x+y);
}
```

*Figura 3.2, un program simplu*

Aici e o singură funcție, `main()`. Nu primește nicio variabilă și nu returnează nimic. Ce sunt celelalte lucruri? Mai întâi, perechea `/* */` marchează un comentariu[^1]. Tot ce se află în interiorul ei e ignorat de compilator. Un comentariu în C se poate întinde pe multe linii. Odată ajunși în funcție, sunt declarate trei variabile, dintre care două primesc valori inițiale. Apoi variabilele `x` și `y` sunt înmulțite între ele, produsul e împărțit la suma lor, iar rezultatul e atribuit lui `z`. Pentru că C are o formă liberă, o versiune echivalentă (dar urâtă) este:

```c
/* Our first program */ void main(void){
float x=2.0;float y=3.0;float z;z=x*y/(x+y);}
```

*Figura 3.3, alt format (de evitat)*

Asta e exact opusul lui Python, care are reguli foarte rigide de spațiere și formatare.

Acum să presupunem că operația aceasta de adunare, înmulțire și împărțire e ceva ce trebuie să faci des. Am putea s-o separăm într-o funcție a ei. Programul nostru arată acum ca în Figura 3.4, pe pagina următoare:

```c
/* Our second program */

float add_mult_div( float a, float b )
{
	float answer;

	answer = a*b/(a+b);
	return( answer );
}

void main( void )
{
	float x = 2.0;
	float y = 3.0;
	float z;

	z = add_mult_div( x, y );
}
```

*Figura 3.4, program cu o funcție separată*

Noua funcție matematică primește ca argumente două valori `float` și îi returnează un `float` celui care o apelează. Compilatorul vede noua funcție înainte să fie folosită în `main()`, așa că „știe” deja că trebuie să primească două valori `float` și că valoarea returnată trebuie atribuită unui `float`. E foarte important de observat că noua funcție matematică folosește alte nume de variabile (`a` și `b`) decât cel care o apelează (`x` și `y`). Variabilele din noua funcție matematică sunt de fapt doar niște substituenți. Valorile din apelul inițial (`x` și `y`) sunt copiate în aceste variabile noi (`a` și `b`) și folosite în noua funcție. Fiind copii, pot fi modificate fără să schimbe valorile inițiale ale lui `x` și `y`. În acest caz, se spune că `x` și `y` sunt *locale* funcției `main()`, iar `a` și `b` sunt *locale* funcției `add_mult_div()`. Cu alte cuvinte, `a` nu e vizibilă din `main()`, așa că n-o poți modifica din greșeală! La fel, `x` nu e vizibilă din `add_mult_div(),` așa că nici pe ea n-o poți modifica din greșeală. E o adevărată binecuvântare când ai de-a face cu programe mari, cu multe nume de variabile. Deși de obicei nu e de preferat, sunt momente când vrei ca o variabilă să fie cunoscută „peste tot”. Acestea se numesc elemente *globale*. Poți face variabilele *globale* pur și simplu declarându-le la începutul programului, în afara funcțiilor (adică imediat după comentariul de la început din exemplul nostru).

## 3.4 Biblioteci {#34-libraries}

Exemplele de mai sus sunt destul de limitate pentru că, deși fac un calcul, n-avem cum să vedem rezultatul! Ne trebuie un mod de a afișa răspunsul pe ecranul calculatorului. Pentru asta ne bazăm pe funcții de sistem și pe biblioteci. Majoritatea sistemelor de dezvoltare în C vin cu o serie de biblioteci care acoperă tot felul de nevoi. Practic, cineva a scris, a testat și a compilat deja o grămadă de funcții pentru tine. Le adaugi în programul tău printr-un proces numit *linking* (legare). Linking-ul nu face decât să combine codul tău compilat cu codul de bibliotecă necesar, într-un program executabil final. Pentru afișări simple, citirea datelor și altele asemenea folosim *biblioteca standard IO (Input/Output, adică intrare/ieșire)*, pe scurt *stdio*. În această bibliotecă există o funcție numită `printf()`, de la „print formatted” (afișare formatată). Ca să poată verifica tipurile, compilatorul trebuie să știe câte ceva despre această funcție nouă. Îi spunem să caute informația într-un fișier special, numit *fișier header*. Fiecare bibliotecă are un fișier header asociat (de obicei cu același nume), care se termină în mod normal cu extensia `.h`[^2]. Directiva pentru compilator se numește instrucțiune `include`.

```c
// Our third program, this is an example of a single line comment

#include <stdio.h>

void main( void )
{
	printf(“Hello world.\n”);
}
```

*Figura 3.5, program cu apel la o funcție de bibliotecă*

Programul acesta nu face decât să afișeze pe ecran mesajul *Hello world.* Combinația backslash-n e un simbol special de formatare, care înseamnă *adaugă o linie nouă* (adică mută cursorul pe linia de dedesubt). Dacă n-am adăuga directiva `#include`, compilatorul n-ar ști nimic despre `printf()` și s-ar plânge când am încerca s-o folosim. Așadar, ce se află într-un fișier header? Ei bine, printre altele, conține *prototipuri de funcții*. Prototipurile nu sunt altceva decât un șablon. Le poți crea pe ale tale copiind numele funcției cu lista ei de argumente și adăugând la sfârșit punct și virgulă. Iată prototipul funcției noastre matematice de mai devreme:

```c
float add_mult_div( float a, float b );
```

Dacă vrei, ți-ai putea face propria bibliotecă de funcții. Ca să le folosești, ți-ar trebui doar o instrucțiune `include` potrivită în cod și să nu uiți să adaugi codul bibliotecii tale cu linker-ul. Așa vei putea refolosi codul și vei economisi timp. Vom vedea proiecte cu mai multe fișiere și mai multe despre biblioteci într-o secțiune ulterioară.

Prin urmare, dacă vrem să afișăm răspunsul primului program, ajungem la ceva ca în Figura 3.6, pe pagina următoare:

```c
/* Our fourth program */

#include <stdio.h>

void main( void )
{
	float x = 2.0;
	float y = 3.0;
	float z;

	z = x*y/(x+y);

	printf(“The answer is %f\n”, z);
}
```

*Figura 3.6, un program mai complet*

`%f` din funcția `printf()` servește drept marcaj de poziție pentru variabila `z`. Dacă trebuie să afișezi mai multe valori, poți face ceva de genul:

```c
printf(“The answer from %f and %f is %f\n”, x, y, z);
```

În acest caz, primul `%f` e folosit pentru `x`, al doilea `%f` pentru `y`, iar ultimul pentru `z`. Rezultatul va arăta așa:

```text
The answer from 2.0 and 3.0 is 1.2
```

## 3.5 Puțină matematică simplă {#35-some-simple-math}

C folosește aceiași operatori matematici de bază ca multe alte limbaje. Printre ei sunt `+`, −, `/`(împărțire) și `*`(înmulțire). Parantezele se folosesc ca să grupezi elemente și să impui ordinea operațiilor. C mai are și `%` pentru modulo. Modulo e o operație cu întregi care lasă restul unei împărțiri, astfel că 5 modulo 7 este 2.

Împărțirea se comportă puțin diferit la întregi față de numerele float, pentru că nu poate exista un rest. Astfel, împărțirea întreagă a lui 9 la 4 dă 2, nu 2,25, cât ar fi dacă ai folosi valori float. C are și o serie de operatori care lucrează cu biții, la care ne vom uita puțin mai târziu. Pentru operații matematice mai avansate, vei vrea să te uiți la biblioteca matematică (fișierul header `math.h`). Câteva exemple sunt `sin()`, `cos()`, `tan()`, `log10()` (logaritmul zecimal) și `pow()`, pentru puteri și radicali. **Nu** încerca să folosești `^`, cum faci pe multe calculatoare de buzunar. `x` ridicat la puterea `y` **nu** este `x^y`, ci `pow(x, y)`. Operatorul `^` înseamnă cu totul altceva în C! Amintindu-ne ce am spus mai devreme despre biblioteci, dacă ai vrea să folosești în codul tău o funcție ca `sin()`, ar trebui să-i spui compilatorului unde găsește prototipul și alte informații de acest fel. La începutul programului ai adăuga linia:

```c
#include <math.h>
```

Un ultim avertisment: exemplele de mai sus sunt gândite să fie clare, nu neapărat cel mai eficient mod de a face lucrurile. După cum vom vedea, uneori felul în care scrii ceva poate avea un impact uriaș asupra performanței. Având în vedere puterea lui C, programatorii experți pot uneori să creeze cod aproape de nedescifrat pentru oamenii obișnuiți. Există o metodă în spatele aparentei nebunii.

## 3.6 Ciclul de creare/dezvoltare a unui program {#36-the-program-creationdevelopment-cycle}

Ca să creezi un program în C:

1. Fă munca de gândire necesară. E partea cea mai importantă.
2. Creează codul sursă C. O poți face cu un editor de text, dar în mod normal se face în IDE (mediul de dezvoltare integrat). Fișierele sursă C sunt text simplu și se salvează cu extensia „.c”.
3. Compilează codul sursă. Se creează un fișier de ieșire în limbaj de asamblare. În mod normal, compilarea pornește automat asamblorul, care transformă fișierul de asamblare într-un fișier de ieșire în limbaj mașină.
4. Leagă fișierul de ieșire cu bibliotecile necesare, folosind linker-ul. Se creează un fișier executabil. Pentru dezvoltarea pe desktop, acesta e gata de testat.
5. Pentru dezvoltarea embedded, descarcă executabilul rezultat pe hardware-ul țintă (în cazul nostru, placa de dezvoltare Arduino). La Arduino, pașii 3, 4 și 5 pot fi combinați alegând „Build” din meniul IDE-ului.
6. Testează executabilul. Dacă nu se comportă cum trebuie, întoarce-te la pasul unu.

## 3.7 Rezumat {#37-summary}

Iată câteva lucruri de ținut minte când înveți C:

- C e concis. Poți face multe cu puțin cod.
- Pentru că îți permite să faci aproape orice, un începător poate da de necaz foarte repede.
- E un limbaj relativ subțire, adică majoritatea „funcțiilor de sistem” nu fac parte din limbajul propriu-zis, ci vin din biblioteci adăugate la linking.
- Apeluri de funcții, apeluri de funcții și iar apeluri de funcții!
- Codul sursă are formă liberă, nu e orientat pe linii. O „linie” de cod se termină de obicei cu punct și virgulă.
- Scurtăturile le permit experților să creeze cod aproape de nedescifrat pentru programatorii normali.
- Toate variabilele trebuie declarate înainte de folosire (nu liber, ca în Python).
- Variabilele pot avea domeniu de vizibilitate global sau local. Adică o variabilă locală poate fi „cunoscută” într-un loc din program și în altul nu.

## 3.8 Exerciții {#38-exercises}

1. Scrie un comentariu în cod C care să conțină numele tău și data. Folosește atât stilul pe o singură linie, cât și cel pe mai multe linii.

2. Scrie o funcție care primește ca argumente trei valori în virgulă mobilă. Funcția trebuie să returneze media celor trei argumente.

3. Scrie un program care îți afișează numele.

[^1]: C permite și // pentru un comentariu pe o singură linie, fără „perechea de la sfârșit”.

[^2]: Merită spus că un număr mare de subgrupuri de cod sunt adunate în ceea ce se numește *biblioteca standard C*. Implementarea ei exactă depinde de sistemul de operare, însă fișierele header (de ex. stdio.h, string.h, math.h etc.) rămân distincte.
