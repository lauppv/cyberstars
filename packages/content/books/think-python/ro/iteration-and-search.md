Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Iterație și căutare {#iteration-and-search}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap07.ipynb)

În 1939, Ernest Vincent Wright a publicat un roman de 50.000 de cuvinte, numit *Gadsby*, care nu conține deloc litera „e”. Cum „e” este cea mai folosită literă din engleză, e greu să scrii fie și câteva cuvinte fără ea.
Ca să-ți faci o idee cât de greu e, în acest capitol vom calcula ce parte din cuvintele englezești au cel puțin un „e”.

Pentru asta, vom folosi instrucțiuni `for` ca să parcurgem literele dintr-un string și cuvintele dintr-un fișier, și vom actualiza variabile într-o buclă ca să numărăm câte cuvinte conțin un „e”.
Vom folosi operatorul `in` ca să verificăm dacă o literă apare într-un cuvânt, și vei învăța un tipar de programare numit „căutare liniară”.

Ca exercițiu, vei folosi aceste unelte ca să rezolvi un joc de cuvinte numit „Spelling Bee”.

## Bucle și string-uri {#loops-and-strings}

În capitolul 3 am văzut o buclă `for` care folosește funcția `range` ca să afișeze un șir de numere.

```python
for i in range(3):
    print(i, end=' ')
```

```text
0 1 2 
```

Această versiune folosește argumentul cu nume `end`, ca funcția `print` să pună un spațiu după fiecare număr în loc de o linie nouă.

Putem folosi o buclă `for` și ca să afișăm literele dintr-un string.

```python
for letter in 'Gadsby':
    print(letter, end=' ')
```

```text
G a d s b y 
```

Observă că am schimbat numele variabilei din `i` în `letter` (literă), care spune mai mult despre valoarea la care se referă.
Variabila definită într-o buclă `for` se numește **variabila buclei**.

Acum că putem parcurge literele dintr-un cuvânt, putem verifica dacă acesta conține litera „e”.

```python
for letter in "Gadsby":
    if letter == 'E' or letter == 'e':
        print('This word has an "e"')
```

Înainte să mergem mai departe, hai să încapsulăm bucla aceea într-o funcție.

```python
def has_e():
    for letter in "Gadsby":
        if letter == 'E' or letter == 'e':
            print('This word has an "e"')
```

Și hai să o facem o funcție pură, care returnează `True` dacă cuvântul conține un „e” și `False` altfel.

```python
def has_e():
    for letter in "Gadsby":
        if letter == 'E' or letter == 'e':
            return True
    return False
```

O putem generaliza ca să primească cuvântul ca parametru.

```python
def has_e(word):
    for letter in word:
        if letter == 'E' or letter == 'e':
            return True
    return False
```

Acum o putem testa așa:

```python
has_e('Gadsby')
```

```text
False
```

```python
has_e('Emma')
```

```text
True
```

## Citirea listei de cuvinte {#reading-the-word-list}

Ca să vedem câte cuvinte conțin un „e”, avem nevoie de o listă de cuvinte.
Cea pe care o vom folosi este o listă de aproximativ 114.000 de cuvinte oficiale de rebus, adică de cuvinte considerate valide în rebusuri și în alte jocuri de cuvinte.

Lista de cuvinte se află într-un fișier numit `words.txt`, care este descărcat în notebook-ul acestui capitol.
Ca să-l citim, vom folosi funcția predefinită `open`, care primește ca parametru numele fișierului și returnează un **obiect fișier** pe care îl putem folosi ca să citim fișierul.

```python
file_object = open('words.txt')
```

Obiectul fișier pune la dispoziție o funcție numită `readline`, care citește caractere din fișier până ajunge la o linie nouă și returnează rezultatul ca string:

```python
file_object.readline()
```

```text
'aa\n'
```

Observă că sintaxa pentru apelarea lui `readline` diferă de cea a funcțiilor pe care le-am văzut până acum. Asta pentru că este o **metodă**, adică o funcție asociată cu un obiect.
În acest caz, `readline` este asociată cu obiectul fișier, așa că o apelăm folosind numele obiectului, operatorul punct și numele metodei.

Primul cuvânt din listă este „aa”, care este un tip de lavă.
Secvența `\n` reprezintă caracterul de linie nouă (newline) care desparte acest cuvânt de următorul.

Obiectul fișier ține minte unde a rămas în fișier, așa că, dacă apelezi
`readline` din nou, primești următorul cuvânt:

```python
line = file_object.readline()
line
```

```text
'aah\n'
```

Ca să eliminăm linia nouă de la sfârșitul cuvântului, putem folosi `strip`, o metodă asociată cu string-urile, pe care o putem apela așa.

```python
word = line.strip()
word
```

```text
'aah'
```

`strip` elimină caracterele de spațiere (whitespace), adică spațiile, tab-urile și liniile noi, de la începutul și de la sfârșitul string-ului.

Poți folosi un obiect fișier și ca parte a unei bucle `for`.
Acest program citește `words.txt` și afișează fiecare cuvânt, câte unul pe linie:

```python
for line in open('words.txt'):
    word = line.strip()
    print(word)
```

Acum că putem citi lista de cuvinte, următorul pas este să le numărăm.
Pentru asta, avem nevoie să putem actualiza variabile.

## Actualizarea variabilelor {#updating-variables}

Poate ai descoperit deja că e permis să faci mai multe atribuiri
aceleiași variabile.
O nouă atribuire face ca o variabilă existentă să se refere la o valoare nouă (și să nu se mai refere la valoarea veche).

De exemplu, iată o atribuire inițială care creează o variabilă.

```python
x = 5
x
```

```text
5
```

Și iată o atribuire care schimbă valoarea unei variabile.

```python
x = 7
x
```

```text
7
```

Figura următoare arată cum arată aceste atribuiri într-o diagramă de stare.

![Diagramă](pictures/chap07-1.png)

Săgeata punctată arată că `x` nu se mai referă la `5`.
Săgeata plină arată că acum se referă la `7`.

Un tip obișnuit de atribuire este **actualizarea**, în care noua valoare a
variabilei depinde de cea veche.

```python
x = x + 1
x
```

```text
8
```

Această instrucțiune înseamnă „ia valoarea curentă a lui `x`, adună unu și atribuie rezultatul înapoi lui `x`”.

Dacă încerci să actualizezi o variabilă care nu există, primești o eroare, pentru că Python evaluează expresia din dreapta înainte să atribuie o valoare variabilei din stânga.

```python
z = z + 1
```

```text
NameError: name 'z' is not defined
```

Înainte să poți actualiza o variabilă, trebuie să o **inițializezi**, de obicei
cu o atribuire simplă:

```python
z = 0
z = z + 1
z
```

```text
1
```

Creșterea valorii unei variabile se numește **incrementare**; scăderea valorii se numește **decrementare**.
Pentru că aceste operații sunt foarte des folosite, Python are **operatori de atribuire compusă** (augmented assignment operators), care actualizează o variabilă mai concis.
De exemplu, operatorul `+=` incrementează o variabilă cu valoarea dată.

```python
z += 2
z
```

```text
3
```

Există operatori de atribuire compusă și pentru ceilalți operatori aritmetici, printre care `-=` și `*=`.

## Bucle și numărare {#looping-and-counting}

Programul următor numără cuvintele din lista de cuvinte.

```python
total = 0

for line in open('words.txt'):
    word = line.strip()
    total += 1
```

Începe prin a-l inițializa pe `total` cu `0`.
La fiecare trecere prin buclă, îl incrementează pe `total` cu `1`.
Așa că, atunci când bucla se termină, `total` se referă la numărul total de cuvinte.

```python
total
```

```text
113783
```

O variabilă ca aceasta, folosită ca să numere de câte ori se întâmplă ceva, se numește **contor**.

Putem adăuga în program un al doilea contor, ca să ținem evidența cuvintelor care conțin un „e”.

```python
total = 0
count = 0

for line in open('words.txt'):
    word = line.strip()
    total = total + 1
    if has_e(word):
        count += 1
```

Hai să vedem câte cuvinte conțin un „e”.

```python
count
```

```text
76162
```

Ca procent din `total`, cam două treimi dintre cuvinte folosesc litera „e”.

```python
count / total * 100
```

```text
66.93618554617122
```

Așa că înțelegi de ce e greu să scrii o carte întreagă fără niciun astfel de cuvânt.

## Operatorul in {#the-in-operator}

Versiunea lui `has_e` pe care am scris-o în acest capitol e mai complicată decât e nevoie.
Python are un operator, `in`, care verifică dacă un caracter apare într-un string.

```python
word = 'Gadsby'
'e' in word
```

```text
False
```

Așa că îl putem rescrie pe `has_e` așa.

```python
def has_e(word):
    if 'E' in word or 'e' in word:
        return True
    else:
        return False
```

Și pentru că condiția instrucțiunii `if` are o valoare booleană, putem elimina instrucțiunea `if` și putem returna direct valoarea booleană.

```python
def has_e(word):
    return 'E' in word or 'e' in word
```

Putem simplifica funcția și mai mult folosind metoda `lower`, care transformă literele dintr-un string în litere mici.
Iată un exemplu.

```python
word.lower()
```

```text
'gadsby'
```

`lower` creează un string nou, nu îl modifică pe cel existent, așa că valoarea lui `word` rămâne neschimbată.

```python
word
```

```text
'Gadsby'
```

Iată cum putem folosi `lower` în `has_e`.

```python
def has_e(word):
    return 'e' in word.lower()
```

```python
has_e('Gadsby')
```

```text
False
```

```python
has_e('Emma')
```

```text
True
```

## Căutare {#search}

Pornind de la această versiune mai simplă a lui `has_e`, hai să scriem o funcție mai generală, numită `uses_any`, care primește un al doilea parametru, un string de litere.
Returnează `True` dacă în cuvânt apare oricare dintre litere și `False` altfel.

```python
def uses_any(word, letters):
    for letter in word.lower():
        if letter in letters.lower():
            return True
    return False
```

Iată un exemplu în care rezultatul este `True`.

```python
uses_any('banana', 'aeiou')
```

```text
True
```

Și altul în care este `False`.

```python
uses_any('apple', 'xyz')
```

```text
False
```

`uses_any` transformă `word` și `letters` în litere mici, așa că merge cu orice combinație de litere mari și mici.

```python
uses_any('Banana', 'AEIOU')
```

```text
True
```

Structura lui `uses_any` seamănă cu cea a lui `has_e`.
Parcurge literele din `word` și le verifică pe rând.
Dacă găsește una care apare în `letters`, returnează imediat `True`.
Dacă ajunge la capătul buclei fără să găsească vreuna, returnează `False`.

Acest tipar se numește **căutare liniară**.
În exercițiile de la sfârșitul acestui capitol, vei scrie mai multe funcții care folosesc acest tipar.

## Doctest {#doctest}

În [capitolul 4](functions-and-interfaces.md#docstrings) am folosit un docstring ca să documentăm o funcție, adică să explicăm ce face.
Un docstring poate fi folosit și ca să *testezi* o funcție.
Iată o versiune a lui `uses_any` cu un docstring care include teste.

```python
def uses_any(word, letters):
    """Checks if a word uses any of a list of letters.
    
    >>> uses_any('banana', 'aeiou')
    True
    >>> uses_any('apple', 'xyz')
    False
    """
    for letter in word.lower():
        if letter in letters.lower():
            return True
    return False
```

Fiecare test începe cu `>>>`, care este folosit ca prompt în unele medii Python ca să arate unde poate scrie utilizatorul cod.
Într-un doctest, promptul este urmat de o expresie, de obicei un apel de funcție.
Linia următoare arată valoarea pe care ar trebui să o aibă expresia dacă funcția merge corect.

În primul exemplu, `'banana'` folosește `'a'`, așa că rezultatul ar trebui să fie `True`.
În al doilea exemplu, `'apple'` nu folosește niciuna dintre literele din `'xyz'`, așa că rezultatul ar trebui să fie `False`.

Ca să rulăm aceste teste, trebuie să importăm modulul `doctest` și să rulăm o funcție numită `run_docstring_examples`.
Ca să fie mai ușor de folosit, am scris funcția următoare, care primește ca argument un obiect funcție.

```python
from doctest import run_docstring_examples

def run_doctests(func):
    run_docstring_examples(func, globals(), name=func.__name__)
```

Încă n-am învățat despre `globals` și `__name__`. Le poți ignora.
Acum îl putem testa pe `uses_any` așa.

```python
run_doctests(uses_any)
```

`run_doctests` găsește expresiile din docstring și le evaluează.
Dacă rezultatul este valoarea așteptată, testul **trece**.
Altfel, testul **pică**.

Dacă toate testele trec, `run_doctests` nu afișează nimic. În cazul ăsta, nicio veste e o veste bună.
Ca să vezi ce se întâmplă când un test pică, iată o versiune greșită a lui `uses_any`.

```python
def uses_any_incorrect(word, letters):
    """Checks if a word uses any of a list of letters.
    
    >>> uses_any_incorrect('banana', 'aeiou')
    True
    >>> uses_any_incorrect('apple', 'xyz')
    False
    """
    for letter in word.lower():
        if letter in letters.lower():
            return True
        else:
            return False     # INCORRECT!
```

Și iată ce se întâmplă când o testăm.

```python
run_doctests(uses_any_incorrect)
```

```text
**********************************************************************
File "__main__", line 4, in uses_any_incorrect
Failed example:
    uses_any_incorrect('banana', 'aeiou')
Expected:
    True
Got:
    False
```

Rezultatul afișat include exemplul care a picat, valoarea pe care trebuia să o producă funcția și valoarea pe care a produs-o de fapt.

Dacă nu ești sigur de ce a picat acest test, vei avea ocazia să-l depanezi într-un exercițiu.

## Glosar {#glossary}

**variabila buclei (loop variable):**
O variabilă definită în antetul unei bucle `for`.

**obiect fișier (file object):**
Un obiect care reprezintă un fișier deschis și ține evidența părților din fișier care au fost citite sau scrise.

**metodă (method):**
 O funcție care este asociată cu un obiect și se apelează folosind operatorul punct.

**actualizare (update):**
O instrucțiune de atribuire care dă o valoare nouă unei variabile care există deja, în loc să creeze o variabilă nouă.

**a inițializa (initialize):**
A crea o variabilă nouă și a-i da o valoare.

**incrementare (increment):**
Creșterea valorii unei variabile.

**decrementare (decrement):**
Scăderea valorii unei variabile.

**contor (counter):**
 O variabilă folosită ca să numere ceva, de obicei inițializată cu zero și apoi incrementată.

**căutare liniară (linear search):**
Un tipar de calcul care caută printr-o secvență de elemente și se oprește când găsește ce caută.

**a trece (pass):**
Dacă un test rulează și rezultatul este cel așteptat, testul trece.

**a pica (fail):**
Dacă un test rulează și rezultatul nu este cel așteptat, testul pică.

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

Poate ai observat că, în `uses_any`, prima instrucțiune `return` este în interiorul buclei, iar a doua este în afara ei.

```python
def uses_any(word, letters):
    for letter in word.lower():
        if letter in letters.lower():
            return True
    return False
```

Când scriu pentru prima dată funcții ca aceasta, mulți greșesc punând ambele instrucțiuni `return` în interiorul buclei, așa.

```python
def uses_any_incorrect(word, letters):
    for letter in word.lower():
        if letter in letters.lower():
            return True
        else:
            return False     # INCORRECT!
```

Întreabă un asistent virtual ce e greșit la această versiune.

### Exercițiu {#exercise}

Scrie o funcție numită `uses_none` care primește un cuvânt și un string de litere interzise și returnează `True` dacă în cuvânt nu apare niciuna dintre literele interzise.

Iată o schiță a funcției care include două doctest-uri.
Completează funcția ca să treacă aceste teste și adaugă cel puțin încă un doctest.

```python
def uses_none(word, forbidden):
    """Checks whether a word avoid forbidden letters.
    
    >>> uses_none('banana', 'xyz')
    True
    >>> uses_none('apple', 'efg')
    False
    """
    return None
```

### Exercițiu {#exercise-1}

Scrie o funcție numită `uses_only` care primește un cuvânt și un string de litere și returnează `True` dacă cuvântul conține doar litere din string.

Iată o schiță a funcției care include două doctest-uri.
Completează funcția ca să treacă aceste teste și adaugă cel puțin încă un doctest.

```python
def uses_only(word, available):
    """Checks whether a word uses only the available letters.
    
    >>> uses_only('banana', 'ban')
    True
    >>> uses_only('apple', 'apl')
    False
    """
    return None
```

### Exercițiu {#exercise-2}

Scrie o funcție numită `uses_all` care primește un cuvânt și un string de litere și returnează `True` dacă cuvântul conține toate literele din string, fiecare cel puțin o dată.

Iată o schiță a funcției care include două doctest-uri.
Completează funcția ca să treacă aceste teste și adaugă cel puțin încă un doctest.

```python
def uses_all(word, required):
    """Checks whether a word uses all required letters.
    
    >>> uses_all('banana', 'ban')
    True
    >>> uses_all('apple', 'api')
    False
    """
    return None
```

### Exercițiu {#exercise-3}

*The New York Times* publică zilnic un joc numit „Spelling Bee”, care îi provoacă pe cititori să formeze cât mai multe cuvinte folosind doar șapte litere, dintre care una este obligatorie.
Cuvintele trebuie să aibă cel puțin patru litere.

De exemplu, în ziua în care am scris asta, literele erau `ACDLORT`, cu `R` ca literă obligatorie.
Așa că „color” este un cuvânt acceptat, dar „told” nu, pentru că nu folosește `R`, iar „rat” nu este, pentru că are doar trei litere.
Literele se pot repeta, așa că „ratatat” este acceptat.

Scrie o funcție numită `check_word` care verifică dacă un cuvânt dat este acceptat.
Ar trebui să primească ca parametri cuvântul de verificat, un string cu cele șapte litere disponibile și un string care conține singura literă obligatorie.
Poți folosi funcțiile pe care le-ai scris în exercițiile anterioare.

Iată o schiță a funcției care include doctest-uri.
Completează funcția și apoi verifică dacă trec toate testele.

```python
def check_word(word, available, required):
    """Check whether a word is acceptable.
    
    >>> check_word('color', 'ACDLORT', 'R')
    True
    >>> check_word('ratatat', 'ACDLORT', 'R')
    True
    >>> check_word('rat', 'ACDLORT', 'R')
    False
    >>> check_word('told', 'ACDLORT', 'R')
    False
    >>> check_word('bee', 'ACDLORT', 'R')
    False
    """
    return False
```

Conform regulilor „Spelling Bee”,

* Cuvintele de patru litere valorează câte 1 punct.

* Cuvintele mai lungi primesc câte 1 punct pentru fiecare literă.

* Fiecare joc are cel puțin o „pangramă”, care folosește toate literele. Acestea valorează 7 puncte în plus!

Scrie o funcție numită `score_word` care primește un cuvânt și un string de litere disponibile și returnează punctajul lui.
Poți presupune că acel cuvânt este acceptat.

Din nou, iată o schiță a funcției, cu doctest-uri.

```python
def word_score(word, available):
    """Compute the score for an acceptable word.
    
    >>> word_score('card', 'ACDLORT')
    1
    >>> word_score('color', 'ACDLORT')
    5
    >>> word_score('cartload', 'ACDLORT')
    15
    """
    return 0
```

### Exercițiu {#exercise-4}

Poate ai observat că funcțiile pe care le-ai scris în exercițiile anterioare au multe în comun.
De fapt, sunt atât de asemănătoare încât deseori poți folosi o funcție ca să scrii alta.

De exemplu, dacă un cuvânt nu folosește niciuna dintre literele dintr-o mulțime de litere interzise, înseamnă că nu folosește vreuna dintre ele. Așa că putem scrie o versiune a lui `uses_none` așa.

```python
def uses_none(word, forbidden):
    """Checks whether a word avoids forbidden letters.
    
    >>> uses_none('banana', 'xyz')
    True
    >>> uses_none('apple', 'efg')
    False
    >>> uses_none('', 'abc')
    True
    """
    return not uses_any(word, forbidden)
```

Există o asemănare și între `uses_only` și `uses_all`, de care poți profita.
Dacă ai o versiune care merge a lui `uses_only`, vezi dacă poți scrie o versiune a lui `uses_all` care îl apelează pe `uses_only`.

### Exercițiu {#exercise-5}

Dacă te-ai blocat la întrebarea anterioară, încearcă să întrebi un asistent virtual: „Având o funcție, `uses_only`, care primește două string-uri și verifică dacă primul folosește doar literele din al doilea, folosește-o ca să scrii `uses_all`, care primește două string-uri și verifică dacă primul folosește toate literele din al doilea, cu repetări permise.”

Folosește `run_doctests` ca să verifici răspunsul.

### Exercițiu {#exercise-6}

Acum hai să vedem dacă putem scrie `uses_all` pornind de la `uses_any`.

Întreabă un asistent virtual: „Având o funcție, `uses_any`, care primește două string-uri și verifică dacă primul folosește vreuna dintre literele din al doilea, poți s-o folosești ca să scrii `uses_all`, care primește două string-uri și verifică dacă primul folosește toate literele din al doilea, cu repetări permise?”

Dacă spune că poate, nu uita să testezi rezultatul!

```python
# Here's what I got from ChatGPT 4o December 26, 2024
# It's correct, but it makes multiple calls to uses_any 

def uses_all(s1, s2):
    """Checks if all characters in s2 are in s1, allowing repeats."""
    for char in s2:
        if not uses_any(s1, char):
            return False
    return True
```

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
