Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Liste {#lists}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap09.ipynb)

Acest capitol prezintă unul dintre cele mai utile tipuri predefinite din Python: listele.
Vei afla mai multe și despre obiecte și despre ce se poate întâmpla când mai multe variabile se referă la același obiect.

În exercițiile de la sfârșitul capitolului, vom face o listă de cuvinte și o vom folosi ca să căutăm cuvinte speciale, precum palindroamele și anagramele.

## O listă este o secvență {#a-list-is-a-sequence}

La fel ca un string, o **listă** este o secvență de valori. Într-un string,
valorile sunt caractere; într-o listă, pot fi de orice tip.
Valorile dintr-o listă se numesc **elemente**.

Există mai multe moduri de a crea o listă nouă; cel mai simplu este să pui elementele între paranteze drepte (`[` și `]`).
De exemplu, iată o listă cu două numere întregi.

```python
numbers = [42, 123]
```

Și iată o listă cu trei string-uri.

```python
cheeses = ['Cheddar', 'Edam', 'Gouda']
```

Elementele unei liste nu trebuie să fie de același tip.
Lista următoare conține un string, un număr cu virgulă, un număr întreg și chiar o altă listă.

```python
t = ['spam', 2.0, 5, [10, 20]]
```

O listă aflată în interiorul altei liste este **imbricată**.

O listă care nu conține niciun element se numește listă goală; poți crea
una cu paranteze drepte goale, `[]`.

```python
empty = []
```

Funcția `len` returnează lungimea unei liste.

```python
len(cheeses)
```

```text
3
```

Lungimea unei liste goale este `0`.

Figura următoare arată diagrama de stare pentru `cheeses`, `numbers` și `empty`.

![Diagramă](pictures/chap09-1.png)

Listele sunt reprezentate prin casete cu cuvântul „list” în afară și cu elementele numerotate ale listei înăuntru.

## Listele sunt mutabile {#lists-are-mutable}

Ca să citim un element dintr-o listă, putem folosi operatorul paranteze drepte.
Indexul primului element este `0`.

```python
cheeses[0]
```

```text
'Cheddar'
```

Spre deosebire de string-uri, listele sunt mutabile. Când operatorul paranteze drepte apare
în partea stângă a unei atribuiri, el arată elementul listei
căruia i se va atribui valoarea.

```python
numbers[1] = 17
numbers
```

```text
[42, 17]
```

Al doilea element din `numbers`, care înainte era `123`, este acum `17`.

Indecșii listelor funcționează la fel ca indecșii string-urilor:

-   Orice expresie întreagă poate fi folosită ca index.

-   Dacă încerci să citești sau să scrii un element care nu există, primești
    un `IndexError`.

-   Dacă un index are o valoare negativă, el numără înapoi de la sfârșitul
    listei.

Operatorul `in` merge și pe liste. Verifică dacă un anumit element apare oriunde în listă.

```python
'Edam' in cheeses
```

```text
True
```

```python
'Wensleydale' in cheeses
```

```text
False
```

Deși o listă poate conține o altă listă, lista imbricată contează tot ca un singur element, așa că în lista următoare sunt doar patru elemente.

```python
t = ['spam', 2.0, 5, [10, 20]]
len(t)
```

```text
4
```

Iar `10` nu este considerat un element al lui `t`, pentru că este un element al unei liste imbricate, nu al lui `t`.

```python
10 in t
```

```text
False
```

## Slice-uri din liste {#list-slices}

Operatorul slice merge pe liste la fel cum merge pe string-uri.
Exemplul următor selectează al doilea și al treilea element dintr-o listă de patru litere.

```python
letters = ['a', 'b', 'c', 'd']
letters[1:3]
```

```text
['b', 'c']
```

Dacă omiți primul index, slice-ul începe de la început.

```python
letters[:2]
```

```text
['a', 'b']
```

Dacă îl omiți pe al doilea, slice-ul merge până la sfârșit.

```python
letters[2:]
```

```text
['c', 'd']
```

Așa că, dacă îi omiți pe amândoi, slice-ul este o copie a întregii liste.

```python
letters[:]
```

```text
['a', 'b', 'c', 'd']
```

Un alt mod de a copia o listă este să folosești funcția `list`.

```python
list(letters)
```

```text
['a', 'b', 'c', 'd']
```

Pentru că `list` este numele unei funcții predefinite, ar trebui să eviți să-l folosești ca nume de variabilă.

## Operații cu liste {#list-operations}

Operatorul `+` concatenează liste.

```python
t1 = [1, 2]
t2 = [3, 4]
t1 + t2
```

```text
[1, 2, 3, 4]
```

Operatorul `*` repetă o listă de un anumit număr de ori.

```python
['spam'] * 4
```

```text
['spam', 'spam', 'spam', 'spam']
```

Niciun alt operator matematic nu merge cu liste, dar funcția predefinită `sum` adună elementele.

```python
sum(t1)
```

```text
3
```

Iar `min` și `max` găsesc cel mai mic și cel mai mare element.

```python
min(t1)
```

```text
1
```

```python
max(t2)
```

```text
4
```

## Metodele listelor {#list-methods}

Python are metode care lucrează cu liste. De exemplu, `append`
adaugă un element nou la sfârșitul unei liste:

```python
letters.append('e')
letters
```

```text
['a', 'b', 'c', 'd', 'e']
```

`extend` primește ca argument o listă și adaugă toate elementele ei:

```python
letters.extend(['f', 'g'])
letters
```

```text
['a', 'b', 'c', 'd', 'e', 'f', 'g']
```

Există două metode care elimină elemente dintr-o listă.
Dacă știi indexul elementului pe care îl vrei, poți folosi `pop`.

```python
t = ['a', 'b', 'c']
t.pop(1)
```

```text
'b'
```

Valoarea returnată este elementul care a fost eliminat.
Și putem verifica faptul că lista a fost modificată.

```python
t
```

```text
['a', 'c']
```

Dacă știi elementul pe care vrei să-l elimini (dar nu și indexul), poți folosi `remove`:

```python
t = ['a', 'b', 'c']
t.remove('b')
```

Valoarea returnată de `remove` este `None`.
Dar putem verifica faptul că lista a fost modificată.

```python
t
```

```text
['a', 'c']
```

Dacă elementul cerut nu este în listă, primești un ValueError.

```python
t.remove('d')
```

```text
ValueError: list.remove(x): x not in list
```

## Liste și string-uri {#lists-and-strings}

Un string este o secvență de caractere, iar o listă este o secvență de valori,
dar o listă de caractere nu este același lucru cu un string.
Ca să transformi un string într-o listă de caractere, poți folosi funcția `list`.

```python
s = 'spam'
t = list(s)
t
```

```text
['s', 'p', 'a', 'm']
```

Funcția `list` desparte un string în litere separate.
Dacă vrei să desparți un string în cuvinte, poți folosi metoda `split`:

```python
s = 'pining for the fjords'
t = s.split()
t
```

```text
['pining', 'for', 'the', 'fjords']
```

Un argument opțional, numit **delimitator**, precizează ce caractere să fie folosite ca margini între cuvinte. Exemplul următor folosește o cratimă ca delimitator.

```python
s = 'ex-parrot'
t = s.split('-')
t
```

```text
['ex', 'parrot']
```

Dacă ai o listă de string-uri, le poți concatena într-un singur string folosind `join`.
`join` este o metodă a string-urilor, așa că trebuie s-o invoci pe delimitator și să dai lista ca argument.

```python
delimiter = ' '
t = ['pining', 'for', 'the', 'fjords']
s = delimiter.join(t)
s
```

```text
'pining for the fjords'
```

În acest caz, delimitatorul este un spațiu, așa că `join` pune un spațiu
între cuvinte.
Ca să unești string-uri fără spații, poți folosi string-ul gol, `''`, ca delimitator.

## Parcurgerea unei liste {#looping-through-a-list}

Poți folosi o instrucțiune `for` ca să parcurgi elementele unei liste.

```python
for cheese in cheeses:
    print(cheese)
```

```text
Cheddar
Edam
Gouda
```

De exemplu, după ce folosim `split` ca să facem o listă de cuvinte, putem folosi `for` ca să le parcurgem.

```python
s = 'pining for the fjords'

for word in s.split():
    print(word)
```

```text
pining
for
the
fjords
```

O buclă `for` peste o listă goală nu execută niciodată instrucțiunile indentate.

```python
for x in []:
    print('This never happens.')
```

## Sortarea listelor {#sorting-lists}

Python are o funcție predefinită numită `sorted`, care sortează elementele unei liste.

```python
scramble = ['c', 'a', 'b']
sorted(scramble)
```

```text
['a', 'b', 'c']
```

Lista originală rămâne neschimbată.

```python
scramble
```

```text
['c', 'a', 'b']
```

`sorted` merge cu orice fel de secvență, nu doar cu liste. Așa că putem sorta literele dintr-un string așa.

```python
sorted('letters')
```

```text
['e', 'e', 'l', 'r', 's', 't', 't']
```

Rezultatul este o listă.
Ca să transformăm lista într-un string, putem folosi `join`.

```python
''.join(sorted('letters'))
```

```text
'eelrstt'
```

Cu un string gol ca delimitator, elementele listei sunt unite fără nimic între ele.

## Obiecte și valori {#objects-and-values}

Dacă rulăm aceste instrucțiuni de atribuire:

```python
a = 'banana'
b = 'banana'
```

Știm că `a` și `b` se referă amândouă la un string, dar nu știm dacă se referă la *același* string.
Există două stări posibile, arătate în figura următoare.

![Diagramă](pictures/chap09-2.png)

În diagrama din stânga, `a` și `b` se referă la două obiecte diferite care au aceeași
valoare. În diagrama din dreapta, se referă la același obiect.
Ca să verifici dacă două variabile se referă la același obiect, poți folosi operatorul `is`.

```python
a = 'banana'
b = 'banana'
a is b
```

```text
True
```

În acest exemplu, Python a creat un singur obiect string, iar `a`
și `b` se referă amândouă la el.
Dar când creezi două liste, obții două obiecte.

```python
a = [1, 2, 3]
b = [1, 2, 3]
a is b
```

```text
False
```

Așa că diagrama de stare arată așa.

![Diagramă](pictures/chap09-3.png)

În acest caz, am spune că cele două liste sunt **echivalente**, pentru că au aceleași elemente, dar nu sunt **identice**, pentru că nu sunt același obiect.
Dacă două obiecte sunt identice, sunt și echivalente, dar dacă sunt echivalente, nu sunt neapărat identice.

## Aliasing {#aliasing}

Dacă `a` se referă la un obiect și tu atribui `b = a`, atunci ambele variabile se referă la același obiect.

```python
a = [1, 2, 3]
b = a
b is a
```

```text
True
```

Așa că diagrama de stare arată așa.

![Diagramă](pictures/chap09-4.png)

Legătura dintre o variabilă și un obiect se numește **referință**.
În acest exemplu, există două referințe la același obiect.

Un obiect cu mai multe referințe are mai multe nume, așa că spunem că obiectul are **alias-uri** (aliased).
Dacă obiectul cu alias-uri este mutabil, schimbările făcute printr-un nume îl afectează și pe celălalt.
În acest exemplu, dacă schimbăm obiectul la care se referă `b`, schimbăm și obiectul la care se referă `a`.

```python
b[0] = 5
a
```

```text
[5, 2, 3]
```

Așa că am spune că `a` „vede” această schimbare.
Deși acest comportament poate fi util, el duce ușor la greșeli.
În general, e mai sigur să eviți aliasing-ul când lucrezi cu obiecte mutabile.

Pentru obiectele imutabile, precum string-urile, aliasing-ul nu este o problemă atât de mare.
În acest exemplu:

```python
a = 'banana'
b = 'banana'
```

Aproape niciodată nu contează dacă `a` și `b` se referă la același
string sau nu.

## Liste ca argumente {#list-arguments}

Când dai o listă unei funcții, funcția primește o referință la
listă. Dacă funcția modifică lista, cel care a apelat-o vede schimbarea. De
exemplu, `pop_first` folosește metoda `pop` a listelor ca să elimine primul element dintr-o listă.

```python
def pop_first(lst):
    return lst.pop(0)
```

O putem folosi așa.

```python
letters = ['a', 'b', 'c']
pop_first(letters)
```

```text
'a'
```

Valoarea returnată este primul element, care a fost eliminat din listă, cum putem vedea afișând lista modificată.

```python
letters
```

```text
['b', 'c']
```

În acest exemplu, parametrul `lst` și variabila `letters` sunt alias-uri pentru același obiect, așa că diagrama de stare arată așa:

```text
[2.04, 1.24, 1.06, 0.85]
```

![Diagramă](pictures/chap09-5.png)

Când dai unei funcții ca argument o referință la un obiect, creezi o formă de aliasing.
Dacă funcția modifică obiectul, schimbările rămân și după ce funcția s-a terminat.

## Crearea unei liste de cuvinte {#making-a-word-list}

În capitolul anterior, am citit fișierul `words.txt` și am căutat cuvinte cu anumite proprietăți, de exemplu cuvinte care folosesc litera `e`.
Dar am citit tot fișierul de multe ori, ceea ce nu e eficient.
E mai bine să citim fișierul o singură dată și să punem cuvintele într-o listă.
Bucla următoare arată cum.

```python
word_list = []

for line in open('words.txt'):
    word = line.strip()
    word_list.append(word)
    
len(word_list)
```

```text
113783
```

Înainte de buclă, `word_list` este inițializată cu o listă goală.
La fiecare trecere prin buclă, metoda `append` adaugă un cuvânt la sfârșit.
Când bucla se termină, în listă sunt peste 113.000 de cuvinte.

Un alt mod de a face același lucru este să folosești `read` ca să citești tot fișierul într-un string.

```python
string = open('words.txt').read()
len(string)
```

```text
1016511
```

Rezultatul este un singur string cu peste un milion de caractere.
Putem folosi metoda `split` ca să-l despărțim într-o listă de cuvinte.

```python
word_list = string.split()
len(word_list)
```

```text
113783
```

Acum, ca să verificăm dacă un string apare în listă, putem folosi operatorul `in`.
De exemplu, `'demotic'` este în listă.

```python
'demotic' in word_list
```

```text
True
```

Dar `'contrafibularities'` nu este.

```python
'contrafibularities' in word_list
```

```text
False
```

Și trebuie să spun că sunt anaspeptic din cauza asta.

## Debugging {#debugging}

Reține că majoritatea metodelor listelor modifică argumentul și returnează `None`.
E invers față de metodele string-urilor, care returnează un string nou și lasă originalul neatins.

Dacă te-ai obișnuit să scrii cod cu string-uri ca acesta:

```python
word = 'plumage!'
word = word.strip('!')
word
```

```text
'plumage'
```

Ești tentat să scrii cod cu liste ca acesta:

```python
t = [1, 2, 3]
t = t.remove(3)           # WRONG!
```

`remove` modifică lista și returnează `None`, așa că următoarea operație pe care o faci cu `t` probabil va eșua.

```python
t.remove(2)
```

```text
AttributeError: 'NoneType' object has no attribute 'remove'
```

Acest mesaj de eroare are nevoie de câteva explicații.
Un **atribut** al unui obiect este o variabilă sau o metodă asociată cu el.
În acest caz, valoarea lui `t` este `None`, care este un obiect de tipul `NoneType`, care nu are un atribut numit `remove`, așa că rezultatul este un `AttributeError`.

Dacă vezi un mesaj de eroare ca acesta, ar trebui să te uiți înapoi prin program și să vezi dacă nu cumva ai apelat greșit o metodă a listelor.

## Glosar {#glossary}

**listă (list):**
 Un obiect care conține o secvență de valori.

**element:**
 Una dintre valorile dintr-o listă sau dintr-o altă secvență.

**listă imbricată (nested list):**
O listă care este un element al altei liste.

**delimitator (delimiter):**
 Un caracter sau un string folosit ca să arate unde trebuie despărțit un string.

**echivalent (equivalent):**
 Care are aceeași valoare.

**identic (identical):**
 Care este același obiect (ceea ce înseamnă că este și echivalent).

**referință (reference):**
 Legătura dintre o variabilă și valoarea ei.

**cu alias-uri (aliased):**
Dacă mai multe variabile se referă la un obiect, obiectul are alias-uri.

**atribut (attribute):**
 Una dintre valorile cu nume asociate cu un obiect.

## Exerciții {#exercises}

```python
# This cell tells Jupyter to provide detailed debugging information
# when a runtime error occurs. Run it before working on the exercises.

%xmode Verbose
```

### Întreabă un asistent virtual {#ask-a-virtual-assistant}

În acest capitol am folosit cuvintele „contrafibularities” și „anaspeptic”, dar ele nu sunt de fapt cuvinte englezești.
Au fost folosite în serialul de televiziune britanic *Black Adder*, sezonul 3, episodul 2, „Ink and Incapability”.

Totuși, când am întrebat ChatGPT 3.5 (versiunea din 3 august 2023) de unde vin aceste cuvinte, mai întâi a susținut că sunt din Monty Python, iar apoi că sunt din piesa lui Tom Stoppard *Rosencrantz and Guildenstern Are Dead*.

Dacă întrebi acum, s-ar putea să primești alte răspunsuri.
Dar acest exemplu ne amintește că asistenții virtuali nu au mereu dreptate, așa că ar trebui să verifici dacă rezultatele sunt corecte.
Pe măsură ce capeți experiență, îți vei face o idee despre întrebările la care asistenții virtuali pot răspunde de încredere.
În acest exemplu, o căutare obișnuită pe web poate găsi repede de unde vin aceste cuvinte.

Dacă te blochezi la vreunul dintre exercițiile din acest capitol, poți cere ajutorul unui asistent virtual.
Dacă primești un răspuns care folosește lucruri pe care încă nu le-am învățat, îi poți da asistentului virtual un „rol”.

De exemplu, înainte să pui o întrebare, încearcă să scrii „Rol: profesor de programare Python pentru începători”.
După asta, răspunsurile pe care le primești ar trebui să folosească doar lucruri de bază.
Dacă tot vezi lucruri pe care nu le-ai învățat, poți continua cu „Poți să scrii asta folosind doar lucrurile de bază din Python?”

### Exercițiu {#exercise}

Două cuvinte sunt anagrame dacă poți rearanja literele unuia ca să-l scrii pe celălalt.
De exemplu, `tops` este o anagramă a lui `stop`.

Un mod de a verifica dacă două cuvinte sunt anagrame este să sortezi literele din ambele cuvinte.
Dacă listele de litere sortate sunt la fel, cuvintele sunt anagrame.

Scrie o funcție numită `is_anagram` care primește două string-uri și returnează `True` dacă sunt anagrame.

Folosind funcția ta și lista de cuvinte, găsește toate anagramele lui `takes`.

### Exercițiu {#exercise-1}

Python are o funcție predefinită numită `reversed`, care primește ca argument o secvență de elemente, de exemplu o listă sau un string, și returnează un obiect `reversed`, care conține elementele în ordine inversă.

```python
reversed('parrot')
```

```text
<reversed at 0x7fe3de636b60>
```

Dacă vrei elementele inversate într-o listă, poți folosi funcția `list`.

```python
list(reversed('parrot'))
```

```text
['t', 'o', 'r', 'r', 'a', 'p']
```

Sau, dacă le vrei într-un string, poți folosi metoda `join`.

```python
''.join(reversed('parrot'))
```

```text
'torrap'
```

Așa că putem scrie o funcție care inversează un cuvânt așa.

```python
def reverse_word(word):
    return ''.join(reversed(word))
```

Un palindrom este un cuvânt care se scrie la fel de la coadă la cap și de la cap la coadă, precum „noon” și „rotator”.
Scrie o funcție numită `is_palindrome` care primește un argument string și returnează `True` dacă acesta este un palindrom și `False` altfel.

Poți folosi bucla următoare ca să găsești toate palindroamele din lista de cuvinte care au cel puțin 7 litere.

```python
for word in word_list:
    if len(word) >= 7 and is_palindrome(word):
        print(word)
```

### Exercițiu {#exercise-2}

Scrie o funcție numită `reverse_sentence` care primește ca argument un string care conține oricâte cuvinte separate prin spații.
Ar trebui să returneze un string nou, care conține aceleași cuvinte în ordine inversă.
De exemplu, dacă argumentul este „Reverse this sentence”, rezultatul ar trebui să fie „Sentence this reverse”.

Indiciu: poți folosi metoda `capitalize` ca să faci prima literă a primului cuvânt mare și să transformi celelalte cuvinte în litere mici.

### Exercițiu {#exercise-3}

Scrie o funcție numită `total_length` care primește o listă de string-uri și returnează lungimea totală a string-urilor.
Lungimea totală a cuvintelor din `word_list` ar trebui să fie $902{,}728$.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
