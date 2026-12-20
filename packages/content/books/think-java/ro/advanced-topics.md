# Subiecte avansate {#advanced-topics}

Când ne-am uitat prima dată la moștenire, în Capitolul [14](extending-classes.md), scopul nostru era să evităm codul duplicat. Am observat că „pachetele de cărți” și „mâinile de cărți” aveau funcționalități comune și am proiectat o clasă `CardCollection` care să le ofere. Această tehnică este un exemplu de **generalizare**. Generalizând codul, am putut să-l reutilizăm în clasele `Deck` și `Hand`.

În Capitolul [15](arrays-of-arrays.md), ne-am uitat la moștenire dintr-un alt punct de vedere. Când am proiectat `GridCanvas` ca să reprezinte o grilă de celule, am extins `Canvas` și i-am suprascris metoda `paint`. Acest design este un exemplu de **specializare**. Folosind codul oferit de `Canvas`, am creat o subclasă specializată cu foarte puțin cod în plus.

Nu noi am scris codul pentru `Canvas`; el face parte din biblioteca Java. Dar am reușit să-l adaptăm pentru scopurile noastre. De fapt, clasa `Canvas` a fost proiectată anume ca să fie extinsă.

În acest capitol, vom explora mai pe larg conceptul de moștenire și vom prezenta programarea bazată pe evenimente. Vom continua să dezvoltăm simulări grafice ca exemplu de-a lungul capitolului, dar de data asta cu forme și culori variate!

## 17.1 Obiecte Polygon {#171-polygon-objects}

Cuvântul poligon înseamnă „multe unghiuri”; cele mai simple poligoane sunt triunghiurile (trei unghiuri), dreptunghiurile (patru unghiuri), pentagoanele (cinci unghiuri) și așa mai departe. Poligoanele sunt o parte importantă a graficii pe calculator, pentru că sunt folosite ca să compună imagini mai complexe.

Java oferă o clasă `Polygon` (în `java.awt`) pe care o putem folosi ca să reprezentăm și să desenăm poligoane. Codul următor creează un `Polygon` gol și îi adaugă trei puncte, formând un triunghi:

```java
Polygon p = new Polygon();
p.addPoint(57, 110);
p.addPoint(100, 35);
p.addPoint(143, 110);
```

Pe dinăuntru, obiectele `Polygon` au trei atribute:

- `public int npoints;` `   ` `// total number of points`

- `public int[] xpoints;` ` ` `// array of X coordinates`

- `public int[] ypoints;` ` ` `// array of Y coordinates`

Când este creat un `Polygon`, `npoints` este `0`, iar cele două array-uri sunt inițializate cu lungimea 4. Pe măsură ce se adaugă puncte, `npoints` este incrementat. Dacă `npoints` depășește lungimea array-urilor, se creează array-uri mai mari și valorile anterioare sunt copiate în ele (asemănător cu felul în care funcționează `ArrayList`).

Clasa `Polygon` oferă multe metode utile, precum `contains`, `intersects` și `translate`. Ajungem la ele mai târziu, dar mai întâi vom face puțină specializare.

## 17.2 Adăugarea culorii {#172-adding-color}

Specializarea este utilă ca să adaugi funcționalități noi unei clase existente, mai ales când nu poți (sau nu vrei) să-i schimbi designul. De exemplu, putem extinde clasa `Polygon` adăugând o metodă `draw` și un atribut `Color`:

```java
public class DrawablePolygon extends Polygon {
    protected Color color;

    public DrawablePolygon() {
        super();
        color = Color.GRAY;
    }

    public void draw(Graphics g) {
        g.setColor(color);
        g.fillPolygon(this);
    }
}
```

Ca să-ți reamintim, constructorii nu se moștenesc când extinzi o clasă. Dacă nu definești un constructor, compilatorul va genera unul care nu face nimic.

Constructorul lui `DrawablePolygon` folosește `super` ca să invoce constructorul lui `Polygon`, care inițializează atributele `npoints`, `xpoints` și `ypoints`. Apoi `DrawablePolygon` inițializează atributul `color` cu `GRAY`.

`DrawablePolygon` are aceleași atribute și metode pe care le are `Polygon`, deci poți folosi `addPoint` ca înainte sau poți accesa direct `npoints`, `xpoints` și `ypoints` (pentru că sunt `public`). Poți folosi și metode precum `contains`, `intersects` și `translate`.

Codul următor creează un `DrawablePolygon` cu aceleași puncte ca în secțiunea anterioară și îi setează culoarea la `GREEN`:

```java
DrawablePolygon p = new DrawablePolygon();
p.addPoint(57, 110);
p.addPoint(100, 35);
p.addPoint(143, 110);
p.color = Color.GREEN;
```

## 17.3 Poligoane regulate {#173-regular-polygons}

În matematică, un poligon regulat are toate laturile de aceeași lungime și toate unghiurile egale ca măsură. Poligoanele regulate sunt un caz special de poligoane, așa că vom folosi specializarea ca să definim o clasă pentru ele.

Am putea extinde clasa `Polygon`, cum am făcut în secțiunea anterioară. Dar atunci nu am avea funcționalitatea `Color` pe care tocmai am adăugat-o. Așa că vom face ca `RegularPolygon` să extindă `DrawablePolygon`.

Ca să construim un `RegularPolygon`, specificăm numărul de laturi, raza (distanța de la centru până la un vârf) și culoarea. De exemplu:

```java
RegularPolygon rp = new RegularPolygon(6, 50, Color.BLUE);
```

![Diagramă cu un hexagon cu centrul în origine (0,0), raza r și vârful V1 la unghiul θ, cu relațiile trigonometrice care arată cum x = r cos(θ) și y = r sin(θ)](pictures/hexagon.svg "Aflarea coordonatelor x și y ale vârfului V1, date fiind raza r și unghiul θ. Centrul poligonului este în origine (0, 0).")

Constructorul folosește trigonometria ca să găsească coordonatele fiecărui vârf. Figura [17.1](#hexagon) ilustrează procesul. Numărul de laturi ($n=6$) și raza ($r=50$) sunt date ca parametri.

- Imaginează-ți acul unui ceas care pornește din V0 și se rotește în sens invers acelor de ceasornic spre V1, V2 și așa mai departe. În Figura [17.1](#hexagon), acul este acum în V1.

- Unghiul $\theta$ este $2 \pi / n$, pentru că un cerc are $2\pi$ radiani. Cu alte cuvinte, împărțim rotația acului în $n$ unghiuri egale.

- Prin definiție, $\cos(\theta) = x/r$ și $\sin(\theta) = y/r$. Prin urmare, $x = r \cos(\theta)$ și $y = r \sin(\theta)$.

- Putem afla celelalte coordonate $(x, y)$ înmulțind $\theta$ cu $i$, unde $i$ este numărul vârfului.

Iată constructorul pentru `RegularPolygon`:

```java
public RegularPolygon(int nsides, int radius, Color color) {

    // initialize DrawablePolygon attributes
    this.npoints = nsides;
    this.xpoints = new int[nsides];
    this.ypoints = new int[nsides];
    this.color = color;

    // the amount to rotate for each vertex (in radians)
    double theta = 2.0 * Math.PI / nsides;

    // compute x and y coordinates, centered at the origin
    for (int i = 0; i < nsides; i++) {
        double x = radius * Math.cos(i * theta);
        double y = radius * Math.sin(i * theta);
        xpoints[i] = (int) Math.round(x);
        ypoints[i] = (int) Math.round(y);
    }
}
```

Acest constructor inițializează toate cele patru atribute ale lui `DrawablePolygon`, deci nu trebuie să invoce `super()`.

El inițializează `xpoints` și `ypoints` creând array-uri de coordonate întregi. În bucla `for`, folosește `Math.sin` și `Math.cos` (vezi Secțiunea [4.6](methods-and-testing.md#46-math-methods)) ca să calculeze coordonatele vârfurilor ca numere în virgulă mobilă. Apoi le rotunjește la numere întregi și le stochează în array-uri.

Când construim un `RegularPolygon`, vârfurile sunt centrate în punctul $(0, 0)$. Dacă vrem ca centrul poligonului să fie în altă parte, putem folosi `translate`, pe care o moștenim de la `Polygon`:

```java
RegularPolygon rp = new RegularPolygon(6, 50, Color.BLUE);
rp.translate(100, 100);
```

Rezultatul este un poligon cu șase laturi și raza 50, centrat în punctul $(100, 100)$.

## 17.4 Mai mulți constructori {#174-more-constructors}

Clasele din biblioteca Java au deseori mai mulți constructori, ca să fie mai ușor de folosit. Putem face la fel cu `RegularPolygon`. De exemplu, putem face parametrul `color` opțional definind un al doilea constructor:

```java
public RegularPolygon(int nsides, int radius) {
    this(nsides, radius, Color.GRAY);
}
```

Cuvântul cheie `this`, când e folosit într-un constructor, invocă un alt constructor din aceeași clasă. Are o sintaxă asemănătoare cu a cuvântului cheie `super`, care invocă un constructor din superclasă.

La fel, am putea face și parametrul `radius` opțional:

```java
public RegularPolygon(int nsides) {
    this(nsides, 50);
}
```

Acum, să presupunem că invocăm constructorul lui `RegularPolygon` așa:

```java
RegularPolygon rp = new RegularPolygon(6);
```

Pentru că dăm un singur argument întreg, Java apelează al treilea constructor, care îl apelează pe al doilea, care îl apelează pe primul. Rezultatul este un `RegularPolygon` cu valoarea specificată pentru `nsides`, `6`, valoarea implicită pentru `radius`, `50`, și culoarea implicită, `GRAY`.

Când scrii constructori, e o idee bună să verifici valorile pe care le primești ca argumente. Așa previi erori la rulare mai târziu în program, ceea ce face codul mai ușor de depanat.

Pentru `RegularPolygon`, numărul de laturi ar trebui să fie cel puțin trei, raza ar trebui să fie mai mare decât zero, iar culoarea nu ar trebui să fie `null`. Putem adăuga liniile următoare în primul constructor:

```java
public RegularPolygon(int nsides, int radius, Color color) {

    // validate the arguments
    if (nsides < 3) {
        throw new IllegalArgumentException("invalid nsides");
    }
    if (radius <= 0) {
        throw new IllegalArgumentException("invalid radius");
    }
    if (color == null) {
        throw new NullPointerException("invalid color");
    }

    // the rest of the method is omitted
```

În acest exemplu, aruncăm (`throw`) o excepție ca să arătăm că unul dintre argumente nu este valid. Implicit, aceste excepții opresc programul și afișează un mesaj de eroare împreună cu stack trace-ul.

Pentru că am adăugat acest cod în constructorul cel mai general, nu trebuie să-l adăugăm și în ceilalți.

## 17.5 Un prim desen {#175-an-initial-drawing}

Acum că avem `DrawablePolygon` și `RegularPolygon`, hai să le încercăm. Avem nevoie de un `Canvas` pe care să le desenăm, așa că definim o clasă nouă, `Drawing`, care extinde `Canvas`:

```java
public class Drawing extends Canvas {
    private ArrayList<DrawablePolygon> list;

    public Drawing(int width, int height) {
        setSize(width, height);
        setBackground(Color.WHITE);
        list = new ArrayList<DrawablePolygon>();
    }
```

```java
public void add(DrawablePolygon dp) {
        list.add(dp);
    }

    public void paint(Graphics g) {
        for (DrawablePolygon dp : list) {
            dp.draw(g);
        }
    }
}
```

Clasa `Drawing` are un `ArrayList` de obiecte `DrawablePolygon`. Când creăm un obiect `Drawing`, lista este la început goală. Metoda `add` primește un `DrawablePolygon` și îl adaugă în listă.

`Drawing` suprascrie metoda `paint` pe care o moștenește de la `Canvas`. `paint` parcurge lista de obiecte `DrawablePolygon` și invocă `draw` pe fiecare.

Iată un exemplu care creează trei obiecte `RegularPolygon` și le desenează. Figura [17.2](#drawing) arată rezultatul.

```java
public static void main(String[] args) {

    // create some regular polygons
    DrawablePolygon p1 = new RegularPolygon(3, 50, Color.GREEN);
    DrawablePolygon p2 = new RegularPolygon(6, 50, Color.ORANGE);
    DrawablePolygon p3 = new RegularPolygon(360, 50, Color.BLUE);

    // move them out of the corner
    p1.translate(100, 80);
    p2.translate(250, 120);
    p3.translate(400, 160);

    // create drawing, add polygons
    Drawing drawing = new Drawing(500, 250);
    drawing.add(p1);
    drawing.add(p2);
    drawing.add(p3);
```

```java
// set up the window frame
    JFrame frame = new JFrame("Drawing");
    frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    frame.add(drawing);
    frame.pack();
    frame.setVisible(true);
}
```

![Captură de ecran cu o aplicație de desen cu trei poligoane regulate: un triunghi (3 laturi), un hexagon (6 laturi) și un poligon care seamănă cu un cerc (360 de laturi), care arată cum poligoanele cu multe laturi aproximează cercurile](pictures/drawing.png "Primul desen cu trei obiecte RegularPolygon.")

Primul bloc de cod creează obiecte `RegularPolygon` cu 3, 6 și 360 de laturi. După cum vezi, un poligon cu 360 de laturi este o aproximare destul de bună a unui cerc.

Al doilea bloc de cod mută poligoanele în locuri diferite. Al treilea bloc de cod creează `Drawing`-ul și adaugă poligoanele în el. Iar al patrulea bloc de cod creează un `JFrame`, adaugă `Drawing`-ul în el și afișează rezultatul.

Majoritatea acestor bucăți ar trebui să-ți fie cunoscute, dar o parte din program te-ar putea surprinde. Când creăm obiectele `RegularPolygon`, le atribuim unor variabile `DrawablePolygon`. S-ar putea să nu fie evident de ce asta este valid.

`RegularPolygon` extinde `DrawablePolygon`, deci fiecare obiect `RegularPolygon` este și un `DrawablePolygon`. Parametrul lui `Drawing.add` trebuie să fie un `DrawablePolygon`, dar poate fi orice tip de `DrawablePolygon`, inclusiv `RegularPolygon` și alte subclase.

Acest design este un exemplu de **polimorfism**, un cuvânt pretențios care înseamnă „care are multe forme”. `Drawing.add` este o metodă polimorfă, pentru că parametrul poate fi de unul dintre multe tipuri. Iar `ArrayList`-ul din `Drawing` este o structură de date polimorfă, pentru că elementele pot fi de tipuri diferite.

## 17.6 Poligoane care clipesc {#176-blinking-polygons}

În acest moment, avem un program simplu care desenează poligoane; îl putem face mai distractiv adăugând animație. Capitolul [15](arrays-of-arrays.md) a prezentat ideea de a simula pași de timp. Iată o buclă care rulează animația:

```java
while (true) {
    drawing.step();
    try {
        Thread.sleep(1000 / 30);
    } catch (InterruptedException e) {
        // do nothing
    }
}
```

La fiecare trecere prin buclă, apelăm `step` ca să actualizăm `Drawing`-ul. Apoi facem o pauză (sleep), calculată astfel încât să actualizăm de aproximativ 30 de ori pe secundă.

Iată cum arată metoda `step` a lui `Drawing`:

```java
public void step() {
    for (DrawablePolygon dp : list) {
        dp.step();
    }
    repaint();
}
```

Ea invocă `step` pe fiecare `DrawablePolygon` din listă și apoi redesenează (șterge și desenează din nou) canvasul.

Ca acest cod să se compileze, avem nevoie ca `DrawablePolygon` să ofere o metodă `step`. Iată o versiune care nu face nimic; o vom suprascrie în subclase:

```java
public void step() {
    // do nothing
}
```

Acum hai să proiectăm un tip nou de poligon, care clipește. Vom defini o clasă numită `BlinkingPolygon` care extinde `RegularPolygon` și adaugă încă două atribute: `visible`, care arată dacă poligonul este vizibil, și `count`, care numără pașii de timp de la ultima clipire:

```java
public class BlinkingPolygon extends RegularPolygon {
    protected boolean visible;
    protected int count;

    public BlinkingPolygon(int nsides, int radius, Color c) {
        super(nsides, radius, c);
        visible = true;
        count = 0;
    }

    public void draw(Graphics g) {
        if (visible) {
            super.draw(g);
        }
    }

    public void step() {
        count++;
        if (count == 10) {
            visible = !visible;
            count = 0;
        }
    }
}
```

Constructorul folosește `super` ca să apeleze constructorul lui `RegularPolygon`. Apoi inițializează `visible` și `count`. La început, `BlinkingPolygon` este vizibil.

Metoda `draw` desenează poligonul doar dacă este vizibil. Ea folosește `super` ca să apeleze `draw` din clasa părinte. Dar clasa părinte este `RegularPolygon`, care nu oferă o metodă `draw`. În acest caz, `super` invocă `draw` din clasa `DrawablePolygon`.

Metoda `step` incrementează `count`. O dată la 10 pași de timp, inversează valoarea lui `visible` și readuce `count` la 0.

## 17.7 Interfețe {#177-interfaces}

Poate că te-ai săturat de poligoane până acum. Nu putem desena altceva? Sigur că putem, dar `Drawing` se bazează deocamdată pe `DrawablePolygon`. Ca să desenăm alte tipuri de obiecte, trebuie să generalizăm codul.

Clasa `Drawing` face în esență trei lucruri: (1) întreține o listă (`list`) de obiecte, (2) invocă metoda `draw` pe fiecare obiect și (3) invocă metoda `step` pe fiecare obiect.

Deci iată un mod în care am putea face codul mai general:

1. Definim o superclasă nouă, pe care o numim `Actor`, care oferă cele două metode de care are nevoie `Drawing`:

   ```java
   public class Actor {
       public void draw(Graphics g) {
           // do nothing
       }
       public void step() {
           // do nothing
       }
   }
   ```

2. În clasa `Drawing`, înlocuim `DrawablePolygon` cu `Actor`.

3. Orice clasă pe care vrem s-o desenăm trebuie acum să extindă `Actor`.

Există o singură problemă: `DrawablePolygon` extinde deja `Polygon`, iar clasele pot extinde o singură superclasă. În plus, clasa `Actor` pare inutilă, pentru că metodele pe care le definește nu fac nimic.

Java oferă un alt mecanism de moștenire care rezolvă aceste probleme. Putem defini `Actor` ca `interface` în loc de `class`, așa:

```java
public interface Actor {
    void draw(Graphics g);
    void step();
}
```

La fel ca definiția unei clase, definiția unei **interfețe** conține metode. Dar conține doar declarațiile metodelor, nu și implementările lor.

La fel ca o clasă abstractă, o interfață specifică metode care trebuie oferite de subclase. Diferența este că o clasă abstractă poate implementa unele metode; o interfață nu poate.

Toate metodele unei interfețe sunt implicit `public`, pentru că sunt făcute ca să fie folosite de alte clase. Deci nu e nevoie să le declari `public`.

Ca să moștenești de la o interfață, folosești cuvântul cheie `implements` în loc de `extends`. Iată o versiune a lui `DrawablePolygon` care extinde `Polygon` și implementează `Actor`. Deci moștenește metode de la `Polygon` și este obligată să ofere metodele din `Actor`, adică `draw` și `step`:

```java
public class DrawablePolygon extends Polygon implements Actor {
    // rest of the class omitted
}
```

Din punctul de vedere al moștenirii, `DrawablePolygon` este și un `Polygon`, și un `Actor`. Deci atribuirile următoare sunt valide:

```java
Polygon p1 = new DrawablePolygon();
Actor a2 = new DrawablePolygon();
```

Și același lucru e adevărat pentru subclasele lui `DrawablePolygon`; și aceste atribuiri sunt valide:

```java
Polygon p2 = new RegularPolygon(5, 50, Color.YELLOW);
Actor a2 = new RegularPolygon(5, 50, Color.YELLOW);
```

Interfețele sunt un alt exemplu de polimorfism. `a1` și `a2` sunt variabile de același tip, dar se referă la obiecte de tipuri diferite. La fel și `p1` și `p2`.

Clasele pot extinde o singură superclasă, dar pot implementa câte interfețe au nevoie. Clasele din biblioteca Java implementează deseori mai multe interfețe.

## 17.8 Ascultători de evenimente {#178-event-listeners}

Acum că `Drawing` se bazează pe `Actor` în loc de `DrawablePolygon`, putem desena alte tipuri de grafică. Iată începutul unei clase care citește o imagine dintr-un fișier și arată imaginea mișcându-se pe canvas. Clasa se numește `Sprite` pentru că o imagine care se mișcă se numește uneori **sprite**, în contextul graficii pe calculator:

```java
public class Sprite implements Actor, KeyListener {
    private int xpos;
    private int ypos;
    private int dx;
    private int dy;
    private Image image;

    public Sprite(String path, int xpos, int ypos) {
        this.xpos = xpos;
        this.ypos = ypos;
        try {
            this.image = ImageIO.read(new File(path));
        } catch (IOException exc) {
            exc.printStackTrace();
        }
    }
}
```

Variabilele de instanță `xpos` și `ypos` reprezintă poziția sprite-ului. `dx` și `dy` reprezintă viteza sprite-ului pe direcțiile $x$ și $y$.

Constructorul primește ca parametri numele unui fișier și poziția inițială. El folosește `ImageIO`, din pachetul `javax.imageio`, ca să citească fișierul. Dacă apare o eroare la citire, este prinsă o `IOException`, iar programul afișează stack trace-ul, pentru depanare.

`Sprite` implementează două interfețe: `Actor` și `KeyListener`. `Actor` ne cere să oferim metodele `draw` și `step`:

```java
public void draw(Graphics g) {
        g.drawImage(image, xpos, ypos, null);
    }

    public void step() {
        xpos += dx;
        ypos += dy;
    }
```

Metoda `draw` desenează imaginea în poziția curentă a sprite-ului. Metoda `step` schimbă poziția în funcție de `dx` și `dy`, care la început sunt zero.

`KeyListener` este o interfață pentru primirea evenimentelor de la tastatură, ceea ce înseamnă că putem detecta apăsările de taste și putem răspunde la ele. O clasă care implementează `KeyListener` trebuie să ofere metodele următoare:

`void keyPressed(KeyEvent e)`

Invocată când o tastă a fost „apăsată” (pressed). Această metodă este invocată în mod repetat cât timp o tastă este ținută apăsată.

`void keyReleased(KeyEvent e)`

Invocată când o tastă a fost „eliberată” (released), adică nu mai este apăsată.

`void keyTyped(KeyEvent e)`

Invocată când o tastă a fost „tastată” (typed), ceea ce înseamnă în general că a fost și apăsată, și eliberată.

Aceste metode sunt invocate când utilizatorul apasă și eliberează *orice* tastă. Ele primesc ca parametru un obiect `KeyEvent`, care specifică ce tastă a fost apăsată, eliberată sau tastată.

Putem folosi aceste metode ca să proiectăm o animație simplă care folosește tastele cu săgeți. Când utilizatorul apasă săgeata în sus sau în jos, sprite-ul se va mișca în sus sau în jos. Când utilizatorul apasă săgeata la stânga sau la dreapta, sprite-ul se va mișca la stânga sau la dreapta.

Iată o implementare a lui `keyPressed` care folosește o instrucțiune `switch` ca să verifice ce săgeată a fost apăsată și setează `dx` sau `dy` în funcție de ea. (Nu există o ramură `default`, deci ignorăm toate celelalte taste.)

```java
public void keyPressed(KeyEvent e) {
    switch (e.getKeyCode()) {
        case KeyEvent.VK_UP:
            dy = -5;
            break;
        case KeyEvent.VK_DOWN:
            dy = +5;
            break;
        case KeyEvent.VK_LEFT:
            dx = -5;
            break;
        case KeyEvent.VK_RIGHT:
            dx = +5;
            break;
    }
}
```

Valorile lui `dx` și `dy` stabilesc cât de mult se mișcă sprite-ul de fiecare dată când este invocată `step`. Cât timp utilizatorul ține apăsată o săgeată, sprite-ul se va mișca cu viteză constantă.

Iată o implementare a lui `keyReleased` care rulează când utilizatorul eliberează tasta:

```java
public void keyReleased(KeyEvent e) {
    switch (e.getKeyCode()) {
        case KeyEvent.VK_UP:
        case KeyEvent.VK_DOWN:
            dy = 0;
            break;
        case KeyEvent.VK_LEFT:
        case KeyEvent.VK_RIGHT:
            dx = 0;
            break;
    }
}
```

Când utilizatorul eliberează tasta, `keyReleased` setează `dx` sau `dy` la 0, deci sprite-ul se oprește din mișcare pe acea direcție.

Nu avem nevoie de metoda `keyTyped` în acest exemplu, dar interfața o cere; dacă nu oferim una, compilatorul se va plânge. Așa că oferim o implementare care nu face nimic:

```java
public void keyTyped(KeyEvent e) {
    // do nothing
}
```

Acum, iată codul de care avem nevoie ca să creăm un `Sprite`, să-l adăugăm într-un `Drawing` și să-l configurăm ca `KeyListener`:

```java
Sprite sprite = new Sprite("face-smile.png", 25, 150);
drawing.add(sprite);
drawing.addKeyListener(sprite);
drawing.setFocusable(true);
```

Amintește-ți că metoda `add` este una pe care am scris-o noi în Secțiunea [17.5](#175-an-initial-drawing). Ea adaugă un `Actor` în lista de obiecte care vor fi desenate.

Metoda `addKeyListener` este moștenită de la `Canvas`. Ea adaugă un `KeyListener` în lista de obiecte care vor primi evenimentele de la taste.

În aplicațiile grafice, evenimentele de la taste sunt trimise componentelor doar când acestea au focusul tastaturii. Metoda `setFocusable` se asigură că `drawing` va avea focusul de la început, fără ca utilizatorul să trebuiască să dea mai întâi clic pe el.

## 17.9 Timere {#179-timers}

Acum că știi despre interfețe și evenimente, îți putem arăta un mod mai bun de a crea animații. Înainte, am implementat bucla de animație folosind `while (true)` și `Thread.sleep`. Java oferă o clasă `Timer` (în `javax.swing`) care încapsulează acest comportament.

Un `Timer` este util ca să execuți cod la intervale regulate. Constructorul lui `Timer` primește doi parametri:

- `int delay` `               ` `// milliseconds between events`

- `ActionListener listener` ` ` `// for handling timer events`

Interfața `ActionListener` cere o singură metodă, `actionPerformed`. Aceasta este metoda pe care `Timer`-ul o invocă după pauza dată.

Folosind un `Timer`, putem reorganiza codul din `main` definind o clasă care implementează `ActionListener`:

```java
public class VideoGame implements ActionListener {
    private Drawing drawing;

    public VideoGame() {
        Sprite sprite = new Sprite("face-smile.png", 50, 50);
        drawing = new Drawing(800, 600);
        drawing.add(sprite);
        drawing.addKeyListener(sprite);
        drawing.setFocusable(true);

        JFrame frame = new JFrame("Video Game");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.add(drawing);
        frame.pack();
        frame.setVisible(true);
    }

    public void actionPerformed(ActionEvent e) {
        drawing.step();
    }

    public static void main(String[] args) {
        VideoGame game = new VideoGame();
        Timer timer = new Timer(33, game);
        timer.start();
    }
}
```

Metoda `main` construiește un obiect `VideoGame`, care creează un `Sprite`, un `Drawing` și un `JFrame`. Apoi construiește un obiect `Timer` și pornește timerul. La fiecare 33 de milisecunde, `Timer`-ul invocă `actionPerformed`, care invocă `step` pe `Drawing`.

`Drawing.step` invocă `step` pe toate obiectele sale `Actor`, ceea ce le face să-și actualizeze poziția, culoarea sau alte aspecte ale înfățișării. Apoi `Drawing.step` redesenează `Canvas`-ul, iar pasul de timp s-a încheiat.

În acest moment, ai toate elementele de care ai nevoie ca să-ți scrii propriile jocuri video. În exercițiile de la sfârșitul acestui capitol, îți dăm câteva sugestii ca să începi.

Sperăm că acest ultim capitol a fost un rezumat util al subiectelor prezentate de-a lungul cărții, printre care intrarea și ieșirea, deciziile și buclele, clasele și metodele, array-urile și obiectele, moștenirea și grafica. Felicitări că ai ajuns până la capăt!

## 17.10 Vocabular {#1710-vocabulary}

**generalizare:** Procesul prin care extragi codul comun din două sau mai multe clase și îl muți într-o superclasă.

**specializare:** Extinderea unei clase ca să adaugi atribute sau metode noi ori ca să modifici comportamentul existent.

**polimorfism:** O trăsătură a limbajului care permite ca obiectele să fie atribuite unor variabile de tipuri înrudite.

**sprite:** O imagine grafică pe calculator care poate fi mutată sau manipulată în alt fel pe ecran.

## 17.11 Exerciții {#1711-exercises}

Codul pentru acest capitol se află în folderul *ch17* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

Exercițiile următoare îți dau ocazia să exersezi folosirea elementelor din acest capitol, extinzând codul din exemple.

**Exercițiul 17.1**. *Clasa `Polygon` nu oferă o metodă `toString`; ea moștenește `toString`-ul implicit de la `java.lang.Object`, care include doar numele clasei și locația din memorie. Scrie o metodă `toString` mai utilă pentru `DrawablePolygon`, care să includă punctele sale $(x, y)$.*

**Exercițiul 17.2**. *Scrie o clasă `MovingPolygon` care extinde `RegularPolygon` și implementează `Actor`. Ea ar trebui să aibă variabilele de instanță `posx` și `posy`, care îi specifică poziția, și `dx` și `dy`, care îi specifică viteza (și direcția). La fiecare pas de timp, ar trebui să-și actualizeze poziția. Dacă ajunge la marginea `Drawing`-ului, ar trebui să-și inverseze direcția schimbând semnul lui `dx` sau `dy`.*

**Exercițiul 17.3**. *Modifică clasa `VideoGame` astfel încât să afișeze un `Sprite` și un `MovingPolygon` (din exercițiul anterior). Adaugă cod care detectează coliziunile dintre obiectele `Actor` din același `Drawing` și invocă o metodă pe ambele obiecte când se ciocnesc.*

Indiciu: *Poate vrei să adaugi o metodă în interfața `Actor`, care să garanteze că toate obiectele `Actor` știu cum să trateze coliziunile.*

**Exercițiul 17.4**. *Java oferă și alți ascultători de evenimente pe care îi poți implementa ca să-ți faci programele interactive. De exemplu, interfețele `MouseListener`, `MouseMotionListener` și `MouseWheelListener` îți permit să răspunzi la intrarea de la mouse. Folosește interfața `MouseListener` ca să implementezi un `Actor` care poate răspunde la clicurile de mouse.*
