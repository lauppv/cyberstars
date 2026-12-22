# Condiții și bucle în C {#c-conditionals-and-looping}

## 7.1 Condiții {#71-conditionals}

Pentru condițiile de bază, C folosește o construcție if/else destul de obișnuită. Condițiile pot fi imbricate, iar fiecare parte poate avea mai multe instrucțiuni. Condiția în sine poate avea mai multe elemente și poate fi scrisă în logică pozitivă sau negativă. Construcția de bază este:

```c
if( test condition(s)... )
{
	//...do stuff...
}
```

Partea cu else este opțională și arată așa:

```c
if( test condition(s).. )
{
	//...do stuff...
}
else
{
	//...do other stuff...
}
```

Dacă în bloc (adică între acolade) este o singură instrucțiune, poți scoate acoladele, dacă vrei:

```c
if( test condition(s).. )
	//...single statement...
else
	//...do other statement...
```

Condiția testată poate verifica tot felul de posibilități. Operatorii sunt:

|  |  |
| --- | --- |
| `==` | egal |
| `!=` | diferit |
| `>` | mai mare decât |
| `<` | mai mic decât |
| `>=` | mai mare sau egal cu |
| `<=` | mai mic sau egal cu |

*Figura 7.1, operatori relaționali*

E foarte important de reținut că egalitatea folosește un semn egal dublu. Un singur semn egal este o operație de atribuire. Nu te gândi la „egal”, gândește-te la „la fel” („same as”), cu câte un simbol pentru fiecare cuvânt. Poți folosi și operatori booleeni (logici), așa cum se vede în Figura 7.2.

|  |  |
| --- | --- |
| `\|\|` | SAU (OR) |
| `&&` | ȘI (AND) |
| `!` | NU (NOT) |

*Figura 7.2, operatori logici*

Reține că operatorii logici **nu** se comportă la fel ca operatorii pe biți cu nume asemănătoare. De exemplu, un ȘI logic returnează TRUE dacă cele două argumente ale lui sunt diferite de zero, nu neapărat dacă au aceiași biți. Adică `1 & 2` dă `0`, dar `1 && 2` dă TRUE. **TRUE înseamnă orice valoare diferită de zero.** Orice variabilă sau expresie care, evaluată, dă altă valoare decât zero este TRUE din punct de vedere logic. Dacă rezultatul este zero, atunci este FALSE din punct de vedere logic. E timpul pentru câteva exemple. Condiția e scrisă ca fragment, urmată de o explicație:

```c
if( a==6 )
	/* taken only if the variable a is a 6 */

if( b!=7 )
	/* taken as long as the variable b isn’t 7 */

if( (a==6) && (b!=7) )
	/* taken as long as a is 6 and b is something other than 7 */

if( (a==6) || (b!=7) )
	/* taken as long as a is 6 or b is something other than 7 */

if( a==0 )
	/* taken if a is zero */

if( !a )
	/* another way of saying taken if a is zero */

if( a!=0 )
	/* taken if a is not zero */

if( a )
	/* another way of saying taken if a is not zero */
```

Cum formulezi ceva ține de tine. Următoarele două fragmente de cod sunt echivalente:

```c
if( a==b )
	do_x();
else
	do_y();

if( a!=b )
	do_y();
else
	do_x();
```

Programatorii începători folosesc foarte des `=` când vor de fapt `==`. Rezultatele pot fi dezastruoase. Uită-te la următorul fragment de cod:

```c
if( a=b )
```

Ce face? La prima vedere, ai zice că verifică dacă `a` și `b` sunt la fel. Nici vorbă de așa ceva! În schimb, îi atribuie lui `a` valoarea lui `b` și apoi verifică dacă valoarea aceea este diferită de zero. Cu alte cuvinte, face asta:

```c
a=b;
if( a )
```

Un truc care te ajută aici, cel puțin la constante, este să inversezi ordinea obișnuită. În loc să scrii `if( a==6 )`, folosește `if( 6==a )`. Așa, dacă pui din greșeală un singur semn egal, compilatorul o să scuipe o eroare de sintaxă.

## 7.2 Imbricare {#72-nesting}

Dacă o condiție multiplă nu e de ajuns, poți imbrica teste if/else. Condițiile se imbrică ușor:

```c
if( test condition(s).. )
{
	if( other tests.. )
	{
	}
	else
	{
	}
}
else
{
	if( still other tests.. )
	{
	}
	else
	{
	}
}
```

Poți merge pe câte niveluri vrei. Reține că C, spre deosebire de Python, nu *cere* indentarea de aici, dar toată lumea se așteaptă la formatarea asta. Ca să alegi o singură valoare dintr-o listă, poți folosi construcția switch/case. Șablonul arată așa:

```c
switch( test_variable )
{
	case value_1:
		//...do stuff...
		break;
	case value_2:
		//...do other stuff...
		break;
	default:
		//...do stuff for a value not in the list...
		break;
}
```

Secțiunea `default` este opțională. În plus, nu trebuie să fie ultimul element din listă. Dacă lipsește un `break`, codul trece pur și simplu mai departe, în următorul case; altfel, execuția sare la acolada de închidere. Case-urile pot fi și puse unul peste altul. Instrucțiunile de la fiecare case pot fi orice instrucțiuni permise, inclusiv atribuiri, apeluri de funcții, `if/else`, alte `switch/case` și așa mai departe. Reține că nu poți verifica intervale și că nici case-urile nu pot fi expresii. Trebuie să fie valori distincte. Exemplul următor le arată pe toate. Instrucțiunile sunt înlocuite cu simple comentarii.

```c
switch( x )
{
	case 1:
		/* This code performed only if x is 1, then jump to closing
		brace */
		break;

	case 2:
		/* This code performed only if x is 2, then jump to closing
		brace */
		break;

	case 3:
		/* This code performed only if x is 3, but continue to next
		case (no break statement) */
	case 4:
	case 5:
		/* This code performed only if x is 3, 4, or 5,  */
		break;

	default:
		/* this code performed only if x is not any of 1,2,3,4, or
		5, then jump to closing brace (redundant here) */
		break;
}
```

Uneori e foarte comod să înlocuiești constantele numerice cu valori `#define`. De exemplu, poate alegi dintr-un meniu cu diferite circuite. Ai crea câte o valoare `#define` pentru fiecare, la începutul fișierului (sau într-un fișier header), așa:

```c
#define VOLTAGE_DIVIDER		1
#define EMITTER_FEEDBACK	2
#define COLLECTOR_FEEDBACK	3
/* etc... */
```

Apoi ai scrie un switch/case mult mai ușor de citit, așa:

```c
switch( bias_choice )
{
	case VOLTAGE_DIVIDER:
		/* do volt div stuff */
		break;

	case EMITTER_FEEDBACK:
		/* do emit fdbk stuff */
		break;
	/* and so on... */
}
```

## 7.3 Bucle {#73-looping}

În C există trei construcții pentru bucle: `while()`, `do-while()` și `for()`. `do-while()` este de fapt un `while()` cu testul de continuare pus la sfârșit, nu la început. De aceea, ai întotdeauna cel puțin o iterație. Testul de continuare urmează aceleași reguli ca la construcția `if()`. Iată șabloanele pentru `while()` și `do-while()`:

```c
while( test condition(s)... )
{
	//...statements to iterate...
}

do {
	//..statements to iterate...
} while( test condition(s)... )
```

Iată câteva exemple:

```c
while( a<10 )
{
	/* Perhaps a is incremented in here.
	   If a starts off at 10 or more, this loop never executes */
}

do {
	/* Perhaps a is incremented in here.
	   If a starts off at 10 or more, this loop executes once */
} while( a<10 )

while( a<10 && b )
{
	/* This loop continues until a is 10 or more, or b is zero.
	   Either condition will halt the loop. Variable a must be
	   less than 10 and b must be non-zero for the loop to
	   continue */
}
```

De obicei, buclele folosesc un contor de un fel sau altul. Felul evident de a face un contor este cu o instrucțiune ca asta:

```c
a=a+1;	/* add one to the current value of a */
```

C are operatori de incrementare și decrementare, `++` și `--`, așa că poți scrie lucruri ca:

```c
a++;	/* add one to the current value of a */
a--;	/* subtract one from the current value of a */
```

C are și o formă prescurtată pentru majoritatea operațiilor. Iată două exemple:

```c
a+=1;	/* equivalent to a=a+1; or a++; */
a*=2;	/* equivalent to a=a*2; */
```

O să vezi toate cele trei forme de incrementare în exemple și în codul din producție, deși, în general, sunt preferați operatorii de incrementare și decrementare.

Construcția `for()` este în general preferată față de `while()` dacă se știe numărul exact de iterații. Șablonul este:

```c
for( initialization(s); termination test(s); increment(s) )
{
	..statements to iterate..
}
```

Iată un exemplu care folosește variabila a drept contor: pornește de la 0 și ajunge la 9, adunând câte unu de fiecare dată. Bucla face 10 iterații.

```c
for( a=0; a<10; a++ )
{
	/* stuff to do ten times */
}
```

Exemplul următor este asemănător, dar adună 2 la fiecare trecere, deci face 5 iterații.

```c
for( a=0; a<10; a+=2 )
{
	/* stuff to do five times */
}
```

Următorul exemplu folosește mai multe variabile. Observă virgulele.

```c
for( a=0, b=1; a<10; a++, b*=3  )
{
	/* stuff to do ten times */
}
```

În cazul acesta sunt inițializate două variabile. În plus, la sfârșitul fiecărei treceri, `a` este incrementat cu 1, iar `b` este înmulțit cu 3. Observă că `b` nu apare în secțiunea de terminare, deși ar putea.

Dacă blocul repetat dintre acolade are o singură instrucțiune, acoladele pot lipsi (exact ca la construcția `if/else`). Buclele pot fi imbricate și pot conține orice instrucțiuni C permise, inclusiv atribuiri, condiții, apeluri de funcții și altele asemenea. Pot fi și oprite mai devreme, cu instrucțiunea break. Ca în construcția `switch/case`, comanda `break` trimite execuția programului la acolada de închidere. Iată un exemplu:

```c
for( a=0, b=2; a<7; a++ )
{
	while( b<a*10 )
		b*=2;

	if( b > 50 )
		break;
}
```

Observă că `if()` nu face parte din `while()`. Indentarea și spațiile scot asta în evidență, dar nu ele o fac să fie așa. Codul s-ar comporta la fel și dacă ar fi scris așa:

```c
for( a=0, b=2; a<7; a++ ){ while( b<a*10 ) b*=2; if( b>50 ) break;}
```

Evident, primul stil e mult mai ușor de citit decât al doilea. Îți recomandăm **cu tărie** să urmezi primul stil când scrii cod.

OK, ce face fragmentul de cod? Mai întâi, pune `a` pe 0 și `b` pe 2. Apoi, `while()` verifică dacă `b` este mai mic decât de 10 ori `a`. 2 nu este mai mic decât 0, așa că `while()` nu face nicio iterație. Urmează `if()`, care verifică dacă `b` este mai mare decât 50. Nu este, așa că `break` nu se execută. Cu asta se încheie prima iterație. Pentru a doua iterație, `a` este incrementat la 1 și se verifică dacă este încă mai mic decât 7. Este, așa că bucla continuă și intră în `while()`. `b` este mai mic decât de 10 ori `a` (2<10), așa că `b` este dublat la 4. Este în continuare mai mic, așa că este dublat din nou la 4, și din nou la 8. În final, este dublat la 16. Acum este mai mare decât de 10 ori `a`, așa că se iese din bucla `while()`. Condiția din `if()` nu este adevărată, fiindcă 16 nu este mai mare decât 50, așa că nu se ajunge la `break`. Încheiem a doua iterație incrementând `a` la 2. Bucla `while()` pornește, pentru că `b` (16) este mai mic decât de 10 ori `a` (acum 20). Bucla se execută o singură dată și îl lasă pe `b` la 32. Este tot mai mic decât 50, așa că `break` este ignorat. `for()` se încheie incrementând `a` la 3. La iterația următoare, atât `while()`, cât și `if()` sunt ignorate, fiindcă `b` este mai mic decât de 10 ori `a` și mai mic decât 50. Tot ce se întâmplă este că `a` este incrementat la 4. Acum că `a` este 4, `while()` pornește din nou (32<40). `b` este dublat la 64. Este mai mare decât de 10 ori `a`, așa că se iese din `while()`. `b` este acum mai mare decât 50, așa că se intră în `if()`. Prin urmare se execută instrucțiunea `break`, care trimite execuția programului la acolada de închidere a buclei `for()`. Execuția continuă de la linia de după acolada de închidere și am terminat cu bucla `for()` (nu, `a` nu ajunge niciodată la 7). Recunoaștem, exemplul e puțin cam greu de urmărit și nu e neapărat cel mai bun fel de a scrie cod, dar arată cum funcționează diferitele părți.

## 7.4 While sau For? {#74-while-or-for}

Deci, pe care o folosești, `while()` sau `for()`? Poți face bucle simple cu oricare dintre ele, dar buclele `for()` sunt comode pentru că inițializarea, terminarea și incrementarea sunt toate într-un singur loc. La buclele `while()` specifici doar terminarea, așa că trebuie să nu uiți să scrii inițializările variabilelor înainte de buclă și incrementările în interiorul ei. Dacă uiți oricare dintre ele, bucla se va comporta haotic. S-ar putea să nu se mai termine deloc și să rezulte o buclă infinită, ca mai jos.

```c
a=0;

while( a<10 )
{
	printf(“hello\n”);
}
```

Fragmentul acesta de cod nu afișează cuvântul *hello* de zece ori, ci afișează *hello* la nesfârșit (sau, mai bine zis, până când oprești tu programul cu forța)! Deși `a` a fost inițializat și testat, nu a fost incrementat niciodată. Ai nevoie de un `a++;` (sau ceva asemănător) în bucla aceea.

## 7.5 Exerciții {#75-exercises}

1. Scrie codul care examinează valoarea variabilei `X`. Dacă este mai mică decât zero, trebuie afișat mesajul *negative value*.

2. Scrie codul care examinează valoarea variabilei `X`. Dacă este egală cu zero, trebuie afișat mesajul *zero value*.

3. Scrie codul care compară valorile variabilelor `X` și `Y`. Trebuie afișată valoarea mai mare.

4. Scrie codul care examinează valorile variabilelor `X` și `Y`. Dacă atât `X`, cât și `Y` sunt mai mari decât zero, incrementează `X` cu unu.

5. Scrie codul necesar pentru a afișa mesajul *Error!* de șase ori, dar fără să folosești șase apeluri `printf()` la rând.

6. Scrie codul necesar pentru a controla o buclă, astfel încât să continue cât timp variabila `K` este mai mică decât 50.

7. Scrie codul necesar pentru a trece variabila `R` de la 100 la 200 în pași de câte 5 (adică 100, 105, 110 etc.).

8. Explică diferența practică dintre o buclă `while` și o buclă `do-while`.
