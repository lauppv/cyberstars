Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Variabile și instrucțiuni {#variables-and-statements}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap02.ipynb)

În capitolul anterior am folosit operatori ca să scriem expresii care fac calcule aritmetice.

În acest capitol vei învăța despre variabile și instrucțiuni, despre instrucțiunea `import` și despre funcția `print`.
Și îți voi prezenta mai mult din vocabularul pe care îl folosim când vorbim despre programe, inclusiv „argument” și „modul”.

## Variabile {#variables}

O **variabilă** este un nume care se referă la o valoare.
Ca să creăm o variabilă, putem scrie o **instrucțiune de atribuire** ca aceasta.

```python
n = 17
```

O instrucțiune de atribuire are trei părți: numele variabilei în stânga, operatorul egal, `=`, și o expresie în dreapta.
În acest exemplu, expresia este un număr întreg.
În exemplul următor, expresia este un număr cu virgulă.

```python
pi = 3.141592653589793
```

Iar în exemplul următor, expresia este un string.

```python
message = 'And now for something completely different'
```

Când rulezi o instrucțiune de atribuire, nu se afișează nimic.
Python creează variabila și îi dă o valoare, dar instrucțiunea de atribuire nu are niciun efect vizibil.
Totuși, după ce ai creat o variabilă, o poți folosi ca expresie.
Așa că putem afișa valoarea lui `message` astfel:

```python
message
```

```text
'And now for something completely different'
```

Poți folosi o variabilă și ca parte dintr-o expresie cu operatori aritmetici.

```python
n + 25
```

```text
42
```

```python
2 * pi
```

```text
6.283185307179586
```

Și poți folosi o variabilă când apelezi o funcție.

```python
round(pi)
```

```text
3
```

```python
len(message)
```

```text
42
```

## Diagrame de stare {#state-diagrams}

Un mod obișnuit de a reprezenta variabilele pe hârtie este să scrii numele cu
o săgeată care arată spre valoarea lui.

![Diagramă](pictures/chap02-1.png)

Acest fel de figură se numește **diagramă de stare** pentru că arată în ce stare se află fiecare variabilă (gândește-te la ea ca la starea de spirit a variabilei).
Vom folosi diagrame de stare de-a lungul întregii cărți ca să reprezentăm un model al felului în care Python păstrează variabilele și valorile lor.

## Nume de variabile {#variable-names}

Numele de variabile pot fi oricât de lungi vrei. Pot conține și litere, și cifre, dar nu pot începe cu o cifră.
Este permis să folosești litere mari, dar prin convenție numele de
variabile se scriu doar cu litere mici.

Singurul semn de punctuație care poate apărea în numele unei variabile este caracterul underscore, `_`. Este folosit des în nume formate din mai multe cuvinte, precum `your_name` sau `airspeed_of_unladen_swallow`.

Dacă îi dai unei variabile un nume nepermis, primești o eroare de sintaxă.
Numele `million!` nu este permis pentru că conține un semn de punctuație.

```python
million! = 1000000
```

```text
  Cell In[12], line 1
    million! = 1000000
           ^
SyntaxError: invalid syntax
```

`76trombones` nu este permis pentru că începe cu o cifră.

```python
76trombones = 'big parade'
```

```text
  Cell In[13], line 1
    76trombones = 'big parade'
     ^
SyntaxError: invalid decimal literal
```

Nici `class` nu este permis, dar s-ar putea să nu fie evident de ce.

```python
class = 'Self-Defence Against Fresh Fruit'
```

```text
  Cell In[14], line 1
    class = 'Self-Defence Against Fresh Fruit'
          ^
SyntaxError: invalid syntax
```

Se pare că `class` este un **cuvânt cheie**, adică un cuvânt special folosit ca să stabilească structura unui program.
Cuvintele cheie nu pot fi folosite ca nume de variabile.

Iată lista completă a cuvintelor cheie din Python:

```
False      await      else       import     pass
None       break      except     in         raise
True       class      finally    is         return
and        continue   for        lambda     try
as         def        from       nonlocal   while
assert     del        global     not        with
async      elif       if         or         yield
```

Nu trebuie să înveți lista pe de rost. În majoritatea mediilor de dezvoltare,
cuvintele cheie sunt afișate într-o altă culoare; dacă încerci să folosești unul ca
nume de variabilă, o să-ți dai seama.

## Instrucțiunea import {#the-import-statement}

Ca să folosești anumite funcționalități din Python, trebuie să le **imporți**.
De exemplu, instrucțiunea următoare importă modulul `math`.

```python
import math
```

Un **modul** este o colecție de variabile și funcții.
Modulul math are o variabilă numită `pi` care conține valoarea constantei matematice notate $\pi$.
Îi putem afișa valoarea astfel.

```python
math.pi
```

```text
3.141592653589793
```

Ca să folosești o variabilă dintr-un modul, trebuie să pui **operatorul punct** (`.`) între numele modulului și numele variabilei.

Modulul math conține și funcții.
De exemplu, `sqrt` calculează rădăcina pătrată.

```python
math.sqrt(25)
```

```text
5.0
```

Iar `pow` ridică un număr la puterea unui alt număr.

```python
math.pow(5, 2)
```

```text
25.0
```

Până acum am văzut două moduri de a ridica un număr la o putere: putem folosi funcția `math.pow` sau operatorul de ridicare la putere, `**`.
Oricare dintre ele e bun, dar operatorul este folosit mai des decât funcția.

## Expresii și instrucțiuni {#expressions-and-statements}

Până acum am văzut câteva feluri de expresii.
O expresie poate fi o singură valoare, precum un număr întreg, un număr cu virgulă sau un string.
Poate fi și o combinație de valori și operatori.
Și poate include nume de variabile și apeluri de funcții.
Iată o expresie care include mai multe dintre aceste elemente.

```python
19 + n + round(math.pi) * 2
```

```text
42
```

Am văzut și câteva feluri de instrucțiuni.
O **instrucțiune** este o bucată de cod care are un efect, dar nu are o valoare.
De exemplu, o instrucțiune de atribuire creează o variabilă și îi dă o valoare, dar instrucțiunea în sine nu are nicio valoare.

```python
n = 17
```

La fel, o instrucțiune import are un efect, importă un modul ca să putem folosi variabilele și funcțiile pe care le conține, dar nu are niciun efect vizibil.

```python
import math
```

Calcularea valorii unei expresii se numește **evaluare**.
Rularea unei instrucțiuni se numește **execuție**.

## Funcția print {#the-print-function}

Când evaluezi o expresie, rezultatul este afișat.

```python
n + 1
```

```text
18
```

Dar dacă evaluezi mai multe expresii, este afișată doar valoarea ultimei expresii.

```python
n + 2
n + 3
```

```text
20
```

Ca să afișezi mai multe valori, poți folosi funcția `print`.

```python
print(n+2)
print(n+3)
```

```text
19
20
```

Funcționează și cu numere cu virgulă și cu string-uri.

```python
print('The value of pi is approximately')
print(math.pi)
```

```text
The value of pi is approximately
3.141592653589793
```

Poți folosi și o secvență de expresii despărțite prin virgule.

```python
print('The value of pi is approximately', math.pi)
```

```text
The value of pi is approximately 3.141592653589793
```

Observă că funcția `print` pune un spațiu între valori.

## Argumente {#arguments}

Când apelezi o funcție, expresia dintre paranteze se numește **argument**.
În mod normal aș explica de ce, dar în cazul acesta sensul tehnic al termenului nu are aproape nimic de-a face cu sensul obișnuit al cuvântului, așa că nici nu voi încerca.

Unele dintre funcțiile pe care le-am văzut până acum primesc un singur argument, precum `int`.

```python
int('101')
```

```text
101
```

Altele primesc două, precum `math.pow`.

```python
math.pow(5, 2)
```

```text
25.0
```

Unele pot primi argumente în plus, care sunt opționale.
De exemplu, `int` poate primi un al doilea argument, care stabilește baza numărului.

```python
int('101', 2)
```

```text
5
```

Secvența de cifre `101` în baza 2 reprezintă numărul 5 în baza 10.

Și `round` primește un al doilea argument opțional, care este numărul de zecimale la care se face rotunjirea.

```python
round(math.pi, 3)
```

```text
3.142
```

Unele funcții pot primi oricâte argumente, precum `print`.

```python
print('Any', 'number', 'of', 'arguments')
```

```text
Any number of arguments
```

Dacă apelezi o funcție și îi dai prea multe argumente, primești un `TypeError`.

```python
float('123.0', 2)
```

```text
TypeError: float expected at most 1 argument, got 2
```

Dacă îi dai prea puține argumente, primești tot un `TypeError`.

```python
math.pow(2)
```

```text
TypeError: pow expected 2 arguments, got 1
```

Iar dacă îi dai un argument de un tip cu care funcția nu se descurcă, primești și atunci un `TypeError`.

```python
math.sqrt('123')
```

```text
TypeError: must be real number, not str
```

Verificările de felul acesta pot fi enervante când abia începi, dar te ajută să găsești și să corectezi erorile.

## Comentarii {#comments}

Pe măsură ce programele devin mai mari și mai complicate, devin și mai greu de citit.
Limbajele formale sunt dense și adesea e greu să te uiți la o bucată de cod și să-ți dai seama ce face și de ce.

Din acest motiv, e o idee bună să adaugi în programe note care explică în limbaj natural ce face programul.
Aceste note se numesc **comentarii** și încep cu simbolul `#`.

```python
# number of seconds in 42:42
seconds = 42 * 60 + 42
```

În acest caz, comentariul apare pe o linie separată. Poți pune
comentarii și la finalul unei linii:

```python
miles = 10 / 1.61     # 10 kilometers in miles
```

Tot ce se află de la `#` până la finalul liniei este ignorat. Nu are
niciun efect asupra execuției programului.

Comentariile sunt cele mai utile când documentează părți ale codului care nu sunt evidente.
E rezonabil să presupui că cititorul își poate da seama *ce* face codul; e mai util să explici *de ce*.

Acest comentariu repetă codul și este inutil:

```python
v = 8     # assign 8 to v
```

Acest comentariu conține o informație utilă care nu se află în cod:

```python
v = 8     # velocity in miles per hour 
```

Numele bune de variabile pot reduce nevoia de comentarii, dar numele lungi pot
face expresiile complexe greu de citit, așa că trebuie găsit un echilibru.

## Debugging {#debugging}

Într-un program pot apărea trei feluri de erori: erori de sintaxă, erori la rulare și erori semantice.
E util să știi să le deosebești, ca să le poți găsi mai repede.

* **Eroare de sintaxă**: „Sintaxa” se referă la structura unui program și la regulile acestei structuri. Dacă există o eroare de sintaxă oriunde în program, Python nu rulează programul. Afișează imediat un mesaj de eroare.

* **Eroare la rulare**: Dacă programul tău nu are erori de sintaxă, poate începe să ruleze. Dar dacă ceva merge prost, Python afișează un mesaj de eroare și se oprește. Acest tip de eroare se numește eroare la rulare. Se mai numește și **excepție**, pentru că arată că s-a întâmplat ceva excepțional.

* **Eroare semantică**: Al treilea tip de eroare este cea „semantică”, adică legată de înțeles. Dacă programul tău are o eroare semantică, el rulează fără să producă mesaje de eroare, dar nu face ce ai vrut tu. Erorile semantice pot fi greu de găsit, pentru că trebuie să mergi înapoi: te uiți la ce afișează programul și încerci să-ți dai seama ce face.

Cum am văzut, un nume de variabilă nepermis este o eroare de sintaxă.

```python
million! = 1000000
```

```text
  Cell In[40], line 1
    million! = 1000000
           ^
SyntaxError: invalid syntax
```

Dacă folosești un operator cu un tip pe care nu îl acceptă, aceasta este o eroare la rulare.

```python
'126' / 3
```

```text
TypeError: unsupported operand type(s) for /: 'str' and 'int'
```

În sfârșit, iată un exemplu de eroare semantică.
Să zicem că vrem să calculăm media lui `1` și `3`, dar uităm de ordinea operațiilor și scriem asta:

```python
1 + 3 / 2
```

```text
2.5
```

Când această expresie este evaluată, nu produce niciun mesaj de eroare, deci nu există nici eroare de sintaxă, nici eroare la rulare.
Dar rezultatul nu este media lui `1` și `3`, deci programul nu este corect.
Aceasta este o eroare semantică, pentru că programul rulează, dar nu face ce trebuia.

## Glosar {#glossary}

**variabilă (variable):**
Un nume care se referă la o valoare.

**instrucțiune de atribuire (assignment statement):**
O instrucțiune care atribuie o valoare unei variabile.

**diagramă de stare (state diagram):**
O reprezentare grafică a unui set de variabile și a valorilor la care se referă.

**cuvânt cheie (keyword):**
Un cuvânt special folosit ca să stabilească structura unui program.

**instrucțiunea import (import statement):**
O instrucțiune care citește fișierul unui modul, ca să putem folosi variabilele și funcțiile pe care le conține.

**modul (module):**
Un fișier care conține cod Python, inclusiv definiții de funcții și uneori alte instrucțiuni.

**operatorul punct (dot operator):**
Operatorul `.`, folosit ca să accesezi o funcție dintr-un alt modul, scriind numele modulului urmat de un punct și de numele funcției.

**a evalua (evaluate):**
A face operațiile dintr-o expresie ca să calculezi o valoare.

**instrucțiune (statement):**
Una sau mai multe linii de cod care reprezintă o comandă sau o acțiune.

**a executa (execute):**
A rula o instrucțiune și a face ce spune ea.

**argument:**
O valoare dată unei funcții atunci când funcția este apelată.

**comentariu (comment):**
Text inclus într-un program care dă informații despre program, dar nu are niciun efect asupra execuției lui.

**eroare la rulare (runtime error):**
O eroare care face un program să afișeze un mesaj de eroare și să se oprească.

**excepție (exception):**
O eroare descoperită în timp ce programul rulează.

**eroare semantică (semantic error):**
O eroare care face un program să facă un lucru greșit, dar fără să afișeze un mesaj de eroare.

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

Din nou, te încurajez să folosești un asistent virtual ca să afli mai multe despre oricare dintre subiectele acestui capitol.

Dacă ești curios în legătură cu vreunul dintre cuvintele cheie pe care le-am enumerat, ai putea întreba „De ce este class un cuvânt cheie?” sau „De ce numele de variabile nu pot fi cuvinte cheie?”

Poate ai observat că `int`, `float` și `str` nu sunt cuvinte cheie în Python.
Ele sunt variabile care reprezintă tipuri și pot fi folosite ca funcții.
Așa că este *permis* să ai o variabilă sau o funcție cu unul dintre aceste nume, dar este puternic descurajat. Întreabă un asistent „De ce e rău să folosești int, float și str ca nume de variabile?”

Mai întreabă și „Care sunt funcțiile predefinite (built-in) din Python?”
Dacă ești curios în legătură cu vreuna dintre ele, cere mai multe informații.

În acest capitol am importat modulul `math` și am folosit câteva dintre variabilele și funcțiile pe care le oferă. Întreabă un asistent „Ce variabile și funcții sunt în modulul math?” și „În afară de math, ce module sunt considerate parte din nucleul Python?”

### Exercițiu {#exercise}

Îți repet sfatul din capitolul anterior: de fiecare dată când înveți ceva nou, ar trebui să faci greșeli intenționat, ca să vezi ce nu merge.

-   Am văzut că `n = 17` este permis. Dar `17 = n`?

-   Dar `x = y = 1`?

-   În unele limbaje, fiecare instrucțiune se termină cu punct și virgulă (`;`). Ce
    se întâmplă dacă pui punct și virgulă la finalul unei instrucțiuni Python?

-   Dar dacă pui un punct la finalul unei instrucțiuni?

-   Ce se întâmplă dacă scrii greșit numele unui modul și încerci să imporți `maath`?

### Exercițiu {#exercise-1}
Exersează folosirea interpretorului Python ca pe un calculator:

**Partea 1.**  Volumul unei sfere cu raza $r$ este $\frac{4}{3} \pi r^3$.
Care este volumul unei sfere cu raza 5? Pornește cu o variabilă numită `radius`, apoi atribuie rezultatul unei variabile numite `volume`. Afișează rezultatul. Adaugă comentarii care să arate că `radius` este în centimetri, iar `volume` în centimetri cubi.

**Partea 2.** O regulă din trigonometrie spune că pentru orice valoare a lui $x$, $(\cos x)^2 + (\sin x)^2 = 1$. Hai să vedem dacă este adevărat pentru o anumită valoare a lui $x$, de exemplu 42.

Creează o variabilă numită `x` cu această valoare.
Apoi folosește `math.cos` și `math.sin` ca să calculezi sinusul și cosinusul lui $x$, precum și suma pătratelor lor.

Rezultatul ar trebui să fie aproape de 1. S-ar putea să nu fie exact 1, pentru că aritmetica numerelor cu virgulă nu este exactă. Este doar aproximativ corectă.

**Partea 3.** Pe lângă `pi`, cealaltă variabilă definită în modulul `math` este `e`, care reprezintă baza logaritmului natural, scrisă în notația matematică $e$. Dacă nu cunoști această valoare, întreabă un asistent virtual „Ce este `math.e`?” Acum hai să calculăm $e^2$ în trei moduri:

* Folosește `math.e` și operatorul de ridicare la putere (`**`).

* Folosește `math.pow` ca să ridici `math.e` la puterea `2`.

* Folosește `math.exp`, care primește ca argument o valoare, $x$, și calculează $e^x$.

S-ar putea să observi că ultimul rezultat este ușor diferit de celelalte două.
Vezi dacă poți afla care este corect.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
