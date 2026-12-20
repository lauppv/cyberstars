# Obiecte imutabile {#immutable-objects}

Java este un limbaj **orientat pe obiecte**, ceea ce înseamnă că folosește obiecte ca să (1) reprezinte date și (2) ofere metode legate de ele. Acest mod de a organiza programele este un concept de proiectare puternic, iar noi îl vom prezenta treptat în restul cărții.

Un **obiect** este o colecție de date care oferă un set de metode. De exemplu, `Scanner`, pe care l-ai văzut în Secțiunea [3.2](input-and-output.md#32-the-scanner-class), este un obiect care oferă metode pentru parsarea datelor de intrare. `System.out` și `System.in` sunt și ele obiecte.

Și stringurile sunt obiecte. Ele conțin caractere și oferă metode pentru lucrul cu caractere. Alte tipuri de date, precum `Integer`, conțin numere și oferă metode pentru lucrul cu numere. Vom explora câteva dintre aceste metode în acest capitol.

## 9.1 Primitive și obiecte {#91-primitives-vs-objects}

Nu totul în Java este un obiect: `int`, `double`, `char` și `boolean` sunt tipuri **primitive**. Când declari o variabilă cu un tip primitiv, Java rezervă o mică bucată de memorie ca să-i stocheze valoarea. Figura [9.1](#mem1) arată cum sunt stocate în memorie valorile următoare:

```java
int number = -2;
char symbol = '!';
```

![Diagramă de memorie cu două variabile primitive: int number cu valoarea -2 și char symbol cu valoarea '!', stocate direct în memorie](pictures/mem1.svg "Diagrama de memorie a două variabile primitive.")

Așa cum ai învățat în Secțiunea [7.2](arrays-and-references.md#72-accessing-elements), o variabilă array stochează o *referință* către un array. De exemplu, linia următoare declară o variabilă numită `array` și creează un array de trei caractere:

```java
char[] array = {'c', 'a', 't'};
```

Figura [9.2](#mem2) le arată pe amândouă, cu o căsuță care reprezintă locația variabilei și o săgeată care arată spre locația array-ului.

![Diagramă de memorie cu o variabilă array de char și o săgeată care arată spre un array ce conține caracterele 'c', 'a', 't'](pictures/mem2.svg "Diagrama de memorie a unui array de caractere.")

Obiectele funcționează într-un mod asemănător. De exemplu, linia aceasta declară o variabilă `String` numită `word` și creează un obiect `String`, așa cum se vede în Figura [9.3](#mem3):

```java
String word = "dog";
```

![Diagramă de memorie cu o variabilă String și o săgeată care arată spre un obiect String ce conține caracterele 'd', 'o', 'g'](pictures/mem3.svg "Diagrama de memorie a unui obiect String.")

Obiectele și array-urile se creează de obicei cu cuvântul cheie `new`, care alocă memorie pentru ele. Ca să fie mai comod, nu trebuie să folosești `new` ca să creezi stringuri:

```java
String word1 = new String("dog");  // creates a string object
String word2 = "dog";   // implicitly creates a string object
```

Amintește-ți din Secțiunea [6.10](loops-and-strings.md#610-string-comparison) că trebuie să folosești metoda `equals` ca să compari stringuri. Metoda `equals` parcurge obiectele `String` și verifică dacă ele conțin aceleași caractere.

Ca să verifici dacă două numere întregi sau alte valori de tip primitiv sunt egale, poți folosi pur și simplu operatorul `==`. Dar două obiecte `String` cu aceleași caractere nu ar fi considerate egale în sensul lui `==`. Operatorul `==`, aplicat pe variabile string, verifică doar dacă ele se referă la *același* obiect.

## 9.2 Cuvântul cheie null {#92-the-null-keyword}

De multe ori, când declari o variabilă de tip obiect, îi atribui o referință către un obiect. Dar uneori vrei să declari o variabilă care nu se referă la niciun obiect, cel puțin la început.

În Java, cuvântul cheie `null` este o valoare specială care înseamnă „niciun obiect”. Poți inițializa variabile de tip obiect și de tip array așa:

```java
String name = null;
int[] combo = null;
```

Valoarea `null` este reprezentată în diagramele de memorie printr-o căsuță mică fără săgeată, ca în Figura [9.4](#mem4).

![Diagramă de memorie cu două variabile care sunt null, reprezentate prin căsuțe fără săgeți care să arate spre vreun obiect](pictures/mem4.svg "Diagramă de memorie cu variabile care sunt null.")

Dacă încerci să folosești o variabilă care este `null` invocând o metodă sau accesând un element, Java aruncă o `NullPointerException`:

```java
System.out.println(name.length());  // NullPointerException
System.out.println(combo[0]);       // NullPointerException
```

Pe de altă parte, e perfect în regulă să dai o referință `null` ca argument unei metode sau să primești una ca valoare returnată. În aceste situații, `null` se folosește des ca să reprezinte o situație specială sau ca să semnaleze o eroare.

## 9.3 Stringurile sunt imutabile {#93-strings-are-immutable}

Dacă biblioteca Java nu ar avea o clasă `String`, ar trebui să folosim array-uri de caractere ca să stocăm și să prelucrăm text. Operații precum concatenarea (`+`), `indexOf` și `substring` ar fi grele și incomode. Din fericire, Java are o clasă `String` care oferă aceste metode și altele.

De exemplu, metodele `toLowerCase` și `toUpperCase` transformă literele mari în litere mici și invers. Aceste metode sunt deseori o sursă de confuzie, pentru că sună de parcă ar modifica stringurile. Dar nici aceste metode, nici altele nu pot schimba un string, pentru că stringurile sunt **imutabile**.

Când invoci `toUpperCase` pe un string, primești ca rezultat un obiect `String` nou. De exemplu:

```java
String name = "Alan Turing";
String upperName = name.toUpperCase();
```

După ce rulează aceste instrucțiuni, `upperName` se referă la stringul `"ALAN TURING"`. Dar `name` se referă tot la `"Alan Turing"`. O greșeală frecventă este să presupui că `toUpperCase` schimbă cumva stringul original:

```java
String name = "Alan Turing";
name.toUpperCase();           // ignores the return value
System.out.println(name);
```

Codul de mai sus afișează `"Alan Turing"`, pentru că valoarea lui `name`, care se referă la obiectul `String` original, nu se schimbă niciodată. Dacă vrei ca `name` să devină cu litere mari, trebuie să atribui valoarea returnată:

```java
String name = "Alan Turing";
name = name.toUpperCase();    // references the new string
System.out.println(name);
```

O metodă asemănătoare este `replace`, care găsește și înlocuiește aparițiile unui string în interiorul altuia. Exemplul acesta înlocuiește `"Computer Science"` cu `"CS"`:

```java
String text = "Computer Science is fun!";
text = text.replace("Computer Science", "CS");
```

La fel ca la `toUpperCase`, e important să atribui valoarea returnată (lui `text`). Dacă nu atribui valoarea returnată, invocarea lui `text.replace` nu are niciun efect.

Stringurile sunt imutabile intenționat, pentru că așa e mai simplu să le dai ca parametri și să le returnezi. Și, din moment ce conținutul unui string nu se poate schimba niciodată, două variabile se pot referi la același string fără ca una să-l strice din greșeală pe celălalt.

## 9.4 Clase wrapper {#94-wrapper-classes}

Tipurile primitive precum `int`, `double` și `char` nu pot fi `null` și nu oferă metode. De exemplu, nu poți invoca `equals` pe un `int`:

```java
int i = 5;
System.out.println(i.equals(5));  // compiler error
```

Dar pentru fiecare tip primitiv există în biblioteca Java o **clasă wrapper** corespunzătoare. Clasa wrapper pentru `int` se numește `Integer`, cu `I` mare:

```java
Integer i = Integer.valueOf(5);
System.out.println(i.equals(5));  // displays true
```

Alte clase wrapper sunt `Boolean`, `Character`, `Double` și `Long`. Ele se află în pachetul `java.lang`, deci le poți folosi fără să le imporți.

La fel ca stringurile, obiectele claselor wrapper sunt imutabile și trebuie să folosești metoda `equals` ca să le compari:

```java
Integer x = Integer.valueOf(123);
Integer y = Integer.valueOf(123);
if (x == y) {                     // false
    System.out.println("x and y are the same object");
}
if (x.equals(y)) {                // true
    System.out.println("x and y have the same value");
}
```

Pentru că `x` și `y` se referă la obiecte diferite, acest cod afișează doar „x and y have the same value”.

Fiecare clasă wrapper definește constantele `MIN_VALUE` și `MAX_VALUE`. De exemplu, `Integer.MIN_VALUE` este `-2147483648`, iar `Integer.MAX_VALUE` este `2147483647`. Pentru că aceste constante sunt disponibile în clasele wrapper, nu trebuie să le ții minte și nu trebuie să le scrii tu.

Clasele wrapper oferă și metode pentru a transforma stringuri în tipuri primitive și invers. De exemplu, `Integer.parseInt` transformă un string într-un `int`. În acest context, **a parsa** înseamnă „a citi și a traduce”.

```java
String str = "12345";
int num = Integer.parseInt(str);
```

Alte clase wrapper oferă metode asemănătoare, precum `Double.parseDouble` și `Boolean.parseBoolean`. Ele oferă și `toString`, care returnează o reprezentare ca string a unei valori:

```java
int num = 12345;
String str = Integer.toString(num);
```

Rezultatul este obiectul `String` `"12345"`.

Întotdeauna se poate transforma o valoare primitivă într-un string, dar nu și invers. De exemplu, să zicem că încercăm să parsăm un string invalid ca acesta:

```java
String str = "five";
int num = Integer.parseInt(str);  // NumberFormatException
```

`parseInt` aruncă o `NumberFormatException`, pentru că caracterele din stringul `"five"` nu sunt cifre.

## 9.5 Argumente în linia de comandă {#95-command-line-arguments}

Acum că știi despre stringuri, array-uri și clase wrapper, putem *în sfârșit* să explicăm parametrul `args` al metodei `main`, pe care l-am ignorat încă din Capitolul [1](computer-programming.md). Dacă nu ești familiarizat cu interfața în linie de comandă, te rugăm să citești Anexa [18.3](tools.md#183-command-line-interface).

Hai să scriem un program care găsește valoarea maximă dintr-un șir de numere. În loc să citim numerele din `System.in` folosind un `Scanner`, le vom da ca argumente în linia de comandă. Iată un punct de plecare:

```java
import java.util.Arrays;
public class Max {
    public static void main(String[] args) {
        System.out.println(Arrays.toString(args));
    }
}
```

Poți rula acest program din linia de comandă tastând asta:

```text
java Max
```

Ieșirea arată că `args` este un **array gol**, adică nu are niciun element:

```text
[]
```

Dacă dai valori în plus în linia de comandă, ele sunt transmise ca argumente lui `main`. De exemplu, să zicem că rulezi programul așa:

```text
java Max 10 -3 55 0 14
```

Ieșirea este aceasta:

```text
[10, -3, 55, 0, 14]
```

Din ieșire nu se vede, dar elementele lui `args` sunt stringuri. Deci `args` este array-ul `{"10", "-3", "55", "0", "14"}`. Ca să găsim numărul maxim, trebuie să transformăm argumentele în numere întregi.

Codul următor folosește o buclă `for` îmbunătățită (vezi Secțiunea [7.8](arrays-and-references.md#78-the-enhanced-for-loop)) ca să parseze argumentele și să găsească cea mai mare valoare:

```java
int max = Integer.MIN_VALUE;
for (String arg : args) {
    int value = Integer.parseInt(arg);
    if (value > max) {
        max = value;
    }
}
System.out.println("The max is " + max);
```

Începem prin a inițializa `max` cu cel mai mic număr (cel mai negativ) pe care îl poate reprezenta un `int`. Așa, prima valoare pe care o parsăm îl va înlocui pe `max`. Pe măsură ce găsim valori mai mari, și ele îl vor înlocui pe `max`.

Dacă `args` este gol, rezultatul va fi `MIN_VALUE`. Putem împiedica această situație verificând `args` la începutul programului:

```java
if (args.length == 0) {
    System.err.println("Usage: java Max <numbers>");
    return;
}
```

Se obișnuiește ca programele care au nevoie de argumente în linia de comandă să afișeze un mesaj de „utilizare” (usage) dacă argumentele nu sunt valide. De exemplu, dacă rulezi `javac` sau `java` din linia de comandă fără niciun argument, vei primi un mesaj foarte lung.

## 9.6 Validarea argumentelor {#96-argument-validation}

Așa cum am discutat în Secțiunea [5.9](conditionals-and-logic.md#59-validating-input), nu ar trebui să presupui niciodată că datele de intrare ale programului vor fi în formatul corect. Uneori utilizatorii greșesc, de exemplu apasă tasta greșită sau citesc greșit instrucțiunile.

Sau, și mai rău, cineva ar putea face „greșeli” intenționat, ca să vadă ce face programul tău. Unul dintre felurile în care hackerii pătrund în sistemele informatice este să introducă date de intrare rău intenționate, care fac un program să eșueze.

Și programatorii pot greși. E greu să scrii software fără bug-uri, mai ales când lucrezi în echipă la proiecte mari.

Din toate aceste motive, e o practică bună să validezi argumentele date metodelor, inclusiv metodei `main`. În secțiunea anterioară, am făcut asta asigurându-ne că `args.length` nu era 0.

Ca alt exemplu, gândește-te la o metodă care verifică dacă primul cuvânt al unei propoziții începe cu literă mare. Putem scrie această metodă folosind clasa wrapper `Character`:

```java
public static boolean isCapitalized(String str) {
    return Character.isUpperCase(str.charAt(0));
}
```

Expresia `str.charAt(0)` face două presupuneri: obiectul string spre care arată `str` există și are cel puțin un caracter. Ce se întâmplă dacă aceste presupuneri nu sunt adevărate la rulare?

- Dacă `str` este `null`, invocarea lui `charAt` va produce o `NullPointerException`, pentru că nu poți invoca o metodă pe `null`.

- Dacă `str` se referă la un string gol, adică un obiect `String` fără niciun caracter, `charAt` va produce o `StringIndexOutOfBoundsException`, pentru că nu există niciun caracter la indexul `0`.

Putem preveni aceste excepții validând `str` *la începutul* metodei. Dacă nu e valid, returnăm înainte să executăm restul metodei:

```java
public static boolean isCapitalized(String str) {
    if (str == null || str.isEmpty()) {
        return false;
    }
    return Character.isUpperCase(str.charAt(0));
}
```

Observă că `null` și *gol* sunt concepte diferite, așa cum se vede în Figura [9.5](#nullempty). Variabila `str1` este `null`, adică nu se referă la niciun obiect. Variabila `str2` se referă la stringul gol, un obiect care există.

![Diagramă de memorie care compară null cu stringul gol: str1 este o căsuță fără săgeată (null), iar str2 are o săgeată care arată spre un obiect String gol](pictures/nullempty.svg "Diagrama de memorie pentru null și stringul gol.")

Începătorii fac uneori greșeala de a verifica întâi dacă stringul e gol. Asta produce o `NullPointerException`, pentru că nu poți invoca metode pe variabile care sunt `null`:

```java
if (str.isEmpty() || str == null) {    // wrong!
```

Dacă verifici întâi `null`, previi `NullPointerException`. Dacă `str` este `null`, operatorul `||` va fi evaluat în scurtcircuit (vezi Secțiunea [5.5](conditionals-and-logic.md#55-logical-operators)) și va da imediat `true`. Prin urmare, `str.isEmpty()` nu va mai fi apelată.

## 9.7 Aritmetica BigInteger {#97-biginteger-arithmetic}

Poate că în acest moment nu e clar de ce ai avea vreodată nevoie de un obiect care ține un număr întreg, când poți folosi pur și simplu un `int` sau un `long`. Un avantaj este varietatea de metode pe care le oferă `Integer` și `Long`. Dar mai există un motiv: atunci când ai nevoie de numere întregi foarte mari, care depășesc `Long.MAX_VALUE`.

`BigInteger` este o clasă Java care poate reprezenta numere întregi oricât de mari. Nu există o limită superioară, în afară de limitele date de mărimea memoriei și de viteza de procesare. Ia-ți un minut să citești documentația, pe care o găsești căutând pe internet „Java BigInteger”.

Ca să folosești BigInteger-uri, trebuie să scrii `import java.math.BigInteger` la începutul programului. Există mai multe feluri de a crea un BigInteger, dar cel mai simplu folosește `valueOf`. Codul următor transformă un `long` într-un `BigInteger`:

```java
long x = 17;
BigInteger big = BigInteger.valueOf(x);
```

Poți crea BigInteger-uri și din stringuri. De exemplu, iată un număr întreg cu 20 de cifre, prea mare ca să fie stocat într-un `long`:

```java
String s = "12345678901234567890";
BigInteger bigger = new BigInteger(s);
```

Observă diferența dintre cele două exemple de mai sus: folosești `valueOf` ca să transformi numere întregi și `new BigInteger` ca să transformi stringuri.

Pentru că BigInteger-urile nu sunt tipuri primitive, operatorii matematici obișnuiți nu funcționează. În schimb, trebuie să folosim metode precum `add`. Ca să adunăm două BigInteger-uri, invocăm `add` pe unul dintre ele și îl dăm pe celălalt ca argument:

```java
BigInteger a = BigInteger.valueOf(17);
BigInteger b = BigInteger.valueOf(1700000000);
BigInteger c = a.add(b);
```

La fel ca stringurile, obiectele `BigInteger` sunt imutabile. Metode precum `add`, `multiply` și `pow` returnează toate BigInteger-uri noi, în loc să modifice unul existent.

Pe dinăuntru, un `BigInteger` este implementat folosind un array de `int`-uri, asemănător cu felul în care un string este implementat folosind un array de `char`-uri. Fiecare `int` din array stochează o parte din BigInteger. Metodele lui `BigInteger` parcurg acest array ca să facă adunarea, înmulțirea etc.

Pentru valori în virgulă mobilă foarte lungi, aruncă o privire la `java.math.BigDecimal`. Interesant este că obiectele `BigDecimal` reprezintă pe dinăuntru numerele în virgulă mobilă folosind un `BigInteger`!

## 9.8 Proiectarea incrementală {#98-incremental-design}

Una dintre provocările programării, mai ales pentru începători, este să-ți dai seama cum să împarți un program în metode. În această secțiune prezentăm un **proces de proiectare** care te lasă să împarți un program în metode pe măsură ce înaintezi. Procesul se numește „încapsulare și generalizare”. Pașii esențiali sunt aceștia:

1. Scrie câteva linii de cod în `main` sau în altă metodă și testează-le.

2. Când funcționează, împachetează-le într-o metodă nouă și testează din nou.

3. Dacă e potrivit, înlocuiește valorile literale cu variabile și parametri.

Ca să arătăm acest proces, vom dezvolta metode care afișează tabla înmulțirii. Începem prin a scrie și a testa câteva linii de cod. Iată o buclă care afișează multiplii lui doi, toți pe o singură linie:

```java
for (int i = 1; i <= 6; i++) {
    System.out.printf("%4d", 2 * i);
}
System.out.println();
```

La fiecare trecere prin buclă, afișăm valoarea lui `2 * i`, completată cu spații ca să aibă o lățime de patru caractere. Pentru că folosim `System.out.printf`, ieșirea apare pe o singură linie.

După buclă, apelăm `println` ca să afișăm un caracter de linie nouă. Ține minte că în unele medii nu se afișează nimic din ieșire până când linia nu e completă. Ieșirea codului de până acum este aceasta:

```text
2   4   6   8  10  12
```

Pasul următor este să **încapsulăm** codul, adică să „împachetăm” codul într-o metodă:

```java
public static void printRow() {
    for (int i = 1; i <= 6; i++) {
        System.out.printf("%4d", 2 * i);
    }
    System.out.println();
}
```

În sfârșit, **generalizăm** metoda ca să afișeze multiplii altor numere, înlocuind valoarea constantă `2` cu un parametru `n`. Acest pas se numește „generalizare”, pentru că face metoda mai generală (mai puțin specifică):

```java
public static void printRow(int n) {
    for (int i = 1; i <= 6; i++) {
        System.out.printf("%4d", n * i);  // generalized n
    }
    System.out.println();
}
```

Dacă invocăm această metodă cu argumentul `2`, obținem aceeași ieșire ca înainte. Cu argumentul `3`, ieșirea este următoarea:

```text
3   6   9  12  15  18
```

Probabil că acum poți ghici cum vom afișa tabla înmulțirii: vom invoca `printRow` de mai multe ori, cu argumente diferite. De fapt, vom folosi încă o buclă ca să trecem prin rânduri:

```java
for (int i = 1; i <= 6; i++) {
    printRow(i);
}
```

Iar ieșirea arată așa:

```text
1   2   3   4   5   6
   2   4   6   8  10  12
   3   6   9  12  15  18
   4   8  12  16  20  24
   5  10  15  20  25  30
   6  12  18  24  30  36
```

## 9.9 Mai multă generalizare {#99-more-generalization}

Rezultatul de mai sus seamănă cu abordarea cu „bucle imbricate” din Secțiunea [6.4](loops-and-strings.md#64-nested-loops). Totuși, bucla interioară este acum încapsulată în metoda `printRow`. Putem încapsula și bucla exterioară într-o metodă:

```java
public static void printTable() {
    for (int i = 1; i <= 6; i++) {
        printRow(i);
    }
}
```

Prima versiune a lui `printTable` afișează întotdeauna șase rânduri. O putem generaliza înlocuind literalul `6` cu un parametru:

```java
public static void printTable(int rows) {
    for (int i = 1; i <= rows; i++) {     // generalized rows
        printRow(i);
    }
}
```

Iată ieșirea lui `printTable(7)`:

```text
1   2   3   4   5   6
   2   4   6   8  10  12
   3   6   9  12  15  18
   4   8  12  16  20  24
   5  10  15  20  25  30
   6  12  18  24  30  36
   7  14  21  28  35  42
```

E mai bine, dar afișează întotdeauna același număr de coloane. Putem generaliza mai mult adăugând un parametru lui `printRow`:

```java
public static void printRow(int n, int cols) {
    for (int i = 1; i <= cols; i++) {     // generalized cols
        System.out.printf("%4d", n * i);
    }
    System.out.println();
}
```

Acum `printRow` primește doi parametri: `n` este valoarea ai cărei multipli trebuie afișați, iar `cols` este numărul de coloane. Pentru că am adăugat un parametru lui `printRow`, trebuie să schimbăm și linia din `printTable` unde este invocată:

```java
public static void printTable(int rows) {
    for (int i = 1; i <= rows; i++) {
        printRow(i, rows);
    }
}
```

Când se execută această linie, ea evaluează `rows` și transmite valoarea, care în acest exemplu este `7`, ca argument. În `printRow`, această valoare îi este atribuită lui `cols`. Prin urmare, numărul de coloane este egal cu numărul de rânduri, așa că obținem un tabel pătrat de 7 x 7, în loc de tabelul de 7 x 6 de dinainte.

Când generalizezi o metodă cum trebuie, descoperi deseori că are capacități pe care nu le-ai plănuit. De exemplu, ai putea observa că tabla înmulțirii este simetrică. Pentru că $ab = ba$, toate valorile din tabel apar de două ori. Ai putea economisi cerneală afișând jumătate din tabel și ar trebui să schimbi doar *o linie* din `printTable`:

```java
printRow(i, i);  // using i for both n and cols
```

Asta înseamnă că lungimea fiecărui rând este aceeași cu numărul rândului. Rezultatul este o tablă a înmulțirii triunghiulară:

```text
1
   2   4
   3   6   9
   4   8  12  16
   5  10  15  20  25
   6  12  18  24  30  36
   7  14  21  28  35  42  49
```

Generalizarea face codul mai versatil, mai ușor de refolosit și uneori mai ușor de scris.

## 9.10 Vocabular {#910-vocabulary}

**orientat pe obiecte:** Un mod de a organiza codul și datele în obiecte, în loc de metode independente.

**obiect:** O colecție de date legate între ele, care vine cu un set de metode ce lucrează cu acele date.

**primitiv:** Un tip de date care stochează o singură valoare și nu oferă metode.

**imutabil:** Un obiect care, odată creat, nu mai poate fi modificat. Stringurile sunt imutabile intenționat.

**clasă wrapper:** Clase din `java.lang` care oferă constante și metode pentru lucrul cu tipurile primitive.

**a parsa:** În Capitolul [2](variables-and-operators.md), am definit *parsarea* ca fiind ce face compilatorul ca să analizeze un program. Acum știi că înseamnă și a citi un string și a-l interpreta sau a-l traduce.

**array gol:** Un array fără niciun element și cu lungimea zero.

**proces de proiectare:** Un proces prin care stabilești ce metode ar trebui să aibă o clasă sau un program.

**a încapsula:** A împacheta date într-un obiect sau a împacheta instrucțiuni într-o metodă.

**a generaliza:** A înlocui ceva specific fără rost (precum o valoare constantă) cu ceva general cât trebuie (precum o variabilă sau un parametru).

## 9.11 Exerciții {#911-exercises}

Codul pentru acest capitol se află în folderul *ch09* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 9.1**. *Scopul acestui exercițiu este să explorezi tipurile din Java și să completezi câteva dintre detaliile care nu sunt acoperite în capitol.*

1. *Creează un program nou numit* Test.java *și scrie o metodă `main` care conține expresii ce combină diverse tipuri folosind operatorul `+`. De exemplu, ce se întâmplă când „aduni” un `String` și un `char`? Face o adunare de caractere sau o concatenare de stringuri? Care este tipul rezultatului?*

2. *Fă o copie mai mare a tabelului următor și completeaz-o. La intersecția fiecărei perechi de tipuri, ar trebui să arăți dacă e valid să folosești operatorul `+` cu aceste tipuri, ce operație se face (adunare sau concatenare) și care este tipul rezultatului.*

   | | *boolean* | *char* | *int* | *double* | *String* |
   | --- | :--- | :--- | :--- | :--- | :--- |
   | *boolean* | | | | | |
   | *char* | | | | | |
   | *int* | | | | | |
   | *double* | | | | | |
   | *String* | | | | | |

3. *Gândește-te la câteva dintre alegerile pe care le-au făcut proiectanții limbajului Java, pe baza acestui tabel. Câte dintre valori par de neevitat, ca și cum n-ar fi existat altă variantă? Câte par alegeri arbitrare dintre mai multe posibilități la fel de rezonabile? Care valori par cele mai problematice?*

4. *Iată o ghicitoare: în mod normal, instrucțiunea `x++` este exact echivalentă cu `x = x + 1`. Dar dacă `x` este un `char`, nu e chiar la fel! În acest caz, `x++` este valid, dar `x = x + 1` produce o eroare. Încearcă. Vezi care e mesajul de eroare și apoi încearcă să-ți dai seama ce se întâmplă.*

5. *Ce se întâmplă când aduni `""` (stringul gol) la celelalte tipuri; de exemplu, `"" + 5`?*

**Exercițiul 9.2**. *Poate te-ai săturat de metoda `factorial` până acum, dar o să mai facem o versiune.*

1. *Creează un program nou numit* Big.java *și scrie o versiune iterativă a lui `factorial` (folosind o buclă `for`).*

2. *Afișează un tabel cu numerele întregi de la 0 la 30, împreună cu factorialele lor. Pe undeva pe la 15, probabil vei vedea că răspunsurile nu mai sunt corecte. De ce?*

3. *Transformă `factorial` astfel încât să facă calculul folosind BigInteger-uri și să returneze un `BigInteger` ca rezultat. Parametrul îl poți lăsa în pace; va fi tot un număr întreg.*

4. *Încearcă să afișezi din nou tabelul cu metoda factorial modificată. Este corect până la 30? Cât de sus poți ajunge?*

**Exercițiul 9.3**. *Mulți algoritmi de criptare depind de posibilitatea de a ridica numere întregi mari la o putere. Iată o metodă care implementează un algoritm eficient pentru ridicarea la putere a numerelor întregi:*

```java
public static int pow(int x, int n) {
    if (n == 0) return 1;

    // find x to the n/2 recursively
    int t = pow(x, n / 2);

    // if n is even, the result is t squared
    // if n is odd, the result is t squared times x
    if (n % 2 == 0) {
        return t * t;
    } else {
        return t * t * x;
    }
}
```

*Problema cu această metodă este că funcționează doar dacă rezultatul e suficient de mic ca să poată fi reprezentat de un `int`. Rescrie-o astfel încât rezultatul să fie un `BigInteger`. Parametrii ar trebui totuși să rămână numere întregi.*

*Ar trebui să folosești metodele `add` și `multiply` ale lui `BigInteger`. Dar nu folosi `BigInteger.pow`; asta ar strica toată distracția.*

**Exercițiul 9.4**. *Un mod de a calcula $e^x$ este să folosești următoarea dezvoltare în serie infinită. Termenul numărul $i$ din serie este $x^i / i!$.*

$$
e^x = 1 + x + x^2 / 2! + x^3 / 3! + x^4 / 4! + \ldots
$$

1. *Scrie o metodă numită `myexp` care primește `x` și `n` ca parametri și estimează $e^x$ adunând primii `n` termeni ai acestei serii. Poți folosi metoda `factorial` din Secțiunea [8.3](recursive-methods.md#83-value-returning-methods) sau versiunea ta iterativă din exercițiul anterior.*

2. *Poți face această metodă mai eficientă dacă observi că numărătorul fiecărui termen este numărătorul termenului dinainte înmulțit cu `x`, iar numitorul este numitorul termenului dinainte înmulțit cu `i`.*

   *Folosește această observație ca să scapi de `Math.pow` și de `factorial` și verifică dacă obții același rezultat.*

3. *Scrie o metodă numită `check` care primește un parametru, `x`, și afișează `x`, `myexp(x)` și `Math.exp(x)`. Ieșirea ar trebui să arate așa:*

   ```text
   1.0     2.708333333333333     2.718281828459045
   ```

   *Folosește secvența escape `'\t'` ca să afișezi un caracter tab între fiecare dintre valori.*

4. *Schimbă numărul de termeni din serie (al doilea argument pe care `check` îl trimite lui `myexp`) și vezi ce efect are asupra preciziei rezultatului. Ajustează această valoare până când valoarea estimată se potrivește cu răspunsul corect când `x` este 1.*

5. *Scrie o buclă în `main` care invocă `check` cu valorile 0.1, 1.0, 10.0 și 100.0. Cum variază precizia rezultatului pe măsură ce variază `x`? Compară numărul de cifre care se potrivesc, nu diferența dintre valoarea reală și cea estimată.*

6. *Adaugă o buclă în `main` care verifică `myexp` cu valorile -0.1, -1.0, -10.0 și -100.0. Comentează precizia.*

**Exercițiul 9.5**. *Scopul acestui exercițiu este să exersezi încapsularea și generalizarea folosind câteva dintre exemplele din capitolele anterioare.*

1. *Pornind de la codul din Secțiunea [7.5](arrays-and-references.md#75-traversing-arrays), scrie o metodă numită `powArray` care primește un array de `double`, `a`, și returnează un array nou care conține pătratele elementelor lui `a`. Generalizeaz-o ca să primească un al doilea argument și să ridice elementele lui `a` la puterea dată.*

2. *Pornind de la codul din Secțiunea [7.8](arrays-and-references.md#78-the-enhanced-for-loop), scrie o metodă numită `histogram` care primește un array de `int` cu punctaje de la 0 la 100 (fără 100) și returnează o histogramă cu 100 de contoare. Generalizeaz-o ca să primească numărul de contoare ca argument.*

**Exercițiul 9.6**. *Fragmentul de cod următor parcurge un string și verifică dacă are același număr de paranteze deschise și închise:*

```java
String s = "((3 + 7) * 2)";
int count = 0;

for (int i = 0; i < s.length(); i++) {
    char c = s.charAt(i);
    if (c == '(') {
        count++;
    } else if (c == ')') {
        count--;
    }
}

System.out.println(count);
```

1. *Încapsulează acest fragment într-o metodă care primește un string ca argument și returnează valoarea finală a lui `count`.*

2. *Testează metoda cu mai multe stringuri, inclusiv unele care sunt echilibrate și unele care nu sunt.*

3. *Generalizează codul astfel încât să funcționeze pe orice string. Ce ai putea face ca să-l generalizezi și mai mult?*
