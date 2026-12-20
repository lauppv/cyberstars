Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Funcții {#functions}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap03.ipynb)

În capitolul anterior am folosit mai multe funcții oferite de Python, precum `int` și `float`, și câteva oferite de modulul `math`, precum `sqrt` și `pow`.
În acest capitol vei învăța cum să-ți creezi propriile funcții și cum să le rulezi.
Și vom vedea cum o funcție poate apela o altă funcție.
Ca exemple, vom afișa versuri din cântecele Monty Python.
Aceste exemple caraghioase arată ceva important. Abilitatea de a-ți scrie propriile funcții este temelia programării.

Acest capitol prezintă și o instrucțiune nouă, bucla `for`, care se folosește ca să repeți un calcul.

## Definirea funcțiilor noi {#defining-new-functions}

O **definiție de funcție** stabilește numele unei funcții noi și secvența de instrucțiuni care rulează atunci când funcția este apelată. Iată un exemplu:

```python
def print_lyrics():
    print("I'm a lumberjack, and I'm okay.")
    print("I sleep all night and I work all day.")
```

`def` este un cuvânt cheie care arată că aceasta este o definiție de funcție.
Numele funcției este `print_lyrics`.
Orice nume permis pentru o variabilă este permis și pentru o funcție.

Parantezele goale de după nume arată că această funcție nu primește niciun argument.

Prima linie a definiției funcției se numește **antet**. Restul se numește **corp**.
Antetul trebuie să se termine cu două puncte, iar corpul trebuie să fie indentat. Prin convenție, indentarea are întotdeauna patru spații.
Corpul acestei funcții este format din două instrucțiuni print; în general, corpul unei funcții poate conține oricâte instrucțiuni, de orice fel.

Definirea unei funcții creează un **obiect funcție**, pe care îl putem afișa astfel.

```python
print_lyrics
```

```text
<function __main__.print_lyrics()>
```

Rezultatul arată că `print_lyrics` este o funcție care nu primește niciun argument.
`__main__` este numele modulului care conține `print_lyrics`.

Acum că am definit o funcție, o putem apela la fel cum apelăm funcțiile predefinite.

```python
print_lyrics()
```

```text
I'm a lumberjack, and I'm okay.
I sleep all night and I work all day.
```

Când funcția rulează, ea execută instrucțiunile din corp, care afișează primele două versuri din „The Lumberjack Song” (Cântecul tăietorului de lemne).

## Parametri {#parameters}

Unele dintre funcțiile pe care le-am văzut au nevoie de argumente; de exemplu, când apelezi `abs`, îi dai un număr ca argument.
Unele funcții primesc mai multe argumente; de exemplu, `math.pow` primește două, baza și exponentul.

Iată definiția unei funcții care primește un argument.

```python
def print_twice(string):
    print(string)
    print(string)
```

Numele de variabilă dintre paranteze este un **parametru**.
Când funcția este apelată, valoarea argumentului este atribuită parametrului.
De exemplu, putem apela `print_twice` astfel.

```python
print_twice('Dennis Moore, ')
```

```text
Dennis Moore, 
Dennis Moore, 
```

Rularea acestei funcții are același efect ca atribuirea argumentului parametrului, urmată de executarea corpului funcției, astfel.

```python
string = 'Dennis Moore, '
print(string)
print(string)
```

```text
Dennis Moore, 
Dennis Moore, 
```

Poți folosi și o variabilă ca argument.

```python
line = 'Dennis Moore, '
print_twice(line)
```

```text
Dennis Moore, 
Dennis Moore, 
```

În acest exemplu, valoarea lui `line` este atribuită parametrului `string`.

## Apelarea funcțiilor {#calling-functions}

După ce ai definit o funcție, o poți folosi în interiorul altei funcții.
Ca să arătăm asta, vom scrie funcții care afișează versurile din „The Spam Song” (<https://www.songfacts.com/lyrics/monty-python/the-spam-song>).

> Spam, Spam, Spam, Spam,  
> Spam, Spam, Spam, Spam,  
> Spam, Spam,  
> (Lovely Spam, Wonderful Spam!)  
> Spam, Spam,

Vom începe cu funcția următoare, care primește doi parametri.

```python
def repeat(word, n):
    print(word * n)
```

Putem folosi această funcție ca să afișăm primul vers al cântecului, astfel.

```python
spam = 'Spam, '
repeat(spam, 4)
```

```text
Spam, Spam, Spam, Spam, 
```

Ca să afișăm primele două versuri, putem defini o funcție nouă care folosește `repeat`.

```python
def first_two_lines():
    repeat(spam, 4)
    repeat(spam, 4)
```

Și apoi o apelăm astfel.

```python
first_two_lines()
```

```text
Spam, Spam, Spam, Spam, 
Spam, Spam, Spam, Spam, 
```

Ca să afișăm ultimele trei versuri, putem defini încă o funcție, care folosește și ea `repeat`.

```python
def last_three_lines():
    repeat(spam, 2)
    print('(Lovely Spam, Wonderful Spam!)')
    repeat(spam, 2)
```

```python
last_three_lines()
```

```text
Spam, Spam, 
(Lovely Spam, Wonderful Spam!)
Spam, Spam, 
```

În sfârșit, putem pune totul laolaltă într-o singură funcție care afișează toată strofa.

```python
def print_verse():
    first_two_lines()
    last_three_lines()
```

```python
print_verse()
```

```text
Spam, Spam, Spam, Spam, 
Spam, Spam, Spam, Spam, 
Spam, Spam, 
(Lovely Spam, Wonderful Spam!)
Spam, Spam, 
```

Când rulăm `print_verse`, ea apelează `first_two_lines`, care apelează `repeat`, care apelează `print`.
Sunt multe funcții.

Desigur, am fi putut face același lucru cu mai puține funcții, dar scopul acestui exemplu este să arate cum pot funcțiile să lucreze împreună.

## Repetiția {#repetition}

Dacă vrem să afișăm mai multe strofe, putem folosi o instrucțiune `for`.
Iată un exemplu simplu.

```python
for i in range(2):
    print(i)
```

```text
0
1
```

Prima linie este un antet care se termină cu două puncte.
A doua linie este corpul, care trebuie să fie indentat.

Antetul începe cu cuvântul cheie `for`, o variabilă nouă numită `i` și încă un cuvânt cheie, `in`.
El folosește funcția `range` ca să creeze o secvență de două valori, care sunt `0` și `1`.
În Python, când numărăm, de obicei începem de la `0`.

Când instrucțiunea `for` rulează, ea atribuie lui `i` prima valoare din `range` și apoi rulează funcția `print` din corp, care afișează `0`.

Când ajunge la finalul corpului, se întoarce la antet, ca într-o buclă, și de aceea această instrucțiune se numește **buclă**.
La a doua trecere prin buclă, ea atribuie lui `i` următoarea valoare din `range` și o afișează.
Apoi, pentru că aceasta este ultima valoare din `range`, bucla se termină.

Iată cum putem folosi o buclă `for` ca să afișăm două strofe ale cântecului.

```python
for i in range(2):
    print("Verse", i)
    print_verse()
    print()
```

```text
Verse 0
Spam, Spam, Spam, Spam, 
Spam, Spam, Spam, Spam, 
Spam, Spam, 
(Lovely Spam, Wonderful Spam!)
Spam, Spam, 

Verse 1
Spam, Spam, Spam, Spam, 
Spam, Spam, Spam, Spam, 
Spam, Spam, 
(Lovely Spam, Wonderful Spam!)
Spam, Spam, 
```

Poți pune o buclă `for` în interiorul unei funcții.
De exemplu, `print_n_verses` primește un parametru numit `n`, care trebuie să fie un număr întreg, și afișează numărul dat de strofe.

```python
def print_n_verses(n):
    for i in range(n):
        print_verse()
        print()
```

În acest exemplu nu folosim `i` în corpul buclei, dar în antet tot trebuie să existe un nume de variabilă.

## Variabilele și parametrii sunt locali {#variables-and-parameters-are-local}

Când creezi o variabilă în interiorul unei funcții, ea este **locală**, adică
există doar în interiorul funcției.
De exemplu, funcția următoare primește două argumente, le concatenează și afișează rezultatul de două ori.

```python
def cat_twice(part1, part2):
    cat = part1 + part2
    print_twice(cat)
```

Iată un exemplu care o folosește:

```python
line1 = 'Always look on the '
line2 = 'bright side of life.'
cat_twice(line1, line2)
```

```text
Always look on the bright side of life.
Always look on the bright side of life.
```

Când rulează `cat_twice`, ea creează o variabilă locală numită `cat`, care este distrusă când funcția se termină.
Dacă încercăm s-o afișăm, primim un `NameError`:

```python
print(cat)
```

```text
NameError: name 'cat' is not defined
```

În afara funcției, `cat` nu este definită.

Și parametrii sunt locali.
De exemplu, în afara lui `cat_twice` nu există nici `part1`, nici `part2`.

## Diagrame de stivă {#stack-diagrams}

Ca să ții evidența variabilelor care pot fi folosite într-un loc sau altul, uneori este util să desenezi o **diagramă de stivă**.
La fel ca diagramele de stare, diagramele de stivă arată valoarea fiecărei variabile, dar arată și funcția căreia îi aparține fiecare variabilă.

Fiecare funcție este reprezentată printr-un **cadru**.
Un cadru este o casetă cu numele funcției pe dinafară și cu parametrii și variabilele locale ale funcției înăuntru.

Iată diagrama de stivă pentru exemplul anterior.

![Diagramă](pictures/chap03-1.png)

Cadrele sunt așezate într-o stivă care arată ce funcție a apelat
ce funcție și așa mai departe. Citind de jos în sus, `print` a fost apelată de `print_twice`, care a fost apelată de `cat_twice`, care a fost apelată de `__main__`, un nume special pentru cadrul cel mai de sus.
Când creezi o variabilă în afara oricărei funcții, ea aparține lui `__main__`.

În cadrul lui `print`, semnul întrebării arată că nu știm numele parametrului.
Dacă ești curios, întreabă un asistent virtual: „Care sunt parametrii funcției print din Python?”

## Traceback-uri {#tracebacks}

Când apare o eroare la rulare într-o funcție, Python afișează numele funcției care rula, numele funcției care a apelat-o și așa mai departe, urcând în stivă.
Ca să vezi un exemplu, voi defini o versiune a lui `print_twice` care conține o eroare. Ea încearcă să afișeze `cat`, care este o variabilă locală din altă funcție.

```python
def print_twice(string):
    print(cat)            # NameError
    print(cat)
```

Iată acum ce se întâmplă când rulăm `cat_twice`.

```python
# This cell tells Jupyter to provide detailed debugging information
# when a runtime error occurs, including a traceback.

%xmode Verbose
```

```text
Exception reporting mode: Verbose
```

```python
cat_twice(line1, line2)
```

```text
---------------------------------------------------------------------------
NameError                                 Traceback (most recent call last)
Cell In[27], line 1
----> 1 cat_twice(line1, line2)
        line1 = 'Always look on the '
        line2 = 'bright side of life.'

Cell In[20], line 3, in cat_twice(part1='Always look on the ', part2='bright side of life.')
      1 def cat_twice(part1, part2):
      2     cat = part1 + part2
----> 3     print_twice(cat)
        cat = 'Always look on the bright side of life.'

Cell In[25], line 2, in print_twice(string='Always look on the bright side of life.')
      1 def print_twice(string):
----> 2     print(cat)            # NameError
      3     print(cat)

NameError: name 'cat' is not defined
```

Mesajul de eroare include un **traceback**, care arată funcția care rula când a apărut eroarea, funcția care a apelat-o și așa mai departe.
În acest exemplu, el arată că `cat_twice` a apelat `print_twice`, iar eroarea a apărut într-un `print_twice`.

Ordinea funcțiilor din traceback este aceeași cu ordinea cadrelor din diagrama de stivă.
Funcția care rula se află jos de tot.

## De ce funcții? {#why-functions}

S-ar putea să nu fie încă limpede de ce merită efortul să împarți un program în
funcții.
Există mai multe motive:

-   Când creezi o funcție nouă, ai ocazia să dai un nume unui grup de
    instrucțiuni, ceea ce face programul mai ușor de citit și de depanat.

-   Funcțiile pot face un program mai mic, eliminând codul care se repetă.
    Mai târziu, dacă faci o schimbare, trebuie s-o faci într-un singur loc.

-   Dacă împarți un program lung în funcții, poți depana părțile
    una câte una și apoi le poți asambla într-un întreg care funcționează.

-   Funcțiile bine proiectate sunt adesea utile în multe programe. După ce
    ai scris și ai depanat o funcție, o poți refolosi.

## Debugging {#debugging}

Debugging-ul poate fi frustrant, dar este și provocator, interesant și uneori chiar distractiv.
Și este una dintre cele mai importante abilități pe care le poți învăța.

Într-un fel, debugging-ul seamănă cu munca de detectiv.
Primești indicii și trebuie să deduci evenimentele care au dus la
rezultatele pe care le vezi.

Debugging-ul seamănă și cu știința experimentală.
După ce ai o idee despre ce nu merge, îți modifici programul și încerci din nou.
Dacă ipoteza ta a fost corectă, poți prezice rezultatul modificării și faci un pas mai aproape de un program care funcționează.
Dacă ipoteza ta a fost greșită, trebuie să găsești alta.

Pentru unii oameni, programarea și debugging-ul sunt același lucru; adică programarea este procesul de a depana treptat un program până când face ce vrei tu.
Ideea este că ar trebui să pornești de la un program care funcționează și să faci modificări mici, depanându-le pe parcurs.

Dacă te trezești că petreci mult timp cu debugging-ul, de multe ori acesta e un semn că scrii prea mult cod înainte să începi să testezi.
Dacă faci pași mai mici, s-ar putea să descoperi că poți avansa mai repede.

## Glosar {#glossary}

**definiție de funcție (function definition):**
O instrucțiune care creează o funcție.

**antet (header):**
 Prima linie a unei definiții de funcție.

**corp (body):**
 Secvența de instrucțiuni din interiorul unei definiții de funcție.

**obiect funcție (function object):**
O valoare creată de o definiție de funcție.
Numele funcției este o variabilă care se referă la un obiect funcție.

**parametru (parameter):**
 Un nume folosit în interiorul unei funcții ca să se refere la valoarea dată ca argument.

**buclă (loop):**
 O instrucțiune care rulează una sau mai multe instrucțiuni, adesea în mod repetat.

**variabilă locală (local variable):**
O variabilă definită în interiorul unei funcții, care poate fi accesată doar în interiorul funcției.

**diagramă de stivă (stack diagram):**
O reprezentare grafică a unei stive de funcții, a variabilelor lor și a valorilor la care se referă acestea.

**cadru (frame):**
 O casetă dintr-o diagramă de stivă care reprezintă un apel de funcție.
 Conține variabilele locale și parametrii funcției.

**traceback:**
 O listă a funcțiilor care se execută, afișată atunci când apare o excepție.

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

Prin convenție, instrucțiunile dintr-o funcție sau dintr-o buclă `for` sunt indentate cu patru spații.
Dar nu toată lumea e de acord cu această convenție.
Dacă ești curios să afli istoria acestei mari dezbateri, cere-i unui asistent virtual: „spune-mi despre spații și taburi în Python”.

Asistenții virtuali se descurcă destul de bine la scrierea funcțiilor mici.

1. Cere-i asistentului virtual preferat: „Scrie o funcție numită repeat care primește un string și un număr întreg și afișează string-ul de numărul dat de ori.”

2. Dacă rezultatul folosește o buclă `for`, ai putea întreba: „Poți s-o faci fără o buclă for?”

3. Alege orice altă funcție din acest capitol și cere-i unui asistent virtual s-o scrie. Provocarea este să descrii funcția suficient de precis ca să obții ce vrei. Folosește vocabularul pe care l-ai învățat până acum în această carte.

Asistenții virtuali se descurcă destul de bine și la depanarea funcțiilor.

1. Întreabă un asistent virtual ce nu e în regulă cu această versiune a lui `print_twice`.

    ```
    def print_twice(string):
        print(cat)
        print(cat)
    ```

Iar dacă te blochezi la vreunul dintre exercițiile de mai jos, gândește-te să ceri ajutorul unui asistent virtual.

### Exercițiu {#exercise}

Scrie o funcție numită `print_right` care primește ca parametru un string numit `text` și afișează string-ul precedat de destule spații încât ultima literă a string-ului să fie în coloana a 40-a a ecranului.

Indiciu: Folosește funcția `len`, operatorul de concatenare a string-urilor (`+`) și operatorul de repetare a string-urilor (`*`).

Iată un exemplu care arată cum ar trebui să funcționeze.

```
                                   Monty
                                Python's
                           Flying Circus
```

```python
print_right("Monty")
print_right("Python's")
print_right("Flying Circus")
```

```text
                                   Monty
                                Python's
                           Flying Circus
```

### Exercițiu {#exercise-1}

Scrie o funcție numită `triangle` care primește un string și un număr întreg și desenează o piramidă cu înălțimea dată, alcătuită din copii ale string-ului. Iată un exemplu de piramidă cu `5` niveluri, folosind string-ul `'L'`.

```
L
LL
LLL
LLLL
LLLLL
```

```python
triangle('L', 5)
```

```text
L
LL
LLL
LLLL
LLLLL
```

### Exercițiu {#exercise-2}

Scrie o funcție numită `rectangle` care primește un string și două numere întregi și desenează un dreptunghi cu lățimea și înălțimea date, alcătuit din copii ale string-ului. Iată un exemplu de dreptunghi cu lățimea `5` și înălțimea `4`, alcătuit din string-ul `'H'`.

```
HHHHH
HHHHH
HHHHH
HHHHH
```

```python
rectangle('H', 5, 4)
```

```text
HHHHH
HHHHH
HHHHH
HHHHH
```

### Exercițiu {#exercise-3}

Cântecul „99 Bottles of Beer” (99 de sticle de bere) începe cu această strofă:

> 99 bottles of beer on the wall  
> 99 bottles of beer  
> Take one down, pass it around  
> 98 bottles of beer on the wall  

Apoi a doua strofă este la fel, doar că începe cu 98 de sticle și se termină cu 97. Cântecul continuă, foarte mult timp, până când rămân 0 sticle de bere.

Scrie o funcție numită `bottle_verse` care primește ca parametru un număr și afișează strofa care începe cu numărul dat de sticle.

Indiciu: Ai putea începe cu o funcție care poate afișa primul, al doilea sau ultimul vers al strofei, iar apoi s-o folosești ca să scrii `bottle_verse`.

Folosește acest apel de funcție ca să afișezi prima strofă.

```python
bottle_verse(99)
```

```text
99 bottles of beer on the wall
99 bottles of beer 
Take one down, pass it around
98 bottles of beer on the wall
```

Dacă vrei să afișezi tot cântecul, poți folosi această buclă `for`, care numără descrescător de la `99` la `1`.
Nu trebuie să înțelegi complet acest exemplu. Vom afla mai multe despre buclele `for` și despre funcția `range` mai târziu.

```python
for n in range(99, 0, -1):
    bottle_verse(n)
    print()
```

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
