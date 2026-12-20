Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Clase și funcții {#classes-and-functions}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap14.ipynb)

Până acum ai învățat cum să folosești funcțiile ca să organizezi codul și cum să folosești tipurile predefinite ca să organizezi datele.
Pasul următor e **programarea orientată pe obiecte**, care folosește tipuri definite de programator ca să organizeze și codul, și datele.

Programarea orientată pe obiecte e un subiect mare, așa că vom înainta treptat.
În acest capitol vom începe cu cod care nu e idiomatic, adică nu e genul de cod pe care îl scriu programatorii cu experiență, dar e un punct bun de pornire.
În următoarele două capitole vom folosi funcționalități în plus ca să scriem cod mai idiomatic.

## Tipuri definite de programator {#programmer-defined-types}

Am folosit multe dintre tipurile predefinite ale Python-ului. Acum vom defini un tip nou.
Ca prim exemplu, vom crea un tip numit `Time` care reprezintă o oră din zi.
Un tip definit de programator se mai numește și **clasă**.
O definiție de clasă arată așa:

```python
class Time:
    """Represents a time of day."""
```

Antetul arată că noua clasă se numește `Time`.
Corpul e un docstring care explică la ce folosește clasa.
Definirea unei clase creează un **obiect clasă**.

Obiectul clasă e ca o fabrică de obiecte.
Ca să creezi un obiect `Time`, apelezi `Time` ca și cum ar fi o funcție.

```python
lunch = Time()
```

Rezultatul e un obiect nou al cărui tip e `__main__.Time`, unde `__main__` e numele modulului în care e definit `Time`.

```python
type(lunch)
```

```text
__main__.Time
```

Când afișezi un obiect, Python îți spune ce tip are și unde e stocat în memorie (prefixul `0x` înseamnă că numărul care urmează e în hexazecimal).

```python
print(lunch)
```

```text
<__main__.Time object at 0x7f31440ad0c0>
```

Crearea unui obiect nou se numește **instanțiere**, iar obiectul e o **instanță** a clasei.

## Atribute {#attributes}

Un obiect poate conține variabile, care se numesc **atribute** (în engleză, attribute se pronunță cu accentul pe prima silabă, ca „AT-trib-ute”, nu pe a doua, ca „a-TRIB-ute”).
Putem crea atribute folosind notația cu punct.

```python
lunch.hour = 11
lunch.minute = 59
lunch.second = 1
```

Acest exemplu creează atributele `hour`, `minute` și `second`, care conțin orele, minutele și secundele orei `11:59:01`, care, după mine, e ora de prânz.

Diagrama următoare arată starea lui `lunch` și a atributelor lui după aceste atribuiri.

![Diagramă](pictures/chap14-1.png)

Variabila `lunch` se referă la un obiect `Time`, care conține trei atribute.
Fiecare atribut se referă la un număr întreg.
O diagramă de stare ca aceasta, care arată un obiect și atributele lui, se numește **diagramă de obiecte**.

Poți citi valoarea unui atribut folosind operatorul punct.

```python
lunch.hour
```

```text
11
```

Poți folosi un atribut ca parte din orice expresie.

```python
total_minutes = lunch.hour * 60 + lunch.minute
total_minutes
```

```text
719
```

Și poți folosi operatorul punct într-o expresie dintr-un f-string.

```python
f'{lunch.hour}:{lunch.minute}:{lunch.second}'
```

```text
'11:59:1'
```

Dar observă că exemplul anterior nu e în formatul standard.
Ca să-l corectăm, trebuie să afișăm atributele `minute` și `second` cu un zero în față.
Putem face asta dacă extindem expresiile din acolade cu un **specificator de format**.
În exemplul următor, specificatorii de format arată că `minute` și `second` trebuie afișate cu cel puțin două cifre și cu un zero în față dacă e nevoie.

```python
f'{lunch.hour}:{lunch.minute:02d}:{lunch.second:02d}'
```

```text
'11:59:01'
```

Vom folosi acest f-string ca să scriem o funcție care afișează valoarea unui obiect `Time`.
Poți da un obiect ca argument în mod obișnuit.
De exemplu, funcția următoare primește ca argument un obiect `Time`.

```python
def print_time(time):
    s = f'{time.hour:02d}:{time.minute:02d}:{time.second:02d}'
    print(s)
```

Când o apelăm, putem da `lunch` ca argument.

```python
print_time(lunch)
```

```text
11:59:01
```

## Obiecte ca valori returnate {#objects-as-return-values}

Funcțiile pot returna obiecte. De exemplu, `make_time` primește parametrii `hour`, `minute` și `second`, îi stochează ca atribute într-un obiect `Time` și returnează obiectul nou.

```python
def make_time(hour, minute, second):
    time = Time()
    time.hour = hour
    time.minute = minute
    time.second = second
    return time
```

Poate te miră că parametrii au aceleași nume ca atributele, dar e un mod obișnuit de a scrie o funcție ca asta.
Iată cum folosim `make_time` ca să creăm un obiect `Time`.

```python
time = make_time(11, 59, 1)
print_time(time)
```

```text
11:59:01
```

## Obiectele sunt mutabile {#objects-are-mutable}

Să zicem că mergi la proiecția unui film, de exemplu *Monty Python and the Holy Grail*, care începe la `9:20 PM` și durează `92` de minute, adică o oră și `32` de minute.
La ce oră se va termina filmul?

Mai întâi, vom crea un obiect `Time` care reprezintă ora de început.

```python
start = make_time(9, 20, 0)
print_time(start)
```

```text
09:20:00
```

Ca să aflăm ora de sfârșit, putem modifica atributele obiectului `Time`, adăugând durata filmului.

```python
start.hour += 1
start.minute += 32
print_time(start)
```

```text
10:52:00
```

Filmul se va termina la 10:52 seara.

Hai să încapsulăm acest calcul într-o funcție și să o generalizăm ca să primească durata filmului în trei parametri: `hours`, `minutes` și `seconds`.

```python
def increment_time(time, hours, minutes, seconds):
    time.hour += hours
    time.minute += minutes
    time.second += seconds
```

Iată un exemplu care arată efectul.

```python
start = make_time(9, 20, 0)
increment_time(start, 1, 32, 0)
print_time(start)
```

```text
10:52:00
```

Diagrama de stivă următoare arată starea programului chiar înainte ca `increment_time` să modifice obiectul.

![Diagramă](pictures/chap14-2.png)

În interiorul funcției, `time` e un alias pentru `start`, așa că atunci când e modificat `time`, se schimbă și `start`.

Funcția asta merge, dar după ce rulează rămânem cu o variabilă numită `start` care se referă la un obiect ce reprezintă ora de *sfârșit*, și nu mai avem niciun obiect care să reprezinte ora de început.
Ar fi mai bine să lăsăm `start` neschimbat și să facem un obiect nou care să reprezinte ora de sfârșit.
Putem face asta dacă copiem `start` și modificăm copia.

## Copierea {#copying}

Modulul `copy` oferă o funcție numită `copy` care poate duplica orice obiect.
O putem importa așa.

```python
from copy import copy
```

Ca să vedem cum funcționează, hai să pornim de la un obiect `Time` nou care reprezintă ora de început a filmului.

```python
start = make_time(9, 20, 0)
```

Și să facem o copie.

```python
end = copy(start)
```

Acum `start` și `end` conțin aceleași date.

```python
print_time(start)
print_time(end)
```

```text
09:20:00
09:20:00
```

Dar operatorul `is` confirmă că nu sunt același obiect.

```python
start is end
```

```text
False
```

Hai să vedem ce face operatorul `==`.

```python
start == end
```

```text
False
```

Te-ai putea aștepta ca `==` să dea `True`, pentru că obiectele conțin aceleași date.
Dar pentru clasele definite de programator, comportamentul implicit al operatorului `==` e același cu al operatorului `is`. Verifică identitatea, nu echivalența.

## Funcții pure {#pure-functions}

Putem folosi `copy` ca să scriem funcții pure, care nu își modifică parametrii.
De exemplu, iată o funcție care primește un obiect `Time` și o durată în ore, minute și secunde.
Face o copie a obiectului original, folosește `increment_time` ca să modifice copia și o returnează.

```python
def add_time(time, hours, minutes, seconds):
    total = copy(time)
    increment_time(total, hours, minutes, seconds)
    return total
```

Iată cum o folosim.

```python
end = add_time(start, 1, 32, 0)
print_time(end)
```

```text
10:52:00
```

Valoarea returnată e un obiect nou care reprezintă ora de sfârșit a filmului.
Și putem confirma că `start` a rămas neschimbat.

```python
print_time(start)
```

```text
09:20:00
```

`add_time` e o **funcție pură** pentru că nu modifică niciunul dintre obiectele primite ca argumente, iar singurul ei efect e că returnează o valoare.

Orice se poate face cu funcții impure se poate face și cu funcții pure.
De fapt, unele limbaje de programare permit doar funcții pure.
Programele care folosesc funcții pure pot fi mai puțin predispuse la erori, dar funcțiile impure sunt uneori comode și pot fi mai eficiente.

În general, îți sugerez să scrii funcții pure ori de câte ori e rezonabil și să apelezi la funcții impure doar dacă au un avantaj convingător.
Această abordare s-ar putea numi **stil de programare funcțională**.

## Prototip și petic {#prototype-and-patch}

În exemplul anterior, `increment_time` și `add_time` par să meargă, dar dacă încercăm alt exemplu, vom vedea că nu sunt chiar corecte.

Să zicem că ajungi la cinema și descoperi că filmul începe la `9:40`, nu la `9:20`.
Iată ce se întâmplă când calculăm noua oră de sfârșit.

```python
start = make_time(9, 40, 0)
end = add_time(start, 1, 32, 0)
print_time(end)
```

```text
10:72:00
```

Rezultatul nu e o oră validă.
Problema e că `increment_time` nu tratează cazurile în care numărul de secunde sau de minute ajunge la mai mult de `60`.

Iată o versiune îmbunătățită care verifică dacă `second` e mai mare sau egal cu `60`. Dacă da, incrementează `minute`, apoi verifică dacă `minute` e mai mare sau egal cu `60`. Dacă da, incrementează `hour`.

```python
def increment_time(time, hours, minutes, seconds):
    time.hour += hours
    time.minute += minutes
    time.second += seconds

    if time.second >= 60:
        time.second -= 60
        time.minute += 1

    if time.minute >= 60:
        time.minute -= 60
        time.hour += 1
```

Corectarea lui `increment_time` corectează și `add_time`, care o folosește.
Așa că acum exemplul anterior merge corect.

```python
end = add_time(start, 1, 32, 0)
print_time(end)
```

```text
11:12:00
```

Dar funcția tot nu e corectă, pentru că argumentele ar putea fi mai mari decât `60`.
De exemplu, să zicem că primim durata filmului ca `92` de minute, nu ca `1` oră și `32` de minute.
Am putea apela `add_time` așa.

```python
end = add_time(start, 0, 92, 0)
print_time(end)
```

```text
10:72:00
```

Rezultatul nu e o oră validă.
Așa că hai să încercăm altă abordare, folosind funcția `divmod`.
Vom face o copie a lui `start` și o vom modifica incrementând atributul `minute`.

```python
end = copy(start)
end.minute = start.minute + 92
end.minute
```

```text
132
```

Acum `minute` e `132`, adică `2` ore și `12` minute.
Putem folosi `divmod` ca să împărțim la `60` și să obținem numărul de ore întregi și numărul de minute care rămân.

```python
carry, end.minute = divmod(end.minute, 60)
carry, end.minute
```

```text
(2, 12)
```

Acum `minute` e corect și putem aduna orele la `hour`.

```python
end.hour += carry
print_time(end)
```

```text
11:12:00
```

Rezultatul e o oră validă.
Putem face același lucru cu `hour` și `second` și putem încapsula tot procesul într-o funcție.

```python
def increment_time(time, hours, minutes, seconds):
    time.hour += hours
    time.minute += minutes
    time.second += seconds
    
    carry, time.second = divmod(time.second, 60)
    carry, time.minute = divmod(time.minute + carry, 60)
    carry, time.hour = divmod(time.hour + carry, 24)
```

Cu această versiune a lui `increment_time`, `add_time` merge corect, chiar dacă argumentele depășesc `60`.

```python
end = add_time(start, 0, 90, 120)
print_time(end)
```

```text
11:12:00
```

Această secțiune arată un plan de dezvoltare a programelor pe care îl numesc **prototip și petic** (prototype and patch).
Am pornit de la un prototip simplu, care mergea corect pentru primul exemplu.
Apoi l-am testat cu exemple mai grele. Când am găsit o eroare, am modificat programul ca s-o corectăm, ca atunci când pui un petic pe un cauciuc spart.

Abordarea asta poate fi eficientă, mai ales dacă încă nu înțelegi problema în profunzime.
Dar corecțiile incrementale pot da cod inutil de complicat, pentru că tratează multe cazuri speciale, și nesigur, pentru că e greu să știi dacă ai
găsit toate erorile.

## Dezvoltare cu proiectarea întâi {#design-first-development}

Un plan alternativ e **dezvoltarea cu proiectarea întâi** (design-first development), care presupune mai multă planificare înainte de prototip. Într-un proces cu proiectarea întâi, uneori o idee de ansamblu despre problemă face programarea mult mai ușoară.

În cazul nostru, ideea e că ne putem gândi la un obiect `Time` ca la un număr de trei cifre în baza 60, numită și sexagesimală.
Atributul `second` e „coloana unităților”, atributul `minute` e „coloana șaizecilor”,
iar atributul `hour` e „coloana celor trei mii șase sute”.
Când am scris `increment_time`, de fapt făceam adunare în baza 60, de aceea a trebuit să facem transport de la o coloană la următoarea.

Această observație sugerează o altă abordare a întregii probleme. Putem converti obiectele `Time` în numere întregi și putem profita de faptul că Python știe să facă aritmetică cu numere întregi.

Iată o funcție care convertește un `Time` într-un număr întreg.

```python
def time_to_int(time):
    minutes = time.hour * 60 + time.minute
    seconds = minutes * 60 + time.second
    return seconds
```

Rezultatul e numărul de secunde de la începutul zilei.
De exemplu, `01:01:01` e la `1` oră, `1` minut și `1` secundă de la începutul zilei, adică suma dintre `3600` de secunde, `60` de secunde și `1` secundă.

```python
time = make_time(1, 1, 1)
print_time(time)
time_to_int(time)
```

```text
01:01:01
```

```text
3661
```

Și iată o funcție care merge în sens invers și convertește un număr întreg într-un obiect `Time`, folosind funcția `divmod`.

```python
def int_to_time(seconds):
    minute, second = divmod(seconds, 60)
    hour, minute = divmod(minute, 60)
    return make_time(hour, minute, second)
```

O putem testa convertind exemplul anterior înapoi într-un `Time`.

```python
time = int_to_time(3661)
print_time(time)
```

```text
01:01:01
```

Cu aceste funcții, putem scrie o versiune mai concisă a lui `add_time`.

```python
def add_time(time, hours, minutes, seconds):
    duration = make_time(hours, minutes, seconds)
    seconds = time_to_int(time) + time_to_int(duration)
    return int_to_time(seconds)
```

Prima linie convertește argumentele într-un obiect `Time` numit `duration`.
A doua linie convertește `time` și `duration` în secunde și le adună.
A treia linie convertește suma într-un obiect `Time` și îl returnează.

Iată cum funcționează.

```python
start = make_time(9, 40, 0)
end = add_time(start, 1, 32, 0)
print_time(end)
```

```text
11:12:00
```

În unele privințe, conversia din baza 60 în baza 10 și înapoi e mai grea decât
să lucrezi direct cu orele. Conversia între baze e mai abstractă; intuiția noastră
pentru valorile de timp e mai bună.

Dar dacă avem ideea să tratăm orele ca numere în baza 60 și investim efortul de a scrie funcțiile de conversie `time_to_int` și `int_to_time`, obținem un program mai scurt, mai ușor de citit și de depanat și mai sigur.

E și mai ușor să adaugi funcționalități mai târziu. De exemplu, imaginează-ți că scazi două obiecte `Time` ca să afli durata dintre ele.
Abordarea naivă e să implementezi scăderea cu împrumut.
Cu funcțiile de conversie e mai ușor și e mai probabil să iasă corect.

Paradoxal, uneori, dacă faci o problemă mai grea, sau mai generală, o faci mai ușoară, pentru că sunt mai puține cazuri speciale și mai puține ocazii de a greși.

## Debugging {#debugging}

Python oferă câteva funcții predefinite care sunt utile la testarea și debugging-ul programelor care lucrează cu obiecte.
De exemplu, dacă nu ești sigur ce tip are un obiect, poți întreba.

```python
type(start)
```

```text
__main__.Time
```

Poți folosi și `isinstance` ca să verifici dacă un obiect e o instanță a unei anumite clase.

```python
isinstance(end, Time)
```

```text
True
```

Dacă nu ești sigur că un obiect are un anumit atribut, poți
folosi funcția predefinită `hasattr`.

```python
hasattr(start, 'hour')
```

```text
True
```

Ca să obții toate atributele, cu valorile lor, într-un dicționar, poți folosi `vars`.

```python
vars(start)
```

```text
{'hour': 9, 'minute': 40, 'second': 0}
```

Modulul `structshape`, pe care l-am văzut în [Capitolul 11](tuples.md#debugging), funcționează și cu tipurile definite de programator.

```python
from structshape import structshape

t = start, end
structshape(t)
```

```text
'tuple of 2 Time'
```

## Glosar {#glossary}

**programare orientată pe obiecte (object-oriented programming):**
Un stil de programare care folosește obiecte ca să organizeze codul și datele.

**clasă (class):**
 Un tip definit de programator. O definiție de clasă creează un nou obiect clasă.

**obiect clasă (class object):**
Un obiect care reprezintă o clasă. E rezultatul unei definiții de clasă.

**instanțiere (instantiation):**
Procesul de creare a unui obiect care aparține unei clase.

**instanță (instance):**
 Un obiect care aparține unei clase.

**atribut (attribute):**
 O variabilă asociată cu un obiect, numită și variabilă de instanță.

**diagramă de obiecte (object diagram):**
O reprezentare grafică a unui obiect, a atributelor lui și a valorilor lor.

**specificator de format (format specifier):**
Într-un f-string, un specificator de format stabilește cum e convertită o valoare într-un string.

**funcție pură (pure function):**
O funcție care nu își modifică parametrii și nu are niciun alt efect în afară de faptul că returnează o valoare.

**stil de programare funcțională (functional programming style):**
Un mod de a programa care folosește funcții pure ori de câte ori se poate.

**prototip și petic (prototype and patch):**
Un mod de a dezvolta programe care pornește de la o schiță brută și adaugă treptat funcționalități și corectează bug-uri.

**dezvoltare cu proiectarea întâi (design-first development):**
Un mod de a dezvolta programe cu o planificare mai atentă decât la prototip și petic.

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

În acest capitol sunt multe cuvinte noi.
O conversație cu un asistent virtual te poate ajuta să-ți consolidezi înțelegerea.
Poți să întrebi:

* „Care e diferența dintre o clasă și un tip?”

* „Care e diferența dintre un obiect și o instanță?”

* „Care e diferența dintre o variabilă și un atribut?”

* „Care sunt avantajele și dezavantajele funcțiilor pure față de funcțiile impure?”

Pentru că abia începem cu programarea orientată pe obiecte, codul din acest capitol nu e idiomatic. Nu e genul de cod pe care îl scriu programatorii cu experiență.
Dacă îi ceri unui asistent virtual ajutor la exerciții, probabil vei vedea funcționalități pe care nu le-am acoperit încă.
În special, e probabil să vezi o metodă numită `__init__`, folosită ca să inițializeze atributele unei instanțe.

Dacă aceste funcționalități au sens pentru tine, folosește-le liniștit.
Dar dacă nu, ai răbdare. Ajungem și acolo curând.
Până atunci, vezi dacă poți rezolva exercițiile următoare folosind doar funcționalitățile pe care le-am acoperit până acum.

De asemenea, în acest capitol am văzut un exemplu de specificator de format. Pentru mai multe informații, întreabă: „Ce specificatori de format se pot folosi într-un f-string din Python?”

### Exercițiu {#exercise}

Scrie o funcție numită `subtract_time` care primește două obiecte `Time` și returnează intervalul dintre ele în secunde, presupunând că sunt două ore din aceeași zi.

### Exercițiu {#exercise-1}

Scrie o funcție numită `is_after` care primește două obiecte `Time` și returnează `True` dacă prima oră e mai târziu în zi decât a doua și `False` altfel.

```python
def is_after(t1, t2):
    """Checks whether `t1` is after `t2`.
    
    >>> is_after(make_time(3, 2, 1), make_time(3, 2, 0))
    True
    >>> is_after(make_time(3, 2, 1), make_time(3, 2, 1))
    False
    >>> is_after(make_time(11, 12, 0), make_time(9, 40, 0))
    True
    """
    return None
```

### Exercițiu {#exercise-2}

Iată o definiție pentru o clasă `Date` care reprezintă o dată, adică un an, o lună și o zi a lunii.

```python
class Date:
    """Represents a year, month, and day"""
```

1. Scrie o funcție numită `make_date` care primește ca parametri `year`, `month` și `day`, face un obiect `Date`, atribuie parametrii unor atribute și returnează ca rezultat obiectul nou. Creează un obiect care reprezintă data de 22 iunie 1933.

2. Scrie o funcție numită `print_date` care primește un obiect `Date`, folosește un f-string ca să formateze atributele și afișează rezultatul. Dacă o testezi cu obiectul `Date` pe care l-ai creat, rezultatul ar trebui să fie `1933-06-22`.

3. Scrie o funcție numită `is_after` care primește ca parametri două obiecte `Date` și returnează `True` dacă primul vine după al doilea. Creează un al doilea obiect care reprezintă data de 17 septembrie 1933 și verifică dacă vine după primul obiect.

Indiciu: S-ar putea să-ți fie util să scrii o funcție numită `date_to_tuple` care primește un obiect `Date` și returnează un tuplu ce conține atributele lui în ordinea an-lună-zi.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
