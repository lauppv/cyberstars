Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Extra în Python {#python-extras}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap18.ipynb)

Unul dintre scopurile mele cu această carte a fost să te învăț cât mai puțin Python cu putință.
Când existau două moduri de a face ceva, l-am ales pe unul și am evitat să-l pomenesc pe celălalt.
Sau uneori l-am pus pe al doilea într-un exercițiu.

Acum vreau să mă întorc după câteva dintre lucrurile bune care au rămas pe dinafară.
Python are o serie de funcționalități care nu sunt chiar necesare. Poți scrie cod bun și fără ele, dar cu ele poți scrie cod mai concis, mai ușor de citit sau mai eficient, și uneori toate trei.

## Mulțimi {#sets}

Python are o clasă numită `set` care reprezintă o colecție de elemente unice.
Ca să creăm o mulțime goală, putem folosi obiectul clasă ca pe o funcție.

```python
s1 = set()
s1
```

```text
set()
```

Putem folosi metoda `add` ca să adăugăm elemente.

```python
s1.add('a')
s1.add('b')
s1
```

```text
{'a', 'b'}
```

Sau putem da lui `set` orice fel de secvență.

```python
s2 = set('acd')
s2
```

```text
{'a', 'c', 'd'}
```

Un element poate apărea o singură dată într-un `set`.
Dacă adaugi un element care e deja acolo, nu are niciun efect.

```python
s1.add('a')
s1
```

```text
{'a', 'b'}
```

Sau dacă creezi o mulțime dintr-o secvență care conține duplicate, rezultatul conține doar elemente unice.

```python
set('banana')
```

```text
{'a', 'b', 'n'}
```

Unele dintre exercițiile din această carte se pot rezolva concis și eficient cu mulțimi.
De exemplu, iată o soluție la un exercițiu din Capitolul 11 care folosește un dicționar ca să verifice dacă într-o secvență există elemente duplicate.

```python
def has_duplicates(t):
    d = {}
    for x in t:
        d[x] = True
    return len(d) < len(t)
```

Această versiune adaugă elementele lui `t` ca chei într-un dicționar, apoi verifică dacă sunt mai puține chei decât elemente.
Cu mulțimi, putem scrie aceeași funcție așa.

```python
def has_duplicates(t):
    s = set(t)
    return len(s) < len(t)
```

Un element poate apărea o singură dată într-o mulțime, așa că, dacă un element din `t` apare de mai multe ori, mulțimea va fi mai mică decât `t`.
Dacă nu există duplicate, mulțimea va avea aceeași dimensiune ca `t`.

Obiectele `set` au metode care fac operații cu mulțimi.
De exemplu, `union` calculează reuniunea a două mulțimi, adică o mulțime nouă care conține toate elementele care apar în oricare dintre ele.

```python
s1.union(s2)
```

```text
{'a', 'b', 'c', 'd'}
```

Unii operatori aritmetici funcționează cu mulțimi.
De exemplu, operatorul `-` face diferența a două mulțimi. Rezultatul e o mulțime nouă care conține toate elementele din prima mulțime care _nu_ sunt în a doua.

```python
s1 - s2
```

```text
{'b'}
```

În [Capitolul 12](text-analysis-and-generation.md#dictionary-subtraction) am folosit dicționare ca să găsim cuvintele care apar într-un document, dar nu și într-o listă de cuvinte.
Am folosit funcția următoare, care primește două dicționare și returnează un dicționar nou care conține doar cheile din primul care nu apar în al doilea.

```python
def subtract(d1, d2):
    res = {}
    for key in d1:
        if key not in d2:
            res[key] = d1[key]
    return res
```

Cu mulțimi, nu trebuie să scriem noi această funcție.
Dacă `word_counter` e un dicționar care conține cuvintele unice din document, iar `word_list` e o listă de cuvinte valide, putem calcula diferența de mulțimi așa.

```python
set(word_counter) - set(word_list)
```

Rezultatul e o mulțime care conține cuvintele din document care nu apar în lista de cuvinte.

Operatorii relaționali funcționează cu mulțimi.
De exemplu, `<=` verifică dacă o mulțime e o submulțime a alteia, inclusiv în cazul în care sunt egale.

```python
set('ab') <= set('abc')
```

```text
True
```

Cu acești operatori, putem folosi mulțimi ca să rezolvăm unele dintre exercițiile din Capitolul 7.
De exemplu, iată o versiune a lui `uses_only` care folosește o buclă.

```python
def uses_only(word, available):
    for letter in word: 
        if letter not in available:
            return False
    return True
```

`uses_only` verifică dacă toate literele din `word` sunt în `available`.
Cu mulțimi, o putem rescrie așa.

```python
def uses_only(word, available):
    return set(word) <= set(available)
```

Dacă literele din `word` sunt o submulțime a literelor din `available`, înseamnă că `word` folosește doar litere din `available`.

## Counter {#counters}

Un `Counter` e ca o mulțime, doar că, dacă un element apare de mai multe ori, `Counter`-ul ține minte de câte ori apare.
Dacă știi ideea matematică de „multimulțime”, un `Counter` e un
mod natural de a reprezenta o multimulțime.

Clasa `Counter` e definită într-un modul numit `collections`, așa că trebuie să o imporți.
Apoi poți folosi obiectul clasă ca pe o funcție și îi poți da ca argument un string, o listă sau orice alt fel de secvență.

```python
from collections import Counter

counter = Counter('banana')
counter
```

```text
Counter({'a': 3, 'n': 2, 'b': 1})
```

Un obiect `Counter` e ca un dicționar care asociază fiecărei chei numărul de apariții ale ei.
Ca la dicționare, cheile trebuie să fie hashable.

Spre deosebire de dicționare, obiectele `Counter` nu ridică o excepție dacă accesezi un
element care nu apare.
În schimb, returnează `0`.

```python
counter['d']
```

```text
0
```

Putem folosi obiecte `Counter` ca să rezolvăm unul dintre exercițiile din Capitolul 10, care cere o funcție ce primește două cuvinte și verifică dacă sunt anagrame, adică dacă literele unuia pot fi rearanjate ca să formeze celălalt cuvânt.

Iată o soluție care folosește obiecte `Counter`.

```python
def is_anagram(word1, word2):
    return Counter(word1) == Counter(word2)
```

Dacă două cuvinte sunt anagrame, conțin aceleași litere de același număr de ori, așa că obiectele lor `Counter` sunt echivalente.

`Counter` are o metodă numită `most_common` care returnează o listă de perechi valoare-frecvență, ordonate de la cea mai frecventă la cea mai rară.

```python
counter.most_common()
```

```text
[('a', 3), ('n', 2), ('b', 1)]
```

Obiectele `Counter` au și metode și operatori pentru operații ca la mulțimi, printre care adunarea, scăderea, reuniunea și intersecția.
De exemplu, operatorul `+` combină două obiecte `Counter` și creează un `Counter` nou care conține cheile din amândouă și sumele numărătorilor.

Îl putem testa dacă facem un `Counter` cu literele din `'bans'` și îl adunăm la literele din `'banana'`.

```python
counter2 = Counter('bans')
counter + counter2
```

```text
Counter({'a': 4, 'n': 3, 'b': 2, 's': 1})
```

Vei avea ocazia să explorezi alte operații cu `Counter` în exercițiile de la sfârșitul capitolului.

## defaultdict {#defaultdict}

Modulul `collections` oferă și `defaultdict`, care e ca un dicționar, doar că, dacă accesezi o cheie care nu există, generează automat o valoare nouă.

Când creezi un `defaultdict`, îi dai o funcție care e folosită ca să creeze valorile noi.
O funcție care creează obiecte se numește uneori **fabrică** (factory).
Funcțiile predefinite care creează liste, mulțimi și alte tipuri pot fi folosite ca fabrici.

De exemplu, iată un `defaultdict` care creează o `list` nouă când e nevoie.

```python
from collections import defaultdict

d = defaultdict(list)
d
```

```text
defaultdict(list, {})
```

Observă că argumentul e `list`, care e un obiect clasă, nu `list()`, care e un apel de funcție ce creează o listă nouă.
Funcția fabrică nu e apelată decât dacă accesăm o cheie care nu există.

```python
t = d['new key']
t
```

```text
[]
```

Lista nouă, pe care o numim `t`, e adăugată și în dicționar.
Așa că, dacă modificăm `t`, schimbarea apare în `d`:

```python
t.append('new value')
d['new key']
```

```text
['new value']
```

Dacă faci un dicționar de liste, poți scrie adesea cod mai simplu
folosind `defaultdict`.

Într-unul dintre exercițiile din [Capitolul 11](tuples.md), am făcut un dicționar care asociază unui string sortat de litere lista cuvintelor care se pot scrie cu acele litere.
De exemplu, string-ului `'opst'` îi corespunde lista `['opts', 'post', 'pots', 'spot', 'stop', 'tops']`.
Iată codul original.

```python
def all_anagrams(filename):
    d = {}
    for line in open(filename):
        word = line.strip().lower()
        t = signature(word)
        if t not in d:
            d[t] = [word]
        else:
            d[t].append(word)
    return d
```

Și iată o versiune mai simplă cu un `defaultdict`.

```python
def all_anagrams(filename):
    d = defaultdict(list)
    for line in open(filename):
        word = line.strip().lower()
        t = signature(word)
        d[t].append(word)
    return d
```

În exercițiile de la sfârșitul capitolului vei avea ocazia să exersezi lucrul cu obiecte `defaultdict`.

```python
from collections import defaultdict

d = defaultdict(list)
key = ('into', 'the')
d[key].append('woods')
d[key]
```

```text
['woods']
```

## Expresii condiționale {#conditional-expressions}

Instrucțiunile condiționale sunt folosite adesea ca să alegem una din două valori, așa:

```python
if x > 0:
    y = math.log(x)
else:
    y = float('nan')
```

Această instrucțiune verifică dacă `x` e pozitiv. Dacă da, îi calculează logaritmul.
Dacă nu, `math.log` ar ridica un ValueError.
Ca să nu oprim programul, generăm un `NaN`, care e o valoare specială cu virgulă mobilă ce reprezintă „Not a Number” (nu e un număr).

Putem scrie această instrucțiune mai concis folosind o **expresie condițională**.

```python
y = math.log(x) if x > 0 else float('nan')
```

Poți citi linia asta aproape ca pe o propoziție în engleză: „`y` primește log de `x` dacă `x` e mai mare decât 0; altfel primește `NaN`”.

Funcțiile recursive pot fi scrise uneori concis cu expresii condiționale.
De exemplu, iată o versiune a lui `factorial` cu o _instrucțiune_ condițională.

```python
def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n-1)
```

Și iată o versiune cu o _expresie_ condițională.

```python
def factorial(n):
    return 1 if n == 0 else n * factorial(n-1)
```

O altă folosire a expresiilor condiționale e tratarea argumentelor opționale.
De exemplu, iată o definiție de clasă cu o metodă `__init__` care folosește o instrucțiune condițională ca să verifice un parametru cu valoare implicită.

```python
class Kangaroo:
    def __init__(self, name, contents=None):
        self.name = name
        if contents is None:
            contents = []
        self.contents = contents
```

Iată o versiune care folosește o expresie condițională.

```python
def __init__(self, name, contents=None):
    self.name = name
    self.contents = [] if contents is None else contents 
```

În general, poți înlocui o instrucțiune condițională cu o expresie condițională dacă ambele ramuri conțin o singură expresie și nicio instrucțiune.

## List comprehension {#list-comprehensions}

În capitolele anterioare am văzut câteva exemple în care pornim de la o listă goală și adăugăm elemente, câte unul, cu metoda `append`.
De exemplu, să zicem că avem un string care conține titlul unui film și vrem ca toate cuvintele să înceapă cu literă mare.

```python
title = 'monty python and the holy grail'
```

Îl putem împărți într-o listă de string-uri, putem parcurge string-urile, le putem face prima literă mare și le putem adăuga într-o listă.

```python
t = []
for word in title.split():
    t.append(word.capitalize())

' '.join(t)
```

```text
'Monty Python And The Holy Grail'
```

Putem face același lucru mai concis cu un **list comprehension**:

```python
t = [word.capitalize() for word in title.split()]

' '.join(t)
```

```text
'Monty Python And The Holy Grail'
```

Operatorii paranteze drepte arată că construim o listă nouă.
Expresia din paranteze stabilește elementele listei, iar clauza `for` arată ce secvență parcurgem.

Sintaxa unui list comprehension poate părea ciudată, pentru că variabila buclei, `word` în acest exemplu, apare în expresie înainte să ajungem la definiția ei.
Dar te obișnuiești.

Ca alt exemplu, în [Capitolul 9](lists.md#making-a-word-list) am folosit această buclă ca să citim cuvinte dintr-un fișier și să le adăugăm într-o listă.

```python
word_list = []

for line in open('words.txt'):
    word = line.strip()
    word_list.append(word)
```

Iată cum putem scrie asta ca list comprehension.

```python
word_list = [line.strip() for line in open('words.txt')]
```

Un list comprehension poate avea și o clauză `if`, care stabilește ce elemente sunt incluse în listă.
De exemplu, iată o buclă `for` pe care am folosit-o în [Capitolul 10](dictionaries.md#accumulating-a-list) ca să facem o listă doar cu cuvintele din `word_list` care sunt palindroame.

```python
palindromes = []

for word in word_list:
    if is_palindrome(word):
        palindromes.append(word)
```

Iată cum putem face același lucru cu un list comprehension.

```python
palindromes = [word for word in word_list if is_palindrome(word)]
```

Când un list comprehension e folosit ca argument al unei funcții, putem adesea să omitem parantezele drepte.
De exemplu, să zicem că vrem să adunăm $1 / 2^n$ pentru valorile lui $n$ de la 0 la 9.
Putem folosi un list comprehension așa.

```python
sum([1/2**n for n in range(10)])
```

```text
1.998046875
```

Sau putem lăsa deoparte parantezele drepte, așa.

```python
sum(1/2**n for n in range(10))
```

```text
1.998046875
```

În acest exemplu, argumentul e tehnic o **expresie generator**, nu un list comprehension, și nu face de fapt niciodată o listă.
Dar în afară de asta, comportamentul e același.

List comprehension-urile și expresiile generator sunt concise și ușor de citit, cel puțin pentru expresii simple.
Și sunt de obicei mai rapide decât buclele for echivalente, uneori mult mai rapide.
Așa că, dacă ești supărat pe mine că nu ți le-am arătat mai devreme, te înțeleg.

Dar, în apărarea mea, list comprehension-urile sunt mai greu de depanat, pentru că nu poți pune o instrucțiune print în interiorul buclei.
Îți sugerez să le folosești doar dacă calculul e destul de simplu încât să-l nimerești
din prima.
Sau gândește-te să scrii și să depanezi o buclă `for` și apoi să o transformi într-un list comprehension.

## `any` și `all` {#any-and-all}

Python are o funcție predefinită, `any`, care primește o secvență de valori booleene și returnează `True` dacă oricare dintre valori e `True`.

```python
any([False, False, True])
```

```text
True
```

`any` e folosită adesea cu expresii generator.

```python
any(letter == 't' for letter in 'monty')
```

```text
True
```

Exemplul ăsta nu e foarte util, pentru că face același lucru ca operatorul `in`.
Dar am putea folosi `any` ca să scriem soluții concise la unele dintre exercițiile din [Capitolul 7](iteration-and-search.md). De exemplu, putem scrie `uses_none` așa.

```python
def uses_none(word, forbidden):
    """Checks whether a word avoids forbidden letters."""
    return not any(letter in forbidden for letter in word)
```

Această funcție parcurge literele din `word` și verifică dacă vreuna dintre ele e în `forbidden`.
Folosirea lui `any` cu o expresie generator e eficientă, pentru că se oprește imediat ce găsește o valoare `True`, așa că nu trebuie să parcurgă toată secvența.

Python are încă o funcție predefinită, `all`, care returnează `True` dacă fiecare element al secvenței e `True`.
O putem folosi ca să scriem o versiune concisă a lui `uses_all`.

```python
def uses_all(word, required):
    """Check whether a word uses all required letters."""
    return all(letter in word for letter in required)
```

Expresiile care folosesc `any` și `all` pot fi concise, eficiente și ușor de citit.

## Tupluri cu nume {#named-tuples}

Modulul `collections` oferă o funcție numită `namedtuple`, care poate fi folosită ca să creăm clase simple.
De exemplu, obiectul `Point` din [Capitolul 16](classes-and-objects.md#creating-a-point) are doar două atribute, `x` și `y`.
Iată cum l-am definit.

```python
class Point:
    """Represents a point in 2-D space."""
    
    def __init__(self, x, y):
        self.x = x
        self.y = y
        
    def __str__(self):
        return f'({self.x}, {self.y})'
```

E mult cod ca să transmiți puțină informație.
`namedtuple` oferă un mod mai concis de a defini clase ca aceasta.

```python
from collections import namedtuple

Point = namedtuple('Point', ['x', 'y'])
```

Primul argument e numele clasei pe care vrei să o creezi. Al
doilea e o listă cu atributele pe care ar trebui să le aibă obiectele `Point`.
Rezultatul e un obiect clasă, de aceea e atribuit unei variabile cu nume scris cu majusculă.

O clasă creată cu `namedtuple` are o metodă `__init__` care atribuie valori atributelor și o metodă `__str__` care afișează obiectul într-o formă ușor de citit.
Așa că putem crea și afișa un obiect `Point` așa.

```python
p = Point(1, 2)
p
```

```text
Point(x=1, y=2)
```

`Point` are și o metodă `__eq__` care verifică dacă două obiecte `Point` sunt echivalente, adică dacă au aceleași atribute.

```python
p == Point(1, 2)
```

```text
True
```

Poți accesa elementele unui tuplu cu nume după nume sau după index.

```python
p.x, p.y
```

```text
(1, 2)
```

```python
p[0], p[1]
```

```text
(1, 2)
```

Poți trata un tuplu cu nume și ca pe un tuplu, ca în această atribuire.

```python
x, y = p
x, y
```

```text
(1, 2)
```

Dar obiectele `namedtuple` sunt imutabile.
După ce atributele sunt inițializate, nu mai pot fi schimbate.

```python
p[0] = 3
```

```text
TypeError: 'Point' object does not support item assignment
```

```python
p.x = 3
```

```text
AttributeError: can't set attribute
```

`namedtuple` oferă un mod rapid de a defini clase simple.
Dezavantajul e că, de multe ori, clasele simple nu rămân simple.
Ai putea decide mai târziu că vrei să adaugi metode unui tuplu cu nume.
În acest caz, poți defini o clasă nouă care moștenește din tuplul cu nume.

```python
class Pointier(Point):
    """This class inherits from Point"""
```

Sau atunci ai putea trece la o definiție de clasă obișnuită.

## Împachetarea argumentelor cu nume {#packing-keyword-arguments}

În [Capitolul 11](tuples.md#argument-packing) am scris o funcție care își împachetează argumentele într-un tuplu.

```python
def mean(*args):
    return sum(args) / len(args)
```

Poți apela această funcție cu oricâte argumente.

```python
mean(1, 2, 3)
```

```text
2.0
```

Dar operatorul `*` nu împachetează argumentele cu nume.
Așa că, dacă apelezi această funcție cu un argument cu nume, apare o eroare.

```python
mean(1, 2, start=3)
```

```text
TypeError: mean() got an unexpected keyword argument 'start'
```

Ca să împachetăm argumentele cu nume, putem folosi operatorul `**`:

```python
def mean(*args, **kwargs):
    print(kwargs)
    return sum(args) / len(args)
```

Parametrul care împachetează argumentele cu nume poate avea orice nume, dar `kwargs` e o alegere obișnuită.
Rezultatul e un dicționar care asociază numelor argumentelor valorile lor.

```python
mean(1, 2, start=3)
```

```text
{'start': 3}
```

```text
1.5
```

În acest exemplu, valoarea lui `kwargs` e afișată, dar altfel nu are niciun efect.

Dar operatorul `**` poate fi folosit și într-o listă de argumente, ca să despacheteze un dicționar.
De exemplu, iată o versiune a lui `mean` care împachetează orice argumente cu nume primește și apoi le despachetează ca argumente cu nume pentru `sum`.

```python
def mean(*args, **kwargs):
    return sum(args, **kwargs) / len(args)
```

Acum, dacă apelăm `mean` cu `start` ca argument cu nume, acesta e trimis mai departe lui sum, care îl folosește ca punct de pornire al sumei.
În exemplul următor, `start=3` adună `3` la sumă înainte de calculul mediei, așa că suma e `6`, iar rezultatul e `3`.

```python
mean(1, 2, start=3)
```

```text
3.0
```

Ca alt exemplu, dacă avem un dicționar cu cheile `x` și `y`, îl putem folosi cu operatorul de despachetare ca să creăm un obiect `Point`.

```python
d = dict(x=1, y=2)
Point(**d)
```

```text
Point(x=1, y=2)
```

Fără operatorul de despachetare, `d` e tratat ca un singur argument pozițional, așa că e atribuit lui `x`, iar noi primim un `TypeError` pentru că nu există un al doilea argument care să fie atribuit lui `y`.

```python
d = dict(x=1, y=2)
Point(d)
```

```text
TypeError: Point.__new__() missing 1 required positional argument: 'y'
```

Când lucrezi cu funcții care au multe argumente cu nume, e adesea util să creezi și să transmiți de la o funcție la alta dicționare care stabilesc opțiunile folosite des.

```python
def pack_and_print(**kwargs):
    print(kwargs)
    
pack_and_print(a=1, b=2)
```

```text
{'a': 1, 'b': 2}
```

## Debugging {#debugging}

În capitolele anterioare am folosit `doctest` ca să testăm funcții.
De exemplu, iată o funcție numită `add` care primește două numere și returnează suma lor.
Include un doctest care verifică dacă `2 + 2` e `4`.

```python
def add(a, b):
    '''Add two numbers.
    
    >>> add(2, 2)
    4
    '''
    return a + b
```

Funcția aceasta primește un obiect funcție și îi rulează doctest-urile.

```python
from doctest import run_docstring_examples

def run_doctests(func):
    run_docstring_examples(func, globals(), name=func.__name__)
```

Așa că putem testa `add` așa.

```python
run_doctests(add)
```

Nu apare nimic, ceea ce înseamnă că toate testele au trecut.

Python are încă o unealtă pentru rularea testelor automate, numită `unittest`.
E puțin mai complicat de folosit, dar iată un exemplu.

```python
from unittest import TestCase

class TestExample(TestCase):

    def test_add(self):
        result = add(2, 2)
        self.assertEqual(result, 4)
```

Mai întâi importăm `TestCase`, care e o clasă din modulul `unittest`.
Ca s-o folosim, trebuie să definim o clasă nouă care moștenește din `TestCase` și are cel puțin o metodă de test.
Numele metodei de test trebuie să înceapă cu `test` și ar trebui să arate ce funcție testează.

În acest exemplu, `test_add` testează funcția `add` apelând-o, salvând rezultatul și invocând `assertEqual`, care e moștenită din `TestCase`.
`assertEqual` primește două argumente și verifică dacă sunt egale.

Ca să rulăm această metodă de test, trebuie să rulăm o funcție din `unittest` numită `main` și să îi dăm câteva argumente cu nume.
Funcția următoare arată detaliile. Dacă ești curios, poți cere unui asistent virtual să-ți explice cum funcționează.

```python
import unittest

def run_unittest():
    unittest.main(argv=[''], verbosity=0, exit=False)
```

`run_unittest` nu primește `TestExample` ca argument. În schimb, caută clasele care moștenesc din `TestCase`.
Apoi caută metodele care încep cu `test` și le rulează.
Acest proces se numește **descoperirea testelor** (test discovery).

Iată ce se întâmplă când apelăm `run_unittest`.

```python
run_unittest()
```

```text
----------------------------------------------------------------------
Ran 1 test in 0.000s

OK
```

`unittest.main` raportează numărul de teste pe care le-a rulat și rezultatele.
În acest caz, `OK` arată că testele au trecut.

Ca să vedem ce se întâmplă când un test pică, vom adăuga în `TestExample` o metodă de test greșită.

```python
%%add_method_to TestExample

    def test_add_broken(self):
        result = add(2, 2)
        self.assertEqual(result, 100)
```

Iată ce se întâmplă când rulăm testele.

```python
run_unittest()
```

```text
======================================================================
FAIL: test_add_broken (__main__.TestExample)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/tmp/ipykernel_189017/3833266738.py", line 3, in test_add_broken
    self.assertEqual(result, 100)
AssertionError: 4 != 100

----------------------------------------------------------------------
Ran 2 tests in 0.000s

FAILED (failures=1)
```

Raportul include metoda de test care a picat și un mesaj de eroare care arată unde.
Rezumatul arată că au rulat două teste și unul a picat.

În exercițiile de mai jos îți voi sugera câteva prompturi pe care le poți folosi ca să ceri unui asistent virtual mai multe informații despre `unittest`.

## Glosar {#glossary}

**fabrică (factory):**
 O funcție folosită ca să creeze obiecte, dată adesea ca parametru unei funcții.

**expresie condițională (conditional expression):**
O expresie care folosește o condiție ca să aleagă una din două valori.

**list comprehension:**
Un mod concis de a parcurge o secvență și de a crea o listă.

**expresie generator (generator expression):**
Asemănătoare cu un list comprehension, doar că nu creează o listă.

**descoperirea testelor (test discovery):**
Un proces folosit ca să găsească și să ruleze teste.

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

În acest capitol sunt câteva subiecte despre care ai putea vrea să afli mai multe.

* „Care sunt metodele și operatorii clasei set din Python?”

* „Care sunt metodele și operatorii clasei Counter din Python?”

* „Care e diferența dintre un list comprehension și o expresie generator în Python?”

* „Când ar trebui să folosesc `namedtuple` din Python în loc să definesc o clasă nouă?”

* „La ce folosește împachetarea și despachetarea argumentelor cu nume?”

* „Cum face `unittest` descoperirea testelor?”

* „În afară de `assertEqual`, care sunt cele mai folosite metode din `unittest.TestCase`?”

* „Care sunt avantajele și dezavantajele lui `doctest` și `unittest`?”

La exercițiile următoare, poți cere ajutorul unui asistent virtual, dar, ca întotdeauna, nu uita să testezi rezultatele.

### Exercițiu {#exercise}

Unul dintre exercițiile din Capitolul 7 cere o funcție numită `uses_none` care primește un cuvânt și un string de litere interzise și returnează `True` dacă respectivul cuvânt nu folosește niciuna dintre litere. Iată o soluție.

```python
def uses_none(word, forbidden):
    for letter in word.lower():
        if letter in forbidden.lower():
            return False
    return True
```

Scrie o versiune a acestei funcții care folosește operații `set` în loc de o buclă `for`.
Indiciu: întreabă un asistent virtual: „Cum calculez intersecția mulțimilor în Python?”

### Exercițiu {#exercise-1}

Scrabble e un joc de societate în care scopul e să formezi cuvinte cu piese care au litere pe ele.
De exemplu, dacă avem piese cu literele `T`, `A`, `B`, `L`, `E`, putem forma `BELT` și `LATE` folosind o parte dintre piese, dar nu putem forma `BEET`, pentru că nu avem doi de `E`.

Scrie o funcție care primește un string de litere și un cuvânt și verifică dacă literele pot forma cuvântul, ținând cont de câte ori apare fiecare literă.

### Exercițiu {#exercise-2}

Într-unul dintre exercițiile din [Capitolul 17](inheritance.md), soluția mea pentru `has_straightflush` folosește metoda următoare, care împarte un `PokerHand` într-o listă de patru mâini, în care fiecare mână conține cărți de aceeași culoare.

```python
    def partition(self):
        """Make a list of four hands, each containing only one suit."""
        hands = []
        for i in range(4):
            hands.append(PokerHand())
            
        for card in self.cards:
            hands[card.suit].add_card(card)
            
        return hands
```

Scrie o versiune simplificată a acestei funcții folosind un `defaultdict`.

### Exercițiu {#exercise-3}

Iată funcția din Capitolul 11 care calculează numerele Fibonacci.

```python
def fibonacci(n):
    if n == 0:
        return 0
    
    if n == 1:
        return 1

    return fibonacci(n-1) + fibonacci(n-2)
```

Scrie o versiune a acestei funcții cu o singură instrucțiune return care folosește două expresii condiționale, una imbricată în cealaltă.

### Exercițiu {#exercise-4}
Funcția următoare calculează coeficientul binomial
în mod recursiv.

```python
def binomial_coeff(n, k):
    """Compute the binomial coefficient "n choose k".

    n: number of trials
    k: number of successes

    returns: int
    """
    if k == 0:
        return 1
    
    if n == 0:
        return 0

    return binomial_coeff(n-1, k) + binomial_coeff(n-1, k-1)
```

Rescrie corpul funcției folosind expresii condiționale imbricate.

Această funcție nu e foarte eficientă, pentru că ajunge să calculeze aceleași valori iar și iar.
Fă-o mai eficientă prin memoizare, cum e descris în [Capitolul 10](dictionaries.md#memos).

```python
binomial_coeff(10, 4)    # should be 210
```

```text
210
```

### Exercițiu {#exercise-5}

Iată metoda `__str__` din clasa `Deck` din [Capitolul 17](inheritance.md#printing-the-deck).

```python
%%add_method_to Deck

    def __str__(self):
        res = []
        for card in self.cards:
            res.append(str(card))
        return '\n'.join(res)
```

Scrie o versiune mai concisă a acestei metode cu un list comprehension sau cu o expresie generator.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
