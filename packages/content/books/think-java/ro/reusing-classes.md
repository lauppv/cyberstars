# Reutilizarea claselor {#reusing-classes}

În Capitolul [15](arrays-of-arrays.md), am dezvoltat clase ca să implementăm Jocul vieții al lui Conway. Putem reutiliza clasele `Cell` și `GridCanvas` ca să implementăm alte simulări. Unul dintre cele mai interesante jocuri fără jucători este *Furnica lui Langton*, care modelează o „furnică” ce se plimbă pe o grilă. Furnica urmează doar două reguli simple:

1. Dacă furnica e pe o celulă albă, se întoarce la dreapta, face celula neagră și merge înainte.

2. Dacă furnica e pe o celulă neagră, se întoarce la stânga, face celula albă și merge înainte.

Pentru că regulile sunt simple, te-ai putea aștepta ca furnica să facă ceva simplu, cum ar fi să deseneze un pătrat sau să repete un model simplu. Dar, pornind de la o grilă cu toate celulele albe, furnica face peste 10.000 de pași după un model aparent întâmplător, înainte să intre într-o buclă care se repetă la fiecare 104 pași. Poți citi mai multe despre ea la <https://en.wikipedia.org/wiki/Langton's_ant>.

În acest capitol, prezentăm o implementare a Furnicii lui Langton și o folosim ca să arătăm tehnici mai avansate de programare orientată pe obiecte.

## 16.1 Furnica lui Langton {#161-langtons-ant}

Începem prin a defini o clasă `Langton` care are o grilă și informații despre furnică. Constructorul primește ca parametri dimensiunile grilei:

```java
public class Langton {
    private GridCanvas grid;
    private int xpos;
    private int ypos;
    private int head; // 0=North, 1=East, 2=South, 3=West

    public Langton(int rows, int cols) {
        grid = new GridCanvas(rows, cols, 10);
        xpos = rows / 2;
        ypos = cols / 2;
        head = 0;
    }
}
```

`grid` este un obiect `GridCanvas`, care reprezintă starea celulelor. `xpos` și `ypos` sunt coordonatele furnicii, iar `head` este „direcția” furnicii, adică încotro e întoarsă. `head` este un număr întreg cu patru valori posibile, unde `0` înseamnă că furnica e întoarsă spre „nord” (adică spre partea de sus a ecranului), `1` înseamnă „est” și așa mai departe.

Iată o metodă `update` care implementează regulile Furnicii lui Langton:

```java
public void update() {
    flipCell();
    moveAnt();
}
```

Metoda `flipCell` ia obiectul `Cell` de la poziția furnicii, află în ce parte să se întoarcă și schimbă starea celulei:

```java
private void flipCell() {
    Cell cell = grid.getCell(xpos, ypos);
    if (cell.isOff()) {
        head = (head + 1) % 4;    // turn right
        cell.turnOn();
    } else {
        head = (head + 3) % 4;    // turn left
        cell.turnOff();
    }
}
```

Folosim operatorul rest, `%`, ca `head` să o ia de la capăt: dacă `head` este 3 și ne întoarcem la dreapta, revine la 0; dacă `head` este 0 și ne întoarcem la stânga, revine la 3.

Observă că, pentru a ne întoarce la dreapta, adunăm 1 la `head`. Pentru a ne întoarce la stânga, am putea scădea 1, dar `-1 % 4` este `-1` în Java. Așa că adunăm 3 în schimb, pentru că o întoarcere la stânga este același lucru cu trei întoarceri la dreapta.

Metoda `moveAnt` mută furnica înainte cu un pătrat, folosind `head` ca să stabilească unde este înainte:

```java
private void moveAnt() {
    if (head == 0) {
        ypos -= 1;
    } else if (head == 1) {
        xpos += 1;
    } else if (head == 2) {
        ypos += 1;
    } else {
        xpos -= 1;
    }
}
```

Iată metoda `main` pe care o folosim ca să creăm și să afișăm obiectul `Langton`:

```java
public static void main(String[] args) {
    String title = "Langton's Ant";
    Langton game = new Langton(61, 61);
    JFrame frame = new JFrame(title);
    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    frame.setResizable(false);
    frame.add(game.grid);
    frame.pack();
    frame.setVisible(true);
    game.mainloop();
}
```

Cea mai mare parte din acest cod este la fel ca metoda `main` pe care am folosit-o ca să creăm și să rulăm `Conway`, în Secțiunea [15.6](arrays-of-arrays.md#156-starting-the-game). Creează și configurează un `JFrame` și rulează `mainloop`.

Și asta e tot! Dacă rulezi acest cod cu o grilă de 61 x 61 sau mai mare, vei vedea că furnica ajunge până la urmă să repete un model.

Pentru că am proiectat `Cell` și `GridCanvas` ca să poată fi reutilizate, nu a trebuit să le modificăm deloc. Totuși, acum avem două copii ale lui `main` și `mainloop`, una în `Conway` și una în `Langton`.

## 16.2 Refactorizarea {#162-refactoring}

Ori de câte ori vezi cod repetat, cum e `main`, ar trebui să te gândești cum să scapi de el. În Capitolul [14](extending-classes.md), am folosit moștenirea ca să eliminăm codul repetat. Vom face ceva asemănător cu `Conway` și `Langton`.

Mai întâi, definim o superclasă numită `Automaton`, în care vom pune codul pe care `Conway` și `Langton` îl au în comun:

```java
public class Automaton {
    private GridCanvas grid;

    public void run(String title, int rate) {
        JFrame frame = new JFrame(title);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setResizable(false);
        frame.add(this.grid);
        frame.pack();
        frame.setVisible(true);
        this.mainloop(rate);
    }
}
```

`Automaton` declară `grid` ca variabilă de instanță, deci fiecare `Automaton` „are un” `GridCanvas`. Oferă și metoda `run`, care conține codul ce creează și configurează `JFrame`-ul.

Metoda `run` primește doi parametri: titlul ferestrei, `title`, și rata de cadre, `rate`, adică numărul de pași de timp afișați pe secundă. Folosește `title` când creează `JFrame`-ul și îi dă `rate` lui `mainloop`:

```java
private void mainloop(int rate) {
    while (true) {

        // update the drawing
        this.update();
        grid.repaint();

        // delay the simulation
        try {
            Thread.sleep(1000 / rate);
        } catch (InterruptedException e) {
            // do nothing
        }
    }
}
```

`mainloop` conține codul pe care l-ai văzut prima dată în Secțiunea [15.7](arrays-of-arrays.md#157-the-simulation-loop). Rulează o buclă `while` la nesfârșit (sau până când se închide fereastra). La fiecare trecere prin buclă, rulează `update` ca să actualizeze `grid` și apoi `repaint` ca să redeseneze grila.

Apoi apelează `Thread.sleep` cu o pauză care depinde de `rate`. De exemplu, dacă `rate` este 2, ar trebui să desenăm două cadre pe secundă, deci pauza este de o jumătate de secundă, adică 500 de milisecunde.

Acest proces de reorganizare a codului existent, fără să-i schimbi comportamentul, se numește **refactorizare**. Aproape am terminat; mai trebuie doar să reproiectăm `Conway` și `Langton` ca să extindă `Automaton`.

## 16.3 Clase abstracte {#163-abstract-classes}

Dacă n-am avea de gând să implementăm alte jocuri fără jucători, am putea lăsa lucrurile așa cum sunt. Dar designul actual are câteva probleme:

- Atributul `grid` este `private`, deci nu poate fi accesat în `Conway` și `Langton`. L-am putea face `public`, dar atunci și alte clase (fără legătură cu ele) ar avea acces la el.

- Clasa `Automaton` nu are constructori și, chiar dacă ar avea, n-ar exista niciun motiv să creăm o instanță a acestei clase.

- Clasa `Automaton` nu oferă o implementare pentru `update`. Ca să funcționeze corect, subclasele trebuie să ofere una.

Java are trăsături ale limbajului care rezolvă aceste probleme:

- Putem face atributul `grid` `protected`, ceea ce înseamnă că poate fi accesat din subclase, dar nu și din alte clase.

- Putem face clasa `abstract`, ceea ce înseamnă că nu poate fi instanțiată. Dacă încerci să creezi un obiect dintr-o clasă abstractă, vei primi o eroare de compilare.

- Putem declara `update` ca metodă `abstract`, adică trebuie suprascrisă în subclase. Dacă subclasa nu suprascrie o metodă abstractă, vei primi o eroare de compilare.

Iată cum arată `Automaton` ca o clasă abstractă (folosind metodele `mainloop` și `run` din Secțiunea [16.2](#162-refactoring)):

```java
public abstract class Automaton {
    protected GridCanvas grid;

    public abstract void update();

    private void mainloop(int rate) {
        // this method invokes update
    }

    public void run(String title, int rate) {
        // this method invokes mainloop
    }
}
```

Observă că metoda `update` nu are corp. Declarația precizează numele, argumentele și tipul returnat. Dar nu oferă o implementare, pentru că este o metodă abstractă.

Observă și cuvântul `abstract` de pe prima linie, care declară că `Automaton` este o clasă abstractă. Ca să poată avea metode abstracte, o clasă trebuie declarată abstractă.

Orice clasă care extinde `Automaton` trebuie să ofere o implementare pentru `update`; declarația de aici îi permite compilatorului să verifice asta.

Iată cum arată `Conway` ca subclasă a lui `Automaton`:

```java
public class Conway extends Automaton {

    // same methods as before, except mainloop is removed

    public static void main(String[] args) {
        String title = "Conway's Game of Life";
        Conway game = new Conway();
        game.run(title, 2);
    }
}
```

`Conway` extinde `Automaton`, deci moștenește variabila de instanță `protected` `grid` și metodele `mainloop` și `run`. Dar, pentru că `Automaton` este abstractă, `Conway` trebuie să ofere `update` și un constructor (pe care îl are deja).

Clasele abstracte sunt, în esență, definiții de clasă „incomplete”, care precizează metode ce trebuie implementate de subclase. Dar ele oferă și atribute și metode care se moștenesc, eliminând astfel codul repetat.

## 16.4 Diagrama UML {#164-uml-diagram}

La începutul capitolului, aveam trei clase: `Cell`, `GridCanvas` și `Conway`. Apoi am dezvoltat `Langton`, care avea aproape aceleași metode `main` și `mainloop` ca `Conway`. Așa că am refactorizat codul și am creat `Automaton`. Figura [16.1](#uml2) rezumă designul final.

![Diagramă de clase UML cu relațiile de moștenire: Automaton ca clasă părinte abstractă, Conway și Langton ca subclase concrete, GridCanvas care extinde Canvas, și relațiile de compunere care arată cum conțin unele clase alte obiecte](pictures/uml2.png "Diagrama de clase UML a aplicațiilor Conway și Langton.")

Diagrama arată trei exemple de moștenire: `Conway` este un `Automaton`, `Langton` este un `Automaton`, iar `GridCanvas` este un `Canvas`. Arată și două exemple de compunere: `Automaton` are un `GridCanvas`, iar `GridCanvas` are un array 2D de obiecte `Cell`.

Diagrama mai arată că `Automaton` folosește `JFrame`, `GridCanvas` folosește `Graphics`, iar `Cell` folosește `Graphics` și `Color`.

`Automaton` este scris cu italice ca să arate că este o clasă abstractă. Se întâmplă ca și `Graphics` să fie o clasă abstractă.

Conway și Langton sunt **clase concrete**, pentru că oferă o implementare pentru toate metodele lor. Mai exact, implementează metoda `update`, care a fost declarată `abstract` în `Automaton`.

Una dintre provocările programării orientate pe obiecte este să ții evidența unui număr mare de clase și a relațiilor dintre ele. Diagramele de clase UML te pot ajuta.

## 16.5 Vocabular {#165-vocabulary}

**a refactoriza:** A restructura sau a reorganiza cod sursă existent fără să-i schimbi comportamentul.

**clasă abstractă:** O clasă declarată `abstract`; nu poate fi instanțiată și poate (sau nu) să conțină metode abstracte.

**clasă concretă:** O clasă care *nu* este declarată `abstract`; fiecare dintre metodele ei trebuie să aibă o implementare.

## 16.6 Exerciții {#166-exercises}

Codul pentru acest capitol se află în folderul *ch16* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 16.1**. *Ultima secțiune a acestui capitol a prezentat `Automaton` ca o clasă abstractă și a rescris `Conway` ca subclasă a lui `Automaton`. Acum e rândul tău: rescrie `Langton` ca subclasă a lui `Automaton`, scoțând codul de care nu mai e nevoie.*

**Exercițiul 16.2**. *Din punct de vedere matematic, Jocul vieții și Furnica lui Langton sunt* automate celulare. *„Celular” înseamnă că are celule, iar „automat” înseamnă că rulează singur. Vezi <https://en.wikipedia.org/wiki/Cellular_automaton> pentru mai multe detalii.*

*Implementează un alt automat celular, la alegerea ta. S-ar putea să trebuiască să modifici `Cell` și/sau `GridCanvas`, pe lângă extinderea lui `Automaton`. De exemplu, Brian's Brain (<https://en.wikipedia.org/wiki/Brian's_Brain>) are nevoie de trei stări: „aprinsă”, „pe cale să se stingă” și „stinsă”.*
