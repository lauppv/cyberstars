# Programarea calculatoarelor {#computer-programming}

Scopul acestei cărți este să te învețe să gândești ca un informatician. Felul acesta de a gândi combină câteva dintre cele mai bune trăsături ale matematicii, ingineriei și științelor naturii. Ca matematicienii, informaticienii folosesc limbaje formale ca să exprime idei, mai precis calcule. Ca inginerii, ei proiectează lucruri, asamblează componente în sisteme și cântăresc avantajele și dezavantajele diferitelor variante. Și ca oamenii de știință, observă comportamentul sistemelor complexe, formulează ipoteze și își testează predicțiile.

O abilitate importantă pentru un informatician este **rezolvarea problemelor**. Ea presupune să poți formula probleme, să te gândești creativ la soluții și să exprimi soluțiile clar și precis. Se pare că procesul de a învăța să programezi calculatoare este o ocazie excelentă de a-ți dezvolta abilitatea de a rezolva probleme. Pe de o parte, vei învăța să scrii programe Java, o abilitate utilă în sine. Dar pe de altă parte, vei folosi programarea ca mijloc pentru un scop. Pe măsură ce înaintăm, scopul acesta va deveni mai clar.

## 1.1 Ce este un calculator? {#11-what-is-a-computer}

Când aud cuvântul *calculator*, oamenii se gândesc adesea la un calculator de birou sau la un laptop. Nu e de mirare că, dacă cauți „computer” pe Google Images (<https://images.google.com/>), îți apar rânduri întregi cu astfel de aparate. Totuși, într-un sens mai larg, un calculator poate fi orice fel de dispozitiv care stochează și prelucrează date.

Dictionary.com definește calculatorul ca fiind „un dispozitiv electronic programabil, făcut să primească date, să execute cu mare viteză operații matematice și logice prestabilite și să afișeze rezultatele acestor operații. Mainframe-urile, calculatoarele de birou și laptopurile, tabletele și smartphone-urile sunt câteva dintre tipurile de calculatoare.”

Fiecare tip de calculator are designul lui unic, dar pe dinăuntru toate au același tip de **hardware**. Cele mai importante două componente hardware sunt **procesoarele** (sau CPU-urile), care fac calcule simple, și **memoria** (sau RAM-ul), care stochează temporar informații. În Figura [1.1](#cpu) vezi cum arată aceste componente.

![Fotografie a unui cip de procesor, cu componentele circuitului integrat](pictures/cpu.jpg)

![Fotografie a unui modul de memorie, cu cipurile RAM și placa de circuit](pictures/ram.jpg "Exemplu de procesor și de memorie.")

De obicei, utilizatorii văd și folosesc ecrane tactile, tastaturi și monitoare, dar procesoarele și memoria sunt cele care fac de fapt calculele. În zilele noastre este destul de obișnuit, chiar și pentru un smartphone, să aibă cel puțin opt procesoare și patru gigabytes (patru miliarde de celule) de memorie.

## 1.2 Ce este programarea? {#12-what-is-programming}

Un **program** este o secvență de instrucțiuni care spune cum să faci un calcul pe hardware-ul unui calculator. Calculul poate fi ceva matematic, cum ar fi rezolvarea unui sistem de ecuații sau găsirea rădăcinilor unui polinom. Poate fi și un calcul simbolic, cum ar fi căutarea și înlocuirea unui text într-un document sau (destul de ciudat) compilarea unui program.

Detaliile arată diferit de la un limbaj la altul, dar câteva instrucțiuni de bază apar în aproape orice limbaj:

**intrare:** Ia date de la tastatură, dintr-un fișier, de la un senzor sau de la alt dispozitiv.

**ieșire:** Afișează date pe ecran sau trimite date într-un fișier sau către alt dispozitiv.

**matematică:** Face operații matematice de bază, cum ar fi adunarea și împărțirea.

**decizie:** Verifică anumite condiții și execută codul potrivit.

**repetiție:** Face o acțiune în mod repetat, de obicei cu mici variații.

Crezi sau nu, cam asta e tot. Fiecare program pe care l-ai folosit vreodată, oricât de complicat, este făcut din instrucțiuni mici care arată cam ca acestea. Așa că te poți gândi la **programare** ca la procesul de a împărți o sarcină mare și complexă în subsarcini din ce în ce mai mici. Procesul continuă până când subsarcinile sunt destul de simple încât să poată fi făcute de circuitele electronice ale hardware-ului.

## 1.3 Programul Hello World {#13-the-hello-world-program}

Prin tradiție, primul program pe care îl scrii când înveți un limbaj de programare nou se numește programul „Hello World”. Tot ce face este să afișeze pe ecran cuvintele `Hello, World!`. În Java, arată așa:

```java
public class Hello {

    public static void main(String[] args) {
        // generate some simple output
        System.out.println("Hello, World!");
    }
}
```

Când rulează programul, el afișează următoarele:

```text
Hello, World!
```

Observă că ieșirea nu include ghilimelele.

Programele Java sunt făcute din definiții de *clase* și de *metode*, iar metodele sunt făcute din *instrucțiuni*. O **instrucțiune** este o linie de cod care face o acțiune de bază. În programul Hello World, linia aceasta este o **instrucțiune de afișare**, care îi afișează utilizatorului un mesaj:

```java
System.out.println("Hello, World!");
```

`System.out.println` afișează rezultate pe ecran; numele `println` vine de la „print line” („tipărește linia”). În mod derutant, în engleză *print* poate însemna atât „afișează pe ecran”, cât și „trimite la imprimantă”. În cartea aceasta, vom încerca să spunem „afișează” când ne referim la ieșirea pe ecran. Ca majoritatea instrucțiunilor, instrucțiunea de afișare se termină cu punct și virgulă (`;`).

Java este „case-sensitive”, adică literele mari și literele mici nu sunt același lucru. În programul Hello World, `System` trebuie să înceapă cu literă mare; `system` și `SYSTEM` nu vor merge.

O **metodă** este o secvență de instrucțiuni care are un nume. Programul acesta definește o metodă numită `main`:

```java
public static void main(String[] args)
```

Numele și forma lui `main` sunt speciale: când programul rulează, pornește de la prima instrucțiune din `main` și se oprește când termină ultima instrucțiune. Mai târziu, vei vedea programe care definesc mai mult de o metodă.

Programul acesta definește o clasă numită `Hello`. Deocamdată, o **clasă** este o colecție de metode; vom avea mai multe de spus despre asta mai târziu. Poți da unei clase orice nume vrei, dar prin convenție numele începe cu literă mare. Numele clasei trebuie să fie același cu numele fișierului în care se află, așa că această clasă trebuie să stea într-un fișier numit *Hello.java*.

Java folosește acolade (`{` și `}`) ca să grupeze lucrurile. În *Hello.java*, acoladele din exterior cuprind definiția clasei, iar cele din interior cuprind definiția metodei.

Linia care începe cu două bare oblice (`//`) este un **comentariu**, adică un mic text în engleză care explică codul. Când Java vede `//`, ignoră tot ce urmează, până la sfârșitul liniei. Comentariile nu au niciun efect asupra execuției programului, dar le fac mai ușor altor programatori (și ție, în viitor) să înțeleagă ce ai vrut să faci.

## 1.4 Compilarea programelor Java {#14-compiling-java-programs}

Limbajul de programare pe care îl vei învăța în cartea aceasta este Java, un **limbaj de nivel înalt**. Alte limbaje de nivel înalt de care poate ai auzit sunt Python, C și C++, PHP, Ruby și JavaScript.

Înainte să poată rula, programele scrise în limbaje de nivel înalt trebuie traduse într-un **limbaj de nivel scăzut**, numit și „limbaj mașină”. Traducerea durează puțin, ceea ce e un mic dezavantaj al limbajelor de nivel înalt. Dar limbajele de nivel înalt au două avantaje mari:

- Este *mult* mai ușor să programezi într-un limbaj de nivel înalt. Programele se scriu mai repede, sunt mai scurte și mai ușor de citit și au mai multe șanse să fie corecte.

- Limbajele de nivel înalt sunt **portabile**, adică pot rula pe diferite tipuri de calculatoare cu puține modificări sau fără niciuna. Programele de nivel scăzut pot rula pe un singur tip de calculator.

Există două tipuri de programe care traduc limbajele de nivel înalt în limbaje de nivel scăzut: interpretoarele și compilatoarele. Un **interpretor** citește un program de nivel înalt și îl execută, adică face ce spune programul. Prelucrează programul puțin câte puțin, alternând între citirea liniilor și efectuarea calculelor. Figura [1.2](#interpreter) arată cum este construit un interpretor.

![Diagramă care arată, pas cu pas, cum sunt executate limbajele interpretate](pictures/interpreter.svg "Cum sunt executate limbajele interpretate.")

În schimb, un **compilator** citește tot programul și îl traduce complet înainte ca programul să înceapă să ruleze. Programul de nivel înalt se numește **cod sursă**. Programul tradus se numește **cod obiect** sau **executabil**. Odată ce un program este compilat, îl poți executa de câte ori vrei, fără să mai traduci codul sursă. De aceea, programele compilate rulează adesea mai repede decât cele interpretate.

Reține că, fiind un limbaj de nivel scăzut, codul obiect nu este portabil. De exemplu, nu poți rula pe un telefon Android un executabil compilat pentru un laptop cu Windows. Ca să rulezi un program pe diferite tipuri de mașini, trebuie să-l compilezi de mai multe ori. Poate fi greu să scrii cod sursă care să se compileze și să ruleze corect pe diferite tipuri de mașini.

Ca să rezolve această problemă, Java este *și* compilat, *și* interpretat. În loc să traducă codul sursă direct într-un executabil, compilatorul Java generează cod pentru o **mașină virtuală**. Această mașină „imaginară” are funcționalitățile comune calculatoarelor de birou, laptopurilor, tabletelor, telefoanelor etc. Limbajul ei, numit **bytecode** Java, seamănă cu codul obiect și se interpretează ușor și repede.

Prin urmare, poți compila un program Java pe o mașină, poți muta bytecode-ul pe altă mașină și îl poți rula pe acea mașină. Figura [1.3](#compiler) arată pașii procesului de dezvoltare. Compilatorul Java este un program numit `javac`. El traduce fișierele .*java* în fișiere .*class*, care păstrează bytecode-ul rezultat. Interpretorul Java este un alt program, numit `java`, care vine de la „Java Virtual Machine” (JVM, mașina virtuală Java).

![Diagramă a procesului de dezvoltare Java, de la compilarea codului sursă la execuția bytecode-ului](pictures/compiler.svg "Procesul de compilare și de rulare a unui program Java.")

Programatorul scrie codul sursă în fișierul *Hello.java* și folosește `javac` ca să-l compileze. Dacă nu sunt erori, compilatorul salvează bytecode-ul în fișierul *Hello.class*. Ca să ruleze programul, programatorul folosește `java` ca să interpreteze bytecode-ul. Rezultatul programului este apoi afișat pe ecran.

Deși poate părea complicat, în majoritatea mediilor de dezvoltare acești pași sunt automatizați pentru tine. De obicei, trebuie doar să apeși un buton sau să scrii o singură comandă ca să-ți compilezi și să-ți interpretezi programul. Pe de altă parte, e important să știi ce pași au loc în spate, ca să-ți poți da seama ce s-a întâmplat dacă ceva merge prost.

## 1.5 Afișarea a două mesaje {#15-displaying-two-messages}

Poți pune în metoda `main` câte instrucțiuni vrei. De exemplu, ca să afișezi mai mult de o linie:

```java
public class Hello2 {

    public static void main(String[] args) {
        // generate some simple output
        System.out.println("Hello, World!");  // first line
        System.out.println("How are you?");   // another line
    }
}
```

Așa cum arată și exemplul acesta, poți pune comentarii la sfârșitul unei linii, dar și pe linii separate, doar ale lor.

Frazele care apar între ghilimele se numesc **stringuri**, pentru că conțin o secvență de caractere înșirate una după alta în memorie (în engleză, *strung together*). Caracterele pot fi litere, cifre, semne de punctuație, simboluri, spații, taburi etc.

`System.out.println` adaugă la final un caracter special, numit **linie nouă** (newline), care trece la începutul liniei următoare. Dacă nu vrei o linie nouă la sfârșit, poți folosi `print` în loc de `println`:

```java
public class Goodbye {

    public static void main(String[] args) {
        System.out.print("Goodbye, ");
        System.out.println("cruel world");
    }
}
```

În exemplul acesta, prima instrucțiune nu adaugă o linie nouă, așa că ieșirea apare pe o singură linie:

```text
Goodbye, cruel world
```

Observă că la sfârșitul primului string este un spațiu, care apare în ieșire chiar înaintea cuvântului `cruel`.

## 1.6 Formatarea codului sursă {#16-formatting-source-code}

În codul sursă Java, unele spații sunt obligatorii. De exemplu, ai nevoie de cel puțin un spațiu între cuvinte, așa că programul acesta nu este valid:

```java
publicclassGoodbye{

    publicstaticvoidmain(String[] args) {
        System.out.print("Goodbye, ");
        System.out.println("cruel world");
    }
}
```

Dar majoritatea celorlalte spații sunt opționale. De exemplu, programul acesta *este* valid:

```java
public class Goodbye {
public static void main(String[] args) {
System.out.print("Goodbye, ");
System.out.println("cruel world");
}
}
```

Și trecerile la linie nouă sunt opționale. Așa că am putea scrie pur și simplu asta:

```java
public class Goodbye { public static void main(String[] args)
{ System.out.print("Goodbye, "); System.out.println
("cruel world");}}
```

Tot merge, dar programul devine din ce în ce mai greu de citit. Liniile noi și spațiile sunt importante ca să-ți organizezi vizual programul, pentru că așa e mai ușor să-l înțelegi și să găsești erorile când apar.

Multe editoare formatează automat codul sursă, cu indentare și treceri la linie nouă consecvente. De exemplu, în DrJava (vezi Anexa [18.1](tools.md#181-installing-drjava)) poți să-ți indentezi codul selectând tot textul (Ctrl+A) și apăsând tasta Tab.

Organizațiile care dezvoltă mult software au de obicei reguli stricte despre cum trebuie formatat codul sursă. De exemplu, Google își publică standardele de scriere a codului Java pentru proiectele open source: <https://google.github.io/styleguide/javaguide.html>.

Probabil că acum nu vei înțelege aceste reguli, pentru că se referă la elemente ale limbajului pe care nu le-ai văzut încă. Dar s-ar putea să vrei să te întorci la ele din când în când, pe măsură ce citești cartea.

## 1.7 Folosirea secvențelor escape {#17-using-escape-sequences}

Poți afișa mai multe linii cu o singură linie de cod. Trebuie doar să-i spui lui Java unde să treacă la linie nouă:

```java
public class Hello3 {

    public static void main(String[] args) {
        System.out.print("Hello!\nHow are you doing?\n");
    }
}
```

Ieșirea are două linii, fiecare terminată cu un caracter de linie nouă:

```text
Hello!
How are you doing?
```

Fiecare `\n` este o **secvență escape**, adică două caractere din codul sursă care reprezintă un singur caracter. (Backslash-ul îți permite să „ieși” (în engleză, *escape*) din string ca să scrii caractere speciale.) Observă că nu există niciun spațiu între `\n` și `How`. Dacă adaugi un spațiu acolo, va apărea un spațiu la începutul celei de-a doua linii.

*Secvențe escape uzuale*

| `\n` | linie nouă |
| :---: | :---: |
| `\t` | tab |
| `\"` | ghilimele duble |
| `\\` | backslash |

Java are în total opt secvențe escape, iar cele mai folosite patru sunt în Tabelul [1.1](#17-using-escape-sequences). De exemplu, ca să scrii ghilimele în interiorul stringurilor, trebuie să le „scapi” cu un backslash:

```java
System.out.println("She said \"Hello!\" to me.");
```

Rezultatul este următorul:

```text
She said "Hello!" to me.
```

## 1.8 Ce este informatica? {#18-what-is-computer-science}

Cartea aceasta lasă deoparte intenționat câteva detalii despre limbajul Java (cum ar fi celelalte secvențe escape), pentru că scopul nostru principal este să te învățăm să gândești ca un informatician. Să poți înțelege calculul este mult mai valoros decât să înveți doar cum să scrii cod.

Dacă vrei să afli mai multe despre Java în sine, Oracle întreține pe site-ul său un set oficial de tutoriale (<https://thinkjava.org/tutorial>). Tutorialul „Language Basics”, din secțiunea „Learning the Java Language”, e un loc bun de pornire.

Unul dintre cele mai interesante lucruri când scrii programe este să decizi cum să rezolvi o anumită problemă, mai ales când există mai multe soluții. De exemplu, există numeroase feluri de a sorta o listă de numere și fiecare are avantajele lui. Ca să stabilim care e cel mai bun într-o anumită situație, avem nevoie de tehnici prin care să descriem și să analizăm soluțiile în mod formal.

Un **algoritm** este o secvență de pași care spune cum să rezolvi o problemă. Unii algoritmi sunt mai rapizi decât alții, iar unii ocupă mai puțin spațiu în memoria calculatorului. **Informatica** este știința algoritmilor, inclusiv a descoperirii și a analizei lor. Pe măsură ce înveți să creezi algoritmi pentru probleme pe care nu le-ai mai rezolvat, vei învăța să gândești ca un informatician.

Să proiectezi algoritmi și să scrii cod e greu și e ușor să greșești. Din motive istorice, erorile de programare se numesc **bug-uri**, iar procesul de a le găsi și de a le corecta se numește **depanare**. Pe măsură ce înveți să-ți depanezi programele, îți vei dezvolta noi abilități de rezolvare a problemelor. Va trebui să gândești creativ când apar erori neașteptate.

Deși poate fi frustrantă, depanarea este o parte a informaticii bogată intelectual, provocatoare și interesantă. În unele privințe, depanarea seamănă cu munca de detectiv. Ai în față niște indicii și trebuie să deduci procesele și evenimentele care au dus la rezultatele pe care le vezi. Când te gândești cum să corectezi programele și cum să le îmbunătățești performanța, ajungi uneori chiar să descoperi algoritmi noi.

## 1.9 Depanarea programelor {#19-debugging-programs}

E o idee bună să citești cartea aceasta în fața unui calculator, ca să poți încerca exemplele pe măsură ce înaintezi. Multe dintre exemple le poți rula direct în panoul Interactions din DrJava (vezi Anexa [18.2](tools.md#182-drjava-interactions)). Dar dacă pui codul într-un fișier sursă, îți va fi mai ușor să încerci variante.

Ori de câte ori experimentezi cu un element nou, ar trebui să încerci să și greșești. De exemplu, în programul Hello World, ce se întâmplă dacă lași deoparte una dintre ghilimele? Dar dacă le lași deoparte pe amândouă? Dar dacă scrii greșit `println`? Experimentele de felul acesta te ajută să ții minte ce ai citit. Te ajută și la depanare, pentru că afli ce înseamnă mesajele de eroare. E mai bine să greșești acum și intenționat decât mai târziu și din întâmplare.

Depanarea e ca o știință experimentală: odată ce ai o idee despre ce merge prost, îți modifici programul și încerci din nou. Dacă ipoteza ta a fost corectă, poți prezice rezultatul modificării și faci un pas mai aproape de un program care merge. Dacă ipoteza ta a fost greșită, trebuie să vii cu una nouă.

Programarea și depanarea ar trebui să meargă mână în mână. Nu scrie pur și simplu o grămadă de cod ca apoi să depanezi prin încercări și erori până când merge totul. În schimb, pornește de la un program care face *ceva* și fă modificări mici, depanându-le pe parcurs, până când programul face ce vrei. Așa vei avea mereu un program care merge și îți va fi mai ușor să izolezi erorile.

Un exemplu excelent pentru acest principiu este sistemul de operare Linux, care are milioane de linii de cod. A pornit ca un program simplu, pe care Linus Torvalds îl folosea ca să exploreze cipul Intel 80386. După cum scrie Larry Greenfield în *The Linux Users' Guide*, „Unul dintre primele proiecte ale lui Linus a fost un program care alterna între afișarea lui AAAA și a lui BBBB. Mai târziu, acesta a evoluat în Linux.”

În sfârșit, programarea scoate uneori la suprafață emoții puternice. Dacă te chinui cu un bug dificil, s-ar putea să te simți furios, descurajat sau stânjenit. Amintește-ți că nu ești singur și că aproape fiecare programator a trecut prin experiențe asemănătoare. Nu ezita să apelezi la un prieten și să pui întrebări!

## 1.10 Vocabular {#110-vocabulary}

În toată cartea încercăm să definim fiecare termen prima dată când îl folosim. La sfârșitul fiecărui capitol punem termenii noi și definițiile lor, în ordinea în care au apărut. Dacă îți faci puțin timp să înveți acest vocabular, îți va fi mai ușor să citești capitolele următoare.

**rezolvarea problemelor:** Procesul de a formula o problemă, de a-i găsi o soluție și de a exprima soluția.

**hardware:** Componentele electronice și mecanice ale unui calculator, cum ar fi CPU-urile, RAM-ul și hard diskurile.

**procesor:** Un cip de calculator care execută instrucțiuni simple, cum ar fi operații aritmetice și logice de bază.

**memorie:** Circuite care stochează date cât timp calculatorul este pornit. A nu se confunda cu dispozitivele de stocare permanentă, cum ar fi hard diskurile și memoria flash.

**program:** O secvență de instrucțiuni care spune cum să faci anumite sarcini pe un calculator. Se mai numește și „software”.

**programare:** Aplicarea rezolvării problemelor la crearea de programe de calculator executabile.

**instrucțiune:** Parte a unui program care descrie un pas al unui algoritm.

**instrucțiune de afișare:** O instrucțiune care face să apară o ieșire pe ecran.

**metodă:** O secvență de instrucțiuni care are un nume.

**clasă:** Deocamdată, o colecție de metode înrudite. (Vei vedea mai târziu că e mult mai mult de atât.)

**comentariu:** Parte a unui program care conține informații despre program, dar nu are niciun efect când programul rulează.

**limbaj de nivel înalt:** Un limbaj de programare gândit să fie ușor de citit și de scris pentru oameni.

**limbaj de nivel scăzut:** Un limbaj de programare gândit să fie ușor de rulat pentru un calculator. Se mai numește și „limbaj mașină”.

**portabil:** Capacitatea unui program de a rula pe mai multe tipuri de calculatoare.

**a interpreta:** A rula un program scris într-un limbaj de nivel înalt traducându-l linie cu linie și executând imediat instrucțiunile corespunzătoare.

**a compila:** A traduce un program scris într-un limbaj de nivel înalt într-un limbaj de nivel scăzut, dintr-odată, ca pregătire pentru execuția lui ulterioară.

**cod sursă:** Un program scris într-un limbaj de nivel înalt, înainte de a fi compilat.

**cod obiect:** Ieșirea compilatorului, după ce a tradus programul.

**executabil:** Alt nume pentru codul obiect gata să ruleze pe un anumit hardware.

**mașină virtuală:** O imitație (emulare) a unei mașini reale. JVM-ul îi permite unui calculator să ruleze programe Java.

**bytecode:** Un tip special de cod obiect folosit pentru programele Java. Bytecode-ul seamănă cu codul obiect, dar este portabil, ca un limbaj de nivel înalt.

**string:** O secvență de caractere; principalul tip de date pentru text.

**linie nouă:** Un caracter special care marchează sfârșitul unei linii de text. Se mai numește și „line ending”, „end of line” (EOL) sau „line break”.

**secvență escape:** O secvență de cod care reprezintă un caracter special când este folosită în interiorul unui string.

**algoritm:** O procedură sau o formulă pentru rezolvarea unei probleme, cu sau fără calculator.

**informatică:** Abordarea științifică și practică a calculului și a aplicațiilor lui.

**bug:** O eroare într-un program.

**depanare:** Procesul de a găsi și de a elimina erorile.

## 1.11 Exerciții {#111-exercises}

La sfârșitul fiecărui capitol punem exerciții pe care le poți face cu ce ai învățat. Te încurajăm să încerci măcar fiecare problemă. Nu poți învăța să programezi doar citind despre programare; trebuie să exersezi.

Înainte să poți compila și rula programe Java, s-ar putea să trebuiască să descarci și să instalezi câteva unelte. Există multe variante bune, dar noi îți recomandăm DrJava, un „mediu de dezvoltare integrat” (IDE) potrivit pentru începători. Instrucțiunile ca să începi sunt în Anexa [18](tools.md).

Codul pentru acest capitol este în folderul *ch01* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) ca să afli cum descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 1.1**. *Informaticienii au obiceiul enervant de a folosi cuvinte obișnuite din engleză cu alt sens decât sensul lor obișnuit. De exemplu, în engleză, statements (afirmații) și comments (observații) sunt același lucru, dar în programe sunt lucruri diferite.*

1. *În jargonul informaticii, care este diferența dintre o* instrucțiune *și un* comentariu?

2. *Ce înseamnă să spui că un program este* portabil?

3. *Ce înseamnă cuvântul* compile *în engleza obișnuită?*

4. *Ce este un* executabil? *De ce este folosit cuvântul acesta ca substantiv?*

*Secțiunea de vocabular de la sfârșitul fiecărui capitol vrea să scoată în evidență cuvintele și expresiile care au un sens special în informatică. Când vezi cuvinte cunoscute, nu presupune că știi ce înseamnă!*

**Exercițiul 1.2**. *Înainte de orice altceva, află cum compilezi și rulezi un program Java. Unele medii de dezvoltare au programe de exemplu asemănătoare cu exemplul din Secțiunea [1.3](#13-the-hello-world-program).*

1. *Scrie programul Hello World; apoi compilează-l și rulează-l.*

2. *Adaugă o instrucțiune de afișare care să afișeze un al doilea mesaj după `Hello, World!`. Spune ceva spiritual, de exemplu `How are you?`. Compilează și rulează din nou programul.*

3. *Adaugă un comentariu în program (oriunde), recompilează-l și rulează-l din nou. Comentariul nou nu ar trebui să schimbe rezultatul.*

*Exercițiul acesta poate părea banal, dar e punctul de pornire pentru multe dintre programele cu care vom lucra. Ca să depanezi cu încredere, trebuie să ai încredere în mediul tău de programare.*

*În unele medii de dezvoltare e ușor să pierzi șirul și să nu mai știi ce program rulează. S-ar putea să te trezești că încerci să depanezi un program în timp ce, din greșeală, rulezi altul. Să adaugi (și să schimbi) instrucțiuni de afișare e un mod simplu de a te asigura că programul la care te uiți este programul pe care îl rulezi.*

**Exercițiul 1.3**. *E o idee bună să faci cât mai multe erori la care te poți gândi, ca să vezi ce mesaje de eroare dă compilatorul. Uneori compilatorul îți spune exact ce e greșit și tot ce ai de făcut e să repari. Dar uneori mesajele de eroare te induc în eroare. Cu timpul, vei căpăta un simț pentru momentele în care te poți încrede în compilator și pentru cele în care trebuie să-ți dai seama singur ce se întâmplă.*

*Pornind de la programul Hello World, încearcă pe rând fiecare dintre erorile de mai jos. După fiecare schimbare, compilează programul, citește mesajul de eroare (dacă există unul) și apoi repară eroarea.*

1. *Șterge una dintre acoladele de deschidere.*

2. *Șterge una dintre acoladele de închidere.*

3. *În loc de `main`, scrie `mian`.*

4. *Șterge cuvântul `static`.*

5. *Șterge cuvântul `public`.*

6. *Șterge cuvântul `System`.*

7. *Înlocuiește `println` cu `Println`.*

8. *Înlocuiește `println` cu `print`.*

9. *Șterge o paranteză.*

10. *Adaugă o paranteză în plus.*
