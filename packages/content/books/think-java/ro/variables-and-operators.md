# Variabile și operatori {#variables-and-operators}

Acest capitol descrie cum să scrii instrucțiuni folosind *variabile*, care stochează valori precum numere și cuvinte, și *operatori*, care sunt simboluri ce fac un calcul. Explicăm și trei feluri de erori de programare și îți dăm mai multe sfaturi de depanare.

Ca să rulezi exemplele din acest capitol, va trebui să creezi o clasă Java nouă cu o metodă `main` (vezi Secțiunea [1.3](computer-programming.md#13-the-hello-world-program)). De-a lungul cărții, deseori lăsăm deoparte definițiile de clase și de metode, ca exemplele să rămână scurte.

## 2.1 Declararea variabilelor {#21-declaring-variables}

Una dintre cele mai puternice trăsături ale unui limbaj de programare este posibilitatea de a defini și de a manipula variabile. O **variabilă** este o locație din memorie, cu un nume, care stochează o **valoare**. Valorile pot fi numere, text, imagini, sunete și alte tipuri de date. Ca să stochezi o valoare, trebuie mai întâi să declari o variabilă:

```java
String message;
```

Această instrucțiune se numește **declarație**, pentru că declară că variabila `message` are tipul `String`. Fiecare variabilă are un **tip** care stabilește ce fel de valori poate stoca. De exemplu, tipul `int` poate stoca numere întregi precum `1` și `-5`, iar tipul `char` poate stoca caractere precum `'A'` și `'z'`.

Unele tipuri încep cu literă mare, iar altele cu literă mică. Vei afla mai târziu ce înseamnă această diferență, dar deocamdată trebuie doar să ai grijă să o scrii corect. Nu există tipuri precum `Int` sau `string`.

Ca să declari o variabilă întreagă numită `x`, scrii pur și simplu:

```java
int x;
```

Observă că `x` este un nume ales la întâmplare pentru variabilă. În general, ar trebui să folosești nume care arată ce înseamnă variabilele:

```java
String firstName;
String lastName;
int hour, minute;
```

Acest exemplu declară două variabile de tip `String` și două de tip `int`. Ultima linie arată cum să declari mai multe variabile de același tip: `hour` și `minute` sunt amândouă numere întregi. Observă că fiecare instrucțiune de declarare se termină cu punct și virgulă (`;`).

Numele de variabile încep de obicei cu literă mică, spre deosebire de numele de clase (precum `Hello`), care încep cu literă mare. Când numele unei variabile conține mai multe cuvinte (precum `firstName`), convenția este să scrii cu literă mare prima literă a fiecărui cuvânt de după primul. Numele de variabile țin cont de literele mari și mici, deci `firstName` nu este același lucru cu `firstname` sau `FirstName`.

Poți folosi orice nume vrei pentru o variabilă. Dar există vreo 50 de cuvinte rezervate, numite **cuvinte cheie**, pe care nu ai voie să le folosești ca nume de variabile. Printre ele sunt `public`, `class`, `static`, `void` și `int`, pe care compilatorul le folosește ca să analizeze structura programului.

Poți vedea lista completă a cuvintelor cheie (<https://thinkjava.org/keywords>), dar nu trebuie să le înveți pe de rost. Majoritatea editoarelor de cod au „syntax highlighting” (colorarea sintaxei), care face ca părțile diferite ale programului să apară în culori diferite. Iar compilatorul se va plânge oricum, chiar dacă unul dintre ele scapă neobservat de tine și de editor.

## 2.2 Atribuirea variabilelor {#22-assigning-variables}

Acum că am declarat câteva variabile, le putem folosi ca să stocăm valori. Facem asta cu o instrucțiune de **atribuire**:

```java
message = "Hello!";  // give message the value "Hello!"
hour = 11;           // assign the value 11 to hour
minute = 59;         // set minute to 59
```

Acest exemplu arată trei atribuiri, iar comentariile ilustrează feluri diferite în care oamenii vorbesc uneori despre instrucțiunile de atribuire. Vocabularul poate fi derutant aici, dar ideea e simplă:

- Când declari o variabilă, creezi o locație de stocare cu un nume.

- Când faci o atribuire unei variabile, îi actualizezi valoarea.

Ca regulă generală, o variabilă trebuie să aibă același tip ca valoarea pe care i-o atribui. De exemplu, nu poți stoca un string în `minute` sau un număr întreg în `message`. Vom arăta câteva exemple care par să încalce această regulă, dar ajungem la ele mai târziu.

O sursă frecventă de confuzie este că unele stringuri *arată* ca numere întregi, dar nu sunt. De exemplu, `message` poate conține stringul `"123"`, care este format din caracterele `'1'`, `'2'` și `'3'`. Dar asta nu este același lucru cu numărul întreg `123`:

```java
message = "123";     // legal
message = 123;       // not legal
```

Variabilele trebuie **inițializate** (să li se atribuie o valoare pentru prima dată) înainte de a putea fi folosite. Poți declara o variabilă și să-i atribui o valoare mai târziu, ca în exemplul de mai sus. Poți și să declari și să inițializezi pe aceeași linie:

```java
String message = "Hello!";
int hour = 11;
int minute = 59;
```

## 2.3 Diagrame de memorie {#23-memory-diagrams}

Pentru că Java folosește simbolul `=` pentru atribuire, e tentant să interpretezi instrucțiunea `a = b` ca pe o afirmație de egalitate. Nu este!

Egalitatea este comutativă, iar atribuirea nu este. De exemplu, în matematică, dacă $a = 7$, atunci $7 = a$. În Java, `a = 7;` este o instrucțiune de atribuire corectă, dar `7 = a;` nu este. Partea din stânga a unei instrucțiuni de atribuire trebuie să fie numele unei variabile (o locație de stocare).

În plus, în matematică, o egalitate este adevărată pentru totdeauna. Dacă $a = b$ acum, atunci $a$ este mereu egal cu $b$. În Java, o instrucțiune de atribuire poate face ca două variabile să fie egale, dar ele nu trebuie să rămână așa:

```java
int a = 5;
int b = a;     // a and b are now equal
a = 3;         // a and b are no longer equal
```

A treia linie schimbă valoarea lui `a`, dar nu schimbă valoarea lui `b`, așa că ele nu mai sunt egale.

Luate împreună, variabilele dintr-un program și valorile lor de acum formează **starea** programului. Figura [2.1](#state) arată starea programului după ce rulează aceste instrucțiuni de atribuire.

![Diagramă de memorie cu două variabile, a și b, și valorile lor](pictures/state.svg "Diagrama de memorie a variabilelor a și b.")

Diagramele ca aceasta, care arată starea programului, se numesc **diagrame de memorie**. Fiecare variabilă este reprezentată printr-o casetă, cu numele variabilei în afară și valoarea ei de acum înăuntru.

Pe măsură ce programul rulează, starea memoriei se schimbă, așa că diagramele de memorie arată doar un anumit moment. De exemplu, dacă am adăuga linia `int c = 0;` la exemplul de mai sus, diagrama de memorie ar arăta ca în Figura [2.2](#state2).

![Diagramă de memorie cu trei variabile, a, b și c, și valorile lor](pictures/state2.svg "Diagrama de memorie a variabilelor a, b și c.")

## 2.4 Afișarea variabilelor {#24-printing-variables}

Poți afișa valoarea de acum a unei variabile folosind `print` sau `println`. Instrucțiunile următoare declară o variabilă numită `firstLine`, îi atribuie valoarea `"Hello, again!"` și afișează această valoare:

```java
String firstLine = "Hello, again!";
System.out.println(firstLine);
```

Când vorbim despre afișarea unei variabile, ne referim de obicei la *valoarea* variabilei. Ca să afișezi *numele* unei variabile, trebuie să-l pui între ghilimele:

```java
System.out.print("The value of firstLine is ");
System.out.println(firstLine);
```

Pentru acest exemplu, rezultatul afișat este:

```text
The value of firstLine is Hello, again!
```

Din fericire, codul pentru afișarea unei variabile este același, oricare i-ar fi tipul. De exemplu:

```java
int hour = 11;
int minute = 59;
System.out.print("The current time is ");
System.out.print(hour);
System.out.print(":");
System.out.print(minute);
System.out.println(".");
```

Iată ce afișează acest program:

```text
The current time is 11:59.
```

Ca să afișezi mai multe valori pe aceeași linie, de obicei folosești mai multe instrucțiuni `print`, urmate de un `println` la final. Dar nu uita de `println`! Pe multe calculatoare, ce afișează `print` este păstrat fără să apară pe ecran până când rulează `println`; atunci toată linia apare deodată. Dacă lași deoparte `println`, programul ar putea afișa ce a păstrat în momente neașteptate sau chiar să se termine fără să afișeze nimic.

## 2.5 Operatori aritmetici {#25-arithmetic-operators}

**Operatorii** sunt simboluri care reprezintă calcule simple. De exemplu, operatorul de adunare este `+`, scăderea este `-`, înmulțirea este `*`, iar împărțirea este `/`.

Programul următor transformă o oră din zi în minute:

```java
int hour = 11;
int minute = 59;
System.out.print("Number of minutes since midnight: ");
System.out.println(hour * 60 + minute);
```

Rezultatul afișat este:

```text
Number of minutes since midnight: 719
```

În acest program, `hour * 60 + minute` este o **expresie**, care reprezintă o singură valoare de calculat (`719`). Când programul rulează, fiecare variabilă este înlocuită cu valoarea ei de acum, apoi se aplică operatorii. Valorile cu care lucrează operatorii se numesc **operanzi**.

Expresiile sunt de obicei o combinație de numere, variabile și operatori. Când sunt compilate și executate, ele devin o singură valoare. De exemplu, expresia `1 + 1` are valoarea `2`. În expresia `hour - 1`, Java înlocuiește variabila cu valoarea ei și obține `11 - 1`, care are valoarea `10`.

În expresia `hour * 60 + minute`, ambele variabile sunt înlocuite, și se obține `11 * 60 + 59`. Înmulțirea se face prima și dă `660 + 59`. Apoi adunarea dă `719`.

Adunarea, scăderea și înmulțirea fac toate ce te aștepți, dar împărțirea s-ar putea să te surprindă. De exemplu, fragmentul următor încearcă să calculeze ce fracțiune dintr-o oră a trecut:

```java
int minute = 59;
System.out.print("Fraction of the hour that has passed: ");
System.out.println(minute / 60);
```

Rezultatul afișat este:

```text
Fraction of the hour that has passed: 0
```

Acest rezultat îi derutează deseori pe oameni. Valoarea lui `minute` este `59`, iar 59 împărțit la 60 ar trebui să dea 0.98333, nu 0. Problema este că Java face *împărțire întreagă* când operanzii sunt numere întregi. Așa a fost gândită: împărțirea întreagă rotunjește mereu spre zero, chiar și în cazuri ca acesta, când următorul număr întreg e aproape.

Ca alternativă, putem calcula un procent în loc de o fracțiune:

```java
int minute = 59;
System.out.print("Percent of the hour that has passed: ");
System.out.println(minute * 100 / 60);
```

Noul rezultat afișat este:

```text
Percent of the hour that has passed: 98
```

Din nou rezultatul este rotunjit în jos, dar măcar acum e aproximativ corect.

## 2.6 Numere în virgulă mobilă {#26-floating-point-numbers}

O soluție mai generală este să folosești numere în **virgulă mobilă**, care reprezintă valori cu zecimale. În Java, tipul implicit în virgulă mobilă se numește `double`, prescurtare de la „double-precision” (precizie dublă). Poți crea variabile `double` și le poți atribui valori la fel cum am făcut pentru celelalte tipuri:

```java
double pi;
pi = 3.14159;
```

Java face *împărțire în virgulă mobilă* când unul sau mai mulți operanzi sunt valori `double`. Așa putem rezolva problema din secțiunea anterioară:

```java
double minute = 59.0;
System.out.print("Fraction of the hour that has passed: ");
System.out.println(minute / 60.0);
```

Iată ce se afișează:

```text
Fraction of the hour that has passed: 0.9833333333333333
```

Deși numerele în virgulă mobilă sunt utile, ele pot fi o sursă de confuzie. De exemplu, Java face diferența între valoarea întreagă `1` și valoarea în virgulă mobilă `1.0`, chiar dacă par să fie același număr. Ele aparțin unor tipuri de date diferite și, strict vorbind, nu ai voie să faci atribuiri între tipuri.

Codul următor nu este permis, pentru că variabila din stânga este un `int`, iar valoarea din dreapta este un `double`:

```java
int x = 1.1;  // compiler error
```

E ușor să uiți această regulă, pentru că în multe cazuri Java transformă *automat* un tip în altul:

```java
double y = 1;  // legal, but bad style
```

Exemplul de mai sus ar trebui să nu fie permis, dar Java îl acceptă, transformând automat valoarea `int` `1` în valoarea `double` `1.0`. Această îngăduință e comodă, dar deseori le creează probleme începătorilor. De exemplu:

```java
double y = 1 / 3;  // common mistake
```

Te-ai putea aștepta ca variabila `y` să primească valoarea `0.333333`, care este o valoare în virgulă mobilă corectă. Dar ea primește de fapt valoarea `0.0`. Expresia din dreapta împarte două numere întregi, așa că Java face împărțire întreagă, care dă valoarea `int` `0`. Transformată în `double`, valoarea atribuită lui `y` este `0.0`.

Un mod de a rezolva problema (după ce ai descoperit bug-ul) este să faci din partea dreaptă o expresie în virgulă mobilă. Codul următor îi dă lui `y` valoarea `0.333333`, cum ne așteptam:

```java
double y = 1.0 / 3.0;  // correct
```

Ca stil, ar trebui să atribui mereu valori în virgulă mobilă variabilelor în virgulă mobilă. Compilatorul nu te obligă să faci asta, dar nu știi niciodată când o greșeală simplă se va întoarce să te bântuie.

## 2.7 Erori de rotunjire {#27-rounding-errors}

Majoritatea numerelor în virgulă mobilă sunt corecte doar *aproximativ*. Unele numere, precum numerele întregi de mărime rezonabilă, pot fi reprezentate exact. Dar fracțiile periodice, precum $1/3$, și numerele iraționale, precum $\pi$, nu pot. Ca să reprezinte aceste numere, calculatoarele trebuie să le rotunjească la cel mai apropiat număr în virgulă mobilă.

Diferența dintre numărul pe care îl vrem și numărul în virgulă mobilă pe care îl obținem se numește **eroare de rotunjire**. De exemplu, următoarele două instrucțiuni ar trebui să fie echivalente:

```java
System.out.println(0.1 * 10);
System.out.println(0.1 + 0.1 + 0.1 + 0.1 + 0.1
                 + 0.1 + 0.1 + 0.1 + 0.1 + 0.1);
```

Dar pe multe mașini, rezultatul afișat este:

```text
1.0
0.9999999999999999
```

Problema este că `0.1` devine o fracție periodică atunci când e transformat în binar. Așa că reprezentarea lui în virgulă mobilă, stocată în memorie, este doar aproximativă. Când adunăm aproximările, erorile de rotunjire se acumulează.

Pentru multe aplicații (precum grafica pe calculator, criptarea, analiza statistică și redarea multimedia), aritmetica în virgulă mobilă are avantaje care cântăresc mai mult decât costurile. Dar dacă ai nevoie de precizie *absolută*, folosește în schimb numere întregi. De exemplu, gândește-te la un cont bancar cu un sold de \$123.45:

```java
double balance = 123.45;  // potential rounding error
```

În acest exemplu, soldul va deveni inexact în timp, pe măsură ce variabila e folosită în operații aritmetice precum depunerile și retragerile. Rezultatul ar fi clienți furioși și posibile procese. Poți evita problema reprezentând soldul ca număr întreg:

```java
int balance = 12345;      // total number of cents
```

Această soluție funcționează atâta timp cât numărul de cenți nu depășește cel mai mare `int`, care este în jur de 2 miliarde.

## 2.8 Operatori pentru stringuri {#28-operators-for-strings}

În general, nu poți face operații matematice cu stringuri, chiar dacă stringurile arată ca niște numere. Expresiile următoare nu sunt permise:

```java
"Hello" - 1     "World" / 123     "Hello" * "World"
```

Operatorul `+` funcționează cu stringuri, dar s-ar putea să nu facă ce te aștepți. Pentru stringuri, operatorul `+` face **concatenare**, adică le lipește cap la cap. Deci `"Hello, " + "World!"` dă stringul `"Hello, World!"`.

La fel, dacă ai o variabilă numită `name` care are tipul `String`, expresia `"Hello, " + name` adaugă valoarea lui `name` după stringul de salut, ceea ce creează un salut personalizat.

Pentru că adunarea e definită atât pentru numere, cât și pentru stringuri, Java face transformări automate la care poate nu te aștepți:

```java
System.out.println(1 + 2 + "Hello");
// the output is 3Hello

System.out.println("Hello" + 1 + 2);
// the output is Hello12
```

Java execută aceste operații de la stânga la dreapta. În prima linie, `1 + 2` este `3`, iar `3 + "Hello"` este `"3Hello"`. Dar în a doua linie, `"Hello" + 1` este `"Hello1"`, iar `"Hello1" + 2` este `"Hello12"`.

Când într-o expresie apar mai mulți operatori, ei sunt evaluați după **ordinea operațiilor**. În general, Java evaluează operatorii de la stânga la dreapta (cum ai văzut în secțiunea anterioară). Dar pentru operatorii numerici, Java urmează convențiile din matematică:

- Înmulțirea și împărțirea au „prioritate” (precedence) față de adunare și scădere, adică se fac primele. Deci `1 + 2 * 3` dă 7, nu 9, iar `2 + 4 / 2` dă 4, nu 3.

- Dacă operatorii au aceeași prioritate, sunt evaluați de la stânga la dreapta. Deci în expresia `minute * 100 / 60`, înmulțirea se face prima; dacă valoarea lui `minute` este 59, obținem `5900 / 60`, care dă 98. Dacă aceleași operații s-ar fi făcut de la dreapta la stânga, rezultatul ar fi fost `59 * 1`, ceea ce e greșit.

- Oricând vrei să schimbi ordinea operațiilor (sau nu ești sigur care este), poți folosi paranteze. Expresiile din paranteze sunt evaluate primele, deci `(1 + 2) * 3` este 9. Poți folosi parantezele și ca să faci o expresie mai ușor de citit, ca în `(minute * 100) / 60`, chiar dacă nu schimbă rezultatul.

Vezi tutorialele oficiale Java pentru un tabel complet cu prioritatea operatorilor (<https://thinkjava.org/operators>). Dacă ordinea operațiilor nu e evidentă când te uiți la o expresie, poți oricând să adaugi paranteze ca s-o faci mai clară. Dar, cu timpul, ar trebui să-ți intre în sânge astfel de detalii despre limbajul Java.

## 2.9 Mesaje de eroare de la compilator {#29-compiler-error-messages}

Într-un program pot apărea trei feluri de erori: erori de compilare, erori la rulare și erori de logică. E util să le deosebești, ca să le găsești mai repede.

Erorile **de compilare** apar când încalci regulile limbajului Java. De exemplu, parantezele rotunde și acoladele trebuie să vină în perechi potrivite. Deci `(1 + 2)` este corect, dar `8)` nu este. În al doilea caz, programul nu poate fi compilat, iar compilatorul afișează o „eroare de sintaxă”.

Mesajele de eroare de la compilator arată de obicei unde în program a apărut eroarea. Uneori îți pot spune exact care este eroarea. Ca exemplu, să ne întoarcem la programul Hello World din Secțiunea [1.3](computer-programming.md#13-the-hello-world-program):

```java
public class Hello {

    public static void main(String[] args) {
        // generate some simple output
        System.out.println("Hello, World!");
    }
}
```

Dacă uiți punctul și virgula de la finalul instrucțiunii de afișare, s-ar putea să primești un mesaj de eroare ca acesta:

```text
File: Hello.java  [line: 5]
Error: ';' expected
```

E destul de bine: locul erorii este corect, iar mesajul de eroare îți spune ce e greșit. Dar mesajele de eroare nu sunt mereu ușor de înțeles. Uneori compilatorul raportează locul din program unde eroarea a fost *descoperită*, nu unde a apărut de fapt. Iar uneori descrierea problemei mai mult te încurcă decât te ajută.

De exemplu, dacă uiți acolada de închidere de la finalul lui `main` (linia 6), s-ar putea să primești un mesaj ca acesta:

```text
File: Hello.java  [line: 7]
Error: reached end of file while parsing
```

Aici sunt două probleme. Întâi, mesajul de eroare e scris din punctul de vedere al compilatorului, nu al tău. **Parsarea** este procesul de citire a unui program înainte de traducere; dacă compilatorul ajunge la finalul fișierului încă în timpul parsării, înseamnă că lipsește ceva. Dar compilatorul nu știe ce. Și nici unde. Compilatorul descoperă eroarea la finalul programului (linia 7), dar acolada care lipsește ar trebui să fie pe linia de dinainte.

Mesajele de eroare conțin informații utile, așa că ar trebui să te străduiești să le citești și să le înțelegi. Dar nu le lua prea ad litteram. În primele săptămâni de programare, probabil vei petrece mult timp căutând erori de sintaxă și alte erori de compilare. Pe măsură ce capeți experiență, vei face mai puține greșeli și le vei găsi mai repede.

## 2.10 Alte tipuri de erori {#210-other-types-of-errors}

Al doilea tip de eroare este **eroarea la rulare**, numită așa pentru că nu apare decât după ce programul a început să ruleze. În Java, aceste erori apar când interpretorul execută bytecode-ul și ceva merge prost. Aceste erori se mai numesc și „excepții”, pentru că de obicei arată că s-a întâmplat ceva neașteptat.

Erorile la rulare sunt rare în programele simple pe care le vei vedea în primele capitole, așa că s-ar putea să treacă ceva timp până dai de una. Când apare o eroare la rulare, programul se oprește brusc și afișează un mesaj de eroare care explică ce s-a întâmplat și unde. De exemplu, dacă împarți din greșeală la zero, vei primi un mesaj ca acesta:

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at Hello.main(Hello.java:5)
```

Mesajele de eroare sunt foarte utile pentru depanare. Prima linie conține numele excepției, `ArithmeticException`, și un mesaj care arată mai precis ce s-a întâmplat: împărțire la zero. Linia următoare arată metoda în care a apărut eroarea; `Hello.main` înseamnă metoda `main` din clasa `Hello`. Ea arată și fișierul în care e definită metoda, `Hello.java`, și numărul liniei unde a apărut eroarea, `5`.

Al treilea tip de eroare este **eroarea de logică**. Dacă programul tău are o eroare de logică, el se va compila și va rula fără să afișeze mesaje de eroare, dar nu va face ce trebuie. În schimb, va face exact ce i-ai spus tu să facă. De exemplu, iată o versiune a programului Hello World cu o eroare de logică:

```java
public class Hello {

    public static void main(String[] args) {
        System.out.println("Hello, ");
        System.out.println("World!");
    }
}
```

Acest program se compilează și rulează fără probleme, dar afișează:

```text
Hello,
World!
```

Dacă voiam ca rezultatul să fie pe o singură linie, asta nu e corect. Problema este că prima linie folosește `println`, când probabil voiam să folosim `print` (vezi exemplul „Goodbye, cruel world” din Secțiunea [1.5](computer-programming.md#15-displaying-two-messages)).

Erorile de logică pot fi greu de găsit, pentru că trebuie să lucrezi de la coadă la cap: te uiți la ce afișează programul și încerci să-ți dai seama de ce face ce nu trebuie și cum să-l faci să facă ce trebuie. De obicei, compilatorul și interpretorul nu te pot ajuta, pentru că nu știu care este lucrul corect.

## 2.11 Vocabular {#211-vocabulary}

**variabilă:** O locație de stocare cu un nume, pentru valori. Toate variabilele au un tip, care se declară când este creată variabila.

**valoare:** Un număr, un string sau alte date care pot fi stocate într-o variabilă. Fiecare valoare aparține unui tip (de exemplu, `int` sau `String`).

**tip:** Matematic vorbind, o mulțime de valori. Tipul unei variabile stabilește ce valori poate avea.

**declarație:** O instrucțiune care creează o variabilă nouă și îi stabilește tipul.

**cuvânt cheie:** Un cuvânt rezervat, folosit de compilator ca să analizeze programele. Nu poți folosi cuvinte cheie (precum `public`, `class` și `void`) ca nume de variabile.

**atribuire:** O instrucțiune care îi dă o valoare unei variabile.

**a inițializa:** A-i atribui unei variabile o valoare pentru prima dată.

**stare:** Variabilele dintr-un program și valorile lor de acum.

**diagramă de memorie:** O reprezentare grafică a stării unui program la un anumit moment.

**operator:** Un simbol care reprezintă un calcul, precum adunarea, înmulțirea sau concatenarea stringurilor.

**operand:** Una dintre valorile asupra cărora lucrează un operator. Majoritatea operatorilor din Java au nevoie de doi operanzi.

**expresie:** O combinație de variabile, operatori și valori care reprezintă o singură valoare. Și expresiile au tipuri, stabilite de operatorii și operanzii lor.

**virgulă mobilă:** Un tip de date care reprezintă numere cu o parte întreagă și o parte fracționară. În Java, tipul implicit în virgulă mobilă este `double`.

**eroare de rotunjire:** Diferența dintre numărul pe care vrem să-l reprezentăm și cel mai apropiat număr în virgulă mobilă.

**a concatena:** A lipi două valori, deseori stringuri, cap la cap.

**ordinea operațiilor:** Regulile care stabilesc în ce ordine sunt evaluate expresiile. Cunoscută și ca „prioritatea operatorilor” (operator precedence).

**eroare de compilare:** O eroare în codul sursă care face imposibilă compilarea. Numită și „eroare de sintaxă”.

**a parsa:** A analiza structura unui program; ce face compilatorul mai întâi.

**eroare la rulare:** O eroare într-un program care îl împiedică să ruleze până la capăt. Numită și „excepție”.

**eroare de logică:** O eroare într-un program care îl face să facă altceva decât voia programatorul.

## 2.12 Exerciții {#212-exercises}

Codul pentru acest capitol este în folderul *ch02* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

Dacă n-ai citit încă Anexa [18.2](tools.md#182-drjava-interactions), acum ar putea fi un moment bun. Ea descrie panoul Interactions din DrJava, care e un mod util de a scrie și de a testa fragmente scurte de cod fără să scrii definiția completă a unei clase.

**Exercițiul 2.1**. *Dacă folosești această carte la curs, s-ar putea să-ți placă acest exercițiu. Găsește-ți un partener și jucați* Stump the Chump:

*Porniți de la un program care se compilează și rulează corect. Un jucător se uită în altă parte, în timp ce celălalt adaugă o eroare în program. Apoi primul jucător încearcă să găsească și să repare eroarea. Primești două puncte dacă găsești eroarea fără să compilezi programul, un punct dacă o găsești folosind compilatorul, iar adversarul tău primește un punct dacă nu o găsești.*

**Exercițiul 2.2**.

*Scopul acestui exercițiu este (1) să folosești concatenarea stringurilor ca să afișezi valori de tipuri diferite (`int` și `String`) și (2) să exersezi scrierea programelor treptat, adăugând câteva instrucțiuni pe rând.*

1. *Creează un program nou numit* Date.java. *Copiază sau scrie ceva asemănător cu programul Hello World și asigură-te că îl poți compila și rula.*

2. *Urmând exemplul din Secțiunea [2.4](#24-printing-variables), scrie un program care creează variabile numite `day`, `date`, `month` și `year`. Variabila `day` va conține ziua săptămânii (de exemplu, vineri), iar `date` va conține ziua din lună (de exemplu, 13). Atribuie acestor variabile valori care reprezintă data de azi.*

3. *Afișează valoarea fiecărei variabile pe câte o linie separată. Acesta este un pas intermediar, util ca să verifici că totul funcționează până aici. Compilează și rulează programul înainte să mergi mai departe.*

4. *Modifică programul astfel încât să afișeze data în formatul american obișnuit; de exemplu: `Thursday, July 18, 2019`.*

5. *Modifică programul astfel încât să afișeze data și în format european. Rezultatul final ar trebui să fie:*

   ```text
   American format: Thursday, July 18, 2019
   European format: Thursday 18 July 2019
   ```

**Exercițiul 2.3**. *Scopul acestui exercițiu este (1) să folosești câțiva dintre operatorii aritmetici și (2) să începi să te gândești la entități compuse (precum ora din zi), care sunt reprezentate prin mai multe valori.*

1. *Creează un program nou numit* Time.java. *De acum înainte nu-ți mai amintim să începi cu un program mic, care funcționează, dar ar trebui să o faci.*

2. *Urmând programul exemplu din Secțiunea [2.4](#24-printing-variables), creează variabile numite `hour`, `minute` și `second`. Atribuie-le valori care sunt cam ora de acum. Folosește ceasul de 24 de ore, astfel încât la 2:00 PM valoarea lui `hour` să fie `14`.*

3. *Fă programul să calculeze și să afișeze numărul de secunde trecute de la miezul nopții.*

4. *Calculează și afișează numărul de secunde rămase din zi.*

5. *Calculează și afișează procentul din zi care a trecut. S-ar putea să ai probleme când calculezi procente cu numere întregi, așa că gândește-te să folosești virgulă mobilă.*

6. *Schimbă valorile lui `hour`, `minute` și `second` ca să arate ora de acum. Apoi scrie cod care calculează timpul scurs de când ai început să lucrezi la acest exercițiu.*

Indiciu: *Poate vrei să folosești variabile în plus ca să păstrezi valori în timpul calculului. Variabilele care sunt folosite într-un calcul, dar nu sunt afișate niciodată, se numesc uneori variabile „intermediare” sau „temporare”.*
