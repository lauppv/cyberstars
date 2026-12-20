# Array-uri de array-uri {#arrays-of-arrays}

Ultimele trei capitole ale acestei cărți folosesc grafică 2D ca să ilustreze concepte mai avansate de programare orientată pe obiecte. Dacă n-ai citit încă Anexa [20](graphics.md), poate vrei să o citești acum și să te familiarizezi cu clasele `Canvas`, `Color` și `Graphics` din pachetul `java.awt`. În acest capitol, folosim aceste clase ca să desenăm imagini și animații și ca să rulăm simulări grafice.

## 15.1 Jocul vieții al lui Conway {#151-conways-game-of-life}

Jocul vieții (Game of Life), sau pe scurt GoL, a fost creat de John Conway și făcut cunoscut în 1970 în rubrica lui Martin Gardner din *Scientific American*. Conway îl numește un „joc fără jucători”, pentru că nu e nevoie de jucători care să aleagă strategii sau să ia decizii. După ce stabilești condițiile inițiale, privești cum jocul se joacă singur. Se dovedește că asta e mai interesant decât pare; poți citi despre el la <https://en.wikipedia.org/wiki/Conway's_Game_of_Life>.

Tabla de joc este o grilă 2D de celule pătrate. Fiecare celulă este fie „vie”, fie „moartă”; culoarea celulei arată starea ei. Figura [15.1](#glider) arată un exemplu de configurație a grilei; cele cinci celule negre sunt vii.

![Grilă care arată un model Glider din Jocul vieții al lui Conway, cu cinci celule negre așezate într-o formație anume, care se va deplasa pe diagonală prin grilă](pictures/glider.png "Un „Glider” în Jocul vieții.")

Jocul avansează în pași de timp, în care fiecare celulă interacționează cu vecinii ei din cele opt celule alăturate. La fiecare pas de timp se aplică regulile următoare:

- O celulă vie cu mai puțin de doi vecini vii moare, ca și cum ar fi din cauza subpopulării.

- O celulă vie cu mai mult de trei vecini vii moare, ca și cum ar fi din cauza suprapopulării.

- O celulă moartă cu exact trei vecini vii devine o celulă vie, ca și cum ar fi prin reproducere.

Observă câteva consecințe ale acestor reguli. Dacă pornești cu o singură celulă vie, ea moare. Dacă toate celulele sunt moarte, nicio celulă nu prinde viață. Dar dacă ai patru celule așezate în pătrat, ele se țin în viață una pe alta, deci aceasta este o configurație „stabilă”.

O altă configurație inițială este arătată în Figura [15.2](#figure15-2). Dacă pornești cu trei celule pe orizontală, celula din mijloc trăiește, celulele din stânga și din dreapta mor, iar celulele de sus și de jos prind viață. Rezultatul după primul pas de timp este trei celule pe verticală.

La pasul de timp următor, celula din mijloc trăiește, celulele de sus și de jos mor, iar celulele din stânga și din dreapta prind viață. Rezultatul este trei celule pe orizontală, deci am ajuns înapoi de unde am pornit, iar ciclul se repetă la nesfârșit.

![Grilă care arată un model Blinker din Jocul vieții al lui Conway, cu trei celule negre pe orizontală care vor oscila între poziția orizontală și cea verticală](pictures/figure15-2.png "Un „Blinker” în Jocul vieții.")

Modelele de felul acesta se numesc „periodice”, pentru că se repetă după o perioadă de doi sau mai mulți pași de timp. Dar sunt considerate și stabile, pentru că numărul total de celule vii nu crește în timp.

Majoritatea configurațiilor de pornire simple fie dispar repede, fie ajung la o configurație stabilă. Dar există câteva condiții de pornire care arată o complexitate remarcabilă. Una dintre ele este R-pentomino (<https://www.conwaylife.com/wiki/R-pentomino>), care pornește cu doar cinci celule, rulează timp de 1.103 pași de timp și se termină într-o configurație stabilă cu 116 celule vii.

În secțiunile următoare, vom implementa Jocul vieții în Java. Mai întâi vom implementa celulele, apoi grila de celule și, la final, jocul propriu-zis.

## 15.2 Clasa Cell {#152-the-cell-class}

Când desenăm o celulă, va trebui să știm unde se află pe ecran și ce dimensiune are în pixeli. Ca să reprezentăm locul, folosim coordonatele `x` și `y` ale colțului din stânga sus. Iar ca să reprezentăm dimensiunea, folosim un număr întreg, `size`.

Ca să reprezentăm starea unei celule, folosim un număr întreg, `state`, care este `0` pentru celulele moarte și `1` pentru celulele vii. Am putea folosi în schimb un `boolean`, dar e o practică bună să proiectezi clasele astfel încât să poată fi reutilizate (de exemplu, pentru alte jocuri care au mai multe stări).

Iată o clasă `Cell` care declară aceste variabile de instanță:

```java
public class Cell {
    private final int x;
    private final int y;
    private final int size;
    private int state;
}
```

Observă că `x`, `y` și `size` sunt constante. Odată ce celula a fost creată, nu vrem să se miște sau să își schimbe dimensiunea. Dar `state` poate și trebuie să se schimbe, deci nu este o constantă.

Pasul următor este să scriem un constructor. Iată unul care primește ca parametri `x`, `y` și `size` și îi dă lui `state` o valoare implicită:

```java
public Cell(int x, int y, int size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.state = 0;
}
```

Metoda următoare desenează o celulă. La fel ca metoda `paint` din Anexa [20](graphics.md), primește ca parametru un context grafic:

```java
public static final Color[] COLORS = {Color.WHITE, Color.BLACK};

public void draw(Graphics g) {
    g.setColor(COLORS[state]);
    g.fillRect(x + 1, y + 1, size - 1, size - 1);
    g.setColor(Color.LIGHT_GRAY);
    g.drawRect(x, y, size, size);
}
```

Metoda `draw` folosește starea celulei ca să aleagă o culoare dintr-un array de obiecte `Color`. Apoi folosește `fillRect` ca să deseneze interiorul celulei și `drawRect` ca să deseneze o margine gri deschis.

Mai avem nevoie și de metode care să citească și să schimbe starea celulei. Am putea oferi pur și simplu `getState` și `setState`, dar codul va fi mai ușor de citit dacă oferim metode potrivite pentru Jocul vieții:

```java
public boolean isOff() {
    return state == 0;
}

public boolean isOn() {
    return state == 1;
}

public void turnOff() {
    state = 0;
}

public void turnOn() {
    state = 1;
}
```

## 15.3 Array-uri bidimensionale {#153-two-dimensional-arrays}

Ca să reprezentăm o grilă de celule, putem folosi un **array multidimensional**. Ca să creăm un array 2D, specificăm numărul de rânduri și de coloane:

```java
int rows = 4;
int cols = 3;
Cell[][] array = new Cell[rows][cols];
```

Rezultatul este un array cu patru rânduri și trei coloane. La început, elementele array-ului sunt `null`. Putem umple array-ul cu obiecte `Cell` astfel:

```java
for (int r = 0; r < rows; r++) {
    int y = r * size;
    for (int c = 0; c < cols; c++) {
        int x = c * size;
        array[r][c] = new Cell(x, y, size);
    }
}
```

Variabilele buclei `r` și `c` sunt indecșii de rând și de coloană ai celulelor. Variabilele `x` și `y` sunt, respectiv, coordonatele. De exemplu, dacă `size` este de 10 pixeli, celula de la indexul (1, 2) ar fi la coordonatele (10, 20) pe ecran.

În Java, un array 2D este de fapt un array de array-uri. Poți să te gândești la el ca la un array de rânduri, în care fiecare rând este un array. Figura [15.3](#2d-array) arată cum arată.

![Diagramă care arată cum este structurat un array 2D ca array de array-uri, cu rândurile și coloanele etichetate clar, ca să arate stocarea în ordinea pe rânduri](pictures/2d-array.svg "Stocarea rândurilor și a coloanelor într-un array 2D.")

Când scriem `array[r][c]`, Java folosește primul index ca să aleagă un rând și al doilea index ca să aleagă un element din acel rând. Acest mod de a reprezenta date 2D se numește **ordine pe rânduri** (row-major order).

## 15.4 Clasa GridCanvas {#154-the-gridcanvas-class}

Acum că avem o clasă `Cell` și un mod de a reprezenta un array 2D de celule, putem scrie o clasă care să reprezinte o grilă de celule. Încapsulăm codul din secțiunea anterioară și îl generalizăm ca să construim o grilă cu orice număr de rânduri și de coloane:

```java
public class GridCanvas extends Canvas {
    private Cell[][] array;

    public GridCanvas(int rows, int cols, int size) {
        array = new Cell[rows][cols];
        for (int r = 0; r < rows; r++) {
            int y = r * size;
            for (int c = 0; c < cols; c++) {
                int x = c * size;
                array[r][c] = new Cell(x, y, size);
            }
        }

        // set the canvas size
        setSize(cols * size, rows * size);
    }
}
```

Folosind vocabularul din capitolul anterior, `GridCanvas` „este un” `Canvas` care „are un” array 2D de celule. Extinzând clasa `Canvas` din `java.awt`, moștenim metode pentru desenarea graficelor pe ecran.

De fapt, codul este surprinzător de simplu: ca să desenăm grila, pur și simplu desenăm fiecare celulă. Folosim bucle `for` imbricate ca să parcurgem array-ul 2D:

```java
public void draw(Graphics g) {
    for (Cell[] row : array) {
        for (Cell cell : row) {
            cell.draw(g);
        }
    }
}
```

Bucla exterioară parcurge rândurile; bucla interioară parcurge celulele din fiecare rând. Metoda aceasta aproape că se poate citi în engleză: „Pentru fiecare `row` din `array` și pentru fiecare `cell` din `row`, desenează `cell` în contextul grafic.” Fiecare celulă conține coordonatele și dimensiunea ei, deci știe cum să se deseneze singură.

Clasele care extind `Canvas` trebuie să ofere o metodă numită `paint`, care „pictează” conținutul lui `Canvas`. Ea este invocată când `Canvas` este creat și oricând trebuie redesenat; de exemplu, când fereastra lui este mutată sau redimensionată.

Iată metoda `paint` pentru `GridCanvas`. Când sistemul care gestionează ferestrele apelează `paint`, `paint` apelează `draw`, care desenează celulele:

```java
public void paint(Graphics g) {
    draw(g);
}
```

## 15.5 Alte metode ale grilei {#155-other-grid-methods}

Pe lângă `draw` și `paint`, clasa `GridCanvas` oferă metode pentru lucrul cu grila însăși. `numRows` și `numCols` returnează numărul de rânduri și de coloane. Putem obține această informație din array-ul 2D, folosind `length`:

```java
public int numRows() {
    return array.length;
}

public int numCols() {
    return array[0].length;
}
```

Pentru că folosim ordinea pe rânduri, array-ul 2D este un array de rânduri. `numRows` returnează pur și simplu lungimea array-ului de rânduri. `numCols` returnează lungimea primului rând, care este numărul de coloane. Cum toate rândurile au aceeași lungime, trebuie să verificăm doar unul.

`GridCanvas` oferă și o metodă care returnează `Cell` de la o poziție dată și, ca să ne fie mai ușor la pornirea jocului, o metodă care aprinde `Cell` de la o poziție dată.

```java
public Cell getCell(int r, int c) {
    return array[r][c];
}

public void turnOn(int r, int c) {
    array[r][c].turnOn();
}
```

## 15.6 Pornirea jocului {#156-starting-the-game}

Acum suntem gata să implementăm jocul. Ca să încapsulăm regulile GoL, definim o clasă numită `Conway`. Clasa `Conway` „are un” `GridCanvas` care reprezintă starea jocului.

Constructorul acesta creează un `GridCanvas` cu 5 rânduri și 10 coloane, cu celule care au 20 de pixeli lățime și înălțime. Apoi stabilește condițiile inițiale:

```java
public class Conway {
    private GridCanvas grid;

    public Conway() {
        grid = new GridCanvas(5, 10, 20);
        grid.turnOn(2, 1);
        grid.turnOn(2, 2);
        grid.turnOn(2, 3);
        grid.turnOn(1, 7);
        grid.turnOn(2, 7);
        grid.turnOn(3, 7);
    }
}
```

Înainte să implementăm restul jocului, vom scrie o metodă `main` care creează un obiect `Conway` și îl afișează. Putem folosi această metodă ca să testăm `Cell` și `GridCanvas` și ca să dezvoltăm celelalte metode de care avem nevoie:

```java
public static void main(String[] args) {
    String title = "Conway's Game of Life";
    Conway game = new Conway();
    JFrame frame = new JFrame(title);
    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    frame.setResizable(false);
    frame.add(game.grid);
    frame.pack();
    frame.setVisible(true);
    game.mainloop();
}
```

După ce construiește obiectul `game`, `main` construiește un `JFrame`, care creează o fereastră pe ecran. `JFrame` este configurat să încheie programul când este închis. Redimensionarea ferestrei este dezactivată.

Apoi `main` adaugă `GridCanvas` în fereastră, redimensionează („împachetează”) fereastra ca să se potrivească cu canvasul și face fereastra vizibilă. Figura [15.4](#conway) arată rezultatul.

![Captură de ecran cu fereastra aplicației Jocul vieții al lui Conway, cu o grilă de celule, unele vii (negre) și unele moarte (albe), afișată într-o interfață grafică](pictures/conway.png "Captură de ecran a aplicației Conway la pornire.")

## 15.7 Bucla de simulare {#157-the-simulation-loop}

La sfârșitul lui `main`, apelăm `mainloop`, care folosește o buclă `while` ca să simuleze pașii de timp ai Jocului vieții. Iată o primă schiță a acestei metode:

```java
private void mainloop() {
    while (true) {
        this.update();
        grid.repaint();
        Thread.sleep(500);    // compiler error
    }
}
```

La fiecare pas de timp, actualizăm starea jocului și redesenăm `grid`. Vom prezenta metoda `update` în Secțiunea [15.10](#1510-updating-the-grid).

`repaint` vine din clasa `Canvas`. În mod implicit, ea apelează metoda `paint` pe care am scris-o noi, care apelează `draw`. Motivul pentru care o folosim aici este că `repaint` nu cere ca parametru un obiect `Graphics`.

`Thread.sleep(500)` face ca programul să „doarmă” 500 de milisecunde, adică o jumătate de secundă. Altfel, programul ar rula atât de repede încât n-am putea vedea animația.

Există o singură problemă: la compilarea acestui cod apare eroarea „unreported exception InterruptedException”. Acest mesaj înseamnă că trebuie să tratăm o excepție.

## 15.8 Tratarea excepțiilor {#158-exception-handling}

Până acum, singurele excepții pe care le-ai văzut sunt erori la rulare precum „array index out of bounds” (index în afara array-ului) și „null pointer”. Când apare una dintre aceste excepții, Java afișează un mesaj și încheie programul.

Dacă nu vrei ca programul să se încheie, poți trata excepțiile cu o instrucțiune `try`-`catch`. Sintaxa seamănă cu cea a unei instrucțiuni `if`-`else`, și logica la fel. Iată cum arată:

```java
try {
    Thread.sleep(500);
} catch (InterruptedException e) {
    // do nothing
}
```

Mai întâi, Java rulează codul din blocul try, care în acest exemplu apelează `Thread.sleep`. Dacă în timpul blocului try apare o `InterruptedException`, Java execută blocul catch. În acest exemplu, blocul catch conține un comentariu, deci nu face nimic.

Dacă în timpul blocului try apare o altă excepție, Java face ce ar face oricum, adică probabil afișează un mesaj și încheie programul. Dacă în timpul blocului try nu apare nicio excepție, blocul catch nu rulează și programul continuă.

În acest exemplu, efectul instrucțiunii `try`-`catch` este să ignore o excepție de „întrerupere”, dacă apare. Ca alternativă, am putea folosi blocul catch ca să afișăm un mesaj al nostru, să încheiem programul sau să tratăm excepția în orice alt mod potrivit. De exemplu, dacă datele introduse de utilizator provoacă o excepție, am putea prinde excepția și să-i cerem utilizatorului să încerce din nou mai târziu.

Despre tratarea excepțiilor mai sunt multe de învățat. Poți citi despre excepții în tutorialele Java (vezi <https://thinkjava.org/exceptions>).

## 15.9 Numărarea vecinilor {#159-counting-neighbors}

Acum că știi despre `try` și `catch`, le putem folosi ca să implementăm o metodă utilă în `GridCanvas`. O parte din logica GoL este numărarea vecinilor vii. Majoritatea celulelor au opt vecini, cum arată Figura [15.5](#grid).

Totuși, celulele de pe margini și din colțuri au mai puțini vecini. Dacă încercăm să numărăm toți vecinii posibili, vom ieși din limitele array-ului. Metoda următoare folosește o instrucțiune `try`-`catch` ca să trateze aceste cazuri speciale:

```java
public int test(int r, int c) {
    try {
        if (array[r][c].isOn()) {
            return 1;
        }
    } catch (ArrayIndexOutOfBoundsException e) {
        // cell doesn't exist
    }
    return 0;
}
```

![Diagramă de grilă care arată cum celulele din interior au opt vecini, în timp ce celulele de pe margini au cinci vecini, iar celulele din colțuri au doar trei vecini](pictures/grid.svg "Celulele din interiorul grilei au opt vecini. Celulele din colțuri și de pe margini au mai puțini vecini.")

Metoda `test` primește un index de rând, `r`, și un index de coloană, `c`. Ea încearcă să caute `Cell` de la acea poziție. Dacă ambii indecși sunt în limite, `Cell` există. În acest caz, `test` returnează `1` dacă `Cell` este aprinsă. Altfel, sare peste blocul catch și returnează `0`.

Dacă oricare dintre indecși este în afara limitelor, căutarea în array aruncă o excepție, dar blocul catch o ignoră. Apoi `test` își continuă execuția și returnează `0`. Deci celulele inexistente din jurul marginii sunt considerate stinse.

Acum putem folosi `test` ca să implementăm `countAlive`, care primește o poziție din grilă, `(r, c)`, și returnează numărul de vecini vii din jurul acelei poziții:

```java
private int countAlive(int r, int c) {
    int count = 0;
    count += grid.test(r - 1, c - 1);
    count += grid.test(r - 1, c);
    count += grid.test(r - 1, c + 1);
    count += grid.test(r, c - 1);
    count += grid.test(r, c + 1);
    count += grid.test(r + 1, c - 1);
    count += grid.test(r + 1, c);
    count += grid.test(r + 1, c + 1);
    return count;
}
```

Pentru că `test` tratează excepțiile „out of bounds” (în afara limitelor), `countAlive` merge pentru orice valori ale lui `r` și `c`.

## 15.10 Actualizarea grilei {#1510-updating-the-grid}

Acum suntem gata să scriem `update`, care este invocată la fiecare trecere prin bucla de simulare. Ea folosește regulile GoL ca să calculeze starea grilei după pasul de timp următor:

```java
public void update() {
    int[][] counts = countNeighbors();
    updateGrid(counts);
}
```

Regulile GoL spun că trebuie să actualizezi celulele „simultan”; adică trebuie să numeri vecinii tuturor celulelor înainte să poți actualiza vreuna dintre ele.

Facem asta parcurgând grila de două ori: mai întâi, `countNeighbors` numără vecinii vii ai fiecărei celule și pune rezultatele într-un array numit `counts`; apoi, `updateGrid` actualizează celulele. Iată `countNeighbors`:

```java
private int[][] countNeighbors() {
    int rows = grid.numRows();
    int cols = grid.numCols();

    int[][] counts = new int[rows][cols];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            counts[r][c] = countAlive(r, c);
        }
    }
    return counts;
}
```

`countNeighbors` parcurge celulele din grilă și folosește `countAlive` din secțiunea anterioară ca să numere vecinii. Valoarea returnată este un array 2D de numere întregi, de aceeași dimensiune ca `grid`. Figura [15.6](#figure15-6) ilustrează un exemplu.

![Grilă care arată rezultatul metodei countNeighbors, cu numere care arată câți vecini vii are fiecare celulă, ca exemplu pentru algoritmul de numărare a vecinilor din Jocul vieții al lui Conway](pictures/figure15-6.png "Rezultatul lui countNeighbors pentru grila din Secțiunea 15.6.")

Spre deosebire de metoda `draw` din `GridCanvas`, care folosește bucle `for` îmbunătățite, `countNeighbors` folosește bucle `for` obișnuite. Motivul este că, în acest exemplu, avem nevoie de indecșii `r` și `c` ca să stocăm numărul de vecini.

`updateGrid` folosește `getCell` ca să aleagă fiecare `Cell` din grilă și `updateCell` ca să facă actualizarea:

```java
private void updateGrid(int[][] counts) {
    int rows = grid.numRows();
    int cols = grid.numCols();

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            Cell cell = grid.getCell(r, c);
            updateCell(cell, counts[r][c]);
        }
    }
}
```

`updateCell` implementează regulile GoL: dacă celula este vie, moare dacă are mai puțin de doi sau mai mult de trei vecini; dacă celula este moartă, prinde viață dacă are exact trei:

```java
private static void updateCell(Cell cell, int count) {
    if (cell.isOn()) {
        if (count < 2 || count > 3) {
            cell.turnOff();
        }
    } else {
        if (count == 3) {
            cell.turnOn();
        }
    }
}
```

Observă că `updateGrid` și `updateCell` sunt amândouă `private`, pentru că sunt metode ajutătoare care nu sunt făcute să fie invocate din afara clasei. `updateCell` este și `static`, pentru că nu depinde de `grid`.

Acum implementarea noastră a Jocului vieții este completă. Noi credem că e destul de distractiv și sperăm că ești de acord. Dar, mai important, acest exemplu are rolul de a arăta folosirea array-urilor 2D și o proiectare orientată pe obiecte ceva mai consistentă decât în capitolele anterioare.

## 15.11 Vocabular {#1511-vocabulary}

**array multidimensional:** Un array cu mai mult de o dimensiune; un array 2D este un „array de array-uri”.

**ordine pe rânduri:** Stocarea datelor într-un array 2D, mai întâi pe rânduri și apoi pe coloane.

## 15.12 Exerciții {#1512-exercises}

Codul pentru acest capitol se află în folderul *ch15* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 15.1**. *În `GridCanvas`, scrie o metodă numită `countOn` care returnează numărul total de celule care sunt „aprinse”. Această metodă poate fi folosită, de exemplu, ca să urmărești cum se schimbă populația în Jocul vieții de-a lungul timpului.*

**Exercițiul 15.2**. *În versiunea noastră a Jocului vieții, grila are o dimensiune finită. Ca urmare, obiectele care se mișcă, precum Glider-ele, fie se lovesc de perete, fie ies din limite.*

*O variantă interesantă a Jocului vieții este o grilă „toroidală”, adică celulele „se înfășoară” pe margini. Modifică metoda `test` din `GridCanvas` astfel încât coordonatele `r` și `c` să treacă pe partea opusă a grilei dacă sunt prea mici sau prea mari.*

*Rulează codul tău cu un Glider (vezi Figura [15.1](#glider)) ca să vezi dacă merge. Poți inițializa Glider-ul modificând constructorul din clasa `Conway` sau citindu-l dintr-un fișier (vezi exercițiul următor).*

**Exercițiul 15.3**. *Site-ul LifeWiki (<https://conwaylife.com/wiki/>) are o colecție fascinantă de modele pentru Jocul vieții. Aceste modele sunt stocate într-un format de fișier ușor de citit, în fișiere cu extensia „.cells”.*

*De exemplu, iată o grilă de 8 x 10 cu un Glider lângă colțul din stânga sus:*

```text
!Name: Glider
..........
..O.......
...O......
.OOO......
..........
..........
..........
..........
```

*Liniile care încep cu `!` sunt comentarii și trebuie ignorate. Restul fișierului descrie grila, rând cu rând. Un punct reprezintă o celulă moartă, iar un `O` mare reprezintă o celulă vie. Vezi <https://conwaylife.com/wiki/Plaintext> pentru mai multe exemple.*

1. *Creează un fișier text simplu cu conținutul de mai sus și salvează fișierul ca* glider.cells *în același folder cu codul tău.*

2. *Definește un constructor pentru clasa `Conway` care primește un string ce reprezintă numele (sau calea) unui fișier „.cells”. Iată un punct de pornire:*

   ```java
   public Conway(String path) {
       File file = new File(path);
       Scanner scan = new Scanner(file);
   }
   ```

3. *Modifică metoda `main` ca să invoce constructorul astfel:*

   ```java
   Conway game = new Conway("glider.cells");
   ```

4. *Tratează excepția `FileNotFoundException` care poate fi aruncată când creezi un `Scanner` pentru un `File`, invocând `printStackTrace` pe obiectul excepție și apelând `System.exit()` cu codul de stare `1`, care indică o eroare.*

5. *Continuă implementarea constructorului citind toate liniile care nu sunt comentarii într-un `ArrayList`, cu ajutorul metodelor `hasNextLine` și `nextLine` ale lui `Scanner`.*

6. *Află numărul de rânduri și de coloane ale grilei examinând conținutul lui `ArrayList`.*

7. *Creează și inițializează un `GridCanvas` pe baza lui `ArrayList`.*

*Odată ce constructorul tău merge, vei putea rula multe dintre modelele de pe LifeWiki. Poate vrei să adaugi o margine de celule goale în jurul modelului inițial, ca să-i lași loc să crească.*

**Exercițiul 15.4**. *Unele fișiere de pe LifeWiki folosesc „run-length encoding” (RLE, codificarea secvențelor) în loc de text simplu. Ideea de bază a RLE este să descrie numărul de celule moarte și vii, în loc să scrie fiecare celulă în parte.*

*De exemplu,* glider.cells *din exercițiul anterior ar putea fi reprezentat așa cu RLE:*

```text
#C Name: Glider
x = 10, y = 8
$2bo$3bo$b3o!
```

*Prima linie specifică `x` (numărul de coloane) și `y` (numărul de rânduri). Liniile următoare sunt formate din literele `b` (moartă), `o` (vie) și `$` (sfârșit de linie), fiecare putând fi precedată de un număr. Modelul se termină cu `!`, după care restul conținutului fișierului este ignorat.*

*Liniile care încep cu `#` au un înțeles special și nu fac parte din model. De exemplu, `#C` este o linie de comentariu. Poți citi mai multe despre formatul RLE pe <https://conwaylife.com/wiki/RLE>.*

1. *Creează un fișier text simplu cu conținutul de mai sus și salvează fișierul ca* glider.rle *în același folder cu codul tău.*

2. *Modifică constructorul tău din exercițiul anterior ca să verifice ultimele trei caractere ale lui `path`. Dacă sunt `"rle"`, atunci va trebui să procesezi fișierul ca RLE. Altfel, presupune că fișierul este în formatul „.cells”.*

3. *La final, constructorul tău ar trebui să poată citi și inițializa grile în ambele formate. Testează-ți constructorul modificând metoda `main` ca să citească fișiere diferite.*
