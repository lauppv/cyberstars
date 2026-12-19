Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).


# Clase și metode {#classes-and-methods}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap15.ipynb)

Python e un **limbaj orientat pe obiecte**, adică are funcționalități care susțin programarea orientată pe obiecte, care se definește prin aceste caracteristici:

-   Cea mai mare parte a calculelor e exprimată prin operații pe obiecte.

-   Obiectele reprezintă adesea lucruri din lumea reală, iar metodele corespund adesea felului în care lucrurile din lumea reală interacționează.

-   Programele conțin definiții de clase și de metode.

De exemplu, în capitolul anterior am definit o clasă `Time` care corespunde felului în care oamenii notează ora din zi și am definit funcții care corespund lucrurilor pe care oamenii le fac cu orele.
Dar nu exista nicio legătură explicită între definiția clasei `Time` și definițiile de funcții care urmau după ea.
Putem face legătura explicită dacă rescriem o funcție ca **metodă**, adică o funcție definită în interiorul definiției unei clase.

## Definirea metodelor {#defining-methods}

În capitolul anterior am definit o clasă numită `Time` și am scris o funcție numită `print_time` care afișează o oră din zi.

```python
class Time:
    """Represents the time of day."""

def print_time(time):
    s = f'{time.hour:02d}:{time.minute:02d}:{time.second:02d}'
    print(s)
```

Ca să facem din `print_time` o metodă, tot ce avem de făcut e să mutăm definiția
funcției în interiorul definiției clasei. Observă schimbarea de
indentare.

În același timp, schimbăm numele parametrului din `time` în `self`.
Schimbarea nu e obligatorie, dar prin convenție primul parametru al unei metode se numește `self`.

```python
class Time:
    """Represents the time of day."""    

    def print_time(self):
        s = f'{self.hour:02d}:{self.minute:02d}:{self.second:02d}'
        print(s)
```

Ca să apelezi această metodă, trebuie să dai ca argument un obiect `Time`.
Iată funcția pe care o vom folosi ca să facem un obiect `Time`.

```python
def make_time(hour, minute, second):
    time = Time()
    time.hour = hour
    time.minute = minute
    time.second = second
    return time
```

Și iată o instanță `Time`.

```python
start = make_time(9, 40, 0)
```

Acum există două moduri de a apela `print_time`. Primul mod (și cel mai
puțin folosit) e să folosești sintaxa de funcție.

```python
Time.print_time(start)
```

```text
09:40:00
```

În această versiune, `Time` e numele clasei, `print_time` e numele metodei, iar `start` e dat ca parametru.
Al doilea mod (și cel mai firesc în Python) e să folosești sintaxa de metodă:

```python
start.print_time()
```

```text
09:40:00
```

În această versiune, `start` e obiectul pe care e invocată metoda, numit **receptor** (receiver), după analogia că a invoca o metodă e ca și cum ai trimite un mesaj unui obiect.

Indiferent de sintaxă, comportamentul metodei e același.
Receptorul e atribuit primului parametru, așa că în interiorul metodei `self` se referă la același obiect ca `start`.

## Încă o metodă {#another-method}

Iată funcția `time_to_int` din capitolul anterior.

```python
def time_to_int(time):
    minutes = time.hour * 60 + time.minute
    seconds = minutes * 60 + time.second
    return seconds
```

Și iată o versiune rescrisă ca metodă.

```python
%%add_method_to Time

    def time_to_int(self):
        minutes = self.hour * 60 + self.minute
        seconds = minutes * 60 + self.second
        return seconds
```

Prima linie folosește comanda specială `add_method_to`, care adaugă o metodă unei clase definite deja.
Comanda merge într-un notebook Jupyter, dar nu face parte din Python, așa că nu va merge în alte medii.
În mod normal, toate metodele unei clase sunt în interiorul definiției clasei, așa că sunt definite odată cu clasa.
Dar pentru cartea asta e util să definim câte o metodă pe rând.

Ca în exemplul anterior, definiția metodei e indentată, iar numele parametrului e `self`.
În rest, metoda e identică cu funcția.
Iată cum o invocăm.

```python
start.time_to_int()
```

```text
34800
```

De obicei spunem că „apelăm” o funcție și „invocăm” o metodă, dar înseamnă același lucru.

## Metode statice {#static-methods}

Ca alt exemplu, să ne uităm la funcția `int_to_time`.
Iată versiunea din capitolul anterior.

```python
def int_to_time(seconds):
    minute, second = divmod(seconds, 60)
    hour, minute = divmod(minute, 60)
    return make_time(hour, minute, second)
```

Funcția primește ca parametru `seconds` și returnează un obiect `Time` nou.
Dacă o transformăm într-o metodă a clasei `Time`, trebuie s-o invocăm pe un obiect `Time`.
Dar dacă tocmai încercăm să creăm un obiect `Time` nou, pe ce ar trebui s-o invocăm?

Putem rezolva această problemă de tipul „oul sau găina” cu o **metodă statică**, adică o metodă care nu are nevoie de o instanță a clasei ca să fie invocată.
Iată cum rescriem funcția ca metodă statică.

```python
%%add_method_to Time

    def int_to_time(seconds):
        minute, second = divmod(seconds, 60)
        hour, minute = divmod(minute, 60)
        return make_time(hour, minute, second)
```

Fiindcă e o metodă statică, nu are `self` ca parametru.
Ca s-o invocăm, folosim `Time`, care e obiectul clasă.

```python
start = Time.int_to_time(34800)
```

Rezultatul e un obiect nou care reprezintă ora 9:40.

```python
start.print_time()
```

```text
09:40:00
```

Acum că avem `Time.int_to_time`, o putem folosi ca să scriem `add_time` ca metodă.
Iată funcția din capitolul anterior.

```python
def add_time(time, hours, minutes, seconds):
    duration = make_time(hours, minutes, seconds)
    seconds = time_to_int(time) + time_to_int(duration)
    return int_to_time(seconds)
```

Și iată o versiune rescrisă ca metodă.

```python
%%add_method_to Time

    def add_time(self, hours, minutes, seconds):
        duration = make_time(hours, minutes, seconds)
        seconds = Time.time_to_int(self) + Time.time_to_int(duration)
        return Time.int_to_time(seconds)
```

`add_time` are `self` ca parametru pentru că nu e o metodă statică.
E o metodă obișnuită, numită și **metodă de instanță**.
Ca s-o invocăm, avem nevoie de o instanță `Time`.

```python
end = start.add_time(1, 32, 0)
end.print_time()
```

```text
11:12:00
```

## Compararea obiectelor Time {#comparing-time-objects}

Ca încă un exemplu, să scriem `is_after` ca metodă.
Iată funcția `is_after`, care e soluția unui exercițiu din capitolul anterior.

```python
def is_after(t1, t2):
    return time_to_int(t1) > time_to_int(t2)
```

Și iat-o ca metodă.

```python
%%add_method_to Time

    def is_after(self, other):
        return self.time_to_int() > other.time_to_int()
```

Pentru că comparăm două obiecte, iar primul parametru e `self`, pe al doilea îl vom numi `other`.
Ca să folosim metoda, trebuie s-o invocăm pe un obiect și să dăm
celălalt obiect ca argument.

```python
end.is_after(start)
```

```text
True
```

Un lucru frumos la sintaxa asta e că se citește aproape ca o întrebare:
„`end` e după `start`?”

## Metoda `__str__` {#the-\_\_str\_\_-method}

Când scrii o metodă, îi poți da aproape orice nume vrei.
Totuși, unele nume au semnificații speciale.
De exemplu, dacă un obiect are o metodă numită `__str__`, Python folosește metoda asta ca să transforme obiectul într-un string.
De exemplu, iată o metodă `__str__` pentru un obiect oră.

```python
%%add_method_to Time

    def __str__(self):
        s = f'{self.hour:02d}:{self.minute:02d}:{self.second:02d}'
        return s
```

Metoda seamănă cu `print_time` din capitolul anterior, doar că returnează string-ul în loc să-l afișeze.

Poți invoca metoda în modul obișnuit.

```python
end.__str__()
```

```text
'11:12:00'
```

Dar Python o poate invoca și în locul tău.
Dacă folosești funcția predefinită `str` ca să transformi un obiect `Time` într-un string, Python folosește metoda `__str__` din clasa `Time`.

```python
str(end)
```

```text
'11:12:00'
```

Și face același lucru dacă afișezi un obiect `Time` cu print.

```python
print(end)
```

```text
11:12:00
```

Metodele ca `__str__` se numesc **metode speciale**.
Le recunoști pentru că numele lor încep și se termină cu două underscore-uri.

## Metoda init {#the-init-method}

Cea mai specială dintre metodele speciale e `__init__`, numită așa pentru că inițializează atributele unui obiect nou.
O metodă `__init__` pentru clasa `Time` ar putea arăta așa:

```python
%%add_method_to Time

    def __init__(self, hour=0, minute=0, second=0):
        self.hour = hour
        self.minute = minute
        self.second = second
```

Acum, când instanțiem un obiect `Time`, Python invocă `__init__` și îi dă mai departe argumentele.
Așa că putem crea un obiect și îi putem inițializa atributele în același timp.

```python
time = Time(9, 40, 0)
print(time)
```

```text
09:40:00
```

În acest exemplu, parametrii sunt opționali, așa că dacă apelezi `Time` fără argumente,
primești valorile implicite.

```python
time = Time()
print(time)
```

```text
00:00:00
```

Dacă dai un argument, el înlocuiește valoarea lui `hour`:

```python
time = Time(9)
print(time)
```

```text
09:00:00
```

Dacă dai două argumente, ele înlocuiesc `hour` și `minute`.

```python
time = Time(9, 45)
print(time)
```

```text
09:45:00
```

Iar dacă dai trei argumente, ele înlocuiesc toate cele trei valori
implicite.

Când scriu o clasă nouă, aproape întotdeauna încep cu `__init__`, care face mai ușoară crearea obiectelor, și cu `__str__`, care e util la debugging.

## Supraîncărcarea operatorilor {#operator-overloading}

Dacă definești alte metode speciale, poți stabili comportamentul
operatorilor pe tipurile definite de programator. De exemplu, dacă definești
o metodă numită `__add__` pentru clasa `Time`, poți folosi operatorul `+`
pe obiecte Time.

Iată o metodă `__add__`.

```python
%%add_method_to Time

    def __add__(self, other):
        seconds = self.time_to_int() + other.time_to_int()
        return Time.int_to_time(seconds)
```

O putem folosi așa.

```python
duration = Time(1, 32)
end = start + duration
print(end)
```

```text
11:12:00
```

Se întâmplă multe când rulăm aceste trei linii de cod:

* Când instanțiem un obiect `Time`, e invocată metoda `__init__`.

* Când folosim operatorul `+` cu un obiect `Time`, e invocată metoda lui `__add__`.

* Iar când afișăm un obiect `Time`, e invocată metoda lui `__str__`.

Schimbarea comportamentului unui operator astfel încât să meargă cu tipuri definite de programator se numește **supraîncărcarea operatorilor**.
Pentru fiecare operator, ca `+`, există o metodă specială corespunzătoare, ca `__add__`.

## Debugging {#debugging}

Un obiect `Time` e valid dacă valorile lui `minute` și `second` sunt între `0` și `60`, inclusiv `0`, dar fără `60`, și dacă `hour` e pozitiv.
De asemenea, `hour` și `minute` ar trebui să fie valori întregi, dar am putea permite ca `second` să aibă o parte zecimală.
Cerințe ca acestea se numesc **invarianți**, pentru că ar trebui să fie mereu adevărate.
Altfel spus, dacă nu sunt adevărate, ceva a mers prost.

Codul care verifică invarianții te poate ajuta să descoperi erorile și să le găsești cauzele.
De exemplu, ai putea avea o metodă ca `is_valid` care primește un obiect Time și returnează `False` dacă acesta încalcă un invariant.

```python
%%add_method_to Time

    def is_valid(self):
        if self.hour < 0 or self.minute < 0 or self.second < 0:
            return False
        if self.minute >= 60 or self.second >= 60:
            return False
        if not isinstance(self.hour, int):
            return False
        if not isinstance(self.minute, int):
            return False
        return True
```

Apoi, la începutul fiecărei metode, poți verifica argumentele ca să te asiguri că sunt valide.

```python
%%add_method_to Time

    def is_after(self, other):
        assert self.is_valid(), 'self is not a valid Time'
        assert other.is_valid(), 'other is not a valid Time'
        return self.time_to_int() > other.time_to_int()
```

Instrucțiunea `assert` evaluează expresia care urmează. Dacă rezultatul e `True`, nu face nimic; dacă rezultatul e `False`, produce o `AssertionError`.
Iată un exemplu.

```python
duration = Time(minute=132)
print(duration)
```

```text
00:132:00
```

```python
start.is_after(duration)
```

```text
AssertionError: other is not a valid Time
```

Instrucțiunile `assert` sunt utile pentru că separă codul care se ocupă de situațiile normale de codul care verifică erorile.

## Glosar {#glossary}

**limbaj orientat pe obiecte (object-oriented language):**
Un limbaj care are funcționalități care susțin programarea orientată pe obiecte, în special tipuri definite de utilizator.

**metodă (method):**
O funcție definită în interiorul definiției unei clase și invocată pe instanțe ale acelei clase.

**receptor (receiver):**
Obiectul pe care e invocată o metodă.

**metodă statică (static method):**
O metodă care poate fi invocată fără un obiect ca receptor.

**metodă de instanță (instance method):**
O metodă care trebuie invocată cu un obiect ca receptor.

**metodă specială (special method):**
O metodă care schimbă felul în care operatorii și unele funcții lucrează cu un obiect.

**supraîncărcarea operatorilor (operator overloading):**
Procesul prin care folosim metode speciale ca să schimbăm felul în care operatorii lucrează cu tipuri definite de utilizator.

**invariant (invariant):**
 O condiție care ar trebui să fie mereu adevărată în timpul execuției unui program.

## Exerciții {#exercises}

```python
# This cell tells Jupyter to provide detailed debugging information
# when a runtime error occurs. Run it before working on the exercises.

%xmode Verbose
```

```text
Exception reporting mode: Verbose
```

### Întreabă un asistent virtual {#ask-a-virtual-assistant}

Pentru mai multe informații despre metodele statice, întreabă un asistent virtual:

* „Care e diferența dintre o metodă de instanță și o metodă statică?”

* „De ce se numesc metodele statice statice?”

Dacă îi ceri unui asistent virtual să genereze o metodă statică, rezultatul va începe probabil cu `@staticmethod`, care e un „decorator” ce arată că e o metodă statică.
Decoratorii nu sunt explicați în cartea asta, dar dacă ești curios, poți cere mai multe informații unui asistent virtual.

În acest capitol am rescris mai multe funcții ca metode.
Asistenții virtuali se descurcă de obicei bine la acest gen de transformare a codului.
De exemplu, lipește funcția următoare într-un asistent virtual și cere-i: „Rescrie această funcție ca metodă a clasei `Time`.”

```python
def subtract_time(t1, t2):
    return time_to_int(t1) - time_to_int(t2)
```

### Exercițiu {#exercise}

În capitolul anterior, o serie de exerciții îți cereau să scrii o clasă `Date` și câteva funcții care lucrează cu obiecte `Date`.
Acum hai să exersăm rescrierea acelor funcții ca metode.

1. Scrie o definiție pentru o clasă `Date` care reprezintă o dată, adică un an, o lună și o zi a lunii.

2. Scrie o metodă `__init__` care primește ca parametri `year`, `month` și `day` și atribuie parametrii unor atribute. Creează un obiect care reprezintă data de 22 iunie 1933.

3. Scrie o metodă `__str__` care folosește un f-string ca să formateze atributele și returnează rezultatul. Dacă o testezi cu obiectul `Date` pe care l-ai creat, rezultatul ar trebui să fie `1933-06-22`.

4. Scrie o metodă numită `is_after` care primește două obiecte `Date` și returnează `True` dacă primul vine după al doilea. Creează un al doilea obiect care reprezintă data de 17 septembrie 1933 și verifică dacă vine după primul obiect.

Indiciu: S-ar putea să-ți fie util să scrii o metodă numită `to_tuple` care returnează un tuplu ce conține atributele unui obiect `Date` în ordinea an-lună-zi.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
