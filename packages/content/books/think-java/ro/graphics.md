# Grafică {#graphics}

Biblioteca Java cuprinde pachetul `java.awt` pentru desenarea graficii 2D. **AWT** vine de la „Abstract Window Toolkit”. Noi doar vom zgâria suprafața programării grafice. Poți citi mai multe despre ea în tutorialele Java (vezi <https://thinkjava.org/java2d>).

## 20.1 Crearea graficii {#201-creating-graphics}

Există mai multe moduri de a crea grafică în Java; cel mai simplu este să folosești `java.awt.Canvas` și `java.awt.Graphics`. Un `Canvas` este o zonă dreptunghiulară goală de pe ecran, pe care aplicația poate desena. Clasa `Graphics` oferă metode de desen de bază, cum ar fi `drawLine`, `drawRect` și `drawString`.

Iată un program exemplu care desenează un cerc folosind metoda `fillOval`:

```java
import java.awt.Canvas;
import java.awt.Graphics;
import javax.swing.JFrame;

public class Drawing extends Canvas {
```

```java
public static void main(String[] args) {
        JFrame frame = new JFrame("My Drawing");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        Drawing drawing = new Drawing();
        drawing.setSize(400, 400);
        frame.add(drawing);
        frame.pack();
        frame.setVisible(true);
    }

    public void paint(Graphics g) {
        g.fillOval(100, 100, 200, 200);
    }
}
```

Clasa `Drawing` extinde `Canvas`, așa că are toate metodele oferite de `Canvas`, printre care și `setSize`. Poți citi despre celelalte metode în documentație, pe care o găsești dacă dai o căutare pe web după „Java Canvas”.

În metoda `main` facem următoarele:

1. Creăm un obiect `JFrame`, adică fereastra care va conține canvasul.

2. Creăm un obiect `Drawing` (care este canvasul), îi stabilim lățimea și înălțimea și îl adăugăm în fereastră.

3. Împachetăm fereastra (îi schimbăm dimensiunea) ca să se potrivească cu canvasul și o afișăm pe ecran.

Odată ce fereastra e vizibilă, metoda `paint` este apelată de fiecare dată când canvasul trebuie desenat; de exemplu, când fereastra este mutată sau redimensionată. Dacă rulezi codul acesta, ar trebui să vezi un cerc negru pe un fundal gri.

Aplicația nu se termină după ce metoda `main` returnează; în schimb, așteaptă să se închidă `JFrame`-ul. Când `JFrame`-ul se închide, el apelează `System.exit`, care încheie programul.

## 20.2 Metodele clasei Graphics {#202-graphics-methods}

Probabil ești obișnuit cu **coordonatele** carteziene, în care valorile $x$ și $y$ pot fi pozitive sau negative. Spre deosebire de ele, Java folosește un sistem de coordonate în care originea este în colțul din stânga sus. Așa, $x$ și $y$ pot fi întotdeauna întregi pozitivi. Figura [20.1](#coordinates) arată aceste sisteme de coordonate unul lângă altul.

![Diferența dintre coordonatele carteziene și coordonatele grafice din Java.](pictures/coordinates.svg "Diferența dintre coordonatele carteziene și coordonatele grafice din Java.")

Coordonatele grafice se măsoară în **pixeli**; fiecare pixel corespunde unui punct de pe ecran.

Ca să desenezi pe canvas, apelezi metode pe un obiect `Graphics`. Nu trebuie să creezi tu obiectul `Graphics`; el este creat când creezi `Canvas`-ul și este transmis ca argument metodei `paint`.

Exemplul de mai sus a folosit `fillOval`, care are următoarea semnătură:

```java
/**
 * Fills an oval bounded by the specified rectangle with
 * the current color.
 */
public void fillOval(int x, int y, int width, int height)
```

Cei patru parametri stabilesc un **dreptunghi de încadrare** (bounding box), adică dreptunghiul în care se desenează ovalul. `x` și `y` dau poziția colțului din stânga sus al dreptunghiului de încadrare. Dreptunghiul de încadrare în sine nu se desenează (vezi Figura [20.2](#circle)).

![Un oval în interiorul dreptunghiului său de încadrare.](pictures/circle.svg "Un oval în interiorul dreptunghiului său de încadrare.")

Ca să alegi culoarea unei forme, apelează `setColor` pe obiectul `Graphics`:

```java
g.setColor(Color.RED);
```

Metoda `setColor` stabilește culoarea a tot ce se desenează după aceea. `Color.red` este o constantă oferită de clasa `Color`; ca să o folosești, trebuie să scrii `import java.awt.Color`. Alte culori sunt următoarele:

```text
BLACK       BLUE      CYAN     DARKGRAY   GRAY    LIGHTGRAY
GREEN       MAGENTA   ORANGE   PINK       WHITE   YELLOW
```

Îți poți crea propriile culori dacă stabilești componentele roșu, verde și albastru (**RGB**). De exemplu:

```java
Color purple = new Color(128, 0, 128);
```

Fiecare valoare este un întreg între 0 (cel mai închis) și 255 (cel mai deschis). Culoarea `(0, 0, 0)` este negru, iar `(255, 255, 255)` este alb.

Poți stabili culoarea de fundal a `Canvas`-ului apelând `setBackground`:

```java
canvas.setBackground(Color.WHITE);
```

## 20.3 Un desen exemplu {#203-example-drawing}

Să presupunem că vrem să desenăm un „Hidden Mickey”, o pictogramă care îl reprezintă pe Mickey Mouse (vezi <https://en.wikipedia.org/wiki/Hidden_Mickey>). Putem folosi ovalul pe care tocmai l-am desenat ca față și apoi să adăugăm două urechi. Ca să facem codul mai ușor de citit, hai să folosim obiecte `Rectangle` ca să reprezentăm dreptunghiurile de încadrare.

Iată o metodă care primește un `Rectangle` și apelează `fillOval`:

```java
public void boxOval(Graphics g, Rectangle bb) {
    g.fillOval(bb.x, bb.y, bb.width, bb.height);
}
```

Și iată o metodă care îl desenează pe Mickey Mouse:

```java
public void mickey(Graphics g, Rectangle bb) {
    boxOval(g, bb);

    int hx = bb.width / 2;
    int hy = bb.height / 2;
    Rectangle half = new Rectangle(bb.x, bb.y, hx, hy);

    half.translate(-hx / 2, -hy / 2);
    boxOval(g, half);

    half.translate(hx * 2, 0);
    boxOval(g, half);
}
```

Prima linie desenează fața. Următoarele trei linii creează un dreptunghi mai mic pentru urechi. Mutăm dreptunghiul cu `translate` în sus și la stânga pentru prima ureche, apoi la dreapta pentru a doua. Rezultatul se vede în Figura [20.3](#mickey).

![Un Hidden Mickey desenat cu grafica Java.](pictures/mickey.png "Un Hidden Mickey desenat cu grafica Java.")

Poți citi mai multe despre `Rectangle` și `translate` în Capitolul [10](mutable-objects.md). Vezi exercițiile de la sfârșitul acestei anexe pentru mai multe desene exemplu.

## 20.4 Vocabular {#204-vocabulary}

**AWT:** „Abstract Window Toolkit”, un pachet Java pentru crearea interfețelor grafice cu utilizatorul.

**coordonată:** O valoare care indică o poziție într-o fereastră grafică 2D.

**pixel:** Unitatea în care se măsoară coordonatele.

**dreptunghi de încadrare:** Un mod de a da coordonatele unei zone dreptunghiulare.

**RGB:** Un model de culoare bazat pe adunarea luminii roșii, verzi și albastre.

## 20.5 Exerciții {#205-exercises}

Codul pentru acest capitol se află în folderul *appc* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 20.1**. *Desenează steagul Japoniei: un cerc roșu pe un fundal alb, care e mai lat decât e de înalt.*

**Exercițiul 20.2**. *Modifică* Mickey.java *ca să deseneze urechi pe urechi, și urechi pe acele urechi, și tot așa mai departe, până când cele mai mici urechi au doar 3 pixeli lățime. Rezultatul ar trebui să arate ca în Figura [20.4](#moose).* Indiciu: *Ar trebui să adaugi sau să modifici doar câteva linii de cod.*

![O formă recursivă pe care o numim „Mickey Moose”.](pictures/moose.png "O formă recursivă pe care o numim „Mickey Moose”.")

**Exercițiul 20.3**. *În acest exercițiu vei desena „modele Moiré”, care par să se miște când te miști tu. Pentru o explicație a ce se întâmplă, vezi <https://en.wikipedia.org/wiki/Moire_pattern>.*

1. *Deschide* Moire.java *și citește metoda `paint`. Fă o schiță a ce crezi că va face. Acum rulează programul. Ai obținut ce te așteptai?*

2. *Modifică programul astfel încât spațiul dintre cercuri să fie mai mare sau mai mic. Vezi ce se întâmplă cu imaginea.*

3. *Modifică programul astfel încât cercurile să fie desenate în centrul ecranului și să fie concentrice, ca în Figura [20.5](#moire) (stânga). Distanța dintre cercuri ar trebui să fie destul de mică încât interferența Moiré să se vadă.*

   ![Modele grafice care pot produce interferență Moiré.](pictures/moire.svg "Modele grafice care pot produce interferență Moiré.")

4. *Scrie o metodă numită `radial` care desenează un set de segmente de dreaptă dispuse radial, ca în Figura [20.5](#moire) (dreapta), dar care să fie destul de apropiate încât să creeze un model Moiré.*

5. *Aproape orice fel de model grafic poate genera modele de interferență asemănătoare cu Moiré. Joacă-te și vezi ce poți crea.*
