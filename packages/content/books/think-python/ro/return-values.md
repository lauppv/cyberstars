Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Valori returnate {#return-values}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap06.ipynb)

În capitolele anterioare am folosit funcții predefinite, ca `abs` și `round`, și funcții din modulul math, ca `sqrt` și `pow`.
Când apelezi una dintre aceste funcții, ea returnează o valoare pe care o poți atribui unei variabile sau o poți folosi într-o expresie.

Funcțiile pe care le-am scris până acum sunt altfel.
Unele folosesc funcția `print` ca să afișeze valori, iar altele folosesc funcțiile țestoasei ca să deseneze figuri.
Dar nu returnează valori pe care să le atribuim unor variabile sau să le folosim în expresii.

În acest capitol vom vedea cum se scriu funcții care returnează valori.

## Unele funcții au valori returnate {#some-functions-have-return-values}

Când apelezi o funcție ca `math.sqrt`, rezultatul se numește **valoare returnată**.
Dacă apelul de funcție apare la sfârșitul unei celule, Jupyter afișează imediat valoarea returnată.

```python
import math

math.sqrt(42 / math.pi)
```

```text
3.656366395715726
```

Dacă atribui valoarea returnată unei variabile, ea nu mai este afișată.

```python
radius = math.sqrt(42 / math.pi)
```

Dar o poți afișa mai târziu.

```python
radius
```

```text
3.656366395715726
```

Sau poți folosi valoarea returnată într-o expresie.

```python
radius + math.sqrt(42 / math.pi)
```

```text
7.312732791431452
```

Iată un exemplu de funcție care returnează o valoare.

```python
def circle_area(radius):
    area = math.pi * radius**2
    return area
```

`circle_area` primește `radius` ca parametru și calculează aria unui cerc cu raza respectivă.

Ultima linie este o instrucțiune `return`, care returnează valoarea lui `area`.

Dacă apelăm funcția așa, Jupyter afișează valoarea returnată.

```python
circle_area(radius)
```

```text
42.00000000000001
```

Putem atribui valoarea returnată unei variabile.

```python
a = circle_area(radius)
```

Sau o putem folosi într-o expresie.

```python
circle_area(radius) + 2 * circle_area(radius / 2)
```

```text
63.000000000000014
```

Mai târziu putem afișa valoarea variabilei căreia i-am atribuit rezultatul.

```python
a
```

```text
42.00000000000001
```

Dar nu putem ajunge la `area`.

```python
area
```

```text
NameError: name 'area' is not defined
```

`area` este o variabilă locală dintr-o funcție, așa că nu putem ajunge la ea din afara funcției.

## Iar altele au None {#and-some-have-none}

Dacă o funcție nu are o instrucțiune `return`, ea returnează `None`, care este o valoare specială, ca `True` și `False`.
De exemplu, iată funcția `repeat` din capitolul 3.

```python
def repeat(word, n):
    print(word * n)
```

Dacă o apelăm așa, afișează primul vers din cântecul Monty Python „Finland”.

```python
repeat('Finland, ', 3)
```

```text
Finland, Finland, Finland, 
```

Această funcție folosește funcția `print` ca să afișeze un string, dar nu folosește o instrucțiune `return` ca să returneze o valoare.
Dacă atribuim rezultatul unei variabile, string-ul este afișat oricum.

```python
result = repeat('Finland, ', 3)
```

```text
Finland, Finland, Finland, 
```

Iar dacă afișăm valoarea variabilei, nu obținem nimic.

```python
result
```

De fapt, `result` are o valoare, dar Jupyter n-o arată.
Totuși, o putem afișa așa.

```python
print(result)
```

```text
None
```

Valoarea returnată de `repeat` este `None`.

Iată acum o funcție asemănătoare cu `repeat`, doar că are o valoare returnată.

```python
def repeat_string(word, n):
    return word * n
```

Observă că într-o instrucțiune `return` putem folosi o expresie, nu doar o variabilă.

Cu această variantă, putem atribui rezultatul unei variabile.
Când funcția rulează, nu afișează nimic.

```python
line = repeat_string('Spam, ', 4)
```

Dar mai târziu putem afișa valoarea atribuită lui `line`.

```python
line
```

```text
'Spam, Spam, Spam, Spam, '
```

O funcție ca aceasta se numește **funcție pură**, pentru că nu afișează nimic și nu are niciun alt efect în afară de faptul că returnează o valoare.

## Valori returnate și condiții {#return-values-and-conditionals}

Dacă Python n-ar avea `abs`, am putea s-o scriem așa.

```python
def absolute_value(x):
    if x < 0:
        return -x
    else:
        return x
```

Dacă `x` este negativ, prima instrucțiune `return` returnează `-x`, iar funcția se termină imediat.
Altfel, a doua instrucțiune `return` returnează `x`, iar funcția se termină.
Deci funcția aceasta e corectă.

Totuși, dacă pui instrucțiuni `return` într-o condiție, trebuie să te asiguri că fiecare drum posibil prin program ajunge la o instrucțiune `return`.
De exemplu, iată o variantă greșită de `absolute_value`.

```python
def absolute_value_wrong(x):
    if x < 0:
        return -x
    if x > 0:
        return x
```

Iată ce se întâmplă dacă apelăm această funcție cu `0` ca argument.

```python
absolute_value_wrong(0)
```

Nu obținem nimic! Iată problema: când `x` este `0`, niciuna dintre condiții nu este adevărată, iar funcția se termină fără să ajungă la o instrucțiune `return`, ceea ce înseamnă că valoarea returnată este `None`, așa că Jupyter nu afișează nimic.

Ca alt exemplu, iată o variantă de `absolute_value` cu o instrucțiune `return` în plus la sfârșit.

```python
def absolute_value_extra_return(x):
    if x < 0:
        return -x
    else:
        return x
    
    return 'This is dead code'
```

Dacă `x` este negativ, rulează prima instrucțiune `return` și funcția se termină.
Altfel, rulează a doua instrucțiune `return` și funcția se termină.
Oricum ar fi, nu ajungem niciodată la a treia instrucțiune `return`, așa că ea nu poate rula niciodată.

Codul care nu poate rula niciodată se numește **cod mort**.
În general, codul mort nu face niciun rău, dar deseori arată că ceva n-a fost înțeles bine și poate să-l încurce pe cineva care încearcă să înțeleagă programul.

## Dezvoltare incrementală {#incremental-development}

Pe măsură ce scrii funcții mai mari, s-ar putea să petreci tot mai mult
timp făcând debugging.
Ca să faci față unor programe din ce în ce mai complexe, poate vrei să încerci **dezvoltarea incrementală**, adică un mod de lucru în care adaugi și testezi doar puțin cod o dată.

Ca exemplu, să presupunem că vrei să afli distanța dintre două puncte date prin coordonatele $(x_1, y_1)$ și $(x_2, y_2)$.
După teorema lui Pitagora, distanța este:

$$
\mathrm{distance} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

Primul pas este să te gândești cum ar trebui să arate o funcție `distance` în Python, adică ce date primește (parametrii) și ce dă înapoi (valoarea returnată)?

Pentru această funcție, datele de intrare sunt coordonatele punctelor.
Valoarea returnată este distanța.
Poți scrie imediat un schelet al funcției:

```python
def distance(x1, y1, x2, y2):
    return 0.0
```

Această variantă nu calculează încă distanțe. Returnează mereu zero.
Dar este o funcție completă, cu o valoare returnată, ceea ce înseamnă că o poți testa înainte s-o faci mai complicată.

Ca să testăm noua funcție, o vom apela cu niște argumente de probă:

```python
distance(1, 2, 4, 6)
```

```text
0.0
```

Am ales aceste valori astfel încât distanța pe orizontală să fie `3`, iar
distanța pe verticală să fie `4`.
Așa, rezultatul este `5`, ipotenuza unui triunghi dreptunghic `3-4-5`. Când testezi o funcție, e util să știi răspunsul corect.

În acest moment ne-am convins că funcția rulează și returnează o valoare, așa că putem începe să adăugăm cod în corpul ei.
Un pas bun mai departe este să aflăm diferențele `x2 - x1` și `y2 - y1`.
Iată o variantă care păstrează aceste valori în variabile temporare și le afișează.

```python
def distance(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1
    print('dx is', dx)
    print('dy is', dy)
    return 0.0
```

Dacă funcția merge, ar trebui să afișeze `dx is 3` și `dy is 4`.
Dacă e așa, știm că funcția primește argumentele corecte și
face corect primul calcul. Dacă nu, avem doar câteva
linii de verificat.

```python
distance(1, 2, 4, 6)
```

```text
dx is 3
dy is 4
```

```text
0.0
```

Până aici, bine. Mai departe calculăm suma pătratelor lui `dx` și `dy`:

```python
def distance(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1
    dsquared = dx**2 + dy**2
    print('dsquared is: ', dsquared)
    return 0.0
```

Din nou, putem rula funcția și verifica ce afișează, ar trebui să fie `25`.

```python
distance(1, 2, 4, 6)
```

```text
dsquared is:  25
```

```text
0.0
```

În sfârșit, putem folosi `math.sqrt` ca să calculăm distanța:

```python
def distance(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1
    dsquared = dx**2 + dy**2
    result = math.sqrt(dsquared)
    print("result is", result)
```

Și o testăm.

```python
distance(1, 2, 4, 6)
```

```text
result is 5.0
```

Rezultatul este corect, dar această variantă a funcției afișează rezultatul în loc să-l returneze, așa că valoarea returnată este `None`.

Putem repara asta înlocuind funcția `print` cu o instrucțiune `return`.

```python
def distance(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1
    dsquared = dx**2 + dy**2
    result = math.sqrt(dsquared)
    return result
```

Această variantă a lui `distance` este o funcție pură.
Dacă o apelăm așa, se afișează doar rezultatul.

```python
distance(1, 2, 4, 6)
```

```text
5.0
```

Iar dacă atribuim rezultatul unei variabile, nu se afișează nimic.

```python
d = distance(1, 2, 4, 6)
```

Instrucțiunile `print` pe care le-am scris sunt utile pentru debugging, dar, odată ce funcția merge, le putem scoate.
Un astfel de cod se numește **schelă** (scaffolding), pentru că ajută la construirea programului, dar nu face parte din produsul final.

Acest exemplu arată ce înseamnă dezvoltarea incrementală.
Aspectele cheie ale acestui proces sunt:

1.  Pornește de la un program care merge, fă schimbări mici și testează după fiecare schimbare.

2.  Folosește variabile care să păstreze valorile intermediare, ca să le poți afișa și verifica.

3.  După ce programul merge, scoate schela.

În orice moment, dacă apare o eroare, ar trebui să ai o idee bună despre unde se află.
Dezvoltarea incrementală te poate scuti de mult timp de debugging.

## Funcții booleene {#boolean-functions}

Funcțiile pot returna valorile booleene `True` și `False`, ceea ce e deseori util ca să încapsulezi într-o funcție un test complicat.
De exemplu, `is_divisible` verifică dacă `x` se împarte la `y` fără rest.

```python
def is_divisible(x, y):
    if x % y == 0:
        return True
    else:
        return False
```

Iată cum o folosim.

```python
is_divisible(6, 4)
```

```text
False
```

```python
is_divisible(6, 3)
```

```text
True
```

În interiorul funcției, rezultatul operatorului `==` este o valoare booleană, așa că putem scrie
funcția mai concis, returnând-o direct.

```python
def is_divisible(x, y):
    return x % y == 0
```

Funcțiile booleene sunt folosite des în instrucțiunile condiționale.

```python
if is_divisible(6, 2):
    print('divisible')
```

```text
divisible
```

Ai putea fi tentat să scrii ceva de genul ăsta:

```python
if is_divisible(6, 2) == True:
    print('divisible')
```

```text
divisible
```

Dar comparația nu e necesară.

## Recursivitate cu valori returnate {#recursion-with-return-values}

Acum că putem scrie funcții cu valori returnate, putem scrie funcții recursive cu valori returnate, iar cu asta am trecut un prag important. Partea din Python pe care o știm acum este **Turing completă**, ceea ce înseamnă că putem face orice calcul care poate fi descris printr-un algoritm.

Ca să arătăm recursivitatea cu valori returnate, vom evalua câteva funcții matematice definite recursiv.
O definiție recursivă seamănă cu o definiție circulară, în sensul că definiția se referă la lucrul pe care îl definește. O definiție cu adevărat circulară nu e prea utilă:

> vorpal: Un adjectiv folosit pentru a descrie ceva care este vorpal.

Dacă ai vedea definiția asta în dicționar, probabil te-ai enerva.
Pe de altă parte, dacă ai căuta definiția funcției factorial, notată cu simbolul $!$, ai găsi ceva de genul acesta:

$$
\begin{aligned}
0! &= 1 \\
n! &= n~(n-1)!
\end{aligned}
$$

Definiția spune că factorialul lui $0$ este $1$, iar factorialul oricărei alte valori, $n$, este $n$ înmulțit cu factorialul lui $n-1$.

Dacă poți scrie o definiție recursivă pentru ceva, poți scrie un program Python care s-o evalueze.
Urmând procesul de dezvoltare incrementală, vom începe cu o funcție care primește `n` ca parametru și returnează mereu `0`.

```python
def factorial(n):
    return 0
```

Acum să adăugăm prima parte a definiției. Dacă argumentul se întâmplă să fie `0`, tot ce avem de făcut este să returnăm `1`:

```python
def factorial(n):
    if n == 0:
        return 1
    else:
        return 0
```

Acum să completăm a doua parte. Dacă `n` nu este `0`, trebuie să facem un apel
recursiv ca să aflăm factorialul lui `n-1` și apoi să înmulțim rezultatul cu `n`:

```python
def factorial(n):
    if n == 0:
        return 1
    else:
        recurse = factorial(n-1)
        return n * recurse
```

Ordinea de execuție a acestui program seamănă cu cea a lui `countdown` din capitolul 5.
Dacă apelăm `factorial` cu valoarea `3`:

Pentru că `3` nu este `0`, luăm a doua ramură și calculăm factorialul
lui `n-1`\...

> Pentru că `2` nu este `0`, luăm a doua ramură și calculăm
> factorialul lui `n-1`\...
>
> > Pentru că `1` nu este `0`, luăm a doua ramură și calculăm
> > factorialul lui `n-1`\...
> >
> > > Pentru că `0` este egal cu `0`, luăm prima ramură și returnăm `1` fără
> > > să mai facem alte apeluri recursive.
> >
> > Valoarea returnată, `1`, este înmulțită cu `n`, care este `1`, iar
> > rezultatul este returnat.
>
> Valoarea returnată, `1`, este înmulțită cu `n`, care este `2`, iar rezultatul
> este returnat.

Valoarea returnată, `2`, este înmulțită cu `n`, care este `3`, iar rezultatul,
`6`, devine valoarea returnată de apelul de funcție care a pornit tot
procesul.

Figura următoare arată diagrama de stivă pentru această succesiune de apeluri de funcție.

![Diagramă](pictures/chap06-1.png)

Valorile returnate sunt arătate cum urcă înapoi pe stivă.
În fiecare cadru, valoarea returnată este produsul dintre `n` și `recurse`.

În ultimul cadru, variabila locală `recurse` nu există, pentru că ramura care o creează nu rulează.

## Saltul încrederii {#leap-of-faith}

Urmărirea ordinii de execuție este un mod de a citi programele, dar poate deveni repede copleșitoare. O alternativă este ceea ce eu numesc „saltul încrederii” (leap of faith). Când ajungi la un apel de funcție, în loc să urmărești ordinea de execuție, *presupui* că funcția merge corect și returnează rezultatul bun.

De fapt, deja exersezi acest salt al încrederii când folosești funcții predefinite.
Când apelezi `abs` sau `math.sqrt`, nu te uiți în corpul acestor funcții. Pur și simplu presupui că merg.

La fel e și când apelezi una dintre funcțiile tale. De exemplu, mai devreme am scris o funcție numită `is_divisible`, care stabilește dacă un număr se împarte la altul. Odată ce ne-am convins că funcția aceasta e corectă, o putem folosi fără să ne mai uităm în corpul ei.

La fel e și cu programele recursive.
Când ajungi la apelul recursiv, în loc să urmărești ordinea de execuție, ar trebui să presupui că apelul recursiv merge și apoi să te întrebi: „Presupunând că pot calcula factorialul lui $n-1$, pot calcula factorialul lui $n$?”
Definiția recursivă a factorialului arată că poți, înmulțind cu $n$.

Sigur, e puțin ciudat să presupui că funcția merge corect când n-ai terminat încă s-o scrii, dar tocmai de-asta se numește saltul încrederii!

## Fibonacci {#fibonacci}

După `factorial`, cel mai cunoscut exemplu de funcție recursivă este `fibonacci`, care are următoarea definiție:

$$
\begin{aligned}
\mathrm{fibonacci}(0) &= 0 \\
\mathrm{fibonacci}(1) &= 1 \\
\mathrm{fibonacci}(n) &= \mathrm{fibonacci}(n-1) + \mathrm{fibonacci}(n-2)
\end{aligned}
$$

Tradusă în Python, arată așa:

```python
def fibonacci(n):
    if n == 0:
        return 0
    elif  n == 1:
        return 1
    else:
        return fibonacci(n-1) + fibonacci(n-2)
```

Dacă încerci să urmărești aici ordinea de execuție, chiar și pentru valori mici ale lui $n$, îți explodează capul.
Dar, după principiul saltului încrederii, dacă presupui că cele două apeluri recursive merg corect, poți fi sigur că ultima instrucțiune `return` este corectă.

Ca o paranteză, acest mod de a calcula numerele Fibonacci este foarte ineficient.
În [capitolul 10](dictionaries.md#memos) îți voi explica de ce și îți voi sugera o cale de a-l îmbunătăți.

## Verificarea tipurilor {#checking-types}

Ce se întâmplă dacă apelăm `factorial` și îi dăm `1.5` ca argument?

```python
factorial(1.5)
```

```text
RecursionError: maximum recursion depth exceeded in comparison
```

Arată ca o recursivitate infinită. Cum e posibil? Funcția are cazuri de bază când `n == 1` sau `n == 0`.
Dar dacă `n` nu este un număr întreg, putem *rata* cazul de bază și putem face apeluri recursive la nesfârșit.

În acest exemplu, valoarea inițială a lui `n` este `1.5`.
În primul apel recursiv, valoarea lui `n` este `0.5`.
În următorul, este `-0.5`.
De acolo devine tot mai mică (tot mai negativă), dar nu va fi niciodată `0`.

Ca să evităm recursivitatea infinită, putem folosi funcția predefinită `isinstance` ca să verificăm tipul argumentului.
Iată cum verificăm dacă o valoare este un număr întreg.

```python
isinstance(3, int)
```

```text
True
```

```python
isinstance(1.5, int)
```

```text
False
```

Iată acum o variantă de `factorial` care verifică erorile.

```python
def factorial(n):
    if not isinstance(n, int):
        print('factorial is only defined for integers.')
        return None
    elif n < 0:
        print('factorial is not defined for negative numbers.')
        return None
    elif n == 0:
        return 1
    else:
        return n * factorial(n-1)
```

Întâi verifică dacă `n` este un număr întreg.
Dacă nu, afișează un mesaj de eroare și returnează `None`.

```python
factorial('crunchy frog')
```

```text
factorial is only defined for integers.
```

Apoi verifică dacă `n` este negativ.
Dacă da, afișează un mesaj de eroare și returnează `None.`

```python
factorial(-2)
```

```text
factorial is not defined for negative numbers.
```

Dacă trecem de ambele verificări, știm că `n` este un număr întreg nenegativ, așa că putem fi siguri că recursivitatea se va termina.
Verificarea parametrilor unei funcții, ca să te asiguri că au tipurile și valorile corecte, se numește **validarea datelor de intrare**.

## Debugging {#debugging}

Când împarți un program mare în funcții mai mici, obții puncte de control naturale pentru debugging.
Dacă o funcție nu merge, sunt trei posibilități de luat în calcul:

-   E ceva în neregulă cu argumentele pe care le primește funcția, adică este încălcată o precondiție.

-   E ceva în neregulă cu funcția, adică este încălcată o postcondiție.

-   Apelantul face ceva greșit cu valoarea returnată.

Ca să elimini prima posibilitate, poți adăuga la începutul funcției o instrucțiune `print` care afișează valorile parametrilor (și poate tipurile lor).
Sau poți scrie cod care verifică explicit precondițiile.

Dacă parametrii arată bine, poți adăuga o instrucțiune `print` înainte de fiecare instrucțiune `return` și să afișezi valoarea returnată.
Dacă se poate, apelează funcția cu argumente pentru care rezultatul e ușor de verificat.

Dacă funcția pare să meargă, uită-te la apelul de funcție ca să te asiguri că valoarea returnată e folosită corect, sau că e folosită măcar!

Dacă adaugi instrucțiuni `print` la începutul și la sfârșitul unei funcții, ordinea de execuție devine mai ușor de văzut.
De exemplu, iată o variantă de `factorial` cu instrucțiuni print:

```python
def factorial(n):
    space = ' ' * (4 * n)
    print(space, 'factorial', n)
    if n == 0:
        print(space, 'returning 1')
        return 1
    else:
        recurse = factorial(n-1)
        result = n * recurse
        print(space, 'returning', result)
        return result
```

`space` este un string de spații care controlează indentarea
rezultatului afișat. Iată rezultatul lui `factorial(3)` :

```python
factorial(3)
```

```text
             factorial 3
         factorial 2
     factorial 1
 factorial 0
 returning 1
     returning 1
         returning 2
             returning 6
```

```text
6
```

Dacă te încurci în ordinea de execuție, acest fel de afișare te poate ajuta.
Îți ia ceva timp să construiești o schelă eficientă, dar puțină schelă te poate scuti de mult debugging.

## Glosar {#glossary}

**valoare returnată (return value):**
Rezultatul unei funcții. Dacă un apel de funcție este folosit ca expresie, valoarea returnată este valoarea expresiei.

**funcție pură (pure function):**
O funcție care nu afișează nimic și nu are niciun alt efect în afară de faptul că returnează o valoare.

**cod mort (dead code):**
O parte dintr-un program care nu poate rula niciodată, deseori pentru că apare după o instrucțiune `return`.

**dezvoltare incrementală (incremental development):**
Un plan de dezvoltare a programelor care încearcă să evite debugging-ul adăugând și testând doar puțin cod o dată.

**schelă (scaffolding):**
 Cod folosit în timpul dezvoltării unui program, dar care nu face parte din varianta finală.

**Turing complet (Turing complete):**
Un limbaj, sau o parte dintr-un limbaj, este Turing complet dacă poate face orice calcul care poate fi descris printr-un algoritm.

**validarea datelor de intrare (input validation):**
Verificarea parametrilor unei funcții, ca să te asiguri că au tipurile și valorile corecte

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

În acest capitol am văzut o funcție greșită, care se poate termina fără să returneze o valoare.

```python
def absolute_value_wrong(x):
    if x < 0:
        return -x
    if x > 0:
        return x
```

Și o variantă a aceleiași funcții, care are cod mort la sfârșit.

```python
def absolute_value_extra_return(x):
    if x < 0:
        return -x
    else:
        return x
    
    return 'This is dead code.'
```

Și am văzut exemplul următor, care e corect, dar nu e scris în stilul obișnuit din Python (nu e idiomatic).

```python
def is_divisible(x, y):
    if x % y == 0:
        return True
    else:
        return False
```

Întreabă un asistent virtual ce e în neregulă cu fiecare dintre aceste funcții și vezi dacă poate găsi greșelile sau îmbunătăți stilul.

Apoi cere-i: „Scrie o funcție care primește coordonatele a două puncte și calculează distanța dintre ele.” Vezi dacă rezultatul seamănă cu varianta de `distance` pe care am scris-o în acest capitol.

### Exercițiu {#exercise}

Folosește dezvoltarea incrementală ca să scrii o funcție numită `hypot`, care returnează lungimea ipotenuzei unui triunghi dreptunghic, primind ca argumente lungimile celorlalte două laturi (catetele).

Notă: În modulul math există o funcție numită `hypot` care face același lucru, dar nu ar trebui s-o folosești în acest exercițiu!

Chiar dacă poți scrie funcția corect din prima încercare, începe cu o funcție care returnează mereu `0` și exersează făcând schimbări mici și testând pe parcurs.
Când termini, funcția ar trebui doar să returneze o valoare. Nu ar trebui să afișeze nimic.

### Exercițiu {#exercise-1}

Scrie o funcție booleană, `is_between(x, y, z)`, care returnează `True` dacă $x < y < z$ sau dacă
$z < y < x$, și `False` altfel.

### Exercițiu {#exercise-2}

Funcția lui Ackermann, $A(m, n)$, este definită așa:

$$
\begin{aligned}
A(m, n) = \begin{cases} 
              n+1 & \mbox{if } m = 0 \\ 
        A(m-1, 1) & \mbox{if } m > 0 \mbox{ and } n = 0 \\ 
A(m-1, A(m, n-1)) & \mbox{if } m > 0 \mbox{ and } n > 0.
\end{cases} 
\end{aligned}
$$

Scrie o funcție numită `ackermann` care evaluează funcția lui Ackermann.
Ce se întâmplă dacă apelezi `ackermann(5, 5)`?

### Exercițiu {#exercise-3}

Cel mai mare divizor comun (cmmdc, în engleză GCD) al lui $a$ și $b$ este cel mai mare număr
la care se împart amândouă fără rest.

O cale de a afla cmmdc-ul a două numere se bazează pe observația că,
dacă $r$ este restul împărțirii lui $a$ la $b$, atunci $gcd(a,
b) = gcd(b, r)$. Drept caz de bază, putem folosi $gcd(a, 0) = a$.

Scrie o funcție numită `gcd` care primește parametrii `a` și `b` și
returnează cel mai mare divizor comun al lor.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
