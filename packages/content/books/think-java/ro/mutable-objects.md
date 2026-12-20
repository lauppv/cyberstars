# Obiecte mutabile {#mutable-objects}

Cum ai învățat în capitolul anterior, un *obiect* este o colecție de date care oferă un set de metode. De exemplu, un `String` este o colecție de caractere care oferă metode precum `charAt` și `substring`.

Acest capitol explorează două tipuri noi de obiecte: `Point` și `Rectangle`. Vei vedea cum să scrii metode care primesc obiecte ca parametri și produc obiecte ca valori returnate. Te vei uita și la codul sursă al bibliotecii Java.

## 10.1 Obiecte Point {#101-point-objects}

În matematică, punctele 2D se scriu deseori între paranteze, cu o virgulă care separă coordonatele. De exemplu, $(0,0)$ arată originea, iar $(x,y)$ arată punctul aflat cu $x$ unități la dreapta și cu $y$ unități în sus față de origine.

Pachetul `java.awt` oferă o clasă numită `Point`, care reprezintă o poziție într-un plan cartezian. Ca să folosești clasa `Point`, trebuie să o imporți:

```java
import java.awt.Point;
```

Apoi, ca să creezi un punct nou, folosești operatorul `new`:

```java
Point blank;
blank = new Point(3, 4);
```

Prima linie declară că `blank` are tipul `Point`. A doua linie creează noul `Point` cu coordonatele $x=3$ și $y=4$. Rezultatul operatorului `new` este o *referință* la obiect. Figura [10.1](#reference) arată rezultatul.

![Diagramă de memorie care arată o variabilă numită blank cu o săgeată spre un obiect Point care conține atributele x=3 și y=4](pictures/reference.svg "Diagramă de memorie care arată o variabilă care se referă la un obiect Point.")

Ca de obicei, numele variabilei `blank` apare în afara casetei, iar valoarea ei apare înăuntrul casetei. În acest caz, valoarea este o referință, reprezentată printr-o săgeată. Săgeata arată spre obiectul `Point`, care conține două variabile, `x` și `y`.

Variabilele care aparțin unui obiect se numesc **atribute**. În unele documentații le vezi numite și „câmpuri”. Ca să accesezi un atribut al unui obiect, Java folosește **notația cu punct**. De exemplu:

```java
int x = blank.x;
```

Expresia `blank.x` înseamnă „mergi la obiectul la care se referă `blank` și ia valoarea atributului `x`.” În acest caz, atribuim acea valoare unei variabile locale numite `x`.

Nu există niciun conflict între variabila locală `x` și atributul `x`. Rostul notației cu punct este să arate fără ambiguitate *la care* variabilă te referi.

Poți folosi notația cu punct ca parte dintr-o expresie. De exemplu:

```java
System.out.println(blank.x + ", " + blank.y);
int sum = blank.x * blank.x + blank.y * blank.y;
```

Prima linie afișează `3, 4`. A doua linie calculează valoarea `25`.

## 10.2 Obiecte ca parametri {#102-objects-as-parameters}

Poți transmite obiecte ca parametri în modul obișnuit. De exemplu:

```java
public static void printPoint(Point p) {
    System.out.println("(" + p.x + ", " + p.y + ")");
}
```

Această metodă primește un punct ca argument și îi afișează atributele între paranteze. Dacă invoci `printPoint(blank)`, afișează `(3, 4)`.

Ca alt exemplu, putem rescrie metoda `distance` din Secțiunea [4.9](methods-and-testing.md#49-incremental-development) astfel încât să primească doi parametri `Point` în loc de patru `double`:

```java
public static double distance(Point p1, Point p2) {
    int dx = p2.x - p1.x;
    int dy = p2.y - p1.y;
    return Math.sqrt(dx * dx + dy * dy);
}
```

Transmiterea obiectelor ca parametri face codul sursă mai ușor de citit și mai puțin predispus la erori, pentru că valorile care țin unele de altele sunt grupate împreună.

De fapt, nu trebuie să scrii o metodă `distance`, pentru că obiectele `Point` au deja una. Ca să calculăm distanța dintre două puncte, invocăm `distance` pe unul dintre ele și îl transmitem pe celălalt ca argument:

```java
Point p1 = new Point(0, 0);
Point p2 = new Point(3, 4);
double dist = p1.distance(p2);  // dist is 5.0
```

Se pare că nu ai nevoie nici de metoda `printPoint`. Dacă invoci `System.out.println(blank)`, afișează tipul obiectului și valorile atributelor:

```text
java.awt.Point[x=3,y=4]
```

Obiectele `Point` oferă o metodă numită `toString`, care returnează o reprezentare a punctului ca string. Când apelezi `println` cu obiecte, aceasta apelează *automat* `toString` și afișează rezultatul.

## 10.3 Obiecte ca valori returnate {#103-objects-as-return-values}

Pachetul `java.awt` oferă și o clasă numită `Rectangle`. Ca să o folosești, trebuie să o imporți:

```java
import java.awt.Rectangle;
```

Obiectele `Rectangle` seamănă cu punctele, dar au patru atribute: `x`, `y`, `width` și `height`. Exemplul următor creează un obiect `Rectangle` și face ca variabila `box` să se refere la el:

```java
Rectangle box = new Rectangle(0, 0, 100, 200);
```

Figura [10.2](#rectangle) arată efectul acestei atribuiri.

![Diagramă de memorie care arată un obiect Rectangle cu atributele x=0, y=0, width=100 și height=200](pictures/rectangle.svg "Diagramă de memorie care arată un obiect Rectangle.")

Dacă rulezi `System.out.println(box)`, obții asta:

```text
java.awt.Rectangle[x=0,y=0,width=100,height=200]
```

Din nou, `println` folosește metoda `toString` oferită de `Rectangle`, care știe cum să reprezinte obiectele `Rectangle` ca stringuri.

Poți scrie și metode care returnează obiecte noi. De exemplu, `findCenter` primește un `Rectangle` ca argument și returnează un `Point` cu coordonatele centrului dreptunghiului:

```java
public static Point findCenter(Rectangle box) {
    int x = box.x + box.width / 2;
    int y = box.y + box.height / 2;
    return new Point(x, y);
}
```

Tipul returnat de această metodă este `Point`. Ultima linie creează un obiect `Point` nou și returnează o referință la el.

## 10.4 Dreptunghiurile sunt mutabile {#104-rectangles-are-mutable}

Poți schimba conținutul unui obiect făcând o atribuire unuia dintre atributele lui. De exemplu, ca să „muți” un dreptunghi fără să-i schimbi dimensiunea, poți modifica valorile `x` și `y`:

```java
Rectangle box = new Rectangle(0, 0, 100, 200);
box.x = box.x + 50;
box.y = box.y + 100;
```

Rezultatul este arătat în Figura [10.3](#rectangle2).

![Diagramă de memorie care arată același obiect Rectangle după ce atributele lui x și y au fost actualizate la x=50 și y=100](pictures/rectangle2.svg "Diagramă de memorie care arată atributele actualizate.")

Putem încapsula acest cod într-o metodă și îl putem generaliza ca să mute dreptunghiul cu orice distanță:

```java
public static void moveRect(Rectangle box, int dx, int dy) {
    box.x = box.x + dx;
    box.y = box.y + dy;
}
```

Variabilele `dx` și `dy` arată cât de mult să fie mutat dreptunghiul în fiecare direcție. Invocarea acestei metode are ca efect modificarea obiectului `Rectangle` transmis ca argument:

```java
Rectangle box = new Rectangle(0, 0, 100, 200);
moveRect(box, 50, 100);  // now at (50, 100, 100, 200)
```

Modificarea obiectelor prin transmiterea lor ca argumente către metode poate fi utilă. Dar poate și să îngreuneze depanarea, pentru că nu e mereu clar care invocări de metode își modifică argumentele.

Java oferă o serie de metode care lucrează cu obiecte `Point` și `Rectangle`. De exemplu, `translate` are același efect ca `moveRect`, dar în loc să transmiți dreptunghiul ca argument, folosești notația cu punct:

```java
box.translate(50, 100);
```

Această linie invocă metoda `translate` pe obiectul la care se referă `box`, iar asta modifică obiectul.

Această sintaxă, în care folosești notația cu punct ca să invoci o metodă pe un obiect, în loc să-l transmiți ca parametru, se potrivește mai bine cu stilul programării orientate pe obiecte.

## 10.5 Din nou despre aliasing {#105-aliasing-revisited}

Amintește-ți că atunci când atribui un obiect unei variabile, atribui o *referință* la obiect. Pot exista mai multe variabile care se referă la același obiect. De exemplu, codul acesta creează două variabile care se referă la același `Rectangle`:

```java
Rectangle box1 = new Rectangle(0, 0, 100, 200);
Rectangle box2 = box1;
```

Figura [10.4](#aliasing) arată rezultatul: `box1` și `box2` se referă la același obiect, deci orice schimbare care o afectează pe una dintre variabile o afectează și pe cealaltă.

![Diagramă de memorie care arată două variabile, box1 și box2, care arată amândouă spre același obiect Rectangle, ilustrând aliasingul](pictures/aliasing.svg "Diagramă de memorie care arată două variabile care se referă la același obiect Rectangle.")

De exemplu, codul următor folosește `grow` ca să facă `box1` mai mare cu 50 de unități în toate direcțiile. Scade `x` și `y` cu 50 și crește `height` și `width` cu 100:

```java
box1.grow(50, 50);                // grow box1 (alias)
```

Rezultatul este arătat în Figura [10.5](#aliasing2).

![Diagramă de memorie care arată același obiect Rectangle cu aliasuri după ce metoda grow i-a modificat atributele la x=-50, y=-50, width=200 și height=300](pictures/aliasing2.svg "Diagramă de memorie care arată efectul invocării lui grow.")

Acum, dacă afișăm `box1`, nu ne surprinde să vedem că s-a schimbat:

```java
java.awt.Rectangle[x=-50,y=-50,width=200,height=300]
```

Iar dacă afișăm `box2`, n-ar trebui să ne surprindă să vedem că s-a schimbat și el, pentru că se referă la același obiect:

```java
java.awt.Rectangle[x=-50,y=-50,width=200,height=300]
```

Această situație se numește „aliasing”, pentru că un singur obiect are mai multe nume, sau aliasuri, care se referă la el.

Cum îți dai seama din acest exemplu simplu, codul care implică aliasing poate deveni repede derutant și poate fi greu de depanat.

## 10.6 Codul sursă al bibliotecii Java {#106-java-library-source}

Până acum am folosit mai multe clase din biblioteca Java, printre care `System`, `String`, `Scanner`, `Math` și `Random`. Aceste clase sunt scrise în Java, deci poți citi codul sursă ca să vezi cum funcționează.

Biblioteca Java conține mii de fișiere, multe dintre ele cu mii de linii de cod. Asta e mai mult decât ar putea citi și înțelege complet un singur om, dar nu te lăsa intimidat!

Pentru că este atât de mare, codul sursă al bibliotecii este stocat într-o arhivă ZIP numită *src.zip*. Dacă ai Java instalat pe calculator, ar trebui să ai deja acest fișier undeva:

- Pe Linux, probabil că e în: `/usr/lib/jvm/.../lib`\
  Dacă nu, s-ar putea să trebuiască să instalezi pachetul *openjdk-...-source*.

- Pe macOS, probabil că e în:\
  `/Library/Java/JavaVirtualMachines/.../Contents/Home/lib`

- Pe Windows, probabil că e în: `C:\Program Files\Java\...\lib`

Când deschizi (sau dezarhivezi) fișierul, vei vedea foldere care corespund pachetelor Java. De exemplu, deschide folderul *java*, apoi deschide folderul *awt*. (Dacă nu vezi la început un folder *java*, deschide folderul *java.desktop*.) Acum ar trebui să vezi *Point.java* și *Rectangle.java*, împreună cu celelalte clase din pachetul `java.awt`.

Deschide *Point.java* în editor și răsfoiește fișierul. Folosește trăsături ale limbajului pe care nu le-am discutat încă, așa că probabil nu vei înțelege fiecare linie. Dar, răsfoind biblioteca, îți poți face o idee despre cum arată codul sursă Java profesionist.

Observă cât de mult din *Point.java* este documentație (vezi Anexa [19](javadoc.md)). Fiecare metodă are comentarii și tag-uri precum `@param` și `@return`. Javadoc citește aceste comentarii și generează documentație în HTML. Poți vedea aceeași documentație online dacă faci o căutare pe web după „Java Point”.

Acum aruncă o privire la metodele `grow` și `translate` din clasa `Rectangle`. Au mai mult în ele decât te-ai fi așteptat.

## 10.7 Diagrame de clasă {#107-class-diagrams}

Ca să rezumăm ce ai învățat până acum, obiectele `Point` și `Rectangle` au atribute și metode. Atributele sunt *datele* unui obiect; metodele sunt *codul* unui obiect. Definiția *clasei* unui obiect stabilește ce atribute și metode are acesta.

**Unified Modeling Language** (UML) definește un mod grafic de a rezuma aceste informații. Figura [10.6](#point-rect) arată două exemple, **diagramele de clasă** UML pentru clasele `Point` și `Rectangle`.

![Diagrame de clasă UML care arată clasa Point cu atributele x:int, y:int și metoda distance(), și clasa Rectangle cu atributele x:int, y:int, width:int, height:int și metodele translate(), grow()](pictures/point-rect.svg "Diagrame de clasă UML pentru Point și Rectangle.")

Fiecare clasă este reprezentată de o casetă cu numele clasei, o listă de atribute și o listă de metode.

Ca să arate tipurile atributelor și ale parametrilor, UML folosește o sintaxă independentă de limbaj, precum `x: int`, în locul sintaxei Java, `int x`.

Semnul plus (`+`) marchează atributele și metodele `public`. Un semn minus (`-`) marchează atributele și metodele `private`, despre care vorbim în capitolul următor.

Atât `Point`, cât și `Rectangle` au și alte metode; le arătăm doar pe cele prezentate în acest capitol.

Spre deosebire de diagramele de memorie, care arată obiectele (și variabilele) la rulare, o diagramă de clasă arată codul sursă la compilare.

## 10.8 Din nou despre domeniul de vizibilitate {#108-scope-revisited}

În Secțiunea [4.5](methods-and-testing.md#45-stack-diagrams), am prezentat ideea că variabilele au un domeniu de vizibilitate. Domeniul de vizibilitate al unei variabile este partea dintr-un program în care variabila poate fi folosită.

Uită-te la primele câteva linii ale metodei `Rectangle.translate` din codul sursă al bibliotecii Java:

```java
public void translate(int dx, int dy) {
    int oldv = this.x;
    int newv = oldv + dx;
    if (dx < 0) {
    ...
```

Acest exemplu folosește trei feluri de variabile:

- Parametri (`dx` și `dy`)

- Variabile locale (`oldv` și `newv`)

- Atribute (`this.x`)

Parametrii și variabilele locale sunt create când o metodă este invocată și dispar când metoda se termină. Pot fi folosite oriunde în interiorul metodei, dar nu în alte metode și nici în alte clase.

Atributele sunt create când este creat un obiect și dispar când obiectul este distrus. Pot fi folosite în oricare dintre metodele obiectului, cu ajutorul cuvântului cheie `this`. Iar dacă sunt publice, pot fi folosite în alte clase prin referințe la obiect, `box1.x`.

Când compilatorul Java întâlnește numele unei variabile, îi caută declarația mergând înapoi. Compilatorul caută mai întâi variabile locale, apoi parametri, apoi atribute.

## 10.9 Garbage collection {#109-garbage-collection}

În secțiunea anterioară, am spus că atributele există cât timp există obiectul. Dar când încetează un obiect să existe? Iată un exemplu simplu:

```java
Point blank = new Point(3, 4);
blank = null;
```

Prima linie creează un obiect `Point` nou și face ca `blank` să se refere la el. A doua linie îl schimbă pe `blank` astfel încât, în loc să se refere la obiect, să nu se refere la nimic. Cum arată Figura [10.7](#reference3), după a doua atribuire nu mai există nicio referință la obiectul `Point`.

![Diagramă de memorie care arată o variabilă care înainte arăta spre un obiect Point, dar acum conține null, fără nicio săgeată spre vreun obiect](pictures/reference3.svg "Diagramă de memorie care arată efectul setării unei variabile la null.")

Dacă nu există nicio referință la un obiect, nu ai cum să-i accesezi atributele sau să invoci o metodă pe el. Din punctul de vedere al programului, a încetat să existe. Totuși, el e încă prezent în memoria calculatorului și ocupă spațiu.

În timp ce programul tău rulează, sistemul caută automat obiectele rămase fără referințe și le șterge; apoi spațiul poate fi refolosit pentru obiecte noi. Acest proces se numește **garbage collection**.

Nu trebuie să faci nimic ca să aibă loc garbage collection și, în general, nici nu trebuie să știi de el. Dar în aplicațiile de înaltă performanță, s-ar putea să observi din când în când o mică întârziere în timp ce Java recuperează spațiul ocupat de obiectele aruncate.

## 10.10 Mutabil sau imutabil {#1010-mutable-vs-immutable}

Obiectele `Point` și `Rectangle` sunt obiecte **mutabile**, pentru că atributele lor pot fi modificate. Le poți modifica atributele direct, ca în `box.x = 15`, sau poți invoca metode care le modifică atributele, ca `box.translate(15, 0)`.

În schimb, obiectele imutabile precum `String` și `Integer` nu pot fi modificate. Ele nu permit accesul direct la atributele lor și nici nu oferă metode care să le schimbe.

Obiectele imutabile au avantaje care ajută la îmbunătățirea fiabilității și a performanței programelor. Poți transmite stringuri (și alte obiecte imutabile) către metode fără să-ți faci griji că li se schimbă conținutul ca efect secundar al metodei. Asta face programele mai ușor de depanat și mai fiabile.

De asemenea, două stringuri care conțin aceleași caractere pot fi stocate în memorie o singură dată. Asta poate reduce cantitatea de memorie folosită de program și îl poate face mai rapid.

În exemplul următor, `s1` și `s2` sunt create diferit, dar se referă la stringuri echivalente; adică cele două stringuri conțin aceleași caractere:

```java
public class Surprise {
    public static void main(String[] args) {
        String s1 = "Hi, Mom!";
        String s2 = "Hi, " + "Mom!";
        if (s1 == s2) {                // true!
            System.out.println("s1 and s2 are the same");
        }
    }
}
```

Pentru că ambele stringuri sunt stabilite la compilare, compilatorul își poate da seama că sunt echivalente. Și pentru că stringurile sunt imutabile, nu e nevoie să facă două copii; compilatorul poate crea un singur `String` și poate face ca ambele variabile să se refere la el.

Ca urmare, testul `s1 == s2` se dovedește adevărat, ceea ce înseamnă că `s1` și `s2` se referă la același obiect. Cu alte cuvinte, nu sunt doar echivalente; sunt identice.

Deși obiectele imutabile au unele avantaje, obiectele mutabile au alte avantaje. Uneori e mai eficient să modifici un obiect existent decât să creezi unul nou. Iar unele calcule pot fi exprimate mai natural folosind modificarea obiectelor.

Niciunul dintre cele două moduri de proiectare nu este întotdeauna mai bun, de aceea le vei întâlni pe amândouă.

## 10.11 Obiecte StringBuilder {#1011-stringbuilder-objects}

Iată un exemplu în care obiectele mutabile sunt eficiente și, probabil, mai naturale: construirea unui string lung prin concatenarea multor bucăți mici.

Stringurile sunt deosebit de ineficiente pentru această operație. De exemplu, uită-te la programul următor, care citește 10 linii din `System.in` și le concatenează într-un singur `String`:

```java
String text = "";
for (int i = 0; i < 10; i++) {
    String line = in.nextLine();        // new string
    text = text + line + '\n';    // two more strings
}
System.out.print("You entered:\n" + text);
```

În interiorul buclei `for`, `in.nextLine()` returnează un string nou de fiecare dată când este invocată. Următoarea linie de cod concatenează `text` și `line`, ceea ce creează încă un string, apoi adaugă la final caracterul de linie nouă, ceea ce creează încă un string.

Ca urmare, această buclă creează 30 de obiecte `String`! La final, `text` se referă la cel mai recent `String`. Garbage collection le șterge pe celelalte, dar asta înseamnă mult gunoi pentru un program aparent simplu.

Biblioteca Java oferă clasa `StringBuilder` exact din acest motiv. Ea face parte din pachetul `java.lang`, deci nu trebuie să o imporți. Pentru că obiectele `StringBuilder` sunt mutabile, ele pot face concatenarea mai eficient.

Iată o versiune a programului care folosește `StringBuilder`:

```java
StringBuilder text = new StringBuilder();
for (int i = 0; i < 10; i++) {
    String line = in.nextLine();
    text.append(line);
    text.append('\n');
}
System.out.print("You entered:\n" + text);
```

Metoda `append` primește un `String` ca parametru și îl adaugă la sfârșitul obiectului `StringBuilder`. De fiecare dată când este invocată, modifică obiectul `StringBuilder`; nu creează niciun obiect nou.

Dacă e nevoie, poți returna conținutul obiectului `StringBuilder` ca string apelând metoda `toString`:

```java
String result = text.toString();
```

Clasa `StringBuilder` oferă și metode pentru inserarea și ștergerea eficientă a unor părți din stringuri. Programele care prelucrează cantități mari de text rulează mult mai repede dacă folosești `StringBuilder` în loc de `String`.

## 10.12 Vocabular {#1012-vocabulary}

**atribut:** Unul dintre elementele de date cu nume din care este format un obiect.

**notația cu punct:** Folosirea operatorului punct (`.`) ca să accesezi atributele sau metodele unui obiect.

**UML:** Unified Modeling Language, un mod standard de a desena diagrame pentru ingineria software.

**diagramă de clasă:** O ilustrație a atributelor și metodelor unei clase.

**garbage collection:** Procesul prin care se găsesc obiectele care nu au nicio referință și se recuperează spațiul de stocare pe care îl ocupă.

**mutabil:** Un obiect care poate fi modificat oricând. Punctele și dreptunghiurile sunt mutabile prin felul în care au fost proiectate.

## 10.13 Exerciții {#1013-exercises}

Codul pentru acest capitol se află în folderul *ch10* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

În acest moment știi destul cât să citești Anexa [20](graphics.md), care este despre grafică 2D simplă și animații. În următoarele capitole, ar trebui să faci un ocol ca să citești această anexă și să rezolvi exercițiile din ea.

**Exercițiul 10.1**. *Scopul acestui exercițiu este să te asiguri că înțelegi mecanismul prin care obiectele sunt transmise ca parametri.*

1. *Pentru programul următor, desenează o diagramă de stivă care arată variabilele locale și parametrii lui `main` și `riddle` chiar înainte ca `riddle` să returneze. Folosește săgeți ca să arăți la ce obiecte se referă fiecare variabilă.*

2. *Ce afișează programul?*

3. *Obiectul `blank` este mutabil sau imutabil? Cum îți dai seama?*

```java
public static int riddle(int x, Point p) {
    x = x + 7;
    return x + p.x + p.y;
}
```

```java
public static void main(String[] args) {
    int x = 5;
    Point blank = new Point(1, 2);

    System.out.println(riddle(x, blank));
    System.out.println(x);
    System.out.println(blank.x);
    System.out.println(blank.y);
}
```

**Exercițiul 10.2**. *Scopul acestui exercițiu este să te asiguri că înțelegi mecanismul prin care metodele returnează obiecte noi. Codul următor folosește `findCenter` și `distance`, așa cum au fost definite în acest capitol.*

1. *Desenează o diagramă de stivă care arată starea programului chiar înainte ca `findCenter` să returneze. Include toate variabilele și parametrii și arată obiectele la care se referă acele variabile.*

2. *Desenează o diagramă de stivă care arată starea programului chiar înainte ca `distance` să returneze. Arată toate variabilele, parametrii și obiectele.*

3. *Ce afișează acest program? (Îți poți da seama fără să-l rulezi?)*

```java
public static void main(String[] args) {
    Point blank = new Point(5, 8);

    Rectangle rect = new Rectangle(0, 2, 4, 4);
    Point center = findCenter(rect);

    double dist = distance(center, blank);
    System.out.println(dist);
}
```

**Exercițiul 10.3**. *Acest exercițiu este despre aliasing. Amintește-ți că aliasurile sunt două variabile care se referă la același obiect. Codul următor folosește `findCenter` și `printPoint`, așa cum au fost definite în acest capitol.*

1. *Desenează o diagramă care arată starea programului chiar înainte de sfârșitul lui `main`. Include toate variabilele locale și obiectele la care se referă.*

2. *Ce afișează programul?*

3. *La sfârșitul lui `main`, sunt `p1` și `p2` aliasuri? De ce da sau de ce nu?*

```java
public static void main(String[] args) {
    Rectangle box1 = new Rectangle(2, 4, 7, 9);
    Point p1 = findCenter(box1);
    printPoint(p1);

    box1.grow(1, 1);
    Point p2 = findCenter(box1);
    printPoint(p2);
}
```
