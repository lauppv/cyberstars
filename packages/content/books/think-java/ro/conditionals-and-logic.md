# Condiții și logică {#conditionals-and-logic}

Programele din capitolele anterioare fac același lucru de fiecare dată când sunt rulate, oricare ar fi datele de intrare. Pentru calcule mai complexe, programele reacționează de obicei la datele de intrare, verifică anumite condiții și produc rezultatele potrivite. Acest capitol prezintă elementele limbajului Java care exprimă logică și iau decizii.

## 5.1 Operatori relaționali {#51-relational-operators}

Java are șase **operatori relaționali** care testează relația dintre două valori (de exemplu, dacă sunt egale sau dacă una este mai mare decât cealaltă). Expresiile următoare arată cum se folosesc:

```java
x == y          // x is equal to y
x != y          // x is not equal to y
x > y           // x is greater than y
x < y           // x is less than y
x >= y          // x is greater than or equal to y
x <= y          // x is less than or equal to y
```

Rezultatul unui operator relațional este una dintre două valori speciale: `true` sau `false`. Aceste valori aparțin tipului de date `boolean`, numit după matematicianul George Boole. El a creat un mod algebric de a reprezenta logica.

Probabil că știi deja acești operatori, dar observă cum se deosebește Java de simbolurile matematice precum $=$, $\neq$ și $\geq$. O greșeală frecventă este să folosești un singur `=` în loc de dublul `==` când compari valori. Ține minte că `=` este operatorul de *atribuire*, iar `==` este un operator *relațional*. De asemenea, operatorii `=<` și `=>` nu există.

Cele două părți ale unui operator relațional trebuie să fie compatibile. De exemplu, expresia `5 < "6"` nu este validă, pentru că `5` este un `int`, iar `"6"` este un `String`. Când compari valori de tipuri numerice diferite, Java aplică aceleași reguli de conversie pe care le-ai văzut mai devreme la operatorul de atribuire. De exemplu, când evaluează expresia `5 < 6.0`, Java transformă automat `5` în `5.0`.

## 5.2 Instrucțiunea if-else {#52-the-if-else-statement}

Ca să scriem programe utile, aproape mereu trebuie să verificăm condiții și să reacționăm în funcție de ele. **Instrucțiunile condiționale** ne dau această posibilitate. Cea mai simplă instrucțiune condițională din Java este instrucțiunea `if`:

```java
if (x > 0) {
    System.out.println("x is positive");
}
```

Expresia din paranteze se numește *condiție*. Dacă este adevărată, se execută instrucțiunile dintre acolade. Dacă condiția este falsă, execuția sare peste acel **bloc** de cod. Condiția din paranteze poate fi orice expresie `boolean`.

A doua formă de instrucțiune condițională are două posibilități, marcate de `if` și `else`. Posibilitățile se numesc **ramuri**, iar condiția stabilește care ramură se execută:

```java
if (x % 2 == 0) {
    System.out.println("x is even");
} else {
    System.out.println("x is odd");
}
```

Dacă restul împărțirii lui `x` la 2 este 0, știm că `x` este par, iar programul afișează un mesaj care spune asta. Dacă condiția este falsă, se execută în schimb a doua instrucțiune de afișare. Pentru că o condiție poate fi doar adevărată sau falsă, se va executa exact una dintre ramuri.

Acoladele sunt opționale pentru ramurile care au o singură instrucțiune. Deci am fi putut scrie exemplul anterior așa:

```java
if (x % 2 == 0)
    System.out.println("x is even");
else
    System.out.println("x is odd");
```

Totuși, e mai bine să folosești acolade, chiar și când sunt opționale, ca să nu faci greșeala de a adăuga instrucțiuni la un bloc `if` sau `else` de o singură linie. Codul acesta te poate păcăli, pentru că nu este indentat corect:

```java
if (x > 0)
    System.out.println("x is positive");
    System.out.println("x is not zero");
```

Pentru că nu există acolade, doar primul `println` face parte din instrucțiunea `if`. Iată ce vede de fapt compilatorul:

```java
if (x > 0) {
    System.out.println("x is positive");
}
    System.out.println("x is not zero");
```

Prin urmare, al doilea `println` rulează oricum. Chiar și programatorii cu experiență fac această greșeală; caută pe internet bug-ul „goto fail” al Apple.

În toate exemplele de până acum, observă că nu există punct și virgulă la sfârșitul liniilor cu `if` sau `else`. În schimb, trebuie definit un bloc nou cu acolade. O altă greșeală frecventă este să pui punct și virgulă după condiție, așa:

```java
int x = 1;
if (x % 2 == 0); {  // incorrect semicolon
    System.out.println("x is even");
}
```

Codul acesta se compilează, dar programul va afișa `"x is even"` oricare ar fi valoarea lui `x`. Iată același cod greșit, formatat mai bine:

```java
int x = 1;
if (x % 2 == 0)
    ;  // empty statement
{
    System.out.println("x is even");
}
```

Din cauza punctului și virgulei, instrucțiunea `if` se compilează ca și cum nu ar avea acolade, iar blocul de după ea rulează independent. Ca regulă generală, fiecare linie de cod Java ar trebui să se termine cu punct și virgulă sau cu acoladă, dar nu cu amândouă.

Compilatorul nu se va plânge dacă lași deoparte acolade opționale sau scrii instrucțiuni vide. Limbajul Java permite asta, dar de multe ori duce la bug-uri greu de găsit. Uneltele de dezvoltare precum Checkstyle (vezi Anexa [18.5](tools.md#185-running-checkstyle)) te pot avertiza despre acestea și despre alte feluri de greșeli de programare.

## 5.3 Înlănțuire și imbricare {#53-chaining-and-nesting}

Uneori vrei să verifici condiții legate între ele și să alegi una dintre mai multe acțiuni. Un mod de a face asta este **înlănțuirea** unei serii de blocuri `if` și `else`:

```java
if (x > 0) {
    System.out.println("x is positive");
} else if (x < 0) {
    System.out.println("x is negative");
} else {
    System.out.println("x is zero");
}
```

Aceste lanțuri pot fi oricât de lungi vrei, deși pot deveni greu de citit dacă scapă de sub control. Un mod de a le face mai ușor de citit este să folosești indentarea standard, ca în aceste exemple. Dacă ții toate instrucțiunile și acoladele aliniate, e mai puțin probabil să faci erori de sintaxă.

Observă că ultima ramură este doar `else`, nu `else if (x == 0)`. În acest punct al lanțului, știm că `x` nu este pozitiv și că `x` nu este negativ. Nu are rost să testăm dacă `x` este 0, pentru că nu există altă posibilitate.

Pe lângă înlănțuire, poți lua decizii complexe și prin **imbricarea** unei instrucțiuni condiționale în alta. Am fi putut scrie exemplul anterior așa:

```java
if (x > 0) {
    System.out.println("x is positive");
} else {
    if (x < 0) {
        System.out.println("x is negative");
    } else {
        System.out.println("x is zero");
    }
}
```

Instrucțiunea condițională din exterior are două ramuri. Prima ramură conține o instrucțiune de afișare, iar a doua conține o altă instrucțiune condițională, care are la rândul ei două ramuri. Aceste două ramuri sunt tot instrucțiuni de afișare, dar ar fi putut fi la fel de bine instrucțiuni condiționale.

Structurile imbricate de felul acesta sunt frecvente, dar pot deveni foarte repede greu de citit. O indentare bună este esențială ca structura (sau structura pe care ai vrut-o) să fie clară pentru cititor.

## 5.4 Instrucțiunea switch {#54-the-switch-statement}

Dacă trebuie să iei o serie de decizii, înlănțuirea blocurilor `else if` poate deveni lungă și repetitivă. De exemplu, gândește-te la un program care transformă numere întregi precum `1`, `2` și `3` în cuvinte precum `"one"`, `"two"` și `"three"`:

```java
if (number == 1) {
    word = "one";
} else if (number == 2) {
    word = "two";
} else if (number == 3) {
    word = "three";
} else {
    word = "unknown";
}
```

Lanțul acesta ar putea continua la nesfârșit, mai ales în programele bancare care scriu numerele în litere (de exemplu, „o sută douăzeci și trei de dolari și 45/100”). Un alt mod de a evalua multe valori posibile ale unei expresii este să folosești o instrucțiune `switch`:

```java
switch (number) {
    case 1:
        word = "one";
        break;
    case 2:
        word = "two";
        break;
    case 3:
        word = "three";
        break;
    default:
        word = "unknown";
        break;
}
```

Corpul unei instrucțiuni `switch` este organizat în unul sau mai multe blocuri `case`. Fiecare `case` se termină cu o instrucțiune `break`, care iese din corpul lui `switch`. Blocul `default` este opțional și se execută doar dacă niciunul dintre cazuri nu se potrivește.

Deși instrucțiunile `switch` par mai lungi decât blocurile `else if` înlănțuite, ele sunt deosebit de utile când mai multe cazuri pot fi grupate:

```java
String food = "banana";
switch (food) {
    case "apple":
    case "banana":
    case "cherry":
        System.out.println("Fruit!");
        break;
    case "asparagus":
    case "broccoli":
    case "carrot":
        System.out.println("Vegetable!");
        break;
}
```

## 5.5 Operatori logici {#55-logical-operators}

Pe lângă operatorii relaționali, Java are și trei **operatori logici**: `&&`, `||` și `!`, care înseamnă, în ordine, *și*, *sau* și *nu*. Rezultatele acestor operatori seamănă cu sensul acestor cuvinte în limbajul obișnuit. De exemplu:

- `x > 0 && x < 10` este adevărată când `x` este mai mare decât 0 *și* mai mic decât 10.

- `x < 0 || x > 10` este adevărată dacă oricare dintre condiții este adevărată, adică dacă `x` este mai mic decât 0 *sau* mai mare decât 10.

- `!(x > 0)` este adevărată dacă `x` *nu* este mai mare decât 0. Parantezele sunt necesare în acest exemplu pentru că, în ordinea operațiilor, `!` vine înainte de `>`.

Ca o expresie cu `&&` să fie adevărată, ambele părți ale operatorului `&&` trebuie să fie adevărate. Iar ca o expresie cu `||` să fie falsă, ambele părți ale operatorului `||` trebuie să fie false.

Operatorul `&&` poate fi folosit ca să simplifici instrucțiuni `if` imbricate. De exemplu, codul următor poate fi rescris cu o singură condiție:

```java
if (x == 0) {
    if (y == 0) {
        System.out.println("Both x and y are zero");
    }
}
```

```java
// combined
if (x == 0 && y == 0) {
    System.out.println("Both x and y are zero");
}
```

La fel, operatorul `||` poate simplifica instrucțiuni `if` înlănțuite. Pentru că ramurile sunt la fel, nu e nevoie să repetăm acel cod:

```java
if (x == 0) {
    System.out.println("Either x or y is zero");
} else if (y == 0) {
    System.out.println("Either x or y is zero");
}
```

```java
// combined
if (x == 0 || y == 0) {
    System.out.println("Either x or y is zero");
}
```

Pe de altă parte, dacă instrucțiunile din ramuri ar fi diferite, nu le-am putea combina într-un singur bloc. Dar e util să explorezi feluri diferite de a reprezenta aceeași logică, mai ales când e complexă.

Operatorii logici evaluează a doua expresie *doar când e necesar*. De exemplu, `true || anything` este mereu adevărată, deci Java nu are nevoie să evalueze expresia `anything`. La fel, `false && anything` este mereu falsă.

Ignorarea celui de-al doilea operand, când se poate, se numește evaluare **în scurtcircuit** (short-circuit), prin analogie cu un circuit electric. Evaluarea în scurtcircuit poate economisi timp, mai ales dacă `anything` durează mult să fie evaluată. Poate evita și erori inutile, dacă `anything` ar putea eșua.

## 5.6 Legile lui De Morgan {#56-de-morgans-laws}

Uneori trebuie să negi o expresie care conține un amestec de operatori relaționali și logici. De exemplu, ca să testezi dacă `x` și `y` sunt amândouă diferite de zero, ai putea scrie așa:

```java
if (!(x == 0 || y == 0)) {
    System.out.println("Neither x nor y is zero");
}
```

Condiția aceasta este greu de citit din cauza lui `!` și a parantezelor. Un mod mai bun de a nega expresiile logice este să aplici **legile lui De Morgan**:

- `!(A && B)`  este același lucru cu  `!A || !B`

- `!(A || B)`  este același lucru cu  `!A && !B`

În cuvinte, a nega o expresie logică este același lucru cu a nega fiecare termen și a schimba operatorul. Operatorul `!` are prioritate față de `&&` și `||`, deci nu trebuie să pui paranteze în jurul termenilor `!A` și `!B` luați separat.

Legile lui De Morgan se aplică și operatorilor relaționali. În acest caz, a nega fiecare termen înseamnă a folosi operatorul relațional „opus”:

- `!(x < 5 && y == 3)`  este același lucru cu  `x >= 5 || y != 3`

- `!(x >= 1 || y != 7)`  este același lucru cu  `x < 1 && y == 7`

Te poate ajuta să citești aceste exemple cu voce tare, în cuvinte. De exemplu: „Dacă nu vreau cazul în care $x$ este mai mic decât 5 și $y$ este 3, atunci am nevoie ca $x$ să fie mai mare sau egal cu 5, sau am nevoie ca $y$ să fie orice în afară de 3.”

Revenind la exemplul anterior, iată condiția revizuită. În cuvinte, se citește: „Dacă $x$ nu este zero și $y$ nu este zero.” Logica este aceeași, iar codul sursă este mai ușor de citit:

```java
if (x != 0 && y != 0) {
    System.out.println("Neither x nor y is zero");
}
```

## 5.7 Variabile booleene {#57-boolean-variables}

Ca să stochezi o valoare `true` sau `false`, ai nevoie de o variabilă `boolean`. Le poți declara și le poți atribui valori ca altor variabile. În acest exemplu, prima linie este o declarație de variabilă, a doua este o atribuire, iar a treia este amândouă:

```java
boolean flag;
flag = true;
boolean testResult = false;
```

Pentru că operatorii relaționali și logici dau ca rezultat o valoare `boolean`, poți stoca rezultatul unei comparații într-o variabilă:

```java
boolean evenFlag = (x % 2 == 0);    // true if x is even
boolean positiveFlag = (x > 0);     // true if x is positive
```

Parantezele nu sunt necesare, dar fac codul mai ușor de înțeles. O variabilă definită în acest fel se numește **flag** (indicator), pentru că semnalizează (în engleză, „flags”) prezența sau absența unei condiții.

Poți folosi variabilele flag ca parte dintr-o instrucțiune condițională:

```java
if (evenFlag) {
    System.out.println("n was even when I checked it");
}
```

Flag-urile poate nu par prea utile acum, dar te vor ajuta mai târziu să simplifici condiții complexe. Fiecare parte a unei condiții poate fi stocată într-un flag separat, iar aceste flag-uri pot fi combinate cu operatori logici.

Observă că nu a trebuit să scriem  `if (evenFlag == true)`. Pentru că `evenFlag` este un `boolean`, el este deja o condiție. Ca să verificăm dacă un flag este `false`, pur și simplu negăm flag-ul:

```java
if (!evenFlag) {
    System.out.println("n was odd when I checked it");
}
```

În general, nu ar trebui să compari niciodată ceva cu `true` sau `false`. Asta face codul mai încărcat și mai stângaci când îl citești cu voce tare.

## 5.8 Metode booleene {#58-boolean-methods}

Metodele pot returna valori `boolean`, la fel ca orice alt tip, ceea ce e adesea comod ca să ascunzi teste în metode. De exemplu:

```java
public static boolean isSingleDigit(int x) {
    if (x > -10 && x < 10) {
        return true;
    } else {
        return false;
    }
}
```

Numele acestei metode este `isSingleDigit`. Se obișnuiește ca metodele `boolean` să primească nume care sună ca întrebări cu răspuns da/nu. Pentru că tipul returnat este `boolean`, instrucțiunea return trebuie să dea o expresie booleană.

Codul în sine este simplu, deși este mai lung decât e nevoie. Ține minte că expresia `x > -10 && x < 10` are tipul `boolean`, deci nu e nimic greșit să o returnezi direct (fără instrucțiunea `if`):

```java
public static boolean isSingleDigit(int x) {
    return x > -10 && x < 10;
}
```

În `main`, poți apela metoda în modurile obișnuite:

```java
System.out.println(isSingleDigit(2));
boolean bigFlag = !isSingleDigit(17);
```

Prima linie afișează `true` pentru că 2 este un număr de o singură cifră. A doua linie îi dă lui `bigFlag` valoarea `true`, pentru că 17 *nu* este un număr de o singură cifră.

Instrucțiunile condiționale apelează adesea metode `boolean` și folosesc rezultatul drept condiție:

```java
if (isSingleDigit(z)) {
    System.out.println("z is small");
} else {
    System.out.println("z is big");
}
```

Exemple ca acesta aproape că se citesc ca o propoziție în engleză: „If is single digit z, print z is small else print z is big.” (Dacă z are o singură cifră, afișează z is small, altfel afișează z is big.)

## 5.9 Validarea datelor de intrare {#59-validating-input}

Una dintre cele mai importante sarcini ale oricărui program este să **valideze** datele de intrare primite de la utilizator. Oamenii greșesc des când tastează, mai ales pe telefoane, iar datele de intrare greșite pot face programul tău să eșueze.

Și mai rău, cineva (adică un **hacker**) poate încerca intenționat să pătrundă în sistemul tău introducând date de intrare neașteptate. Nu ar trebui să presupui niciodată că utilizatorii vor introduce felul corect de date.

Gândește-te la acest program simplu, care îi cere utilizatorului un număr și îi calculează logaritmul:

```java
Scanner in = new Scanner(System.in);
System.out.print("Enter a number: ");
double x = in.nextDouble();
double y = Math.log(x);
System.out.println("The log is " + y);
```

În matematică, logaritmul natural (în baza $e$) nu este definit când $x \le 0$. În Java, dacă ceri `Math.log(-1)`, primești **NaN**, prescurtarea de la „not a number” (nu este un număr). Putem verifica această condiție și putem afișa un mesaj potrivit:

```java
if (x > 0) {
    double y = Math.log(x);
    System.out.println("The log is " + y);
} else {
    System.out.println("The log is undefined");
}
```

Ieșirea este mai bună acum, dar mai e o problemă. Ce se întâmplă dacă utilizatorul nu introduce deloc un număr? Ce s-ar întâmpla dacă ar tasta cuvântul „hello”, din greșeală sau intenționat?

```text
Exception in thread "main" java.util.InputMismatchException
    at java.util.Scanner.throwFor(Scanner.java:864)
    at java.util.Scanner.next(Scanner.java:1485)
    at java.util.Scanner.nextDouble(Scanner.java:2413)
    at Logarithm.main(Logarithm.java:8)
```

Dacă utilizatorul introduce un `String` când noi așteptăm un `double`, Java semnalează o excepție de tip „input mismatch” (nepotrivire a datelor de intrare). Putem împiedica această eroare la rulare testând mai întâi datele de intrare.

Clasa `Scanner` are metoda `hasNextDouble`, care verifică dacă următoarea dată de intrare poate fi interpretată ca `double`. Dacă nu, putem afișa un mesaj de eroare:

```java
if (!in.hasNextDouble()) {
    String word = in.next();
    System.err.println(word + "is not a number");
}
```

Spre deosebire de `in.nextLine`, care returnează o linie întreagă de intrare, metoda `in.next` returnează doar următorul token de intrare. Putem folosi `in.next` ca să-i arătăm utilizatorului exact care cuvânt tastat de el nu era un număr.

Acest exemplu folosește și `System.err`, care este un `OutputStream` pentru mesaje de eroare și avertismente. Unele medii de dezvoltare afișează ieșirea către `System.err` cu altă culoare sau într-o fereastră separată.

## 5.10 Program exemplu {#510-example-program}

În acest capitol ai văzut operatorii relaționali și logici, instrucțiunile `if`, metodele booleene și validarea datelor de intrare. Programul următor arată cum se potrivesc împreună exemplele de cod din secțiunea anterioară:

```java
import java.util.Scanner;

/**
 * Demonstrates input validation using if statements.
 */
public class Logarithm {

    public static void main(String[] args) {

        // prompt for input
        Scanner in = new Scanner(System.in);
        System.out.print("Enter a number: ");

        // check the format
        if (!in.hasNextDouble()) {
            String word = in.next();
            System.err.println(word + " is not a number");
            return;
        }

        // check the range
        double x = in.nextDouble();
        if (x > 0) {
            double y = Math.log(x);
            System.out.println("The log is " + y);
        } else {
            System.out.println("The log is undefined");
        }
    }
}
```

Observă că instrucțiunea `return` îți permite să ieși dintr-o metodă înainte să ajungi la sfârșitul ei. Ieșirea din `main` încheie programul.

Ce a început ca cinci linii de cod la începutul Secțiunii [5.9](#59-validating-input) este acum un program de 30 de linii. Ca programele să fie robuste (și sigure), e nevoie adesea de multe verificări în plus, cum se vede în acest exemplu.

E important să scrii comentarii la fiecare câteva linii, ca să-ți faci codul mai ușor de înțeles. Comentariile nu doar îi ajută pe alții să-ți citească codul, ci te ajută și pe tine să notezi ce încerci să faci. Dacă există o greșeală în cod, o vei găsi mult mai ușor când ai comentarii bune.

## 5.11 Vocabular {#511-vocabulary}

**boolean:** Un tip de date cu doar două valori posibile, `true` și `false`.

**operator relațional:** Un operator care compară două valori și produce un `boolean` care arată relația dintre ele.

**instrucțiune condițională:** O instrucțiune care folosește o condiție ca să stabilească ce instrucțiuni se execută.

**bloc:** O secvență de instrucțiuni, între acolade, care rulează de obicei ca urmare a unei condiții.

**ramură:** Unul dintre blocurile alternative de după o instrucțiune condițională. De exemplu, o instrucțiune `if`-`else` are două ramuri.

**înlănțuire:** Un mod de a lega mai multe instrucțiuni condiționale una după alta.

**imbricare:** Punerea unei instrucțiuni condiționale în una sau în ambele ramuri ale altei instrucțiuni condiționale.

**operator logic:** Un operator care combină valori booleene și produce o valoare booleană.

**scurtcircuit:** Un mod de a evalua operatorii logici care evaluează al doilea operand doar dacă e necesar.

**legile lui De Morgan:** Reguli matematice care arată cum se neagă o expresie logică.

**flag:** O variabilă (de obicei `boolean`) care reprezintă o condiție sau o stare.

**a valida:** A confirma că o valoare de intrare este de tipul corect și se încadrează în intervalul așteptat.

**hacker:** Un programator care pătrunde în sisteme informatice. Termenul hacker se poate folosi și pentru cineva căruia îi place să scrie cod.

**NaN:** O valoare specială în virgulă mobilă, prescurtarea de la „not a number” (nu este un număr).

## 5.12 Exerciții {#512-exercises}

Codul pentru acest capitol se află în folderul *ch05* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

Dacă nu ai citit deja Anexa [18.5](tools.md#185-running-checkstyle), acum ar fi un moment bun. Ea descrie Checkstyle, o unealtă care analizează multe aspecte ale codului tău sursă.

**Exercițiul 5.1**. *Rescrie codul următor folosind o singură instrucțiune `if`:*

```java
if (x > 0) {
    if (x < 10) {
        System.out.println("positive single digit number.");
    }
}
```

**Exercițiul 5.2**. *Acum că avem instrucțiuni condiționale, ne putem întoarce la jocul* Guess My Number *din Exercițiul [3.4](input-and-output.md#312-exercises).*

*Ar trebui să ai deja un program care alege un număr aleatoriu, îi cere utilizatorului să-l ghicească și afișează diferența dintre număr și încercarea lui.*

*Adăugând puțin cod o dată și testând pe parcurs, modifică programul astfel încât să-i spună utilizatorului dacă încercarea este prea mare sau prea mică, iar apoi să-i ceară o nouă încercare.*

*Programul ar trebui să continue până când utilizatorul ghicește sau greșește de trei ori. Dacă utilizatorul ghicește numărul corect, afișează un mesaj și încheie programul.*

**Exercițiul 5.3**. *Ultima teoremă a lui Fermat spune că nu există numere întregi $a$, $b$, $c$ și $n$ astfel încât $a^n + b^n = c^n$, cu excepția cazului în care $n \leq 2$.*

*Scrie un program numit* Fermat.java *care citește patru numere întregi (`a`, `b`, `c` și `n`) și verifică dacă teorema lui Fermat se adeverește. Dacă $n$ este mai mare decât 2 și $a^n + b^n = c^n$, programul ar trebui să afișeze „Holy smokes, Fermat was wrong!” Altfel, programul ar trebui să afișeze „No, that doesn't work.”*

Indiciu: *Poate vrei să folosești `Math.pow`.*

**Exercițiul 5.4**. *Folosind variabilele următoare, evaluează expresiile logice din tabelul de mai jos. Scrie răspunsurile ca true, false sau eroare.*

```java
boolean yes = true;
boolean no = false;
int loVal = -999;
int hiVal = 999;
double grade = 87.5;
double amount = 50.0;
String hello = "world";
```

| Expresie | Rezultat |
| :--- | --- |
| `yes == no \|\| grade > amount` | |
| `amount == 40.0 \|\| 50.0` | |
| `hiVal != loVal \|\| loVal < 0` | |
| `True \|\| hello.length() > 0` | |
| `hello.isEmpty() && yes` | |
| `grade <= 100 && !false` | |
| `!yes \|\| no` | |
| `grade > 75 > amount` | |
| `amount <= hiVal && amount >= loVal` | |
| `no && !no \|\| yes && !yes` | |

**Exercițiul 5.5**. *Care este ieșirea programului următor? Află răspunsul fără să folosești calculatorul.*

```java
public static void main(String[] args) {
    boolean flag1 = isHoopy(202);
    boolean flag2 = isFrabjuous(202);
    System.out.println(flag1);
    System.out.println(flag2);
    if (flag1 && flag2) {
        System.out.println("ping!");
    }
    if (flag1 || flag2) {
        System.out.println("pong!");
    }
}
```

```java
public static boolean isHoopy(int x) {
    boolean hoopyFlag;
    if (x % 2 == 0) {
        hoopyFlag = true;
    } else {
        hoopyFlag = false;
    }
    return hoopyFlag;
}
```

```java
public static boolean isFrabjuous(int x) {
    boolean frabjuousFlag;
    if (x > 0) {
        frabjuousFlag = true;
    } else {
        frabjuousFlag = false;
    }
    return frabjuousFlag;
}
```

*Scopul acestui exercițiu este să te asiguri că înțelegi operatorii logici și fluxul execuției prin metode.*

**Exercițiul 5.6**. *Scrie un program numit* Quadratic.java *care găsește rădăcinile ecuației $ax^2 + bx + c = 0$ folosind formula ecuației de gradul doi:*

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

*Cere-i utilizatorului să introducă numere întregi pentru $a$, $b$ și $c$. Calculează cele două soluții pentru $x$ și afișează rezultatele.*

*Programul tău ar trebui să poată trata datele de intrare pentru care există o singură soluție sau niciuna. Mai exact, nu ar trebui să împartă la zero și nici să calculeze rădăcina pătrată a unui număr negativ.*

*Ai grijă să validezi toate datele de intrare. Utilizatorul nu ar trebui să vadă niciodată o excepție de tip input mismatch. Afișează mesaje de eroare precise, care includ datele de intrare greșite.*

**Exercițiul 5.7**. *Dacă primești trei bețe, s-ar putea să poți sau să nu poți să le așezi într-un triunghi. De exemplu, dacă unul dintre bețe are 12 inci lungime, iar celelalte două au câte 1 inci, nu vei putea face ca bețele scurte să se întâlnească la mijloc. Pentru oricare trei lungimi, există un test simplu care arată dacă se poate forma un triunghi:*

> *Dacă oricare dintre cele trei lungimi este mai mare decât suma celorlalte două, nu poți forma un triunghi.*

*Scrie un program numit* Triangle.java *care citește trei numere întregi și apoi afișează dacă poți (sau nu poți) forma un triunghi din lungimile date. Refolosește codul de la exercițiul anterior ca să validezi datele de intrare. Afișează o eroare dacă oricare dintre lungimi este negativă sau zero.*
