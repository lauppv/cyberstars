Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Funcții și interfețe {#functions-and-interfaces}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap04.ipynb)

Acest capitol prezintă un modul numit `jupyturtle`, cu care poți face desene simple dând instrucțiuni unei țestoase imaginare.
Vom folosi acest modul ca să scriem funcții care desenează pătrate, poligoane și cercuri, și ca să arătăm ce înseamnă **proiectarea interfeței**, adică un mod de a proiecta funcții care lucrează împreună.

## Modulul jupyturtle {#the-jupyturtle-module}

Ca să folosim modulul `jupyturtle`, îl putem importa așa.

```python
import jupyturtle
```

Acum putem folosi funcțiile definite în modul, cum ar fi `make_turtle` și `forward`.

```python
jupyturtle.make_turtle()
jupyturtle.forward(100)
```

![Desen](pictures/chap04-1.svg)

`make_turtle` creează o **pânză** (canvas), adică un spațiu pe ecran în care putem desena, și o țestoasă, reprezentată printr-o carapace rotundă și un cap triunghiular.
Cercul arată unde se află țestoasa, iar triunghiul arată direcția în care se uită.

`forward` mută țestoasa pe o distanță dată, în direcția în care se uită, și desenează pe drum un segment de linie.
Distanța se măsoară în unități arbitrare. Mărimea reală depinde de ecranul calculatorului tău.

Vom folosi de multe ori funcții definite în modulul `jupyturtle`, așa că ar fi bine să nu trebuiască să scriem de fiecare dată numele modulului.
Se poate, dacă importăm modulul așa.

```python
from jupyturtle import make_turtle, forward
```

Această variantă a instrucțiunii import importă `make_turtle` și `forward` din modulul `jupyturtle`, ca să le putem apela așa.

```python
make_turtle()
forward(100)
```

![Desen](pictures/chap04-2.svg)

`jupyturtle` ne mai dă două funcții pe care le vom folosi, numite `left` și `right`.
Le importăm așa.

```python
from jupyturtle import left, right
```

`left` face țestoasa să se întoarcă la stânga. Primește un argument, unghiul de întoarcere, în grade.
De exemplu, putem face o întoarcere de 90 de grade la stânga așa.

```python
make_turtle()
forward(50)
left(90)
forward(50)
```

![Desen](pictures/chap04-3.svg)

Acest program mută țestoasa spre est și apoi spre nord, lăsând în urmă două segmente de linie.
Înainte să mergi mai departe, vezi dacă poți modifica programul de mai sus ca să facă un pătrat.

## Cum facem un pătrat {#making-a-square}

Iată o variantă de a face un pătrat.

```python
make_turtle()

forward(50)
left(90)

forward(50)
left(90)

forward(50)
left(90)

forward(50)
left(90)
```

![Desen](pictures/chap04-4.svg)

Pentru că acest program repetă aceeași pereche de linii de patru ori, putem face același lucru mai concis cu o buclă `for`.

```python
make_turtle()
for i in range(4):
    forward(50)
    left(90)
```

![Desen](pictures/chap04-5.svg)

## Încapsulare și generalizare {#encapsulation-and-generalization}

Să luăm codul care desenează pătratul din secțiunea anterioară și să-l punem într-o funcție numită `square`.

```python
def square():
    for i in range(4):
        forward(50)
        left(90)
```

Acum putem apela funcția așa.

```python
make_turtle()
square()
```

![Desen](pictures/chap04-6.svg)

Când împachetezi o bucată de cod într-o funcție, faci **încapsulare**.
Unul dintre avantajele încapsulării este că dă un nume codului, iar numele servește drept un fel de documentație. Un alt avantaj este că, dacă refolosești codul, e mai concis să apelezi o funcție de două ori decât să copiezi și să lipești corpul ei!

În varianta de acum, latura pătratului are mereu `50`.
Dacă vrem să desenăm pătrate de mărimi diferite, putem primi lungimea laturilor ca parametru.

```python
def square(length):
    for i in range(4):
        forward(length)
        left(90)
```

Acum putem desena pătrate de mărimi diferite.

```python
make_turtle()
square(30)
square(60)
```

![Desen](pictures/chap04-7.svg)

Când adaugi un parametru unei funcții, faci **generalizare**, pentru că funcția devine mai generală: în varianta anterioară, pătratul are mereu aceeași mărime; în varianta asta poate avea orice mărime.

Dacă mai adăugăm un parametru, o putem face și mai generală.
Funcția următoare desenează poligoane regulate cu un număr dat de laturi.

```python
def polygon(n, length):
    angle = 360 / n
    for i in range(n):
        forward(length)
        left(angle)
```

Într-un poligon regulat cu `n` laturi, unghiul dintre două laturi vecine este de `360 / n` grade.

Exemplul următor desenează un poligon cu `7` laturi, fiecare de lungime `30`.

```python
make_turtle()
polygon(7, 30)
```

![Desen](pictures/chap04-8.svg)

Când o funcție are mai mult de câteva argumente numerice, e ușor să uiți ce reprezintă ele sau în ce ordine trebuie date.
Poate fi o idee bună să scrii și numele parametrilor în lista de argumente.

```python
make_turtle()
polygon(n=7, length=30)
```

Acestea se numesc uneori „argumente numite” (named arguments), pentru că includ numele parametrilor.
Dar în Python li se spune mai des **argumente cu nume** (keyword arguments; să nu le confunzi cu cuvintele cheie, keywords, din Python, ca `for` și `def`).

Această folosire a operatorului de atribuire, `=`, ne amintește cum funcționează argumentele și parametrii. Când apelezi o funcție, argumentele sunt atribuite parametrilor.

## Aproximarea unui cerc {#approximating-a-circle}

Acum să presupunem că vrem să desenăm un cerc.
Putem face asta, aproximativ, desenând un poligon cu foarte multe laturi, astfel încât fiecare latură să fie atât de mică încât abia să se vadă.
Iată o funcție care folosește `polygon` ca să deseneze un poligon cu `30` de laturi care aproximează un cerc.

```python
import math

def circle(radius):
    circumference = 2 * math.pi * radius
    n = 30
    length = circumference / n
    polygon(n, length)
```

`circle` primește ca parametru raza cercului.
Calculează `circumference`, adică circumferința unui cerc cu raza dată.
`n` este numărul de laturi, deci `circumference / n` este lungimea fiecărei laturi.

Funcția aceasta s-ar putea să ruleze mult timp.
O putem grăbi apelând `make_turtle` cu un argument cu nume, `delay`, care stabilește cât timp, în secunde, așteaptă țestoasa după fiecare pas.
Valoarea implicită este `0.2` secunde. Dacă o punem la `0.02`, merge cam de 10 ori mai repede.

```python
make_turtle(delay=0.02)
circle(30)
```

![Desen](pictures/chap04-9.svg)

O limită a acestei soluții este că `n` e o constantă, ceea ce înseamnă
că la cercurile foarte mari laturile sunt prea lungi, iar la cercurile
mici pierdem timp desenând laturi foarte scurte.
O variantă ar fi să generalizăm funcția primind `n` ca parametru.
Dar deocamdată să rămânem la ceva simplu.

## Refactorizare {#refactoring}

Acum să scriem o variantă mai generală a lui `circle`, numită `arc`, care primește un al doilea parametru, `angle`, și desenează un arc de cerc care acoperă unghiul dat.
De exemplu, dacă `angle` este `360` de grade, desenează un cerc întreg. Dacă `angle` este `180` de grade, desenează un semicerc.

Ca să scriem `circle`, am putut refolosi `polygon`, pentru că un poligon cu multe laturi aproximează bine un cerc.
Dar nu putem folosi `polygon` ca să scriem `arc`.

În schimb, vom crea o variantă mai generală a lui `polygon`, numită `polyline`.

```python
def polyline(n, length, angle):
    for i in range(n):
        forward(length)
        left(angle)
```

`polyline` primește ca parametri numărul de segmente de desenat, `n`, lungimea segmentelor, `length`, și unghiul dintre ele, `angle`.

Acum putem rescrie `polygon` ca să folosească `polyline`.

```python
def polygon(n, length):
    angle = 360.0 / n
    polyline(n, length, angle)
```

Și putem folosi `polyline` ca să scriem `arc`.

```python
def arc(radius, angle):
    arc_length = 2 * math.pi * radius * angle / 360
    n = 30
    length = arc_length / n
    step_angle = angle / n
    polyline(n, length, step_angle)
```

`arc` seamănă cu `circle`, doar că el calculează `arc_length`, care este o fracțiune din circumferința unui cerc.

În sfârșit, putem rescrie `circle` ca să folosească `arc`.

```python
def circle(radius):
    arc(radius,  360)
```

Ca să verificăm că aceste funcții merg cum ne așteptăm, le vom folosi ca să desenăm ceva ce seamănă cu un melc.
Cu `delay=0`, țestoasa merge cât de repede poate.

```python
make_turtle(delay=0)
polygon(n=20, length=9)
arc(radius=70, angle=70)
circle(radius=10)
```

![Desen](pictures/chap04-10.svg)

În acest exemplu, am pornit de la cod care mergea și l-am reorganizat în alte funcții.
Schimbările de felul acesta, care îmbunătățesc codul fără să-i schimbe comportamentul, se numesc **refactorizare**.

Dacă am fi plănuit dinainte, poate am fi scris întâi `polyline` și am fi evitat refactorizarea, dar de multe ori, la începutul unui proiect, nu știi destule ca să proiectezi toate funcțiile.
Odată ce începi să scrii cod, înțelegi mai bine problema.
Uneori, refactorizarea e un semn că ai învățat ceva.

## Diagrama de stivă {#stack-diagram}

Când apelăm `circle`, ea apelează `arc`, care apelează `polyline`.
Putem folosi o diagramă de stivă ca să arătăm această succesiune de apeluri de funcție și parametrii fiecăruia.

![Diagramă](pictures/chap04-11.png)

Observă că valoarea lui `angle` din `polyline` este diferită de valoarea lui `angle` din `arc`.
Parametrii sunt locali, adică poți folosi același nume de parametru în funcții diferite; în fiecare funcție e o altă variabilă și poate să se refere la o altă valoare.

## Un plan de dezvoltare {#a-development-plan}

Un **plan de dezvoltare** este un proces de scriere a programelor.
Procesul pe care l-am folosit în acest capitol este „încapsulare și generalizare”.
Pașii acestui proces sunt:

1.  Începe prin a scrie un program mic, fără definiții de funcții.

2.  După ce programul merge, găsește în el o bucată care are sens de sine stătătoare,
    încapsulează bucata într-o funcție și dă-i un nume.

3.  Generalizează funcția adăugând parametrii potriviți.

4.  Repetă pașii 1-3 până ai un set de funcții care merg.

5.  Caută ocazii să îmbunătățești programul prin refactorizare. De
    exemplu, dacă ai cod asemănător în mai multe locuri, gândește-te
    să-l muți într-o funcție suficient de generală.

Procesul acesta are unele dezavantaje, vom vedea alternative mai târziu, dar poate fi util dacă nu știi dinainte cum să împarți programul în funcții.
Abordarea asta te lasă să proiectezi pe măsură ce înaintezi.

Proiectarea unei funcții are două părți:

* **Interfața** este felul în care se folosește funcția, inclusiv numele ei, parametrii pe care îi primește și ce ar trebui să facă funcția.

* **Implementarea** este felul în care funcția face ce ar trebui să facă.

De exemplu, iată prima variantă de `circle` pe care am scris-o, care folosește `polygon`.

```python
def circle(radius):
    circumference = 2 * math.pi * radius
    n = 30
    length = circumference / n
    polygon(n, length)
```

Și iată varianta refactorizată, care folosește `arc`.

```python
def circle(radius):
    arc(radius,  360)
```

Aceste două funcții au aceeași interfață, primesc aceiași parametri și fac același lucru, dar au implementări diferite.

## Docstring-uri {#docstrings}

Un **docstring** este un string de la începutul unei funcții care explică interfața („doc” vine de la „documentation”, adică documentație).
Iată un exemplu:

```python
def polyline(n, length, angle):
    """Draws line segments with the given length and angle between them.
    
    n: integer number of line segments
    length: length of the line segments
    angle: angle between segments (in degrees)
    """    
    for i in range(n):
        forward(length)
        left(angle)
```

Prin convenție, docstring-urile sunt string-uri între ghilimele triple, numite și **string-uri pe mai multe linii**, pentru că ghilimelele triple îi permit string-ului să se întindă pe mai multe linii.

Un docstring ar trebui:

* Să explice pe scurt ce face funcția, fără să intre în detaliile felului în care lucrează,

* Să explice ce efect are fiecare parametru asupra comportamentului funcției și

* Să spună de ce tip ar trebui să fie fiecare parametru, dacă nu e evident.

Scrierea acestui fel de documentație este o parte importantă a proiectării interfeței.
O interfață bine proiectată ar trebui să fie ușor de explicat; dacă îți vine greu să explici una dintre funcțiile tale, poate că interfața ar putea fi îmbunătățită.

## Debugging {#debugging}

O interfață e ca un contract între o funcție și cel care o apelează.
Apelantul se angajează să dea anumite argumente, iar funcția se angajează
să facă o anumită treabă.

De exemplu, `polyline` cere trei argumente: `n` trebuie să fie un număr întreg; `length` ar trebui să fie un număr pozitiv; iar `angle` trebuie să fie un număr, înțeles ca fiind în grade.

Aceste cerințe se numesc **precondiții**, pentru că ar trebui să fie adevărate înainte ca funcția să înceapă să ruleze. Invers, condițiile de la sfârșitul funcției sunt **postcondiții**.
Postcondițiile includ efectul dorit al funcției (cum ar fi desenarea segmentelor de linie) și orice efecte secundare (cum ar fi mutarea țestoasei sau alte schimbări).

Precondițiile sunt responsabilitatea apelantului. Dacă apelantul încalcă o precondiție și funcția nu merge cum trebuie, bug-ul e în apelant, nu în funcție.

Dacă precondițiile sunt îndeplinite și postcondițiile nu, bug-ul e în funcție. Dacă precondițiile și postcondițiile tale sunt clare, te pot ajuta la debugging.

## Glosar {#glossary}

**proiectarea interfeței (interface design):**
Un proces de proiectare a interfeței unei funcții, care include parametrii pe care ar trebui să-i primească.

**pânză (canvas):**
O fereastră folosită pentru a afișa elemente grafice, printre care linii, cercuri, dreptunghiuri și alte forme.

**încapsulare (encapsulation):**
 Procesul prin care o secvență de instrucțiuni devine o definiție de funcție.

**generalizare (generalization):**
 Procesul prin care înlocuiești ceva specific fără rost (cum ar fi un număr) cu ceva general cât trebuie (cum ar fi o variabilă sau un parametru).

**argument cu nume (keyword argument):**
Un argument care include numele parametrului.

**refactorizare (refactoring):**
 Procesul prin care modifici un program care merge ca să îmbunătățești interfețele funcțiilor și alte calități ale codului.

**plan de dezvoltare (development plan):**
Un proces de scriere a programelor.

**docstring:**
 Un string care apare la începutul unei definiții de funcție și documentează interfața funcției.

**string pe mai multe linii (multiline string):**
Un string între ghilimele triple, care se poate întinde pe mai multe linii ale unui program.

**precondiție (precondition):**
 O cerință pe care apelantul ar trebui să o îndeplinească înainte să înceapă o funcție.

**postcondiție (postcondition):**
 O cerință pe care funcția ar trebui să o îndeplinească înainte să se termine.

## Exerciții {#exercises}

```python
# This cell tells Jupyter to provide detailed debugging information
# when a runtime error occurs. Run it before working on the exercises.

%xmode Verbose
```

```text
Exception reporting mode: Verbose
```

Pentru exercițiile de mai jos, mai sunt câteva funcții ale țestoasei pe care s-ar putea să vrei să le folosești.

* `penup` ridică pixul imaginar al țestoasei, ca să nu lase urmă când se mișcă.

* `pendown` pune pixul înapoi jos.

Funcția următoare folosește `penup` și `pendown` ca să mute țestoasa fără să lase urmă.

```python
from jupyturtle import penup, pendown

def jump(length):
    """Move forward length units without leaving a trail.
    
    Postcondition: Leaves the pen down.
    """
    penup()
    forward(length)
    pendown()
```

### Exercițiu {#exercise}

Scrie o funcție numită `rectangle` care desenează un dreptunghi cu laturile de lungimi date.
De exemplu, iată un dreptunghi lat de `80` de unități și înalt de `40`.

![Desen](pictures/chap04-12.svg)

### Exercițiu {#exercise-1}

Scrie o funcție numită `rhombus` care desenează un romb cu o lungime dată a laturii și un unghi interior dat. De exemplu, iată un romb cu latura de `50` și un unghi interior de `60` de grade.

![Desen](pictures/chap04-13.svg)

### Exercițiu {#exercise-2}

Acum scrie o funcție mai generală, numită `parallelogram`, care desenează un patrulater cu laturile paralele. Apoi rescrie `rectangle` și `rhombus` ca să folosească `parallelogram`.

![Desen](pictures/chap04-14.svg)

### Exercițiu {#exercise-3}

Scrie un set de funcții, suficient de generale, care pot desena forme ca aceasta.

![](pictures/jupyturtle_pie.png)

Indiciu: Scrie o funcție numită `triangle` care desenează o felie triunghiulară, apoi o funcție numită `draw_pie` care folosește `triangle`.

### Exercițiu {#exercise-4}

Scrie un set de funcții, suficient de generale, care pot desena flori ca aceasta.

![](pictures/jupyturtle_flower.png)

Indiciu: Folosește `arc` ca să scrii o funcție numită `petal`, care desenează o petală de floare.

### Întreabă un asistent virtual {#ask-a-virtual-assistant}

În Python există mai multe module ca `jupyturtle`, iar cel pe care l-am folosit în acest capitol a fost adaptat pentru cartea asta.
Așa că, dacă ceri ajutor unui asistent virtual, nu va ști ce modul să folosească.
Dar dacă îi dai câteva exemple cu care să lucreze, probabil se va descurca.
De exemplu, încearcă acest prompt și vezi dacă poate scrie o funcție care desenează o spirală:

```
The following program uses a turtle graphics module to draw a circle:

from jupyturtle import make_turtle, forward, left
import math

def polygon(n, length):
    angle = 360 / n
    for i in range(n):
        forward(length)
        left(angle)
        
def circle(radius):
    circumference = 2 * math.pi * radius
    n = 30
    length = circumference / n
    polygon(n, length)
    
make_turtle(delay=0)
circle(30)

Write a function that draws a spiral.
```

Ține minte că rezultatul ar putea folosi lucruri pe care nu le-am văzut încă și ar putea avea erori.
Copiază codul de la asistentul virtual și vezi dacă îl poți face să meargă.
Dacă n-ai primit ce voiai, încearcă să modifici promptul.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
