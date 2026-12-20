Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Condiții și recursivitate {#conditionals-and-recursion}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap05.ipynb)

Subiectul principal al acestui capitol este instrucțiunea `if`, care execută cod diferit în funcție de starea programului.
Iar cu instrucțiunea `if` vom putea explora una dintre cele mai puternice idei din informatică, **recursivitatea**.

Dar vom începe cu trei lucruri noi: operatorul modulo, expresiile booleene și operatorii logici.

## Împărțirea întreagă și operatorul modulo {#integer-division-and-modulus}

Îți amintești că operatorul de împărțire întreagă, `//`, împarte două numere și rotunjește
rezultatul în jos, la un număr întreg.
De exemplu, să presupunem că un film durează 105 minute.
Poate vrei să știi cât înseamnă asta în ore.
Împărțirea obișnuită returnează un număr cu virgulă:

```python
minutes = 105
minutes / 60
```

```text
1.75
```

Dar de obicei nu scriem orele cu zecimale.
Împărțirea întreagă returnează numărul întreg de ore, rotunjind în jos:

```python
minutes = 105
hours = minutes // 60
hours
```

```text
1
```

Ca să afli restul, ai putea scădea o oră, socotită în minute:

```python
remainder = minutes - hours * 60
remainder
```

```text
45
```

Sau ai putea folosi **operatorul modulo**, `%`, care împarte două numere și returnează restul.

```python
remainder = minutes % 60
remainder
```

```text
45
```

Operatorul modulo e mai util decât ar părea.
De exemplu, poate verifica dacă un număr se împarte exact la altul. Dacă `x % y` este zero, atunci `x` se împarte exact la `y`.

De asemenea, poate extrage ultima cifră sau ultimele cifre din dreapta ale unui număr.
De exemplu, `x % 10` dă cifra cea mai din dreapta a lui `x` (în baza 10).
La fel, `x % 100` dă ultimele două cifre.

```python
x = 123
x % 10
```

```text
3
```

```python
x % 100
```

```text
23
```

În sfârșit, operatorul modulo poate face „aritmetica ceasului”.
De exemplu, dacă un eveniment începe la 11 dimineața și durează trei ore, putem folosi operatorul modulo ca să aflăm la ce oră se termină.

```python
start = 11
duration = 3
end = (start + duration) % 12
end
```

```text
2
```

Evenimentul s-ar termina la 2 după-amiaza.

## Expresii booleene {#boolean-expressions}

O **expresie booleană** este o expresie care e fie adevărată, fie falsă.
De exemplu, expresiile următoare folosesc operatorul de egalitate, `==`, care compară două valori și dă `True` dacă sunt egale și `False` în caz contrar:

```python
5 == 5
```

```text
True
```

```python
5 == 7
```

```text
False
```

O greșeală des întâlnită este să folosești un singur semn egal (`=`) în loc de semnul egal dublu (`==`).
Ține minte că `=` atribuie o valoare unei variabile, iar `==` compară două valori.

```python
x = 5
y = 7
```

```python
x == y
```

```text
False
```

`True` și `False` sunt valori speciale care aparțin tipului `bool`;
nu sunt string-uri:

```python
type(True)
```

```text
bool
```

```python
type(False)
```

```text
bool
```

Operatorul `==` este unul dintre **operatorii relaționali**; ceilalți sunt:

```python
x != y               # x is not equal to y
```

```text
True
```

```python
x > y                # x is greater than y
```

```text
False
```

```python
x < y               # x is less than to y
```

```text
True
```

```python
x >= y               # x is greater than or equal to y
```

```text
False
```

```python
x <= y               # x is less than or equal to y
```

```text
True
```

## Operatori logici {#logical-operators}

Ca să combinăm valori booleene în expresii, putem folosi **operatori logici**.
Cei mai folosiți sunt `and`, ` or` și `not`.
Înțelesul acestor operatori seamănă cu înțelesul cuvintelor din engleză („și”, „sau”, „nu”).
De exemplu, valoarea expresiei următoare este `True` doar dacă `x` este mai mare decât `0` *și* mai mic decât `10`.

```python
x > 0 and x < 10
```

```text
True
```

Expresia următoare este `True` dacă *oricare dintre condiții sau amândouă* sunt adevărate, adică dacă numărul se împarte exact la 2 *sau* la 3:

```python
x % 2 == 0 or x % 3 == 0
```

```text
False
```

În sfârșit, operatorul `not` neagă o expresie booleană, așa că expresia următoare este `True` dacă `x > y` este `False`.

```python
not x > y
```

```text
True
```

Strict vorbind, operanzii unui operator logic ar trebui să fie expresii booleene, dar Python nu e foarte strict.
Orice număr diferit de zero este interpretat ca `True`:

```python
42 and True
```

```text
True
```

Flexibilitatea asta poate fi utilă, dar are niște subtilități care te pot încurca.
Poate e mai bine s-o eviți.

## Instrucțiuni if {#if-statements}

Ca să scriem programe utile, aproape mereu avem nevoie să putem
verifica niște condiții și să schimbăm comportamentul programului în funcție de ele.
**Instrucțiunile condiționale** ne dau această posibilitate. Cea mai simplă formă este
instrucțiunea `if`:

```python
if x > 0:
    print('x is positive')
```

```text
x is positive
```

`if` este un cuvânt cheie din Python.
Instrucțiunile `if` au aceeași structură ca definițiile de funcții: un
antet urmat de o instrucțiune indentată sau de o secvență de instrucțiuni indentate, numită **bloc**.

Expresia booleană de după `if` se numește **condiție**.
Dacă este adevărată, instrucțiunile din blocul indentat rulează. Dacă nu, nu rulează.

Nu există o limită pentru numărul de instrucțiuni care pot apărea în bloc, dar trebuie să fie cel puțin una.
Uneori e util să ai un bloc care nu face nimic, de obicei ca să țină locul unui cod pe care nu l-ai scris încă.
În cazul ăsta, poți folosi instrucțiunea `pass`, care nu face nimic.

```python
if x < 0:
    pass          # TODO: need to handle negative values!
```

Cuvântul `TODO` dintr-un comentariu este, prin convenție, un memento că mai ai ceva de făcut mai târziu.

## Clauza `else` {#the-else-clause}

O instrucțiune `if` poate avea o a doua parte, numită clauza `else`.
Sintaxa arată așa:

```python
if x % 2 == 0:
    print('x is even')
else:
    print('x is odd')
```

```text
x is odd
```

Dacă condiția este adevărată, rulează prima instrucțiune indentată; altfel, rulează a doua instrucțiune indentată.

În acest exemplu, dacă `x` este par, restul împărțirii lui `x` la `2` este `0`, deci condiția este adevărată și programul afișează `x is even`.
Dacă `x` este impar, restul este `1`, deci condiția
este falsă, iar programul afișează `x is odd`.

Pentru că o condiție trebuie să fie adevărată sau falsă, va rula exact una dintre variante.
Variantele se numesc **ramuri**.

## Condiții înlănțuite {#chained-conditionals}

Uneori există mai mult de două posibilități și avem nevoie de mai mult de două ramuri.
Un fel de a exprima un astfel de calcul este o **condiție înlănțuită**, care include o clauză `elif`.

```python
if x < y:
    print('x is less than y')
elif x > y:
    print('x is greater than y')
else:
    print('x and y are equal')
```

```text
x is less than y
```

`elif` este o prescurtare de la „else if” („altfel, dacă”).
Nu există o limită pentru numărul de clauze `elif`.
Dacă există o clauză `else`, ea trebuie să fie la sfârșit, dar nu e obligatoriu
să existe.

Fiecare condiție este verificată pe rând.
Dacă prima este falsă, se verifică următoarea, și tot așa.
Dacă una dintre ele este adevărată, rulează ramura corespunzătoare și instrucțiunea `if` se termină.
Chiar dacă mai multe condiții sunt adevărate, rulează doar prima ramură adevărată.

## Condiții imbricate {#nested-conditionals}

O condiție poate fi pusă și în interiorul alteia.
Am fi putut scrie exemplul din secțiunea anterioară așa:

```python
if x == y:
    print('x and y are equal')
else:
    if x < y:
        print('x is less than y')
    else:
        print('x is greater than y')
```

```text
x is less than y
```

Instrucțiunea `if` din exterior conține două ramuri.
Prima ramură conține o instrucțiune simplă. A doua ramură conține o altă instrucțiune `if`, care are la rândul ei două ramuri.
Ambele ramuri sunt instrucțiuni simple, deși ar fi putut fi și ele instrucțiuni condiționale.

Deși indentarea instrucțiunilor face structura vizibilă, **condițiile imbricate** pot fi greu de citit.
Îți sugerez să le eviți când poți.

Operatorii logici oferă deseori o cale de a simplifica instrucțiunile condiționale imbricate.
Iată un exemplu cu o condiție imbricată.

```python
if 0 < x:
    if x < 10:
        print('x is a positive single-digit number.')
```

```text
x is a positive single-digit number.
```

Instrucțiunea `print` rulează doar dacă trecem de ambele condiții, așa că obținem același efect cu operatorul `and`.

```python
if 0 < x and x < 10:
    print('x is a positive single-digit number.')
```

```text
x is a positive single-digit number.
```

Pentru acest fel de condiție, Python oferă o variantă mai concisă:

```python
if 0 < x < 10:
    print('x is a positive single-digit number.')
```

```text
x is a positive single-digit number.
```

## Recursivitate {#recursion}

O funcție are voie să se apeleze pe ea însăși.
Poate nu e evident de ce ar fi asta un lucru bun, dar se dovedește a fi unul dintre cele mai magice lucruri pe care le poate face un program.
Iată un exemplu.

```python
def countdown(n):
    if n <= 0:
        print('Blastoff!')
    else:
        print(n)
        countdown(n-1)
```

Dacă `n` este 0 sau negativ, `countdown` afișează cuvântul „Blastoff!” („Lansare!”). Altfel,
afișează `n` și apoi se apelează pe ea însăși, dând `n-1` ca argument.

Iată ce se întâmplă când apelăm această funcție cu argumentul `3`.

```python
countdown(3)
```

```text
3
2
1
Blastoff!
```

Execuția lui `countdown` începe cu `n=3` și, pentru că `n` este mai mare
decât `0`, afișează `3` și apoi se apelează pe ea însăși\...

> Execuția lui `countdown` începe cu `n=2` și, pentru că `n` este
> mai mare decât `0`, afișează `2` și apoi se apelează pe ea însăși\...
>
> > Execuția lui `countdown` începe cu `n=1` și, pentru că `n` este
> > mai mare decât `0`, afișează `1` și apoi se apelează pe ea însăși\...
> >
> > > Execuția lui `countdown` începe cu `n=0` și, pentru că `n` nu
> > > este mai mare decât `0`, afișează „Blastoff!” și se întoarce.
> >
> > Apelul `countdown` care a primit `n=1` se întoarce.
>
> Apelul `countdown` care a primit `n=2` se întoarce.

Apelul `countdown` care a primit `n=3` se întoarce.

O funcție care se apelează pe ea însăși este **recursivă**.
Ca alt exemplu, putem scrie o funcție care afișează un string de `n` ori.

```python
def print_n_times(string, n):
    if n > 0:
        print(string)
        print_n_times(string, n-1)
```

Dacă `n` este pozitiv, `print_n_times` afișează valoarea lui `string` și apoi se apelează pe ea însăși, dând mai departe `string` și `n-1` ca argumente.

Dacă `n` este `0` sau negativ, condiția este falsă și `print_n_times` nu face nimic.

Iată cum funcționează.

```python
print_n_times('Spam ', 4)
```

```text
Spam 
Spam 
Spam 
Spam 
```

Pentru exemple simple ca acesta, probabil e mai ușor să folosești o buclă `for`.
Dar vom vedea mai târziu exemple greu de scris cu o buclă `for`
și ușor de scris cu recursivitate, așa că e bine să începem devreme.

## Diagrame de stivă pentru funcții recursive {#stack-diagrams-for-recursive-functions}

Iată o diagramă de stivă care arată cadrele create când am apelat `countdown` cu `n = 3`.

![Diagramă](pictures/chap05-1.png)

Cele patru cadre `countdown` au valori diferite pentru parametrul `n`.
Baza stivei, unde `n=0`, se numește **caz de bază**.
Acolo nu se mai face niciun apel recursiv, așa că nu mai apar alte cadre.

## Recursivitate infinită {#infinite-recursion}

Dacă o recursivitate nu ajunge niciodată la un caz de bază, face apeluri recursive
la nesfârșit, iar programul nu se termină niciodată. Asta se numește
**recursivitate infinită** și, în general, nu e o idee bună.
Iată o funcție minimală cu o recursivitate infinită.

```python
def recurse():
    recurse()
```

De fiecare dată când `recurse` este apelată, se apelează pe ea însăși, ceea ce creează încă un cadru.
În Python, există o limită pentru numărul de cadre care pot fi pe stivă în același timp.
Dacă un program depășește limita, apare o eroare la rulare.

```python
recurse()
```

```text
---------------------------------------------------------------------------
RecursionError                            Traceback (most recent call last)
Cell In[40], line 1
----> 1 recurse()

Cell In[38], line 2, in recurse()
      1 def recurse():
----> 2     recurse()

Cell In[38], line 2, in recurse()
      1 def recurse():
----> 2     recurse()

    [... skipping similar frames: recurse at line 2 (2957 times)]

Cell In[38], line 2, in recurse()
      1 def recurse():
----> 2     recurse()

RecursionError: maximum recursion depth exceeded
```

Traceback-ul arată că erau aproape 3000 de cadre pe stivă când a apărut eroarea.

Dacă dai din greșeală peste o recursivitate infinită, verifică-ți funcția ca să te asiguri că există un caz de bază care nu face un apel recursiv. Iar dacă există un caz de bază, verifică dacă e sigur că ajungi la el.

## Citirea de la tastatură {#keyboard-input}

Programele pe care le-am scris până acum nu primesc nimic de la utilizator. Ele
fac pur și simplu același lucru de fiecare dată.

Python are o funcție predefinită numită `input`, care oprește
programul și așteaptă ca utilizatorul să tasteze ceva. Când utilizatorul apasă
*Return* sau *Enter*, programul continuă, iar `input` returnează ce a tastat
utilizatorul, ca string.

```python
text = input()
```

Înainte să citești ce scrie utilizatorul, poate vrei să afișezi un mesaj (prompt)
care îi spune ce să tasteze. `input` poate primi un prompt ca argument:

```python
name = input('What...is your name?\n')
name
```

```text
What...is your name?
It is Arthur, King of the Britons
```

```text
'It is Arthur, King of the Britons'
```

Secvența `\n` de la sfârșitul promptului reprezintă un **caracter de linie nouă** (newline), adică un caracter special care trece pe rândul următor. Așa, ce scrie utilizatorul apare sub prompt.

Dacă te aștepți ca utilizatorul să tasteze un număr întreg, poți folosi funcția `int` ca să transformi valoarea returnată în `int`.

```python
prompt = 'What...is the airspeed velocity of an unladen swallow?\n'
speed = input(prompt)
speed
```

```text
What...is the airspeed velocity of an unladen swallow?
What do you mean: an African or European swallow?
```

```text
'What do you mean: an African or European swallow?'
```

Dar dacă tastează ceva ce nu e un număr întreg, vei primi o eroare la rulare.

```python
int(speed)
```

```text
ValueError: invalid literal for int() with base 10: 'What do you mean: an African or European swallow?'
```

Vom vedea mai târziu cum se tratează acest fel de eroare.

## Debugging {#debugging}

Când apare o eroare de sintaxă sau o eroare la rulare, mesajul de eroare conține multe
informații, dar pot fi copleșitoare. Cele mai utile părți sunt
de obicei:

-   Ce fel de eroare a fost și

-   Unde a apărut.

Erorile de sintaxă sunt de obicei ușor de găsit, dar există câteva capcane.
Erorile legate de spații și de taburi pot fi înșelătoare, pentru că sunt invizibile
și suntem obișnuiți să le ignorăm.

```python
x = 5
 y = 6
```

```text
  Cell In[49], line 2
    y = 6
    ^
IndentationError: unexpected indent
```

În acest exemplu, problema este că a doua linie e indentată cu un spațiu.
Dar mesajul de eroare arată spre `y`, ceea ce te induce în eroare.
Mesajele de eroare arată unde a fost descoperită problema, dar greșeala propriu-zisă poate fi mai devreme în cod.

La fel e și cu erorile la rulare.
De exemplu, să presupunem că încerci să transformi un raport în decibeli, așa:

```python
import math
numerator = 9
denominator = 10
ratio = numerator // denominator
decibels = 10 * math.log10(ratio)
```

```text
---------------------------------------------------------------------------
ValueError                                Traceback (most recent call last)
Cell In[51], line 5
      3 denominator = 10
      4 ratio = numerator // denominator
----> 5 decibels = 10 * math.log10(ratio)

ValueError: math domain error
```

Mesajul de eroare indică linia 5, dar linia aceea n-are nicio problemă.
Problema e în linia 4, care folosește împărțirea întreagă în loc de împărțirea cu virgulă. Din cauza asta, valoarea lui `ratio` este `0`.
Când apelăm `math.log10`, primim un `ValueError` cu mesajul `math domain error`, pentru că `0` nu este în „domeniul” argumentelor valide pentru `math.log10`, deoarece logaritmul lui `0` nu este definit.

În general, ar trebui să-ți faci timp să citești cu atenție mesajele de eroare, dar nu presupune că tot ce spun ele e corect.

## Glosar {#glossary}

**recursivitate (recursion):**
Procesul prin care se apelează funcția care rulează chiar în acel moment.

**operatorul modulo (modulus operator):**
Un operator, `%`, care lucrează cu numere întregi și returnează restul împărțirii unui număr la altul.

**expresie booleană (boolean expression):**
O expresie a cărei valoare este fie `True`, fie `False`.

**operator relațional (relational operator):**
Unul dintre operatorii care își compară operanzii: `==`, `!=`, `>`, `<`, `>=` și `<=`.

**operator logic (logical operator):**
Unul dintre operatorii care combină expresii booleene, printre care `and`, `or` și `not`.

**instrucțiune condițională (conditional statement):**
O instrucțiune care controlează ordinea de execuție în funcție de o anumită condiție.

**condiție (condition):**
Expresia booleană dintr-o instrucțiune condițională care decide ce ramură rulează.

**bloc (block):**
Una sau mai multe instrucțiuni indentate ca să arate că fac parte din altă instrucțiune.

**ramură (branch):**
Una dintre secvențele de instrucțiuni alternative dintr-o instrucțiune condițională.

**condiție înlănțuită (chained conditional):**
O instrucțiune condițională cu o serie de ramuri alternative.

**condiție imbricată (nested conditional):**
O instrucțiune condițională care apare într-una dintre ramurile altei instrucțiuni condiționale.

**recursiv (recursive):**
O funcție care se apelează pe ea însăși este recursivă.

**caz de bază (base case):**
O ramură condițională dintr-o funcție recursivă care nu face un apel recursiv.

**recursivitate infinită (infinite recursion):**
O recursivitate care nu are un caz de bază sau nu ajunge niciodată la el.
Până la urmă, o recursivitate infinită produce o eroare la rulare.

**caracter de linie nouă (newline):**
Un caracter care creează o linie nouă între două părți ale unui string.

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

* Întreabă un asistent virtual: „La ce se folosește operatorul modulo?”

* Python are operatori pentru operațiile logice `and`, `or` și `not`, dar nu are un operator pentru operația `or` exclusiv („sau exclusiv”), scrisă de obicei `xor`. Întreabă un asistent: „Ce este operația logică xor și cum o calculez în Python?”

În acest capitol am văzut două feluri de a scrie o instrucțiune `if` cu trei ramuri: cu o condiție înlănțuită sau cu o condiție imbricată.
Poți folosi un asistent virtual ca să treci de la una la cealaltă.
De exemplu, cere-i unui asistent virtual: „Transformă această instrucțiune într-o condiție înlănțuită.”

```python
if x == y:
    print('x and y are equal')
else:
    if x < y:
        print('x is less than y')
    else:
        print('x is greater than y')
```

```text
x is less than y
```

Cere-i unui asistent virtual: „Rescrie această instrucțiune cu o singură condiție.”

```python
if 0 < x:
    if x < 10:
        print('x is a positive single-digit number.')
```

```text
x is a positive single-digit number.
```

Vezi dacă un asistent virtual poate simplifica această complicație inutilă.

```python
if not x <= 0 and not x >= 10:
    print('x is a positive single-digit number.')
```

```text
x is a positive single-digit number.
```

Iată o încercare de funcție recursivă care numără invers din doi în doi.

```python
def countdown_by_two(n):
    if n == 0:
        print('Blastoff!')
    else:
        print(n)
        countdown_by_two(n-2)
```

Pare să meargă.

```python
countdown_by_two(6)
```

```text
6
4
2
Blastoff!
```

Dar are o greșeală. Întreabă un asistent virtual ce e greșit și cum se repară.
Lipește aici soluția pe care ți-o dă și testeaz-o.

### Exercițiu {#exercise}

Modulul `time` are o funcție, numită tot `time`, care returnează
numărul de secunde trecute de la „epoca Unix”, adică 1 ianuarie 1970, 00:00:00 UTC (Timpul Universal Coordonat).

```python
from time import time

now = time()
now
```

```text
1716394001.8466134
```

Folosește împărțirea întreagă și operatorul modulo ca să calculezi numărul de zile trecute de la 1 ianuarie 1970 și ora curentă, în ore, minute și secunde.

Poți citi mai multe despre modulul `time` la <https://docs.python.org/3/library/time.html>.

### Exercițiu {#exercise-1}

Dacă primești trei bețe, s-ar putea să poți sau să nu poți
să le așezi într-un triunghi. De exemplu, dacă unul dintre bețe are 12 inci (inches)
și celelalte două au câte un inci, nu vei putea face ca bețele
scurte să se întâlnească la mijloc. Pentru oricare trei lungimi, există un
test care arată dacă se poate forma un triunghi:

> Dacă oricare dintre cele trei lungimi este mai mare decât suma celorlalte două,
> atunci nu poți forma un triunghi. Altfel, poți. (Dacă suma a
> două lungimi este egală cu a treia, ele formează ce se numește un triunghi
> „degenerat”.)

Scrie o funcție numită `is_triangle` care primește trei numere întregi ca
argumente și care afișează fie „Yes”, fie „No”, după cum
poți sau nu poți forma un triunghi din bețe cu lungimile
date. Indiciu: Folosește o condiție înlănțuită.

### Exercițiu {#exercise-2}

Ce afișează programul următor? Desenează o diagramă de stivă care
arată starea programului în momentul în care afișează rezultatul.

```python
def recurse(n, s):
    if n == 0:
        print(s)
    else:
        recurse(n-1, n+s)

recurse(3, 0)
```

```text
6
```

### Exercițiu {#exercise-3}

Exercițiile următoare folosesc modulul `jupyturtle`, descris în capitolul 4.

Citește funcția următoare și vezi dacă îți dai seama ce face.
Apoi rulează-o și vezi dacă ai ghicit.
Schimbă valorile lui `length`, `angle` și `factor` și vezi ce efect au asupra rezultatului.
Dacă nu ești sigur că înțelegi cum funcționează, încearcă să întrebi un asistent virtual.

```python
from jupyturtle import forward, left, right, back

def draw(length):
    angle = 50
    factor = 0.6
    
    if length > 5:
        forward(length)
        left(angle)
        draw(factor * length)
        right(2 * angle)
        draw(factor * length)
        left(angle)
        back(length)
```

### Exercițiu {#exercise-4}

Întreabă un asistent virtual: „Ce este curba lui Koch?”

Ca să desenezi o curbă Koch de lungime `x`, tot ce
trebuie să faci este

1.  Desenează o curbă Koch de lungime `x/3`.

2.  Întoarce-te la stânga cu 60 de grade.

3.  Desenează o curbă Koch de lungime `x/3`.

4.  Întoarce-te la dreapta cu 120 de grade.

5.  Desenează o curbă Koch de lungime `x/3`.

6.  Întoarce-te la stânga cu 60 de grade.

7.  Desenează o curbă Koch de lungime `x/3`.

Excepția este când `x` este mai mic decât `5`. În cazul ăsta, poți desena pur și simplu o linie dreaptă de lungime `x`.

Scrie o funcție numită `koch` care primește `x` ca argument și desenează o curbă Koch de lungimea dată.

Rezultatul ar trebui să arate așa:

```python
make_turtle(delay=0)
koch(120)
```

![Desen](pictures/chap05-2.svg)

### Exercițiu {#exercise-5}

Asistenții virtuali cunosc funcțiile din modulul `jupyturtle`, dar există multe versiuni ale acestor funcții, cu nume diferite, așa că un asistent virtual s-ar putea să nu știe la care te referi.

Ca să rezolvi problema asta, poți da informații suplimentare înainte să pui o întrebare.
De exemplu, ai putea începe un prompt cu „Iată un program care folosește modulul `jupyturtle`” și apoi să lipești unul dintre exemplele din acest capitol.
După aceea, asistentul virtual ar trebui să poată genera cod care folosește acest modul.

Ca exemplu, cere-i unui asistent virtual un program care desenează un triunghi Sierpiński.
Codul pe care îl primești ar trebui să fie un punct de plecare bun, dar s-ar putea să fie nevoie să faci puțin debugging.
Dacă prima încercare nu merge, poți să-i spui asistentului virtual ce s-a întâmplat și să-i ceri ajutor, sau poți face singur debugging.

Iată cum ar putea arăta rezultatul, deși versiunea pe care o primești tu ar putea fi diferită.

```python
make_turtle(delay=0, height=200)

draw_sierpinski(100, 3)
```

![Desen](pictures/chap05-3.svg)

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
