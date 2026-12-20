# Metode și testare {#methods-and-testing}

Până acum am scris programe care au o singură metodă, numită `main`. În acest capitol îți arătăm cum să organizezi programele în mai multe metode. Ne uităm și la clasa `Math`, care oferă metode pentru operațiile matematice obișnuite. La final, discutăm strategii pentru a-ți dezvolta și testa codul pas cu pas.

## 4.1 Definirea metodelor noi {#41-defining-new-methods}

Unele metode fac un calcul și returnează un rezultat. De exemplu, `nextDouble` citește date de la tastatură și le returnează ca `double`. Alte metode, precum `println`, execută o serie de acțiuni fără să returneze un rezultat. Java folosește cuvântul cheie `void` ca să definească astfel de metode:

```java
public static void newLine() {
    System.out.println();
}

public static void main(String[] args) {
    System.out.println("First line.");
    newLine();
    System.out.println("Second line.");
}
```

În acest exemplu, metodele `newLine` și `main` sunt amândouă `public`, ceea ce înseamnă că pot fi **invocate** (sau „apelate”) din alte clase. Și sunt amândouă `void`, ceea ce înseamnă că nu returnează un rezultat (spre deosebire de `nextDouble`). Ieșirea programului este aceasta:

```text
First line.

Second line.
```

Observă spațiul în plus dintre linii. Dacă am vrea mai mult spațiu între ele, am putea apela aceeași metodă de mai multe ori. Sau am putea scrie încă o metodă (numită `threeLine`) care afișează trei linii goale:

```java
public class NewLine {

    public static void newLine() {
        System.out.println();
    }

    public static void threeLine() {
        newLine();
        newLine();
        newLine();
    }

    public static void main(String[] args) {
        System.out.println("First line.");
        threeLine();
        System.out.println("Second line.");
    }
}
```

În acest exemplu, numele clasei este `NewLine`. Prin convenție, numele de clase încep cu literă mare. `NewLine` conține trei metode, `newLine`, `threeLine` și `main`. Ține minte că Java face diferența între literele mari și mici, deci `NewLine` și `newLine` nu sunt același lucru.

Prin convenție, numele de metode încep cu literă mică și folosesc „camel case” (scrierea „cămilă”), care este un nume drăguț pentru `jammingWordsTogetherLikeThis`. Poți folosi orice nume vrei pentru metode, în afară de `main` sau de oricare dintre cuvintele cheie din Java.

## 4.2 Fluxul de execuție {#42-flow-of-execution}

Când te uiți la definiția unei clase care conține mai multe metode, ești tentat să o citești de sus în jos. Dar asta *nu* este **fluxul de execuție**, adică ordinea în care rulează de fapt programul. Programul `NewLine` rulează metodele în ordinea inversă celei în care sunt scrise.

Programele încep întotdeauna cu prima instrucțiune din `main`, oriunde s-ar afla aceasta în fișierul sursă. Instrucțiunile sunt executate pe rând, în ordine, până ajungi la un apel de metodă, pe care ți-l poți închipui ca pe un ocol. În loc să mergi la instrucțiunea următoare, sari la prima linie a metodei apelate, execuți toate instrucțiunile de acolo, apoi te întorci și continui exact de unde ai rămas.

Pare destul de simplu, dar ține minte că o metodă poate apela o altă metodă. La mijlocul lui `main`, exemplul de mai sus pleacă să execute instrucțiunile din `threeLine`. Cât e în `threeLine`, pleacă să execute `newLine`. Apoi `newLine` apelează `println`, ceea ce mai face încă un ocol.

Din fericire, Java se pricepe să țină evidența metodelor care rulează. Așa că, atunci când `println` se termină, continuă de unde a rămas în `newLine`; când `newLine` se termină, se întoarce la `threeLine`; iar când `threeLine` se termină, revine la `main`.

Începătorii se întreabă adesea de ce merită efortul să scrie alte metode, când ar putea face totul în `main`. Exemplul `NewLine` arată câteva motive:

- Când creezi o metodă nouă, poți să *dai un nume unui bloc de instrucțiuni*, iar asta face codul mai ușor de citit și de înțeles.

- Metodele noi pot *face programul mai scurt*, pentru că elimină codul care se repetă. De exemplu, ca să afișezi nouă linii noi la rând, ai putea apela `threeLine` de trei ori.

- O tehnică obișnuită de rezolvare a problemelor este să *împarți problemele* în subprobleme. Metodele îți permit să te concentrezi pe fiecare subproblemă separat și apoi să le compui într-o soluție completă.

Poate cel mai important, dacă îți organizezi codul în mai multe metode, poți testa separat fiecare parte a programului. E mai ușor să faci să meargă un program complex dacă știi că fiecare metodă funcționează corect.

## 4.3 Parametri și argumente {#43-parameters-and-arguments}

Unele dintre metodele pe care le-am folosit au nevoie de **argumente**, adică de valorile pe care le dai între paranteze când apelezi metoda.

De exemplu, metoda `println` primește un argument de tip `String`. Ca să afișezi un mesaj, trebuie să dai mesajul: `System.out.println("Hello")`. La fel, metoda `printf` poate primi mai multe argumente. Instrucțiunea `System.out.printf("%d in = %f cm\n", inch, cm)` are trei argumente: stringul de format, valoarea lui `inch` și valoarea lui `cm`.

Când apelezi o metodă, dai argumentele. Când definești o metodă, dai nume **parametrilor**, care sunt variabile ce arată ce argumente sunt necesare. Clasa următoare arată un exemplu:

```java
public class PrintTwice {

    public static void printTwice(String s) {
        System.out.println(s);
        System.out.println(s);
    }

    public static void main(String[] args) {
        printTwice("Don't make me say this twice!");
    }
}
```

Metoda `printTwice` are un parametru numit `s`, de tip `String`. Când apelezi `printTwice`, trebuie să dai un argument de tip `String`.

Înainte să se execute metoda, argumentul este atribuit parametrului. În exemplul `printTwice`, argumentul `"Don't make me say this twice!"` este atribuit parametrului `s`.

Acest proces se numește **transmiterea parametrilor**, pentru că valoarea este transmisă din afara metodei înăuntrul ei. Un argument poate fi orice fel de expresie, deci, dacă ai o variabilă de tip `String`, îi poți folosi valoarea ca argument:

```java
String message = "Never say never.";
printTwice(message);
```

Valoarea pe care o dai ca argument trebuie să aibă același tip ca parametrul (sau un tip compatibil). De exemplu, dacă încerci asta:

```java
printTwice(17);  // syntax error
```

Vei primi un mesaj de eroare ca acesta:

```text
File: Test.java  [line: 10]
Error: method printTwice in class Test cannot be applied
       to given types;
  required: java.lang.String
  found: int
  reason: actual argument int cannot be converted to
          java.lang.String by method invocation conversion
```

Mesajul de eroare spune că a găsit un argument de tip `int`, dar parametrul cerut ar trebui să fie un `String`. În cazul lui `printTwice`, Java nu va transforma automat întregul `17` în stringul `"17"`.

Uneori Java poate transforma automat un argument dintr-un tip în altul. De exemplu, `Math.sqrt` are nevoie de un `double`, dar dacă apelezi `Math.sqrt(25)`, valoarea întreagă `25` este transformată automat în valoarea în virgulă mobilă `25.0`.

Parametrii și celelalte variabile există doar în interiorul metodelor lor. În exemplul `printTwice`, în metoda `main` nu există așa ceva ca `s`. Dacă încerci să o folosești acolo, vei primi o eroare de compilare.

La fel, în interiorul lui `printTwice` nu există așa ceva ca `message`. Variabila aceea îi aparține lui `main`. Pentru că variabilele există doar în interiorul metodelor în care sunt definite, ele se numesc adesea **variabile locale**.

## 4.4 Mai mulți parametri {#44-multiple-parameters}

Iată un exemplu de metodă care primește doi parametri:

```java
public static void printTime(int hour, int minute) {
    System.out.print(hour);
    System.out.print(":");
    System.out.println(minute);
}
```

Ca să apelăm această metodă, trebuie să dăm doi întregi ca argumente:

```java
int hour = 11;
int minute = 59;
printTime(hour, minute);
```

Începătorii fac uneori greșeala de a declara argumentele:

```java
int hour = 11;
int minute = 59;
printTime(int hour, int minute);  // syntax error
```

Aceasta este o eroare de sintaxă, pentru că compilatorul vede `int hour` și `int minute` ca declarații de variabile, nu ca expresii care reprezintă valori. Nu ai declara tipurile argumentelor dacă ar fi pur și simplu numere întregi:

```java
printTime(int 11, int 59);  // syntax error
```

Dacă punem cap la cap bucățile de cod, iată programul complet:

```java
public class PrintTime {

    public static void printTime(int hour, int minute) {
        System.out.print(hour);
        System.out.print(":");
        System.out.println(minute);
    }

    public static void main(String[] args) {
        int hour = 11;
        int minute = 59;
        printTime(hour, minute);
    }
}
```

`printTime` are doi parametri, numiți `hour` și `minute`. Iar `main` are două variabile, numite tot `hour` și `minute`. Deși au aceleași nume, aceste variabile *nu* sunt aceleași. `hour` din `printTime` și `hour` din `main` se referă la locații de memorie diferite și pot avea valori diferite.

De exemplu, ai putea apela `printTime` așa:

```java
int hour = 11;
int minute = 59;
printTime(hour + 1, 0);
```

Înainte ca metoda să fie apelată, Java evaluează argumentele; în acest exemplu, rezultatele sunt `12` și `0`. Apoi atribuie aceste valori parametrilor. În interiorul lui `printTime`, valoarea lui `hour` este `12`, nu `11`, iar valoarea lui `minute` este `0`, nu `59`. Mai mult, dacă `printTime` modifică unul dintre parametrii săi, schimbarea nu are niciun efect asupra variabilelor din `main`.

## 4.5 Diagrame de stivă {#45-stack-diagrams}

Un mod de a ține evidența variabilelor este să desenezi o **diagramă de stivă**, adică o diagramă de memorie (vezi Secțiunea [2.3](variables-and-operators.md#23-memory-diagrams)) care arată metodele care rulează în acel moment. Pentru fiecare metodă există o casetă, numită **cadru**, care conține parametrii și variabilele locale ale metodei. Numele metodei apare în afara cadrului; variabilele și parametrii apar înăuntru.

Ca și diagramele de memorie, diagramele de stivă arată variabilele și metodele la un anumit moment. Figura [4.1](#stack1) este o diagramă de stivă de la începutul metodei `printTime`. Observă că `main` este sus, pentru că s-a executat primul.

![Diagramă de stivă care arată stiva de apeluri, cu metoda main sus și metoda printTime dedesubt, ilustrând domeniul metodelor și vizibilitatea variabilelor](pictures/stack1.svg "Diagrama de stivă pentru printTime(hour + 1, 0).")

Diagramele de stivă te ajută să vezi **domeniul de vizibilitate** al unei variabile, adică zona dintr-un program în care variabila poate fi folosită.

Diagramele de stivă sunt un model mental bun pentru felul în care funcționează variabilele și metodele la rulare. Dacă înveți să urmărești pe hârtie (sau pe o tablă) cum se execută un program, ai o abilitate utilă pentru a comunica cu alți programatori.

Unele unelte educaționale pot desena automat diagrame de stivă pentru tine. De exemplu, Java Tutor (<https://thinkjava.org/javatutor>) îți permite să parcurgi pas cu pas un program întreg, atât înainte, cât și înapoi, și să vezi cadrele de stivă și variabilele la fiecare pas. Dacă nu ai făcut-o deja, ar trebui să te uiți la exemplele Java de pe acel site.

## 4.6 Metode din clasa Math {#46-math-methods}

Nu trebuie mereu să scrii metode noi ca să-ți faci treaba. Ca să-ți amintim, biblioteca Java conține mii de clase pe care le poți folosi. De exemplu, clasa `Math` oferă operații matematice obișnuite:

```java
double root = Math.sqrt(17.0);
double angle = 1.5;
double height = Math.sin(angle);
long rounded = Math.round(Math.PI * 20.0);
double power = Math.pow(2.0, 10.0);
```

Prima linie îi dă lui `root` valoarea rădăcinii pătrate a lui 17. A treia linie află sinusul lui 1.5 (valoarea lui `angle`). `Math` se află în pachetul `java.lang`, deci nu trebuie să o imporți.

Valorile pentru funcțiile trigonometrice (`sin`, `cos` și `tan`) trebuie să fie în *radiani*. Ca să transformi din grade în radiani, împarți la 180 și înmulțești cu $\pi$. Foarte comod, clasa `Math` oferă o constantă numită `PI`, care conține o aproximare a lui $\pi$:

```java
double degrees = 90;
double angle = degrees / 180.0 * Math.PI;
```

Observă că `PI` este scris cu majuscule. Java nu recunoaște `Pi`, `pi` sau `pie`. De asemenea, `PI` este numele unei constante, nu al unei metode, așa că nu are paranteze. Același lucru e valabil și pentru constanta `Math.E`, care aproximează numărul lui Euler.

Transformarea în radiani și din radiani este o operație obișnuită, așa că clasa `Math` oferă metode care o fac pentru tine:

```java
double radians = Math.toRadians(180.0);
double degrees = Math.toDegrees(Math.PI);
```

O altă metodă utilă este `round`, care rotunjește o valoare în virgulă mobilă la cel mai apropiat întreg și returnează un `long`. Rezultatul următor este 63 (rotunjit în sus de la 62.8319):

```java
long x = Math.round(Math.PI * 20.0);
```

Un `long` este ca un `int`, dar mai mare. Mai exact, un `int` folosește 32 de biți de memorie; cea mai mare valoare pe care o poate păstra este $2^{31}-1$, adică aproximativ 2 miliarde. Un `long` folosește 64 de biți, deci cea mai mare valoare este $2^{63}-1$, adică aproximativ 9 trilioane (9 quintillion, în engleza americană).

Fă-ți un minut să citești documentația pentru aceste metode și pentru altele din clasa `Math`. Cel mai ușor mod de a găsi documentația pentru clasele Java este să cauți pe web „Java” și numele clasei.

## 4.7 Compunere {#47-composition}

Probabil ai învățat cum să evaluezi expresii simple precum $\sin(\pi/2)$ și $\log(1/x)$. Mai întâi evaluezi expresia dintre paranteze, care este argumentul funcției. Apoi poți evalua funcția însăși, fie de mână, fie introducând-o într-un calculator de buzunar.

Acest proces poate fi aplicat de mai multe ori ca să evaluezi expresii mai complexe, precum $\log(1/\sin(\pi/2))$. Mai întâi evaluăm argumentul funcției din interior ($\pi/2 = 1.57$), apoi evaluăm funcția însăși ($\sin(1.57) = 1.0$) și așa mai departe.

La fel ca funcțiile matematice, metodele Java pot fi **compuse** ca să rezolve probleme complexe. Asta înseamnă că poți folosi o metodă ca parte a alteia. De fapt, poți folosi orice expresie ca argument pentru o metodă, cu condiția ca valoarea rezultată să aibă tipul corect:

```java
double x = Math.cos(angle + Math.PI / 2.0);
```

Această instrucțiune împarte `Math.PI` la `2.0`, adună rezultatul la `angle` și calculează cosinusul sumei. Poți și să iei rezultatul unei metode și să-l dai ca argument altei metode:

```java
double x = Math.exp(Math.log(10.0));
```

În Java, metoda `log` folosește întotdeauna baza $e$. Deci această instrucțiune află logaritmul în baza $e$ al lui 10, apoi îl ridică pe $e$ la acea putere. Rezultatul este atribuit lui `x`.

Unele metode matematice primesc mai mult de un argument. De exemplu, `Math.pow` primește două argumente și îl ridică pe primul la puterea celui de-al doilea. Linia aceasta calculează $2^{10}$ și atribuie valoarea `1024.0` variabilei `x`:

```java
double x = Math.pow(2.0, 10.0);
```

Când folosesc metodele din `Math`, începătorii uită adesea cuvântul `Math`. De exemplu, dacă scrii doar `x = pow(2.0, 10.0)`, vei primi o eroare de compilare:

```text
File: Test.java  [line: 5]
Error: cannot find symbol
  symbol:   method pow(double,double)
  location: class Test
```

Mesajul „cannot find symbol” (simbolul nu poate fi găsit) e derutant, dar ultimele două linii dau un indiciu util. Compilatorul caută o metodă numită `pow` în fișierul `Test.java` (fișierul pentru acest exemplu). Dacă nu precizezi numele unei clase când te referi la o metodă, compilatorul caută implicit în clasa curentă.

## 4.8 Valori returnate {#48-return-values}

Când apelezi o metodă `void`, apelul stă de obicei singur pe o linie. De exemplu:

```java
printTime(hour + 1, 0);
```

Pe de altă parte, când apelezi o metodă care returnează o valoare, trebuie să faci ceva cu valoarea returnată. De obicei o atribuim unei variabile sau o folosim ca parte a unei expresii, așa:

```java
double error = Math.abs(expect - actual);
double height = radius * Math.sin(angle);
```

Față de metodele `void`, metodele care returnează o valoare diferă în două privințe:

- Declară tipul valorii returnate (**tipul returnat**).

- Folosesc cel puțin o instrucțiune `return` ca să dea o **valoare returnată**.

Iată un exemplu dintr-un program numit *Circle.java*. Metoda `calculateArea` primește un `double` ca parametru și returnează aria unui cerc cu acea rază (adică $\pi r^2$):

```java
public static double calculateArea(double radius) {
    double result = Math.PI * radius * radius;
    return result;
}
```

Ca de obicei, această metodă este `public` și `static`. Dar în locul în care ne-am obișnuit să vedem `void`, vedem `double`, ceea ce înseamnă că valoarea returnată de această metodă este un `double`.

Ultima linie este o formă nouă a instrucțiunii `return`, care înseamnă: „Ieși imediat din această metodă și folosește expresia următoare ca valoare returnată.” Expresia pe care o dai poate fi oricât de complexă, așa că am fi putut scrie această metodă mai concis:

```java
public static double calculateArea(double radius) {
    return Math.PI * radius * radius;
}
```

Pe de altă parte, **variabilele temporare** precum `result` fac adesea depanarea mai ușoară, mai ales când parcurgi codul pas cu pas cu un depanator interactiv (vezi Anexa [18.6](tools.md#186-tracing-with-a-debugger)).

Figura [4.2](#param) arată cum circulă valorile prin program. Când metoda `main` apelează `calculateArea`, valoarea `5.0` este atribuită parametrului `radius`. Apoi `calculateArea` returnează valoarea `78.54`, care este atribuită variabilei `area`.

![Diagramă care arată cum circulă datele de la metoda main la metoda calculateArea: parametrul radius primește valoarea 5.0, iar valoarea returnată 78.54 este atribuită variabilei area](pictures/param.svg "Transmiterea unui parametru și păstrarea valorii returnate.")

Tipul expresiei din instrucțiunea `return` trebuie să se potrivească cu tipul returnat al metodei. Când declari că tipul returnat este `double`, promiți că această metodă va produce până la urmă o valoare `double`. Dacă încerci să faci `return` fără nicio expresie, sau să faci `return` cu o expresie de tip greșit, compilatorul îți va da o eroare.

## 4.9 Dezvoltare incrementală {#49-incremental-development}

Oamenii fac adesea greșeala de a scrie mult cod înainte să încerce să-l compileze și să-l ruleze. Apoi petrec mult prea mult timp depanând. O abordare mai bună este **dezvoltarea incrementală**. Iată ideile ei principale:

- Pornește de la un program care funcționează și fă schimbări mici, pas cu pas. Dacă apare o eroare în orice moment, vei ști unde să cauți.

- Folosește variabile ca să păstrezi valorile intermediare, ca să le poți verifica, fie cu instrucțiuni de afișare, fie cu un depanator.

- Când programul funcționează, poți strânge mai multe instrucțiuni în expresii compuse (dar numai dacă asta nu face programul mai greu de citit).

De exemplu, să presupunem că vrei să afli distanța dintre două puncte date prin coordonatele $(x_1, y_1)$ și $(x_2, y_2)$. După definiția obișnuită:

$$
distance = \sqrt{(x_2 - x_1)^2 +(y_2 - y_1)^2}
$$

Primul pas este să te gândești cum ar trebui să arate în Java o metodă `distance`. Cu alte cuvinte, care sunt datele de intrare (parametrii) și care sunt datele de ieșire (valoarea returnată)? Pentru această metodă, parametrii sunt cele două puncte și e firesc să le reprezentăm prin patru valori `double`. Valoarea returnată este distanța, care ar trebui să aibă tot tipul `double`.

Putem deja să scriem o schiță a metodei, care se numește uneori **stub** (un schelet de metodă). Stub-ul conține declarația metodei și o instrucțiune `return`:

```java
public static double distance
        (double x1, double y1, double x2, double y2) {
    return 0.0;  // stub
}
```

Instrucțiunea `return` ține doar locul codului adevărat și e necesară numai ca programul să se compileze. În acest stadiu, programul nu face nimic util, dar e bine să-l compilăm ca să găsim eventualele erori de sintaxă înainte să adăugăm mai mult cod.

De obicei e o idee bună să te gândești la testare *înainte* să dezvolți metode noi; asta te poate ajuta să-ți dai seama cum să le implementezi. Ca să testăm metoda, o putem apela din `main` folosind valorile de probă:

```java
double dist = distance(1.0, 2.0, 4.0, 6.0);
```

Cu aceste valori, distanța pe orizontală este 3.0, iar distanța pe verticală este 4.0. Deci rezultatul ar trebui să fie 5.0, ipotenuza unui triunghi 3-4-5. Când testezi o metodă, trebuie să știi răspunsul corect.

După ce am compilat stub-ul, putem începe să adăugăm cod, câte o linie pe rând. După fiecare schimbare mică, recompilăm și rulăm programul. Dacă apare o eroare, știm destul de bine unde să căutăm: în liniile pe care tocmai le-am adăugat.

Următorul pas este să aflăm diferențele, $x_2 - x_1$ și $y_2 - y_1$. Păstrăm aceste valori în variabile temporare numite `dx` și `dy`, ca să le putem verifica cu instrucțiuni de afișare înainte să mergem mai departe. Ar trebui să fie 3.0 și 4.0:

```java
public static double distance
        (double x1, double y1, double x2, double y2) {
    double dx = x2 - x1;
    double dy = y2 - y1;
    System.out.println("dx is " + dx);
    System.out.println("dy is " + dy);
    return 0.0;  // stub
}
```

Vom șterge instrucțiunile de afișare când metoda va fi gata. Un astfel de cod se numește **cod ajutător** (scaffolding, adică „schelă”), pentru că ajută la construirea programului, dar nu face parte din produsul final.

Următorul pas este să ridicăm la pătrat `dx` și `dy`. Am putea folosi metoda `Math.pow`, dar e mai simplu (și mai eficient) să înmulțim fiecare termen cu el însuși. Apoi adunăm pătratele și afișăm rezultatul de până acum:

```java
public static double distance
        (double x1, double y1, double x2, double y2) {
    double dx = x2 - x1;
    double dy = y2 - y1;
    double dsquared = dx * dx + dy * dy;
    System.out.println("dsquared is " + dsquared);
    return 0.0;  // stub
}
```

Din nou, ar trebui să compilezi și să rulezi programul în acest stadiu și să verifici valoarea intermediară, care ar trebui să fie 25.0. La final, putem folosi `Math.sqrt` ca să calculăm și să returnăm rezultatul:

```java
public static double distance
        (double x1, double y1, double x2, double y2) {
    double dx = x2 - x1;
    double dy = y2 - y1;
    double dsquared = dx * dx + dy * dy;
    double result = Math.sqrt(dsquared);
    return result;
}
```

Pe măsură ce capeți experiență în programare, s-ar putea să scrii și să depanezi mai mult de o linie odată. Dar dacă vezi că petreci mult timp depanând, încearcă să faci pași mai mici.

## 4.10 Vocabular {#410-vocabulary}

**void:** Un tip returnat special, care arată că metoda nu returnează o valoare.

**a invoca:** A face o metodă să se execute. Se mai spune și „a apela” o metodă.

**flux de execuție:** Ordinea în care Java execută metodele și instrucțiunile. Nu este neapărat de sus în jos în fișierul sursă.

**argument:** O valoare pe care o dai când apelezi o metodă. Această valoare trebuie să aibă tipul pe care îl așteaptă metoda.

**parametru:** O informație de care are nevoie o metodă înainte să poată rula. Parametrii sunt variabile: conțin valori și au tipuri.

**transmiterea parametrilor:** Procesul prin care valoarea unui argument este atribuită unei variabile parametru.

**variabilă locală:** O variabilă declarată în interiorul unei metode. Variabilele locale nu pot fi accesate din afara metodei lor.

**diagramă de stivă:** O reprezentare grafică a variabilelor care aparțin fiecărei metode. Apelurile de metode sunt „stivuite” de sus în jos, în ordinea fluxului de execuție.

**cadru:** Într-o diagramă de stivă, o reprezentare a variabilelor și a parametrilor unei metode, împreună cu valorile lor curente.

**domeniu de vizibilitate:** Zona dintr-un program în care o variabilă poate fi folosită.

**compunere:** Posibilitatea de a combina expresii și instrucțiuni simple în expresii și instrucțiuni compuse.

**tip returnat:** Tipul valorii pe care o returnează o metodă.

**valoare returnată:** Valoarea dată ca rezultat al invocării unei metode.

**variabilă temporară:** O variabilă cu viață scurtă, folosită adesea la depanare.

**dezvoltare incrementală:** Un mod de a crea programe scriind câteva linii pe rând, compilând și testând.

**stub:** O metodă provizorie care ține locul unei metode neterminate, ca să se poată compila clasa.

**cod ajutător (scaffolding):** Cod care este folosit în timpul dezvoltării programului, dar nu face parte din versiunea finală.

## 4.11 Exerciții {#411-exercises}

Codul pentru acest capitol se află în folderul *ch04* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

Dacă nu ai citit deja Anexa [18.4](tools.md#184-command-line-testing), acum ar fi un moment bun. Ea descrie un mod eficient de a testa programele care primesc date de la utilizator și afișează o anumită ieșire.

**Exercițiul 4.1**. *Scopul acestui exercițiu este să iei codul dintr-un exercițiu anterior și să-l reproiectezi ca o metodă care primește parametri. Pornește de la o soluție care funcționează pentru Exercițiul [2.2](variables-and-operators.md#212-exercises).*

1. *Scrie o metodă numită `printAmerican`, care primește ca parametri ziua, data, luna și anul și le afișează în format american.*

2. *Testează metoda invocând-o din `main` și dându-i argumente potrivite. Ieșirea ar trebui să arate cam așa (doar că data poate fi alta):*

   ```text
   Monday, July 22, 2019
   ```

3. *După ce ai depanat `printAmerican`, scrie o altă metodă, numită `printEuropean`, care afișează data în format european.*

**Exercițiul 4.2**. *Acest exercițiu recapitulează fluxul de execuție printr-un program cu mai multe metode. Citește codul următor și răspunde la întrebări:*

```java
public static void main(String[] args) {
    zippo("rattle", 13);
}
```

```java
public static void baffle(String blimp) {
    System.out.println(blimp);
    zippo("ping", -5);
}
```

```java
public static void zippo(String quince, int flag) {
    if (flag < 0) {
        System.out.println(quince + " zoop");
    } else {
        System.out.println("ik");
        baffle(quince);
        System.out.println("boo-wa-ha-ha");
    }
}
```

1. *Scrie numărul 1 lângă prima linie de cod din acest program care se va executa.*

2. *Scrie numărul 2 lângă a doua linie de cod și așa mai departe, până la finalul programului. Dacă o linie se execută de mai multe ori, s-ar putea să ajungă să aibă mai multe numere lângă ea.*

3. *Care este valoarea parametrului `blimp` când este invocată `baffle`?*

4. *Care este ieșirea acestui program?*

**Exercițiul 4.3**. *Răspunde la întrebările următoare fără să rulezi programul pe calculator.*

1. *Desenează o diagramă de stivă care arată starea programului prima dată când este invocată `ping`.*

2. *Ce afișează programul următor? Fii precis în privința locului în care apar spațiile și liniile noi.*

```java
public static void zoop() {
    baffle();
    System.out.print("You wugga ");
    baffle();
}
```

```java
public static void main(String[] args) {
    System.out.print("No, I ");
    zoop();
    System.out.print("I ");
    baffle();
}
```

```java
public static void baffle() {
    System.out.print("wug");
    ping();
}
```

```java
public static void ping() {
    System.out.println(".");
}
```

**Exercițiul 4.4**. *Dacă te întrebi dacă ceva este valid și ce se întâmplă dacă nu este, un mod bun de a afla este să întrebi compilatorul. Răspunde la întrebările următoare încercându-le.*

1. *Ce se întâmplă dacă invoci o metodă care returnează o valoare și nu faci nimic cu rezultatul, adică nu îl atribui unei variabile și nu îl folosești ca parte a unei expresii mai mari?*

2. *Ce se întâmplă dacă folosești o metodă void ca parte a unei expresii? De exemplu, încearcă `System.out.println("boo!") + 7;`.*

**Exercițiul 4.5**. *Desenează o diagramă de stivă care arată starea programului a* doua *oară când este invocată `zoop`. Care este ieșirea completă?*

```java
public static void zoop(String fred, int bob) {
    System.out.println(fred);
    if (bob == 5) {
        ping("not ");
    } else {
        System.out.println("!");
    }
}
```

```java
public static void main(String[] args) {
    int bizz = 5;
    int buzz = 2;
    zoop("just for", bizz);
    clink(2 * buzz);
}
```

```java
public static void clink(int fork) {
    System.out.print("It's ");
    zoop("breakfast ", fork);
}
```

```java
public static void ping(String strangStrung) {
    System.out.println("any " + strangStrung + "more ");
}
```

**Exercițiul 4.6**. *Multe calcule pot fi exprimate mai concis cu operația „multadd”, care primește trei operanzi și calculează `a * b + c`. Unele procesoare oferă chiar o implementare hardware a acestei operații pentru numerele în virgulă mobilă.*

1. *Creează un program nou numit* Multadd.java.

2. *Scrie o metodă numită `multadd`, care primește trei `doubles` ca parametri și returnează `a * b + c`.*

3. *Scrie o metodă `main` care testează `multadd`, invocând-o cu câțiva parametri simpli, precum `1.0, 2.0, 3.0`.*

4. *Tot în `main`, folosește `multadd` ca să calculezi valorile următoare:*

   $$
   \begin{aligned}
   & \sin \frac{\pi}{4} + \frac{\cos \frac{\pi}{4}}{2} & \\
   & \log 10 + \log 20 &
   \end{aligned}
   $$

5. *Scrie o metodă numită `expSum`, care primește ca parametru un double și folosește `multadd` ca să calculeze:*

   $$
   \begin{aligned}
   x e^{-x} + \sqrt{1 - e^{-x}}
   \end{aligned}
   $$

   Indiciu: *Metoda care îl ridică pe $e$ la o putere este `Math.exp`.*

*În ultima parte a acestui exercițiu, trebuie să scrii o metodă care invocă o altă metodă scrisă de tine. De fiecare dată când faci asta, e o idee bună să testezi cu atenție prima metodă înainte să lucrezi la a doua. Altfel, s-ar putea să ajungi să depanezi două metode în același timp, ceea ce poate fi dificil.*

*Unul dintre scopurile acestui exercițiu este să exersezi recunoașterea tiparelor (pattern-matching): capacitatea de a recunoaște o problemă anume ca un caz al unei categorii generale de probleme.*
