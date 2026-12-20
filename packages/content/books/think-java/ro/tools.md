# Unelte {#tools}

Pașii pentru compilarea, rularea și depanarea codului Java depind de mediul tău de dezvoltare și de sistemul de operare. Am evitat să punem aceste detalii în textul principal, pentru că pot să-ți distragă atenția.

În schimb, îți oferim această anexă, cu o scurtă introducere în DrJava (un **mediu de dezvoltare integrat** (IDE) util pentru începători) și în alte unelte de dezvoltare, printre care Checkstyle, pentru calitatea codului, și JUnit, pentru testare.

## 18.1 Instalarea DrJava {#181-installing-drjava}

Cel mai simplu mod de a începe să programezi în Java este să folosești un site care compilează și rulează cod Java în browser. Printre exemple sunt <https://repl.it/>, <https://coddy.tech/playground/java>, <https://jdoodle.com/> și altele.

Dacă nu poți instala programe pe calculatorul tău (cum se întâmplă des în școlile publice și în internet cafe-uri), poți folosi aceste medii de dezvoltare online pentru aproape tot ce e în această carte.

Dar dacă vrei să compilezi și să rulezi programe Java pe propriul calculator, vei avea nevoie de următoarele:

- **Java Development Kit** (JDK), care include compilatorul, **Java Virtual Machine** (JVM), care interpretează bytecode-ul compilat, și alte unelte, precum Javadoc.

- Un **editor de text**, precum Atom, Notepad++ sau Sublime Text, și/sau un IDE, precum DrJava, Eclipse, jGrasp sau NetBeans.

JDK-ul pe care îl recomandăm este OpenJDK, o implementare open source a lui Java SE (Standard Edition). IDE-ul pe care îl recomandăm este DrJava, un mediu de dezvoltare open source scris în Java (vezi Figura [18.1](#drjava-hello)).

Ca să instalezi OpenJDK, intră pe <https://adoptopenjdk.net>. Descarcă și rulează programul de instalare pentru sistemul tău de operare.

Ca să instalezi DrJava, intră pe <http://drjava.org/> și descarcă fișierul **JAR**. Îți recomandăm să-l salvezi în folderul `Desktop` sau în alt loc la îndemână. Ca să rulezi DrJava, dă pur și simplu dublu clic pe fișierul JAR. Pentru mai multe detalii, citește documentația DrJava (<http://drjava.org/docs/quickstart/>).

![Captură de ecran cu IDE-ul DrJava, în care programul Hello World este editat în panoul principal al editorului, cu colorarea sintaxei Java](pictures/drjava-hello.png "DrJava, cu programul Hello World deschis pentru editare.")

Când rulezi DrJava prima dată, îți recomandăm să schimbi trei setări din meniul Edit $>$ Preferences, la Miscellaneous: setează Indent Level la 4, bifează căsuța Automatically Close Block Comments și debifează căsuța Keep Emacs-style Backup Files.

## 18.2 Panoul Interactions din DrJava {#182-drjava-interactions}

Una dintre cele mai utile trăsături ale DrJava este panoul „Interactions”, din partea de jos a ferestrei. Îți dă posibilitatea să încerci repede bucăți de cod, fără să scrii o definiție de clasă și fără să salvezi/compilezi/rulezi programul. Figura [18.2](#drjava-logic) arată un exemplu.

![Captură de ecran cu IDE-ul DrJava, cu panoul Interactions în partea de jos, unde sunt testate interactiv declarații de variabile și expresii logice](pictures/drjava-logic.png "Panoul Interactions din DrJava.")

Există un detaliu subtil de care trebuie să ții cont când folosești panoul Interactions. Dacă nu termini o expresie (sau o instrucțiune) cu punct și virgulă, DrJava îi afișează automat valoarea. Observă în Figura [18.2](#drjava-logic) că declarațiile de variabile se termină cu punct și virgulă, dar expresiile logice de pe liniile următoare nu. Această trăsătură te scutește să scrii `System.out.println` de fiecare dată.

Partea bună la această trăsătură este că nu trebuie să creezi o clasă nouă, să declari o metodă `main`, să scrii expresii oarecare în instrucțiuni `System.out.println`, să salvezi fișierul sursă și să faci dinainte tot codul să se compileze. În plus, poți apăsa săgețile sus/jos de pe tastatură ca să repeți comenzile anterioare și să experimentezi cu mici diferențe de la una la alta.

## 18.3 Interfața în linie de comandă {#183-command-line-interface}

Una dintre cele mai puternice și utile abilități pe care le poți învăța este cum să folosești **interfața în linie de comandă**, numită și „terminal”. Linia de comandă este o interfață directă cu sistemul de operare. Îți permite să rulezi programe, să gestionezi fișiere și foldere și să urmărești resursele sistemului. Multe unelte avansate, atât pentru dezvoltarea de software, cât și pentru folosirea obișnuită a calculatorului, sunt disponibile doar în linia de comandă.

Online găsești multe tutoriale bune ca să înveți linia de comandă a sistemului tău de operare; caută pur și simplu pe internet „command line tutorial”. Pe sistemele Unix, precum Linux și macOS, poți începe cu doar patru comenzi: schimbarea folderului de lucru (`cd`), afișarea conținutului unui folder (`ls`), compilarea programelor Java (`javac`) și rularea programelor Java (`java`).

Figura [18.3](#terminal) arată un exemplu în care fișierul sursă *Hello.java* este stocat în folderul *Desktop*. După ce trecem în acel loc și afișăm fișierele, folosim comanda `javac` ca să compilăm *Hello.java*. Rulând din nou `ls`, vedem că compilatorul a generat un fișier nou, *Hello.class*, care conține bytecode-ul. Rulăm programul cu comanda `java`, care afișează ieșirea pe linia următoare.

![Interfață terminal/linie de comandă care arată cum se compilează Hello.java cu javac și cum se rulează cu java, tot drumul de la codul sursă la execuție](pictures/terminal.png "Compilarea și rularea lui Hello.java din linia de comandă.")

Observă că comanda `javac` cere un *nume de fișier* (sau mai multe fișiere sursă separate prin spații), în timp ce comanda `java` cere un singur *nume de clasă*. Dacă folosești DrJava, el rulează aceste comenzi pentru tine, în spate, și afișează ieșirea în panoul Interactions.

Dacă îți faci timp să înveți acest mod eficient și elegant de a lucra cu sistemul de operare, vei fi mai productiv. Cei care nu folosesc linia de comandă nu știu ce pierd.

## 18.4 Testarea din linia de comandă {#184-command-line-testing}

Așa cum am descris în Secțiunea [1.9](computer-programming.md#19-debugging-programs), e mai eficient să programezi și să depanezi codul puțin câte puțin decât să încerci să scrii totul deodată. Iar după ce ai terminat de programat un algoritm, e important să testezi că funcționează corect pe intrări variate.

De-a lungul cărții, arătăm tehnici de testare a programelor. Majoritatea testelor, dacă nu toate, se bazează pe o idee simplă: face programul ce ne așteptăm să facă? La programele simple, nu e greu să le rulezi de câteva ori și să vezi ce se întâmplă. Dar la un moment dat te vei sătura să tastezi aceleași cazuri de test iar și iar.

Putem automatiza, cu ajutorul liniei de comandă, procesul de introducere a datelor și de comparare a *ieșirii așteptate* cu *ieșirea reală*. Ideea de bază este să stocăm cazurile de test în fișiere text simple și să-l păcălim pe Java să creadă că vin de la tastatură. Iată instrucțiunile, pas cu pas:

1. Asigură-te că poți compila și rula exemplul *Convert.java* din folderul *ch03* din *ThinkJavaCode2*. (Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul.)

2. În același folder cu *Convert.java*, creează un fișier text simplu numit *test.in* („in” vine de la „input”, intrare). Scrie linia următoare și salvează fișierul:

   ```text
   193.04
   ```

3. Creează un al doilea fișier text simplu, numit *test.exp* („exp” vine de la „expected”, așteptat). Scrie linia următoare și salvează fișierul:

   ```text
   193.04 cm = 6 ft, 4 in
   ```

4. Deschide un terminal și treci în folderul cu aceste fișiere. Rulează comanda următoare ca să testezi programul:

   ```text
   java Convert < test.in > test.out
   ```

În linia de comandă, `<` și `>` sunt **operatori de redirecționare**. Primul redirecționează conținutul lui *test.in* către `System.in`, ca și cum ar fi fost introdus de la tastatură. Al doilea redirecționează conținutul lui `System.out` într-un fișier nou, *test.out*, cam ca o captură de ecran. Cu alte cuvinte, fișierul *test.out* conține ieșirea programului tău.

Apropo, e perfect în regulă să-ți compilezi programele în DrJava (sau în alt mediu) și să le rulezi din linia de comandă. Dacă știi ambele tehnici, poți folosi unealta potrivită pentru fiecare treabă.

![Captură de ecran cu unealta de comparare a fișierelor meld, care pune unul lângă altul fișierul cu ieșirea așteptată și cel cu ieșirea reală și evidențiază diferențele dintre ele](pictures/meld.png "Folosirea lui meld ca să compari ieșirea așteptată cu ieșirea reală.")

Acum mai trebuie doar să comparăm conținutul lui `test.out` cu `test.exp`. Dacă fișierele sunt la fel, atunci programul a afișat ce ne așteptam să afișeze. Dacă nu, atunci am găsit un bug și putem folosi ieșirea ca să începem depanarea programului. Din fericire, există un mod simplu de a compara fișiere în linia de comandă:

```text
diff test.exp test.out
```

Utilitarul `diff` rezumă diferențele dintre două fișiere. Dacă nu există diferențe, nu afișează nimic, și asta e exact ce vrem în cazul nostru. Dacă ieșirea așteptată diferă de ieșirea reală, trebuie să continuăm depanarea. De obicei, programul e de vină, iar `diff` ne dă câteva indicii despre ce nu merge. Dar există și șansa ca programul să fie corect și ieșirea așteptată să fie greșită.

Interpretarea rezultatelor lui `diff` poate fi derutantă, dar, din fericire, multe unelte grafice pot arăta diferențele dintre două fișiere. De exemplu, pe Windows poți instala `WinMerge`, pe macOS poți folosi `opendiff` (care vine cu Xcode), iar pe Linux există `meld`, prezentat în Figura [18.4](#meld).

Indiferent ce unealtă folosești, scopul e același. Depanează-ți programul până când ieșirea reală este *identică* cu ieșirea așteptată.

## 18.5 Rularea Checkstyle {#185-running-checkstyle}

Checkstyle este o unealtă în linie de comandă cu care poți afla dacă codul tău sursă respectă un set de reguli de stil. Verifică și greșeli frecvente de programare, cum ar fi problemele de proiectare a claselor și a metodelor.

Poți descărca ultima versiune, ca fișier JAR, de pe <https://checkstyle.sourceforge.io/>. Ca să rulezi Checkstyle, mută (sau copiază) fișierul JAR în același folder cu programul tău. Deschide un terminal în acel loc și rulează comanda următoare:

```text
java -jar checkstyle-*-all.jar -c /google_checks.xml *.java
```

Caracterele sunt **wildcard-uri**, care se potrivesc cu orice versiune de Checkstyle ai și cu orice fișiere sursă Java există acolo. Ieșirea arată fișierul și numărul liniei pentru fiecare problemă. Acest exemplu se referă la o metodă care începe pe linia 93, coloana 5 din *Hello.java*:

```text
Hello.java:93:5: Missing a Javadoc comment
```

Fișierul `/google_checks.xml` se află în fișierul JAR și conține majoritatea regulilor de stil ale Google. Poți folosi în schimb `/sun_checks.xml` sau îți poți da propriul fișier de configurare. Pentru mai multe informații, vezi site-ul Checkstyle.

Dacă treci des codul sursă prin Checkstyle, probabil că, în timp, îți vei forma obiceiuri bune de stil. Dar verificatoarele automate de stil au limitele lor. Mai exact, nu pot evalua *calitatea* comentariilor tale, *sensul* numelor de variabile sau *structura* algoritmilor.

Comentariile bune îi ajută pe programatorii cu experiență să găsească mai ușor erorile din codul tău. Numele bune de variabile arată intenția programului și cum sunt organizate datele. Iar programele bune sunt proiectate să fie eficiente și să se poată demonstra că sunt corecte.

## 18.6 Urmărirea execuției cu un debugger {#186-tracing-with-a-debugger}

Un mod foarte bun de a vedea fluxul execuției, inclusiv cum funcționează parametrii și argumentele, este să folosești un **debugger** (depanator). Majoritatea debuggerelor îți permit să faci următoarele:

- Să pui un **breakpoint** (punct de oprire), o linie la care vrei ca programul să se oprească.

- Să treci prin cod linie cu linie și să urmărești ce face.

- Să verifici valorile variabilelor și să vezi când și cum se schimbă.

De exemplu, deschide orice program în DrJava și mută cursorul pe prima linie din `main`. Apasă Ctrl+B ca să pui sau să scoți un breakpoint pe linia curentă; acum linia ar trebui să fie evidențiată cu roșu. Apasă Ctrl+Shift+D ca să pornești „Debug Mode”; în partea de jos a ferestrei ar trebui să apară un panou nou. Aceste comenzi sunt disponibile și în meniul Debugger, în caz că uiți scurtăturile de la tastatură.

Când rulezi programul, execuția se oprește la primul breakpoint. Panoul de depanare afișează **stiva de apeluri**, cu metoda curentă în vârful stivei, așa cum se vede în Figura [18.5](#debugger). S-ar putea să te surprindă câte metode au fost apelate înainte de metoda `main`!

![Captură de ecran cu interfața debuggerului din DrJava, care arată stiva de apeluri, breakpoint-urile și butoanele de depanare, cu execuția oprită pe o anumită linie de cod](pictures/debugger.png "Debuggerul din DrJava. Execuția este acum oprită pe prima linie din printTwice. Există un breakpoint pe prima linie din main.")

În dreapta sunt câteva butoane cu care poți trece prin cod în ritmul tău. Poți și să dai clic pe Automatic Trace, ca să vezi cum DrJava îți rulează codul linie cu linie.

Folosirea unui debugger e ca și cum calculatorul ți-ar citi codul cu voce tare ca să-l corecteze. Când programul e oprit, poți examina (sau chiar schimba) valoarea oricărei variabile folosind panoul Interactions.

Urmărirea execuției îți permite să urmezi fluxul execuției și să vezi cum trec datele de la o metodă la alta. Poate te aștepți ca un cod să facă un lucru, dar apoi debuggerul îți arată că face altceva. În acel moment, îți dai seama ce ar putea fi greșit în cod.

Poți modifica codul în timp ce îl depanezi, dar nu îți recomandăm asta. Dacă adaugi sau ștergi mai multe linii de cod cât timp programul e oprit, rezultatele pot fi derutante.

Vezi <http://drjava.org/docs/user/ch09.html> pentru mai multe informații despre folosirea debuggerului din DrJava.

## 18.7 Testarea cu JUnit {#187-testing-with-junit}

Când încep să scrie metode, începătorii le testează de obicei apelându-le din `main` și verificând rezultatele de mână. De exemplu, ca să testăm `fibonacci` din Secțiunea [8.4](recursive-methods.md#84-the-leap-of-faith), am putea scrie așa:

```java
public static void main(String[] args) {
    if (fibonacci(1) != 1) {
        System.err.println("fibonacci(1) is incorrect");
    }
    if (fibonacci(2) != 1) {
        System.err.println("fibonacci(2) is incorrect");
    }
    if (fibonacci(3) != 2) {
        System.err.println("fibonacci(3) is incorrect");
    }
}
```

Acest cod de test se explică singur, dar e mai lung decât ar fi nevoie și nu scalează prea bine. În plus, mesajele de eroare dau puține informații. Pentru cazurile în care știm răspunsul corect, putem face mai bine scriind **teste unitare**.

JUnit (<https://junit.org/>) este o unealtă de testare des folosită pentru programele Java. Ca s-o folosești, trebuie să creezi o clasă de test care conține metode de test.

De exemplu, să presupunem că metoda `fibonacci` aparține unei clase numite `Series`. Iată o clasă de test JUnit[^1] și o metodă de test corespunzătoare:

```java
import junit.framework.TestCase;

public class SeriesTest extends TestCase {

    public void testFibonacci() {
        assertEquals(1, Series.fibonacci(1));
        assertEquals(1, Series.fibonacci(2));
        assertEquals(2, Series.fibonacci(3));
    }
}
```

Acest exemplu folosește cuvântul cheie `extends`, care arată că noua clasă, `SeriesTest`, se bazează pe o clasă existentă, `TestCase`. Clasa `TestCase` este importată din pachetul `junit.framework`.

Numele din acest exemplu respectă convenția: dacă numele clasei tale este `Something`, numele clasei de test ar trebui să fie `SomethingTest`. Iar dacă în `Something` există o metodă numită `someMethod`, în `SomethingTest` ar trebui să existe o metodă numită `testSomeMethod`.

Multe medii de dezvoltare pot genera automat clase de test și metode de test. În DrJava, poți alege New JUnit Test Case din meniul File ca să generezi o clasă de test goală.

`assertEquals` este oferită de clasa `TestCase`. Primește două argumente și verifică dacă sunt egale. Dacă da, nu face nimic; altfel, afișează un mesaj de eroare detaliat. Primul argument este *valoarea așteptată*, pe care o considerăm corectă, iar al doilea argument este *valoarea reală*, pe care vrem s-o verificăm. Dacă nu sunt egale, testul pică.

Folosirea lui `assertEquals` e mai concisă decât să scrii propriile instrucțiuni `if` și mesaje `System.err`. JUnit oferă și alte metode assert, precum `assertNull`, `assertSame` și `assertTrue`, cu care poți construi teste variate.

Ca să rulezi JUnit direct din DrJava, dă clic pe butonul Test din bara de unelte. Dacă toate metodele de test trec, vei vedea o bară verde în colțul din dreapta jos. Altfel, DrJava te duce direct la prima aserțiune care a picat.

## 18.8 Vocabular {#188-vocabulary}

**IDE:** Un „integrated development environment” (mediu de dezvoltare integrat), care include unelte pentru editarea, compilarea și depanarea programelor.

**JDK:** „Java Development Kit”, care conține compilatorul, Javadoc și alte unelte.

**JVM:** „Java Virtual Machine” (mașina virtuală Java), care interpretează bytecode-ul compilat.

**editor de text:** Un program care editează fișiere text simple, formatul folosit de majoritatea limbajelor de programare.

**JAR:** O „Java Archive” (arhivă Java), care este în esență un fișier ZIP ce conține clase și alte resurse.

**interfață în linie de comandă:** Un mod de a lucra cu calculatorul dând comenzi sub forma unor linii de text succesive.

**operator de redirecționare:** O trăsătură a liniei de comandă care înlocuiește `System.in` și/sau `System.out` cu un fișier text simplu.

**wildcard:** O trăsătură a liniei de comandă care îți permite să precizezi un model de nume de fișiere folosind caracterul.

**debugger:** O unealtă care îți permite să rulezi câte o instrucțiune pe rând și să vezi conținutul variabilelor.

**breakpoint:** O linie de cod la care debuggerul va opri un program care rulează.

**stiva de apeluri:** Istoricul apelurilor de metode și locul de unde continuă execuția după ce se întoarce fiecare metodă.

**test unitar:** Cod care pune la încercare o singură metodă a unui program, testând corectitudinea și/sau eficiența ei.

[^1]: Acest cod se bazează pe JUnit 3, care a fost înlocuit de versiuni mai noi, dar este versiunea implicită suportată de DrJava.
