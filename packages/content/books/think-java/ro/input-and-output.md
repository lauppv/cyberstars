# Intrare și ieșire {#input-and-output}

Programele pe care le-ai văzut până acum doar afișează mesaje, ceea ce nu presupune prea multe calcule. Capitolul acesta îți arată cum să citești date de la tastatură, cum să folosești datele citite ca să calculezi un rezultat și apoi cum să formatezi rezultatul pentru afișare.

## 3.1 Clasa System {#31-the-system-class}

Folosim `System.out.println` de ceva vreme, dar poate nu te-ai gândit ce înseamnă. `System` este o clasă care oferă metode legate de „sistem”, adică de mediul în care rulează programele. Tot ea oferă `System.out`, o valoare specială care are metode în plus (cum ar fi `println`) pentru afișare.

De fapt, putem folosi `System.out.println` ca să afișăm valoarea lui `System.out`:

```java
System.out.println(System.out);
```

Rezultatul este acesta:

```text
java.io.PrintStream@685d72cd
```

Ieșirea ne spune că `System.out` este un `PrintStream`, definit într-un pachet numit `java.io`. Un **pachet** este o colecție de clase înrudite; `java.io` conține clase pentru I/O, adică „input and output” (intrare și ieșire).

Cifrele și literele de după semnul `@` sunt **adresa** lui `System.out`, scrisă ca număr hexazecimal (în baza 16). Adresa unei valori este locul ei în memoria calculatorului, care poate fi diferit de la un calculator la altul. În exemplul acesta adresa este `685d72cd`, dar dacă rulezi același cod, probabil vei obține altceva.

Așa cum arată Figura [3.1](#system), `System` este definită într-un fișier numit *System.java*, iar `PrintStream` este definită în *PrintStream.java*. Aceste fișiere fac parte din **biblioteca** Java, o colecție uriașă de clase pe care le poți folosi în programele tale. Codul sursă al acestor clase vine de obicei împreună cu compilatorul (vezi Secțiunea [10.6](mutable-objects.md#106-java-library-source)).

![Diagramă care arată structura lui System.out.println: clasa System conține variabila out, de tipul PrintStream](pictures/system.svg "System.out.println se referă la variabila out a clasei System, care este un PrintStream ce oferă o metodă numită println.")

## 3.2 Clasa Scanner {#32-the-scanner-class}

Clasa `System` oferă și valoarea specială `System.in`, un `InputStream` care are metode pentru citirea datelor de la tastatură. Metodele acestea nu sunt comode, dar din fericire Java are alte clase care fac ușoare sarcinile obișnuite de citire.

De exemplu, `Scanner` este o clasă care oferă metode pentru citirea de cuvinte, numere și alte date. `Scanner` vine din `java.util`, un pachet care conține diverse „clase utilitare”. Înainte să poți folosi `Scanner`, trebuie să o imporți așa:

```java
import java.util.Scanner;
```

Această **instrucțiune import** îi spune compilatorului că, atunci când scrii `Scanner`, te referi la cea definită în `java.util`. Instrucțiunea import e necesară pentru că ar putea exista o altă clasă numită `Scanner`, într-un alt pachet.

Apoi trebuie să inițializezi `Scanner`-ul. Linia aceasta declară o variabilă `Scanner` numită `in` și creează un `Scanner` care citește din `System.in`:

```java
Scanner in = new Scanner(System.in);
```

Clasa `Scanner` oferă o metodă numită `nextLine`, care citește o linie de la tastatură și returnează un `String`. Iată un exemplu complet care citește două linii și i le repetă utilizatorului:

```java
import java.util.Scanner;

public class Echo {

    public static void main(String[] args) {
        String line;
        Scanner in = new Scanner(System.in);

        System.out.print("Type something: ");
        line = in.nextLine();
        System.out.println("You said: " + line);

        System.out.print("Type something else: ");
        line = in.nextLine();
        System.out.println("You also said: " + line);
    }
}
```

Instrucțiunile import nu pot sta în interiorul definiției unei clase. Prin convenție, ele se pun de obicei la începutul fișierului. Dacă omiți instrucțiunea import, primești o eroare de compilare de genul „cannot find symbol”. Asta înseamnă că compilatorul nu știe unde să găsească definiția lui `Scanner`.

Poate te întrebi de ce putem folosi clasa `System` fără să o importăm. `System` face parte din pachetul `java.lang`, care este importat automat. După documentație, `java.lang` „oferă clase care sunt fundamentale pentru designul limbajului de programare Java”. Și clasa `String` face parte din `java.lang`.

## 3.3 Elementele limbajului {#33-language-elements}

Am văzut până acum aproape toate unitățile de organizare din care sunt făcute programele Java. Figura [3.2](#package) arată cum sunt legate între ele aceste „elemente ale limbajului”.

![Diagramă ierarhică a elementelor limbajului Java, de la cel mai mare la cel mai mic: pachetele conțin clase, clasele conțin metode, metodele conțin instrucțiuni, instrucțiunile conțin expresii, iar expresiile conțin token-uri](pictures/package.svg "Elementele limbajului Java, de la cel mai mare la cel mai mic.")

Aplicațiile Java sunt de obicei organizate în pachete (cum ar fi `java.io` și `java.util`) care cuprind mai multe clase (cum ar fi `PrintStream` și `Scanner`). Fiecare clasă își definește propriile metode (cum ar fi `println` și `nextLine`), iar fiecare metodă este o succesiune de instrucțiuni.

Fiecare instrucțiune face unul sau mai multe calcule, în funcție de câte expresii are, iar fiecare expresie reprezintă o singură valoare de calculat. De exemplu, instrucțiunea de atribuire `hours = minutes / 60.0;` conține o singură expresie: `minutes / 60.0`.

**Token-urile** sunt cele mai simple elemente ale unui program: numere, nume de variabile, operatori, cuvinte cheie, paranteze rotunde, acolade și puncte și virgulă. În exemplul de mai sus, token-urile sunt `hours`, `=`, `minutes`, `/`, `60.0` și `;` (compilatorul ignoră spațiile).

E bine să cunoști acești termeni, pentru că mesajele de eroare spun adesea lucruri ca „not a statement”, „illegal start of expression” sau „unexpected token”. Dacă comparăm Java cu limba engleză, instrucțiunile sunt propoziții complete, expresiile sunt grupuri de cuvinte, iar token-urile sunt cuvintele și semnele de punctuație luate unul câte unul.

Reține că e o mare diferență între *limbajul* Java, care definește elementele din Figura [3.2](#package), și *biblioteca* Java, care oferă clasele gata făcute pe care le poți importa. De exemplu, cuvintele cheie `public` și `class` fac parte din limbajul Java, dar numele `PrintStream` și `Scanner` nu.

Ediția standard a lui Java vine cu *câteva mii* de clase pe care le poți folosi, ceea ce poate fi în același timp palpitant și intimidant. Poți răsfoi această bibliotecă pe site-ul Oracle (<https://thinkjava.org/apidoc>). Interesant este că cea mai mare parte a bibliotecii Java e scrisă în Java.

## 3.4 Literali și constante {#34-literals-and-constants}

Deși aproape toată lumea a adoptat sistemul metric pentru greutăți și măsuri, unele țări au rămas blocate cu unitățile imperiale. De exemplu, când vorbesc cu prieteni din Europa despre vreme, oamenii din Statele Unite poate trebuie să transforme din Celsius în Fahrenheit și invers. Sau poate vor să transforme o înălțime din inci în centimetri.

Putem scrie un program care să ajute. Vom folosi un `Scanner` ca să citim o măsurătoare în inci, o vom transforma în centimetri și apoi vom afișa rezultatul. Liniile următoare declară variabilele și creează `Scanner`-ul:

```java
int inch;
double cm;
Scanner in = new Scanner(System.in);
```

Pasul următor este să-i cerem utilizatorului datele. Vom folosi `print` în loc de `println`, ca utilizatorul să poată scrie pe aceeași linie cu **prompt**-ul. Și vom folosi metoda `nextInt` a lui `Scanner`, care citește de la tastatură și transformă ce a citit într-un întreg:

```java
System.out.print("How many inches? ");
inch = in.nextInt();
```

Apoi înmulțim numărul de inci cu 2.54, pentru că atâția centimetri are un inci, și afișăm rezultatul:

```java
cm = inch * 2.54;
System.out.print(inch + " in = ");
System.out.println(cm + " cm");
```

Codul acesta funcționează corect, dar are o mică problemă. Dacă un alt programator îl citește, s-ar putea întreba de unde vine 2.54. De dragul celorlalți (și al tău, în viitor), ar fi mai bine să atribui această valoare unei variabile cu un nume care spune ceva.

O valoare care apare într-un program, cum e numărul 2.54, se numește **literal**. În general, literalii nu au nimic rău. Dar când numere ca 2.54 apar într-o expresie fără nicio explicație, codul devine greu de citit. Iar dacă aceeași valoare apare de multe ori și s-ar putea schimba în viitor, codul devine greu de întreținut.

Valorile ca 2.54 sunt numite uneori **numere magice** (cu subînțelesul că a fi magic nu e un lucru bun). Un obicei bun este să atribui numerele magice unor variabile cu nume care spun ceva, așa:

```java
double cmPerInch = 2.54;
cm = inch * cmPerInch;
```

Varianta aceasta e mai ușor de citit și mai puțin predispusă la greșeli, dar tot are o problemă. Variabilele pot varia (de aici și numele), dar numărul de centimetri dintr-un inci nu variază. Odată ce atribuim o valoare lui `cmPerInch`, ea n-ar trebui să se mai schimbe niciodată. Java are cuvântul cheie `final`, o facilitate a limbajului care impune această regulă:

```java
final double CM_PER_INCH = 2.54;
int inch = 100;
```

Dacă declari o variabilă `final`, nu i se mai poate atribui altă valoare după ce a fost inițializată. Dacă încerci, compilatorul dă o eroare.

Variabilele declarate `final` se numesc **constante**. Prin convenție, numele constantelor se scriu numai cu majuscule, cu caracterul underscore (`_`) între cuvinte.

## 3.5 Formatarea ieșirii {#35-formatting-output}

Când afișezi un `double` cu `print` sau `println`, se afișează până la 16 zecimale:

```java
System.out.print(4.0 / 3.0);
```

Rezultatul este acesta:

```text
1.3333333333333333
```

Poate e mai mult decât îți trebuie. `System.out` oferă o altă metodă, numită `printf`, care îți dă mai mult control asupra formatului. „f” din `printf` vine de la „formatted” (formatat). Iată un exemplu:

```java
System.out.printf("Four thirds = %.3f", 4.0 / 3.0);
```

Prima valoare din paranteze este un **string de format**, care spune cum trebuie afișată ieșirea. Acest string de format conține text obișnuit urmat de un **specificator de format**, o secvență specială care începe cu semnul procent. Specificatorul de format `%.3f` arată că valoarea care urmează trebuie afișată ca număr în virgulă mobilă, rotunjit la trei zecimale:

```text
Four thirds = 1.333
```

Stringul de format poate conține oricâți specificatori de format; iată un exemplu cu doi:

```java
int inch = 100;
double cm = inch * CM_PER_INCH;
System.out.printf("%d in = %f cm\n", inch, cm);
```

Rezultatul este acesta:

```text
100 in = 254.000000 cm
```

Ca și `print`, `printf` nu adaugă o linie nouă la final. De aceea stringurile de format se termină adesea cu un caracter de linie nouă.

Specificatorul de format `%d` afișează valori întregi („d” vine de la „decimal”, adică întreg în baza 10). Valorile sunt puse în pereche cu specificatorii de format în ordine, așa că `inch` este afișat cu `%d`, iar `cm` cu `%f`.

Să înveți stringurile de format e ca și cum ai învăța un mic limbaj în interiorul lui Java. Există multe opțiuni, iar detaliile pot fi copleșitoare. Tabelul [3.1](#35-formatting-output) arată câteva folosiri obișnuite, ca să-ți faci o idee despre cum merg lucrurile.

*Exemple de specificatori de format*

| `%d` | Întreg în baza 10 („decimal”) | `12345` |
| :--- | :--- | :--- |
| `%,d` | Întreg cu virgule ca separatori | `12,345` |
| `%08d` | Completat cu zerouri, cel puțin 8 cifre | `00012345` |
| `%f` | Număr în virgulă mobilă | `6.789000` |
| `%.2f` | Rotunjit la 2 zecimale | `6.79` |
| `%s` | String (șir de caractere) | `"Hello"` |
| `%x` | Întreg în baza 16 („hexadecimal”) | `bc614e` |

Pentru mai multe detalii, citește documentația lui `java.util.Formatter`. Cel mai ușor găsești documentația claselor Java dacă dai o căutare pe web după „Java” și numele clasei.

## 3.6 Citirea mesajelor de eroare {#36-reading-error-messages}

Observă că valorile pe care i le dai lui `printf` sunt despărțite prin virgule. Dacă te-ai obișnuit să folosești operatorul `+` ca să concatenezi stringuri, s-ar putea să scrii din greșeală ceva de genul:

```java
System.out.printf("inches = %d" + inch);  // error
```

Linia aceasta de cod este corectă din punctul de vedere al limbajului, așa că compilatorul nu va prinde greșeala. În schimb, când rulezi programul, ea produce o excepție:

```text
Exception in thread "main" java.util.MissingFormatArgumentException:
Format specifier '%d'
    at java.util.Formatter.format(Formatter.java:2519)
    at java.io.PrintStream.format(PrintStream.java:970)
    at java.io.PrintStream.printf(PrintStream.java:871)
    at Example.main(Example.java:10)
```

Așa cum ai văzut în Secțiunea [2.10](variables-and-operators.md#210-other-types-of-errors), mesajul de eroare cuprinde numele excepției, `MissingFormatArgumentException`, urmat de alte detalii, `Format specifier '%d'`. Asta înseamnă că nu știe ce valoare să pună în locul lui `%d`.

Problema e că se face întâi concatenarea, înainte să se execute `printf`. Dacă valoarea lui `inch` este `100`, rezultatul concatenării este `"inches = %d100"`. Deci `printf` primește stringul de format, dar nu primește nicio valoare de formatat.

Mesajul de eroare cuprinde și un **stack trace**, care arată metoda care rula când a fost descoperită eroarea, `java.util.Formatter.format`; metoda care a rulat-o pe aceasta, `java.io.PrintStream.format`; metoda care a rulat-o pe *aceea*, `java.io.PrintStream.printf`; și, în sfârșit, metoda pe care ai scris-o chiar tu, `Example.main`.

Fiecare linie numește și fișierul sursă al metodei și linia la care se afla (de exemplu, `Example.java:10`). Sunt multe informații, iar printre ele sunt nume de metode și de fișiere pe care n-ai de ce să le cunoști în acest moment. Dar nu te lăsa copleșit.

Când vezi un mesaj de eroare ca acesta, citește cu atenție prima linie, ca să vezi *ce* s-a întâmplat. Apoi citește ultima linie, ca să vezi *unde* s-a întâmplat. În unele IDE-uri poți da clic pe mesajul de eroare și te duce la linia de cod care rula. Dar nu uita că locul unde e descoperită eroarea nu e întotdeauna locul unde a fost cauzată.

## 3.7 Operatori de conversie de tip {#37-type-cast-operators}

Acum să presupunem că avem o măsurătoare în centimetri și vrem să o rotunjim la cel mai apropiat inci. Ești tentat să scrii:

```java
inch = cm / CM_PER_INCH;  // syntax error
```

Dar rezultatul este o eroare. Primești ceva de genul „incompatible types: possible lossy conversion from double to int”. Problema e că valoarea din dreapta este în virgulă mobilă, iar variabila din stânga este un întreg.

Java transformă automat un `int` într-un `double`, pentru că în acest proces nu se pierde nicio informație. În schimb, trecerea de la `double` la `int` ar pierde zecimalele. Java nu face automat această operație, ca să fie sigur că ești conștient că se pierde partea fracționară a numărului.

Cel mai simplu mod de a transforma o valoare în virgulă mobilă într-un întreg este o **conversie de tip** (type cast), numită așa pentru că modelează, sau „toarnă” (în engleză *cast*), o valoare dintr-un tip în altul. Sintaxa pentru conversia de tip este să pui numele tipului între paranteze și să-l folosești ca operator:

```java
double pi = 3.14159;
int x = (int) pi;
```

Operatorul `(int)` transformă ce urmează după el într-un întreg. În exemplul acesta, `x` primește valoarea `3`. Ca și împărțirea întreagă, conversia la întreg rotunjește întotdeauna spre zero, chiar dacă partea fracționară este `0.999999` (sau `-0.999999`). Cu alte cuvinte, pur și simplu aruncă partea fracționară.

Ca să folosești un operator de conversie, tipurile trebuie să fie compatibile. De exemplu, nu poți converti un `String` într-un `int`, pentru că un string nu este un număr:

```java
String str = "3";
int x = (int) str;  // error: incompatible types
```

Conversia de tip are prioritate față de operațiile aritmetice. În exemplul următor, valoarea lui `pi` este transformată într-un întreg înainte de înmulțire:

```java
double pi = 3.14159;
double x = (int) pi * 20.0;  // result is 60.0, not 62.0
```

Ținând cont de asta, iată cum putem transforma centimetrii în inci:

```java
inch = (int) (cm / CM_PER_INCH);
System.out.printf("%f cm = %d in\n", cm, inch);
```

Parantezele de după operatorul de conversie fac ca împărțirea să aibă loc înainte de conversia de tip. Iar rezultatul este rotunjit spre zero. Vei vedea în capitolul următor cum se rotunjesc numerele în virgulă mobilă la cel mai apropiat întreg.

## 3.8 Operatorul rest {#38-remainder-operator}

Să ducem exemplul cu un pas mai departe: să presupunem că ai o măsurătoare în inci și vrei să o transformi în picioare și inci. Scopul este să împarți la 12 (numărul de inci dintr-un picior) și să păstrezi restul.

Ai văzut deja operația de împărțire (`/`), care calculează câtul a două numere. Dacă numerele sunt întregi, operația este împărțire întreagă. Java are și operația **modulo** (`%`), care împarte două numere și calculează restul.

Folosind împărțirea și modulo, putem transforma în picioare și inci așa:

```java
feet = 76 / 12;    // quotient
inches = 76 % 12;  // remainder
```

Prima linie dă 6. A doua linie, care se citește „76 mod 12”, dă 4. Deci 76 de inci înseamnă 6 picioare și 4 inci.

Mulți oameni (și multe manuale) numesc greșit `%` „operatorul modulus”. În matematică însă, **modulul** (modulus) este numărul la care împarți. În exemplul de mai sus, modulul este 12.

Specificația limbajului Java numește `%` „operatorul rest”. Operatorul rest arată ca un semn procent, dar s-ar putea să te ajute să te gândești la el ca la un semn de împărțire ($\div$) rotit spre stânga.

Aritmetica modulară se dovedește surprinzător de utilă. De exemplu, poți verifica dacă un număr se împarte exact la altul: dacă `x % y` este `0`, atunci `x` se împarte exact la `y`. Poți folosi operatorul rest ca să „extragi” cifre dintr-un număr: `x % 10` dă ultima cifră din dreapta a lui `x`, iar `x % 100` dă ultimele două cifre. Și mulți algoritmi de criptare folosesc din plin resturile.

## 3.9 Totul la un loc {#39-putting-it-all-together}

Acum știi destulă Java ca să scrii programe utile care rezolvă probleme de zi cu zi. Poți (1) să imporți clase din biblioteca Java, (2) să creezi un `Scanner`, (3) să citești date de la tastatură, (4) să formatezi ieșirea cu `printf` și (5) să împarți întregi și să le calculezi restul. Acum vom pune totul la un loc într-un program complet:

```java
import java.util.Scanner;

/**
 * Converts centimeters to feet and inches.
 */
public class Convert {

    public static void main(String[] args) {
        double cm;
        int feet, inches, remainder;
        final double CM_PER_INCH = 2.54;
        final int IN_PER_FOOT = 12;
        Scanner in = new Scanner(System.in);

        // prompt the user and get the value
        System.out.print("Exactly how many cm? ");
        cm = in.nextDouble();

        // convert and output the result
        inches = (int) (cm / CM_PER_INCH);
        feet = inches / IN_PER_FOOT;
        remainder = inches % IN_PER_FOOT;
        System.out.printf("%.2f cm = %d ft, %d in\n",
                          cm, feet, remainder);
    }
}
```

Deși nu e obligatoriu, toate variabilele și constantele sunt declarate la începutul lui `main`. Obiceiul acesta face mai ușor să le găsești tipurile mai târziu și îl ajută pe cititor să știe ce date intervin în algoritm.

Pentru lizibilitate, fiecare pas important al algoritmului e despărțit de ceilalți printr-o linie goală și începe cu un comentariu. Clasa are și un comentariu de documentație (`/**`), despre care poți afla mai multe în Anexa [19](javadoc.md).

Mulți algoritmi, printre care și programul `Convert`, fac împărțirea și modulo împreună. În ambii pași împarți la același număr (`IN_PER_FOOT`).

Când instrucțiunile, printre care și `System.out.printf`, devin lungi (în general, mai late de 80 de caractere), o convenție de stil des folosită este să le împarți pe mai multe linii. Cititorul n-ar trebui să fie nevoit niciodată să deruleze pe orizontală.

## 3.10 Bug-ul lui Scanner {#310-the-scanner-bug}

Acum că ai lucrat puțin cu `Scanner`, vrem să te avertizăm despre un comportament neașteptat. Fragmentul de cod următor îi întreabă pe utilizatori cum îi cheamă și câți ani au:

```java
System.out.print("What is your name? ");
name = in.nextLine();
System.out.print("What is your age? ");
age = in.nextInt();
System.out.printf("Hello %s, age %d\n", name, age);
```

Ieșirea ar putea arăta cam așa:

```text
Hello Grace Hopper, age 45
```

Când citești un `String` urmat de un `int`, totul merge bine. Dar când citești un `int` urmat de un `String`, se întâmplă ceva ciudat:

```java
System.out.print("What is your age? ");
age = in.nextInt();
System.out.print("What is your name? ");
name = in.nextLine();
System.out.printf("Hello %s, age %d\n", name, age);
```

Încearcă să rulezi codul acesta. Nu te lasă să-ți introduci numele și afișează imediat ieșirea:

```text
What is your name? Hello , age 45
```

Ca să înțelegi ce se întâmplă, trebuie să-ți dai seama că `Scanner` nu vede datele ca pe mai multe linii, cum le vedem noi. În schimb, el primește un *flux de caractere*, așa cum arată Figura [3.3](#hopper1).

![Diagramă care arată un flux de caractere, cu o săgeată spre următorul caracter pe care îl va citi Scanner](pictures/hopper1.svg "Un flux de caractere, așa cum îl vede un Scanner.")

Săgeata arată următorul caracter pe care îl va citi `Scanner`. Când rulezi `nextInt`, metoda citește caractere până ajunge la unul care nu e cifră. Figura [3.4](#hopper2) arată starea fluxului după ce rulează `nextInt`.

![Diagramă care arată starea fluxului de caractere după ce nextInt a citit valoarea numerică](pictures/hopper2.svg "Un flux de caractere după ce rulează nextInt.")

În acest moment, `nextInt` returnează valoarea `45`. Apoi programul afișează prompt-ul `"What is your name? "` și rulează `nextLine`, care citește caractere până ajunge la un caracter de linie nouă. Dar cum următorul caracter este deja o linie nouă, `nextLine` returnează stringul gol `""`.

Ca să rezolvi problema, ai nevoie de un `nextLine` în plus după `nextInt`:

```java
System.out.print("What is your age? ");
age = in.nextInt();
in.nextLine();  // read the newline
System.out.print("What is your name? ");
name = in.nextLine();
System.out.printf("Hello %s, age %d\n", name, age);
```

Tehnica aceasta e des folosită când citești valori `int` sau `double` care stau singure pe linia lor. Întâi citești numărul, apoi citești restul liniei, care e doar un caracter de linie nouă.

## 3.11 Vocabular {#311-vocabulary}

**pachet:** Un folder cu clase înrudite între ele.

**adresă:** Locul unei valori în memoria calculatorului, scris adesea ca întreg hexazecimal.

**bibliotecă:** O colecție de pachete și clase pe care le pot folosi alte programe.

**instrucțiune import:** O instrucțiune care le permite programelor să folosească clase definite în alte pachete.

**token:** Cea mai mică unitate a codului sursă, cum ar fi un cuvânt, o valoare literală sau un simbol.

**literal:** O valoare care apare în codul sursă. De exemplu, `"Hello"` este un literal de tip string, iar `74` este un literal întreg.

**prompt:** Un mesaj scurt, afișat de o instrucțiune de afișare, care îi cere utilizatorului să introducă date.

**număr magic:** Un număr care apare fără nicio explicație într-o expresie. În general ar trebui înlocuit cu o constantă.

**constantă:** O variabilă declarată `final`, a cărei valoare nu poate fi schimbată.

**string de format:** Stringul din `System.out.printf` care stabilește formatul ieșirii.

**specificator de format:** Un cod special care începe cu semnul procent și stabilește tipul de date și formatul valorii corespunzătoare.

**stack trace:** Un mesaj de eroare care arată metodele care rulau când a apărut o excepție.

**conversie de tip:** O operație care transformă explicit un tip de date în altul. În Java apare ca nume de tip între paranteze, cum ar fi `(int)`.

**modulo:** O operație care dă restul împărțirii unui întreg la altul. În Java se scrie cu semnul procent: `5 % 2` este `1`.

**modul:** Valoarea lui `b` în expresia `a % b`. Reprezintă adesea transformări între unități, cum ar fi 24 de ore într-o zi, 60 de minute într-o oră etc.

## 3.12 Exerciții {#312-exercises}

Codul pentru acest capitol se află în folderul *ch03* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

Dacă nu ai citit deja Anexa [18.3](tools.md#183-command-line-interface), acum ar fi un moment bun. Ea descrie interfața în linie de comandă, un mod puternic și eficient de a lucra cu calculatorul tău.

**Exercițiul 3.1**. *Când folosești `printf`, compilatorul Java nu îți verifică stringul de format. Vezi ce se întâmplă dacă încerci să afișezi o valoare de tip `int` folosind `%f`. Și ce se întâmplă dacă afișezi un `double` folosind `%d`? Dar dacă folosești doi specificatori de format și apoi dai o singură valoare?*

**Exercițiul 3.2**. *Scrie un program care transformă o temperatură din Celsius în Fahrenheit. Programul ar trebui (1) să-i ceară utilizatorului datele, (2) să citească o valoare `double` de la tastatură, (3) să calculeze rezultatul și (4) să formateze ieșirea cu o zecimală. Când e gata, ar trebui să meargă așa:*

```text
Enter a temperature in Celsius: 24
24.0 C = 75.2 F
```

*Iată formula pentru transformare:*

$$
F = C \times \frac{9}{5} + 32
$$

Indiciu: *Ai grijă să nu folosești împărțire întreagă!*

**Exercițiul 3.3**. *Scrie un program care transformă un număr total de secunde în ore, minute și secunde. Programul ar trebui (1) să-i ceară utilizatorului datele, (2) să citească un întreg de la tastatură, (3) să calculeze rezultatul și (4) să folosească `printf` ca să afișeze ieșirea. De exemplu, `"5000 seconds = 1 hours, 23 minutes, and 20 seconds"`.*

Indiciu: *Folosește operatorul rest.*

**Exercițiul 3.4**.

*Scopul acestui exercițiu este să programezi jocul* Guess My Number *(„Ghicește numărul meu”). Când e gata, ar trebui să meargă așa:*

```text
I'm thinking of a number between 1 and 100
(including both). Can you guess what it is?
Type a number: 45
Your guess is: 45
The number I was thinking of is: 14
You were off by: 31
```

*Ca să alegi un număr aleatoriu, poți folosi clasa `Random` din `java.util`. Iată cum funcționează:*

```java
import java.util.Random;

public class GuessStarter {

    public static void main(String[] args) {
        // pick a random number
        Random random = new Random();
        int number = random.nextInt(100) + 1;
        System.out.println(number);
    }
}
```

*Ca și clasa `Scanner` din acest capitol, `Random` trebuie importată înainte să o putem folosi. Și, ca la `Scanner`, trebuie să folosim operatorul `new` ca să creăm un `Random` (un generator de numere).*

*Apoi putem folosi metoda `nextInt` ca să generăm un număr aleatoriu. În exemplul acesta, rezultatul lui `nextInt(100)` va fi între 0 și 99, inclusiv. Dacă adunăm 1, obținem un număr între 1 și 100, inclusiv.*

1. *Definiția lui `GuessStarter` se află într-un fișier numit* GuessStarter.java, *în folderul numit* ch03, *în repository-ul acestei cărți.*

2. *Compilează și rulează programul.*

3. *Modifică programul ca să-i ceară ceva utilizatorului; apoi folosește un `Scanner` ca să citești o linie scrisă de utilizator. Compilează și testează programul.*

4. *Citește ce a scris utilizatorul ca întreg și afișează rezultatul. Din nou, compilează și testează.*

5. *Calculează și afișează diferența dintre numărul ghicit de utilizator și numărul care a fost generat.*
