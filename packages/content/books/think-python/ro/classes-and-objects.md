Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Clase și obiecte {#classes-and-objects}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap16.ipynb)

Până acum am definit clase și am creat obiecte care reprezintă ora din zi și ziua din an.
Și am definit metode care creează, modifică și fac calcule cu aceste obiecte.

În acest capitol continuăm turul prin programarea orientată pe obiecte (OOP) și definim clase care reprezintă obiecte geometrice: puncte, linii, dreptunghiuri și cercuri.
Vom scrie metode care creează și modifică aceste obiecte și vom folosi modulul `jupyturtle` ca să le desenăm.

Voi folosi aceste clase ca să arăt câteva teme din OOP, printre care identitatea și echivalența obiectelor, copierea superficială și cea profundă și polimorfismul.

## Crearea unui punct {#creating-a-point}

În grafica pe calculator, o poziție pe ecran e reprezentată adesea printr-o pereche de coordonate într-un plan `x`-`y`.
Prin convenție, punctul `(0, 0)` reprezintă de obicei colțul din stânga sus al ecranului, iar `(x, y)` reprezintă punctul aflat la `x` unități la dreapta și `y` unități în jos față de origine.
Față de sistemul de coordonate cartezian pe care poate l-ai văzut la ora de matematică, axa `y` e întoarsă invers.

Există mai multe moduri în care am putea reprezenta un punct în Python:

-   Putem păstra coordonatele separat, în două variabile, `x` și `y`.

-   Putem păstra coordonatele ca elemente într-o listă sau într-un tuplu.

-   Putem crea un tip nou care să reprezinte punctele ca obiecte.

În programarea orientată pe obiecte, cel mai firesc ar fi să creăm un tip nou.
Ca să facem asta, pornim cu o definiție de clasă pentru `Point`.

```python
class Point:
    """Represents a point in 2-D space."""
    
    def __init__(self, x, y):
        self.x = x
        self.y = y
        
    def __str__(self):
        return f'Point({self.x}, {self.y})'
```

Metoda `__init__` primește coordonatele ca parametri și le atribuie atributelor `x` și `y`.
Metoda `__str__` returnează o reprezentare ca string a obiectului `Point`.

Acum putem instanția și afișa un obiect `Point` așa.

```python
start = Point(0, 0)
print(start)
```

```text
Point(0, 0)
```

Diagrama următoare arată starea noului obiect.

![Diagramă](pictures/chap16-1.png)

Ca de obicei, un tip definit de programator e reprezentat printr-o cutie cu numele tipului în afară și atributele înăuntru.

În general, tipurile definite de programator sunt mutabile, așa că putem scrie o metodă ca `translate`, care primește două numere, `dx` și `dy`, și le adună la atributele `x` și `y`.

```python
%%add_method_to Point

    def translate(self, dx, dy):
        self.x += dx
        self.y += dy
```

Această funcție translatează obiectul `Point` dintr-o poziție a planului în alta.
Dacă nu vrem să modificăm un `Point` existent, putem folosi `copy` ca să copiem obiectul original și apoi să modificăm copia.

```python
from copy import copy

end1 = copy(start)
end1.translate(300, 0)
print(end1)
```

```text
Point(300, 0)
```

Putem încapsula acești pași într-o altă metodă, numită `translated`.

```python
%%add_method_to Point

    def translated(self, dx=0, dy=0):
        point = copy(self)
        point.translate(dx, dy)
        return point
```

Așa cum metoda `sort` modifică o listă, iar funcția `sorted` creează o listă nouă, acum avem o metodă `translate` care modifică un `Point` și o metodă `translated` care creează unul nou.

Iată un exemplu:

```python
end2 = start.translated(0, 150)
print(end2)
```

```text
Point(0, 150)
```

În secțiunea următoare vom folosi aceste puncte ca să definim și să desenăm o linie.

## Crearea unei linii {#creating-a-line}

Acum hai să definim o clasă care reprezintă segmentul de dreaptă dintre două puncte.
Ca de obicei, pornim cu o metodă `__init__` și o metodă `__str__`.

```python
class Line:
    def __init__(self, p1, p2):
        self.p1 = p1
        self.p2 = p2
        
    def __str__(self):
        return f'Line({self.p1}, {self.p2})'
```

Cu aceste două metode putem instanția și afișa un obiect `Line`, pe care îl vom folosi ca să reprezentăm axa `x`.

```python
line1 = Line(start, end1)
print(line1)
```

```text
Line(Point(0, 0), Point(300, 0))
```

Când apelăm `print` și îi dăm `line` ca parametru, `print` invocă `__str__` pe `line`.
Metoda `__str__` folosește un f-string ca să creeze o reprezentare ca string a lui `line`. 

F-string-ul conține două expresii între acolade, `self.p1` și `self.p2`.
Când aceste expresii sunt evaluate, rezultatele sunt obiecte `Point`.
Apoi, când sunt transformate în string-uri, e invocată metoda `__str__` din clasa `Point`.

De aceea, când afișăm un `Line`, rezultatul conține reprezentările ca string ale obiectelor `Point`.

Diagrama de obiecte următoare arată starea acestui obiect `Line`.

![Diagramă](pictures/chap16-2.png)

Reprezentările ca string și diagramele de obiecte sunt utile la debugging, dar scopul acestui exemplu e să generăm grafică, nu text!
Așa că vom folosi modulul `jupyturtle` ca să desenăm linii pe ecran.

Ca în [Capitolul 4](functions-and-interfaces.md#the-jupyturtle-module), vom folosi `make_turtle` ca să creăm un obiect `Turtle` și o mică pânză pe care să deseneze.
Ca să desenăm linii, vom folosi două funcții noi din modulul `jupyturtle`:

* `jumpto`, care primește două coordonate și mută obiectul `Turtle` în poziția dată fără să deseneze o linie, și 

* `moveto`, care mută obiectul `Turtle` din poziția lui curentă în poziția dată și desenează un segment între ele.

Iată cum le importăm.

```python
from jupyturtle import make_turtle, jumpto, moveto
```

Și iată o metodă care desenează un `Line`.

```python
%%add_method_to Line

    def draw(self):
        jumpto(self.p1.x, self.p1.y)
        moveto(self.p2.x, self.p2.y)
```

Ca să arăt cum se folosește, voi crea o a doua linie, care reprezintă axa `y`.

```python
line2 = Line(start, end2)
print(line2)
```

```text
Line(Point(0, 0), Point(0, 150))
```

Și apoi desenăm axele.

```python
make_turtle()
line1.draw()
line2.draw()
```

![Desen](pictures/chap16-3.svg)

Pe măsură ce definim și desenăm mai multe obiecte, vom folosi din nou aceste linii.
Dar mai întâi hai să vorbim despre echivalența și identitatea obiectelor.

## Echivalență și identitate {#equivalence-and-identity}

Să zicem că facem două puncte cu aceleași coordonate.

```python
p1 = Point(200, 100)
p2 = Point(200, 100)
```

Dacă folosim operatorul `==` ca să le comparăm, obținem comportamentul implicit pentru tipurile definite de programator. Rezultatul e `True` doar dacă sunt același obiect, ceea ce nu sunt.

```python
p1 == p2
```

```text
False
```

Dacă vrem să schimbăm acest comportament, putem scrie o metodă specială numită `__eq__`, care definește ce înseamnă că două obiecte `Point` sunt egale.

```python
%%add_method_to Point

def __eq__(self, other):
    return (self.x == other.x) and (self.y == other.y)
```

Această definiție consideră două obiecte `Points` egale dacă atributele lor sunt egale.
Acum, când folosim operatorul `==`, el invocă metoda `__eq__`, care arată că `p1` și `p2` sunt considerate egale.

```python
p1 == p2
```

```text
True
```

Dar operatorul `is` arată în continuare că sunt obiecte diferite.

```python
p1 is p2
```

```text
False
```

Operatorul `is` nu poate fi redefinit. El verifică mereu dacă obiectele sunt identice.
Dar pentru tipurile definite de programator poți redefini operatorul `==` ca să verifice dacă obiectele sunt echivalente.
Și poți defini tu ce înseamnă echivalent.

## Crearea unui dreptunghi {#creating-a-rectangle}

Acum hai să definim o clasă care reprezintă și desenează dreptunghiuri.
Ca să păstrăm lucrurile simple, presupunem că dreptunghiurile sunt fie verticale, fie orizontale, nu înclinate.
Ce atribute crezi că ar trebui să folosim ca să stabilim poziția și dimensiunea unui dreptunghi?

Există cel puțin două variante:

-   Ai putea da lățimea și înălțimea dreptunghiului și poziția unui colț.

-   Ai putea da două colțuri opuse.

Deocamdată e greu de spus dacă una e mai bună decât cealaltă, așa că hai s-o implementăm pe prima.
Iată definiția clasei.

```python
class Rectangle:
    """Represents a rectangle. 

    attributes: width, height, corner.
    """
    def __init__(self, width, height, corner):
        self.width = width
        self.height = height
        self.corner = corner
        
    def __str__(self):
        return f'Rectangle({self.width}, {self.height}, {self.corner})'
```

Ca de obicei, metoda `__init__` atribuie parametrii unor atribute, iar `__str__` returnează o reprezentare ca string a obiectului.
Acum putem instanția un obiect `Rectangle`, folosind un `Point` ca poziție a colțului din stânga sus.

```python
corner = Point(30, 20)
box1 = Rectangle(100, 50, corner)
print(box1)
```

```text
Rectangle(100, 50, Point(30, 20))
```

Diagrama următoare arată starea acestui obiect.

![Diagramă](pictures/chap16-4.png)

Ca să desenăm un dreptunghi, vom folosi metoda următoare, care face patru obiecte `Point` ce reprezintă colțurile.

```python
%%add_method_to Rectangle

    def make_points(self):
        p1 = self.corner
        p2 = p1.translated(self.width, 0)
        p3 = p2.translated(0, self.height)
        p4 = p3.translated(-self.width, 0)
        return p1, p2, p3, p4
```

Apoi vom face patru obiecte `Line` care reprezintă laturile.

```python
%%add_method_to Rectangle

    def make_lines(self):
        p1, p2, p3, p4 = self.make_points()
        return Line(p1, p2), Line(p2, p3), Line(p3, p4), Line(p4, p1)
```

Apoi vom desena laturile.

```python
%%add_method_to Rectangle

    def draw(self):
        lines = self.make_lines()
        for line in lines:
            line.draw()
```

Iată un exemplu.

```python
make_turtle()
line1.draw()
line2.draw()
box1.draw()
```

![Desen](pictures/chap16-5.svg)

Figura include două linii care reprezintă axele.

## Modificarea dreptunghiurilor {#changing-rectangles}

Acum hai să ne uităm la două metode care modifică dreptunghiuri, `grow` și `translate`.
Vom vedea că `grow` merge cum ne așteptăm, dar `translate` are un bug subtil.
Vezi dacă îți dai seama care e înainte să-l explic.

`grow` primește două numere, `dwidth` și `dheight`, și le adună la atributele `width` și `height` ale dreptunghiului.

```python
%%add_method_to Rectangle

    def grow(self, dwidth, dheight):
        self.width += dwidth
        self.height += dheight
```

Iată un exemplu care arată efectul: face o copie a lui `box1` și invocă `grow` pe copie.

```python
box2 = copy(box1)
box2.grow(60, 40)
print(box2)
```

```text
Rectangle(160, 90, Point(30, 20))
```

Dacă desenăm `box1` și `box2`, putem confirma că `grow` merge cum ne așteptăm.

```python
make_turtle()
line1.draw()
line2.draw()
box1.draw()
box2.draw()
```

![Desen](pictures/chap16-6.svg)

Acum să vedem ce e cu `translate`.
Primește două numere, `dx` și `dy`, și mută dreptunghiul cu distanțele date pe direcțiile `x` și `y`.

```python
%%add_method_to Rectangle

    def translate(self, dx, dy):
        self.corner.translate(dx, dy)
```

Ca să arătăm efectul, vom muta `box2` la dreapta și în jos.

```python
box2.translate(30, 20)
print(box2)
```

```text
Rectangle(160, 90, Point(60, 40))
```

Acum hai să vedem ce se întâmplă dacă desenăm din nou `box1` și `box2`.

```python
make_turtle()
line1.draw()
line2.draw()
box1.draw()
box2.draw()
```

![Desen](pictures/chap16-7.svg)

Se pare că s-au mutat ambele dreptunghiuri, ceea ce nu voiam!
Secțiunea următoare explică ce a mers prost.

## Copia profundă {#deep-copy}

Când folosim `copy` ca să duplicăm `box1`, se copiază obiectul `Rectangle`, dar nu și obiectul `Point` pe care îl conține.
Așa că `box1` și `box2` sunt obiecte diferite, cum voiam.

```python
box1 is box2
```

```text
False
```

Dar atributele lor `corner` se referă la același obiect.

```python
box1.corner is box2.corner
```

```text
True
```

Diagrama următoare arată starea acestor obiecte.

![Diagramă](pictures/chap16-8.png)

Ce face `copy` se numește **copie superficială** (shallow copy), pentru că se copiază obiectul, dar nu și obiectele pe care le conține.
Drept urmare, dacă schimbi `width` sau `height` la un `Rectangle`, celălalt nu e afectat, dar dacă schimbi atributele obiectului `Point` comun, sunt afectate amândouă!
Comportamentul ăsta e derutant și duce ușor la erori.

Din fericire, modulul `copy` are și o altă funcție, numită `deepcopy`, care copiază nu doar obiectul, ci și obiectele la care se referă el, și obiectele la care se referă *acestea*, și tot așa. 
Operația asta se numește **copie profundă** (deep copy).

Ca să arătăm, pornim cu un `Rectangle` nou care conține un `Point` nou.

```python
corner = Point(20, 20)
box3 = Rectangle(100, 50, corner)
print(box3)
```

```text
Rectangle(100, 50, Point(20, 20))
```

Și facem o copie profundă.

```python
from copy import deepcopy

box4 = deepcopy(box3)
```

Putem confirma că cele două obiecte `Rectangle` se referă la obiecte `Point` diferite.

```python
box3.corner is box4.corner
```

```text
False
```

Pentru că `box3` și `box4` sunt obiecte complet separate, putem modifica unul fără să-l afectăm pe celălalt.
Ca să arătăm, vom muta `box3` și vom mări `box4`.

```python
box3.translate(50, 30)
box4.grow(100, 60)
```

Și putem confirma că efectul e cel așteptat.

```python
make_turtle()
line1.draw()
line2.draw()
box3.draw()
box4.draw()
```

![Desen](pictures/chap16-9.svg)

## Polimorfism {#polymorphism}

În exemplul anterior am invocat metoda `draw` pe două obiecte `Line` și pe două obiecte `Rectangle`.
Putem face același lucru mai concis dacă facem o listă de obiecte.

```python
shapes = [line1, line2, box3, box4]
```

Elementele acestei liste sunt de tipuri diferite, dar toate au o metodă `draw`, așa că putem parcurge lista și invoca `draw` pe fiecare.

```python
make_turtle()

for shape in shapes:
    shape.draw()
```

![Desen](pictures/chap16-10.svg)

La prima și a doua trecere prin buclă, `shape` se referă la un obiect `Line`, așa că atunci când e invocată `draw`, metoda care rulează e cea definită în clasa `Line`.

La a treia și a patra trecere prin buclă, `shape` se referă la un obiect `Rectangle`, așa că atunci când e invocată `draw`, metoda care rulează e cea definită în clasa `Rectangle`.

Într-un fel, fiecare obiect știe să se deseneze singur.
Această proprietate se numește **polimorfism**.
Cuvântul vine din rădăcini grecești care înseamnă „cu multe forme”.
În programarea orientată pe obiecte, polimorfismul e capacitatea unor tipuri diferite de a oferi aceleași metode, ceea ce face posibil să faci multe calcule, ca desenarea formelor, invocând aceeași metodă pe obiecte de tipuri diferite.

Ca exercițiu la finalul capitolului, vei defini o clasă nouă care reprezintă un cerc și are o metodă `draw`.
Apoi poți folosi polimorfismul ca să desenezi linii, dreptunghiuri și cercuri.

## Debugging {#debugging}

În acest capitol am dat peste un bug subtil, care a apărut pentru că am creat un `Point` comun pentru două obiecte `Rectangle` și apoi am modificat acel `Point`.
În general, există două moduri de a evita astfel de probleme: poți evita să împarți obiectele sau poți evita să le modifici.

Ca să eviți obiectele comune, poți folosi copia profundă, cum am făcut în acest capitol.

Ca să eviți modificarea obiectelor, gândește-te să înlocuiești funcțiile impure ca `translate` cu funcții pure ca `translated`.
De exemplu, iată o versiune a lui `translated` care creează un `Point` nou și nu-i modifică niciodată atributele.

```python
    def translated(self, dx=0, dy=0):
        x = self.x + dx
        y = self.y + dy
        return Point(x, y)
```

Python are funcționalități care fac mai ușor să eviți modificarea obiectelor.
Ele depășesc subiectul cărții, dar dacă ești curios, întreabă un asistent virtual: „Cum fac un obiect Python imutabil?”

Crearea unui obiect nou durează mai mult decât modificarea unuia existent, dar în practică diferența contează rar.
Programele care evită obiectele comune și funcțiile impure sunt adesea mai ușor de scris, de testat și de depanat, iar cel mai bun debugging e cel pe care nu trebuie să-l faci.

## Glosar {#glossary}

**copie superficială (shallow copy):**
O operație de copiere care nu copiază obiectele imbricate.

**copie profundă (deep copy):**
O operație de copiere care copiază și obiectele imbricate.

**polimorfism (polymorphism):**
Capacitatea unei metode sau a unui operator de a lucra cu obiecte de mai multe tipuri.

## Exerciții {#exercises}

```python
# This cell tells Jupyter to provide detailed debugging information
# when a runtime error occurs. Run it before working on the exercises.

%xmode Verbose
```

### Întreabă un asistent virtual {#ask-a-virtual-assistant}

Pentru toate exercițiile următoare, gândește-te să ceri ajutorul unui asistent virtual.
Dacă o faci, ar fi bine să incluzi în prompt definițiile claselor `Point`, `Line` și `Rectangle`. Altfel, asistentul va ghici ce atribute și funcții au, iar codul pe care îl generează nu va merge.

### Exercițiu {#exercise}

Scrie o metodă `__eq__` pentru clasa `Line` care returnează `True` dacă obiectele `Line` se referă la obiecte `Point` echivalente, în orice ordine.

Poți porni de la schița următoare.

```python
%%add_method_to Line

def __eq__(self, other):
    return None
```

Poți folosi aceste exemple ca să-ți testezi codul.

```python
start1 = Point(0, 0)
start2 = Point(0, 0)
end = Point(200, 100)
```

Acest exemplu ar trebui să dea `True`, pentru că obiectele `Line` se referă la obiecte `Point` echivalente, în aceeași ordine.

```python
line_a = Line(start1, end)
line_b = Line(start2, end)
line_a == line_b    # should be True
```

```text
True
```

```python
line_c = Line(end, start1)
line_a == line_c     # should be True
```

```text
True
```

Echivalența ar trebui să fie mereu tranzitivă, adică dacă `line_a` și `line_b` sunt echivalente, iar `line_a` și `line_c` sunt echivalente, atunci și `line_b` și `line_c` ar trebui să fie echivalente.

```python
line_b == line_c     # should be True
```

```text
True
```

Acest exemplu ar trebui să dea `False`, pentru că obiectele `Line` se referă la obiecte `Point` care nu sunt echivalente.

```python
line_d = Line(start1, start2)
line_a == line_d    # should be False
```

```text
False
```

### Exercițiu {#exercise-1}

Scrie o metodă a clasei `Line`, numită `midpoint`, care calculează mijlocul unui segment și returnează rezultatul ca obiect `Point`.

Poți porni de la schița următoare.

```python
%%add_method_to Line

    def midpoint(self):
        return Point(0, 0)
```

Poți folosi exemplele următoare ca să-ți testezi codul și să desenezi rezultatul.

```python
start = Point(0, 0)
end1 = Point(300, 0)
end2 = Point(0, 150)
line1 = Line(start, end1)
line2 = Line(start, end2)
```

```python
mid1 = line1.midpoint()
print(mid1)
```

```text
Point(150.0, 0.0)
```

```python
mid2 = line2.midpoint()
print(mid2)
```

```text
Point(0.0, 75.0)
```

```python
line3 = Line(mid1, mid2)
```

```python
make_turtle()

for shape in [line1, line2, line3]:
    shape.draw()
```

![Desen](pictures/chap16-11.svg)

### Exercițiu {#exercise-2}

Scrie o metodă a clasei `Rectangle`, numită `midpoint`, care găsește punctul din centrul unui dreptunghi și returnează rezultatul ca obiect `Point`.

Poți porni de la schița următoare.

```python
%%add_method_to Rectangle

    def midpoint(self):
        return Point(0, 0)
```

Poți folosi exemplul următor ca să-ți testezi codul.

```python
corner = Point(30, 20)
rectangle = Rectangle(100, 80, corner)
```

```python
mid = rectangle.midpoint()
print(mid)
```

```text
Point(80.0, 60.0)
```

```python
diagonal = Line(corner, mid)
```

```python
make_turtle()

for shape in [line1, line2, rectangle, diagonal]:
    shape.draw()
```

![Desen](pictures/chap16-12.svg)

### Exercițiu {#exercise-3}

Scrie o metodă a clasei `Rectangle`, numită `make_cross`, care:

1. Folosește `make_lines` ca să obțină o listă de obiecte `Line` care reprezintă cele patru laturi ale dreptunghiului.

2. Calculează mijloacele celor patru linii.

3. Face și returnează o listă cu două obiecte `Line` care reprezintă liniile ce unesc mijloacele opuse, formând o cruce prin mijlocul dreptunghiului.

Poți porni de la această schiță.

```python
%%add_method_to Rectangle

    def make_diagonals(self):
        return []
```

Poți folosi exemplul următor ca să-ți testezi codul.

```python
corner = Point(30, 20)
rectangle = Rectangle(100, 80, corner)
```

```python
lines = rectangle.make_cross()
```

```python
make_turtle()

rectangle.draw()
for line in lines:
    line.draw()
```

![Desen](pictures/chap16-13.svg)

### Exercițiu {#exercise-4}

Scrie definiția unei clase numite `Circle`, cu atributele `center` și `radius`, unde `center` e un obiect Point, iar `radius` e un număr.
Include metodele speciale `__init__` și `__str__` și o metodă numită `draw`, care folosește funcții din `jupyturtle` ca să deseneze cercul.

Poți folosi funcția următoare, care e o versiune a funcției `circle` pe care am scris-o în Capitolul 4.

```python
from jupyturtle import make_turtle, forward, left, right
import math
    
def draw_circle(radius):
    circumference = 2 * math.pi * radius
    n = 30
    length = circumference / n
    angle = 360 / n
    left(angle / 2)
    for i in range(n):
        forward(length)
        left(angle)
```

Poți folosi exemplul următor ca să-ți testezi codul.
Pornim cu un `Rectangle` pătrat, cu lățimea și înălțimea `100`.

```python
corner = Point(20, 20)
rectangle = Rectangle(100, 100, corner)
```

Codul următor ar trebui să creeze un `Circle` care încape în pătrat.

```python
center = rectangle.midpoint()
radius = rectangle.height / 2

circle = Circle(center, radius)
print(circle)
```

```text
Circle(Point(70.0, 70.0), 50.0)
```

Dacă totul a mers bine, codul următor ar trebui să deseneze cercul în interiorul pătratului (atingând toate cele patru laturi).

```python
make_turtle(delay=0.01)

rectangle.draw()
circle.draw()
```

![Desen](pictures/chap16-14.svg)

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
