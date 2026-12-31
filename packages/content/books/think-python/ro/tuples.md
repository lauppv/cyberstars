Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Tupluri {#tuples}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap11.ipynb)

Acest capitol prezintă încă un tip predefinit, tuplul, și apoi arată cum lucrează împreună listele, dicționarele și tuplurile.
Prezintă și atribuirea cu tupluri și o funcționalitate utilă pentru funcțiile cu liste de argumente de lungime variabilă: operatorii de împachetare și despachetare.

În exerciții vom folosi tupluri, împreună cu liste și dicționare, ca să rezolvăm alte jocuri de cuvinte și să implementăm algoritmi eficienți.

O observație: în engleză, „tuple” se pronunță în două feluri.
Unii spun „tuh-ple”, care rimează cu „supple”.
Dar în contextul programării, cei mai mulți spun „too-ple”, care rimează cu „quadruple”.

## Tuplurile seamănă cu listele {#tuples-are-like-lists}

Un tuplu este o secvență de valori. Valorile pot fi de orice tip și sunt indexate prin numere întregi, așa că tuplurile seamănă mult cu listele.
Diferența importantă este că tuplurile sunt imutabile.

Ca să creezi un tuplu, poți scrie o listă de valori separate prin virgule.

```python
t = 'l', 'u', 'p', 'i', 'n'
type(t)
```

```text
tuple
```

Deși nu e necesar, de obicei tuplurile se pun între paranteze rotunde.

```python
t = ('l', 'u', 'p', 'i', 'n')
type(t)
```

```text
tuple
```

Ca să creezi un tuplu cu un singur element, trebuie să pui o virgulă la final.

```python
t1 = 'p',
type(t1)
```

```text
tuple
```

O singură valoare între paranteze nu este un tuplu.

```python
t2 = ('p')
type(t2)
```

```text
str
```

Un alt mod de a crea un tuplu este funcția predefinită `tuple`. Fără
argument, creează un tuplu gol.

```python
t = tuple()
t
```

```text
()
```

Dacă argumentul este o secvență (string, listă sau tuplu), rezultatul este un
tuplu cu elementele secvenței.

```python
t = tuple('lupin')
t
```

```text
('l', 'u', 'p', 'i', 'n')
```

Pentru că `tuple` este numele unei funcții predefinite, ar trebui să eviți să-l folosești ca nume de variabilă.

Majoritatea operatorilor pentru liste merg și cu tupluri.
De exemplu, operatorul paranteze drepte selectează un element după index.

```python
t[0]
```

```text
'l'
```

Iar operatorul slice selectează un interval de elemente.

```python
t[1:3]
```

```text
('u', 'p')
```

Operatorul `+` concatenează tupluri.

```python
tuple('lup') + ('i', 'n')
```

```text
('l', 'u', 'p', 'i', 'n')
```

Iar operatorul `*` repetă un tuplu de un anumit număr de ori.

```python
tuple('spam') * 2 
```

```text
('s', 'p', 'a', 'm', 's', 'p', 'a', 'm')
```

Funcția `sorted` merge cu tupluri, dar rezultatul este o listă, nu un tuplu.

```python
sorted(t)
```

```text
['i', 'l', 'n', 'p', 'u']
```

Funcția `reversed` merge și ea cu tupluri.

```python
reversed(t)
```

```text
<reversed at 0x7f23a9a32b60>
```

Rezultatul este un obiect `reversed`, pe care îl putem converti într-o listă sau într-un tuplu.

```python
tuple(reversed(t))
```

```text
('n', 'i', 'p', 'u', 'l')
```

Judecând după exemplele de până acum, ar putea părea că tuplurile sunt la fel ca listele.

## Dar tuplurile sunt imutabile {#but-tuples-are-immutable}

Dacă încerci să modifici un tuplu cu operatorul paranteze drepte, primești un `TypeError`.

```python
t[0] = 'L'
```

```text
TypeError: 'tuple' object does not support item assignment
```

Iar tuplurile nu au niciuna dintre metodele care modifică liste, ca `append` și `remove`.

```python
t.remove('l')
```

```text
AttributeError: 'tuple' object has no attribute 'remove'
```

Amintește-ți că un „atribut” este o variabilă sau o metodă asociată cu un obiect. Acest mesaj de eroare înseamnă că tuplurile nu au o metodă numită `remove`.

Pentru că tuplurile sunt imutabile, sunt hashable, ceea ce înseamnă că pot fi folosite ca chei într-un dicționar.
De exemplu, dicționarul următor conține ca chei două tupluri, cărora le sunt asociate numere întregi.

```python
d = {}
d[1, 2] = 3
d[3, 4] = 7
```

Putem căuta un tuplu într-un dicționar așa:

```python
d[1, 2]
```

```text
3
```

Sau, dacă avem o variabilă care se referă la un tuplu, o putem folosi ca cheie.

```python
t = (3, 4)
d[t]
```

```text
7
```

Tuplurile pot apărea și ca valori într-un dicționar.

```python
t = tuple('abc')
d = {'key': t}
d
```

```text
{'key': ('a', 'b', 'c')}
```

## Atribuirea cu tupluri {#tuple-assignment}

Poți pune un tuplu de variabile în partea stângă a unei atribuiri și un tuplu de valori în partea dreaptă.

```python
a, b = 1, 2
```

Valorile sunt atribuite variabilelor de la stânga la dreapta. În acest exemplu, `a` primește valoarea `1`, iar `b` primește valoarea `2`.
Putem afișa rezultatele așa:

```python
a, b
```

```text
(1, 2)
```

Mai general, dacă partea stângă a unei atribuiri este un tuplu, partea dreaptă poate fi orice fel de secvență: string, listă sau tuplu.
De exemplu, ca să desparți o adresă de email într-un nume de utilizator și un domeniu, ai putea scrie:

```python
email = 'monty@python.org'
username, domain = email.split('@')
```

Valoarea returnată de `split` este o listă cu două elemente. Primul element este atribuit lui `username`, al doilea lui `domain`.

```python
username, domain
```

```text
('monty', 'python.org')
```

Numărul de variabile din stânga și numărul de valori din
dreapta trebuie să fie egale. Altfel primești un `ValueError`.

```python
a, b = 1, 2, 3
```

```text
ValueError: too many values to unpack (expected 2, got 3)
```

Atribuirea cu tupluri este utilă dacă vrei să interschimbi valorile a două variabile.
Cu atribuiri obișnuite, trebuie să folosești o variabilă temporară, așa:

```python
temp = a
a = b
b = temp
```

Merge, dar cu atribuirea cu tupluri putem face același lucru fără o variabilă temporară.

```python
a, b = b, a
```

Asta merge pentru că toate expresiile din partea dreaptă sunt evaluate înainte de oricare dintre atribuiri.

Putem folosi atribuirea cu tupluri și într-o instrucțiune `for`.
De exemplu, ca să parcurgem elementele unui dicționar, putem folosi metoda `items`.

```python
d = {'one': 1, 'two': 2}

for item in d.items():
    key, value = item
    print(key, '->', value)
```

```text
one -> 1
two -> 2
```

La fiecare trecere prin buclă, lui `item` i se atribuie un tuplu care conține o cheie și valoarea corespunzătoare.

Putem scrie această buclă mai concis, așa:

```python
for key, value in d.items():
    print(key, '->', value)
```

```text
one -> 1
two -> 2
```

La fiecare trecere prin buclă, o cheie și valoarea corespunzătoare sunt atribuite direct lui `key` și lui `value`.

## Tupluri ca valori returnate {#tuples-as-return-values}

Strict vorbind, o funcție poate returna o singură valoare, dar dacă
valoarea este un tuplu, efectul este același ca atunci când returnezi mai multe valori.
De exemplu, dacă vrei să împarți două numere întregi și să calculezi câtul
și restul, e ineficient să calculezi `x//y` și apoi `x%y`. E
mai bine să le calculezi pe amândouă în același timp.

Funcția predefinită `divmod` primește două argumente și returnează un tuplu
de două valori, câtul și restul.

```python
divmod(7, 3)
```

```text
(2, 1)
```

Putem folosi atribuirea cu tupluri ca să stocăm elementele tuplului în două variabile.

```python
quotient, remainder = divmod(7, 3)
quotient
```

```text
2
```

```python
remainder
```

```text
1
```

Iată un exemplu de funcție care returnează un tuplu.

```python
def min_max(t):
    return min(t), max(t)
```

`max` și `min` sunt funcții predefinite care găsesc cel mai mare și cel mai mic element dintr-o secvență.
`min_max` le calculează pe amândouă și returnează un tuplu de două valori.

```python
min_max([2, 4, 1, 3])
```

```text
(1, 4)
```

Putem atribui rezultatele unor variabile așa:

```python
low, high = min_max([2, 4, 1, 3])
low, high
```

```text
(1, 4)
```

## Împachetarea argumentelor {#argument-packing}

Funcțiile pot primi un număr variabil de argumente.
Un nume de parametru care începe cu operatorul `*` **împachetează** argumentele într-un tuplu.
De exemplu, funcția următoare primește oricâte argumente și calculează media lor aritmetică, adică suma lor împărțită la numărul de argumente.

```python
def mean(*args):
    return sum(args) / len(args)
```

Parametrul poate avea orice nume vrei, dar prin convenție se folosește `args`.
Putem apela funcția așa:

```python
mean(1, 2, 3)
```

```text
2.0
```

Dacă ai o secvență de valori și vrei să le dai unei funcții ca argumente separate, poți folosi operatorul `*` ca să **despachetezi** tuplul.
De exemplu, `divmod` primește exact două argumente. Dacă îi dai un tuplu ca parametru, primești o eroare.

```python
t = (7, 3)
divmod(t)
```

```text
TypeError: divmod expected 2 arguments, got 1
```

Chiar dacă tuplul conține două elemente, el contează ca un singur argument.
Dar dacă despachetezi tuplul, este tratat ca două argumente.

```python
divmod(*t)
```

```text
(2, 1)
```

Împachetarea și despachetarea pot fi utile dacă vrei să adaptezi comportamentul unei funcții existente.
De exemplu, această funcție primește oricâte argumente, îl elimină pe cel mai mic și pe cel mai mare și calculează media celorlalte.

```python
def trimmed_mean(*args):
    low, high = min_max(args)
    trimmed = list(args)
    trimmed.remove(low)
    trimmed.remove(high)
    return mean(*trimmed)
```

Mai întâi folosește `min_max` ca să găsească cel mai mic și cel mai mare element.
Apoi convertește `args` într-o listă, ca să poată folosi metoda `remove`.
În final despachetează lista, ca elementele să fie date lui `mean` ca argumente separate, și nu ca o singură listă.

Iată un exemplu care arată efectul.

```python
mean(1, 2, 3, 10)
```

```text
4.0
```

```python
trimmed_mean(1, 2, 3, 10)
```

```text
2.5
```

Acest fel de medie „trunchiată” (trimmed) este folosit în unele sporturi cu jurizare subiectivă, ca săriturile în apă și gimnastica, ca să reducă efectul unui arbitru al cărui punctaj se abate de la ale celorlalți.

## Zip {#zip}

Tuplurile sunt utile ca să parcurgi elementele a două secvențe și să faci operații cu elementele corespunzătoare.
De exemplu, să presupunem că două echipe joacă o serie de șapte meciuri și noi notăm scorurile lor în două liste, câte una pentru fiecare echipă.

```python
scores1 = [1, 2, 4, 5, 1, 5, 2]
scores2 = [5, 5, 2, 2, 5, 2, 3]
```

Hai să vedem câte meciuri a câștigat fiecare echipă.
Vom folosi `zip`, o funcție predefinită care primește două sau mai multe secvențe și returnează un **obiect zip**, numit așa pentru că împerechează elementele secvențelor ca dinții unui fermoar (zipper).

```python
zip(scores1, scores2)
```

```text
<zip at 0x7f23a9a7bdc0>
```

Putem folosi obiectul zip ca să parcurgem valorile din secvențe două câte două.

```python
for pair in zip(scores1, scores2):
     print(pair)
```

```text
(1, 5)
(2, 5)
(4, 2)
(5, 2)
(1, 5)
(5, 2)
(2, 3)
```

La fiecare trecere prin buclă, lui `pair` i se atribuie un tuplu de scoruri.
Așa că putem atribui scorurile unor variabile și număra victoriile primei echipe, așa:

```python
wins = 0
for team1, team2 in zip(scores1, scores2):
    if team1 > team2:
        wins += 1
        
wins
```

```text
3
```

Din păcate, prima echipă a câștigat doar trei meciuri și a pierdut seria.

Dacă ai două liste și vrei o listă de perechi, poți folosi `zip` și `list`.

```python
t = list(zip(scores1, scores2))
t
```

```text
[(1, 5), (2, 5), (4, 2), (5, 2), (1, 5), (5, 2), (2, 3)]
```

Rezultatul este o listă de tupluri, așa că putem obține rezultatul ultimului meci așa:

```python
t[-1]
```

```text
(2, 3)
```

Dacă ai o listă de chei și o listă de valori, poți folosi `zip` și `dict` ca să faci un dicționar.
De exemplu, iată cum putem face un dicționar care asociază fiecărei litere poziția ei în alfabet.

```python
letters = 'abcdefghijklmnopqrstuvwxyz'
numbers = range(len(letters))
letter_map = dict(zip(letters, numbers))
```

Acum putem căuta o literă și obține indexul ei în alfabet.

```python
letter_map['a'], letter_map['z']
```

```text
(0, 25)
```

În această asociere, indexul lui `'a'` este `0`, iar indexul lui `'z'` este `25`.

Dacă trebuie să parcurgi elementele unei secvențe împreună cu indecșii lor, poți folosi funcția predefinită `enumerate`.

```python
enumerate('abc')
```

```text
<enumerate at 0x7f23a808afc0>
```

Rezultatul este un **obiect enumerate**, care parcurge o secvență de perechi, în care fiecare pereche conține un index (începând de la 0) și un element din secvența dată.

```python
for index, element in enumerate('abc'):
    print(index, element)
```

```text
0 a
1 b
2 c
```

## Comparare și sortare {#comparing-and-sorting}

Operatorii relaționali merg cu tupluri și cu alte secvențe.
De exemplu, dacă folosești operatorul `<` cu tupluri, el începe prin a compara primul element din fiecare secvență.
Dacă sunt egale, trece la următoarea pereche de elemente și așa mai departe, până găsește o pereche de elemente diferite.

```python
(0, 1, 2) < (0, 3, 4)
```

```text
True
```

Elementele de după nu mai sunt luate în seamă, chiar dacă sunt foarte mari.

```python
(0, 1, 2000000) < (0, 3, 4)
```

```text
True
```

Acest mod de a compara tupluri este util ca să sortezi o listă de tupluri sau ca să găsești minimul ori maximul.
Ca exemplu, hai să găsim cea mai frecventă literă dintr-un cuvânt.
În capitolul anterior am scris `value_counts`, care primește un string și returnează un dicționar care asociază fiecărei litere de câte ori apare.

```python
def value_counts(string):
    counter = {}
    for letter in string:
        if letter not in counter:
            counter[letter] = 1
        else:
            counter[letter] += 1
    return counter
```

Iată rezultatul pentru string-ul `'banana'`.

```python
counter = value_counts('banana')
counter
```

```text
{'b': 1, 'a': 3, 'n': 2}
```

Cu doar trei elemente, vedem ușor că cea mai frecventă literă este `'a'`, care apare de trei ori.
Dar dacă ar fi mai multe elemente, ar fi util să le sortăm automat.

Putem obține elementele din `counter` așa.

```python
items = counter.items()
items
```

```text
dict_items([('b', 1), ('a', 3), ('n', 2)])
```

Rezultatul este un obiect `dict_items`, care se comportă ca o listă de tupluri, așa că îl putem sorta așa.

```python
sorted(items)
```

```text
[('a', 3), ('b', 1), ('n', 2)]
```

Comportamentul implicit este să folosească primul element din fiecare tuplu ca să sorteze lista și al doilea element ca să departajeze egalitățile.

Totuși, ca să găsim elementele cu cele mai mari contoare, vrem să folosim al doilea element ca să sortăm lista.
Putem face asta scriind o funcție care primește un tuplu și returnează al doilea element.

```python
def second_element(t):
    return t[1]
```

Apoi putem da această funcție lui `sorted` ca argument opțional numit `key`, care arată că această funcție trebuie folosită ca să calculeze **cheia de sortare** pentru fiecare element.

```python
sorted_items = sorted(items, key=second_element)
sorted_items
```

```text
[('b', 1), ('n', 2), ('a', 3)]
```

Cheia de sortare stabilește ordinea elementelor din listă.
Litera cu cel mai mic contor apare prima, iar litera cu cel mai mare contor apare ultima.
Așa că putem găsi cea mai frecventă literă așa.

```python
sorted_items[-1]
```

```text
('a', 3)
```

Dacă vrem doar maximul, nu trebuie să sortăm lista.
Putem folosi `max`, care primește și el `key` ca argument opțional.

```python
max(items, key=second_element)
```

```text
('a', 3)
```

Ca să găsim litera cu cel mai mic contor, am putea folosi `min` în același fel.

## Inversarea unui dicționar {#inverting-a-dictionary}

Să presupunem că vrei să inversezi un dicționar, ca să poți căuta o valoare și să obții cheia corespunzătoare.
De exemplu, dacă ai un contor de cuvinte care asociază fiecărui cuvânt de câte ori apare, ai putea face un dicționar care asociază numerelor întregi cuvintele care apar de atâtea ori.

Dar există o problemă. Cheile dintr-un dicționar trebuie să fie unice, dar valorile nu. De exemplu, într-un contor de cuvinte ar putea fi multe cuvinte cu același număr de apariții.

Așa că un mod de a inversa un dicționar este să creezi un dicționar nou, în care valorile sunt liste de chei din dicționarul original.
Ca exemplu, hai să numărăm literele din `parrot`.

```python
d =  value_counts('parrot')
d
```

```text
{'p': 1, 'a': 1, 'r': 2, 'o': 1, 't': 1}
```

Dacă inversăm acest dicționar, rezultatul ar trebui să fie `{1: ['p', 'a', 'o', 't'], 2: ['r']}`, ceea ce arată că literele care apar o dată sunt `'p'`, `'a'`, `'o'` și `'t'`, iar litera care apare de două ori este `'r'`.

Funcția următoare primește un dicționar și returnează inversul lui ca dicționar nou.

```python
def invert_dict(d):
    new = {}
    for key, value in d.items():
        if value not in new:
            new[value] = [key]
        else:
            new[value].append(key)
    return new
```

Instrucțiunea `for` parcurge cheile și valorile din `d`.
Dacă valoarea nu este deja în dicționarul nou, este adăugată și asociată cu o listă care conține un singur element.
Altfel, este adăugată la lista existentă.

Îl putem testa așa:

```python
invert_dict(d)
```

```text
{1: ['p', 'a', 'o', 't'], 2: ['r']}
```

Și obținem rezultatul la care ne așteptam.

Acesta este primul exemplu pe care îl vedem în care valorile din dicționar sunt liste.
Vom mai vedea!

## Debugging {#debugging}

Listele, dicționarele și tuplurile sunt **structuri de date**.
În acest capitol începem să vedem structuri de date compuse, ca listele de tupluri sau dicționarele care conțin tupluri ca chei și liste ca valori.
Structurile de date compuse sunt utile, dar sunt predispuse la erori care apar când o structură de date are tipul, dimensiunea sau structura greșită.
De exemplu, dacă o funcție se așteaptă la o listă de numere întregi și tu îi dai un simplu număr întreg
(care nu e într-o listă), probabil nu va merge.

Ca să te ajute la debugging-ul acestor feluri de erori, am scris un modul numit `structshape`, care oferă o funcție, numită tot `structshape`, ce primește ca argument orice fel de structură de date și returnează un string care îi rezumă structura.
Îl poți descărca de la
<https://raw.githubusercontent.com/AllenDowney/ThinkPython/v3/structshape.py>.

Îl putem importa așa.

```python
from structshape import structshape
```

Iată un exemplu cu o listă simplă.

```python
t = [1, 2, 3]
structshape(t)
```

```text
'list of 3 int'
```

Iată o listă de liste.

```python
t2 = [[1,2], [3,4], [5,6]]
structshape(t2)
```

```text
'list of 3 list of 2 int'
```

Dacă elementele listei nu sunt de același tip, `structshape` le grupează
după tip.

```python
t3 = [1, 2, 3, 4.0, '5', '6', [7], [8], 9]
structshape(t3)
```

```text
'list of (3 int, float, 2 str, 2 list of int, int)'
```

Iată o listă de tupluri.

```python
s = 'abc'
lt = list(zip(t, s))
structshape(lt)
```

```text
'list of 3 tuple of (int, str)'
```

Și iată un dicționar cu trei elemente care asociază numerelor întregi string-uri.

```python
d = dict(lt) 
structshape(d)
```

```text
'dict of 3 int->str'
```

Dacă îți e greu să ții evidența structurilor tale de date,
`structshape` te poate ajuta.

## Glosar {#glossary}

**a împacheta (pack):**
A strânge mai multe argumente într-un tuplu.

**a despacheta (unpack):**
A trata un tuplu (sau o altă secvență) ca pe mai multe argumente.

**obiect zip (zip object):**
Rezultatul apelării funcției predefinite `zip`; poate fi folosit ca să parcurgi o secvență de tupluri.

**obiect enumerate (enumerate object):**
Rezultatul apelării funcției predefinite `enumerate`; poate fi folosit ca să parcurgi o secvență de tupluri.

**cheie de sortare (sort key):**
O valoare, sau o funcție care calculează o valoare, folosită ca să sortezi elementele unei colecții.

**structură de date (data structure):**
O colecție de valori, organizată ca să facă eficient anumite operații.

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

Exercițiile din acest capitol s-ar putea să fie mai grele decât cele din capitolele anterioare, așa că te încurajez să ceri ajutorul unui asistent virtual.
Când pui întrebări mai grele, s-ar putea să descoperi că răspunsurile nu sunt corecte din prima încercare, așa că ai ocazia să exersezi cum să formulezi prompt-uri bune și cum să revii cu precizări bune.

O strategie la care te-ai putea gândi este să spargi o problemă mare în bucăți care pot fi rezolvate cu funcții simple.
Cere-i asistentului virtual să scrie funcțiile și să le testeze.
Apoi, după ce merg, cere-i o soluție pentru problema inițială.

La unele dintre exercițiile de mai jos îți sugerez ce structuri de date și ce algoritmi să folosești.
S-ar putea să-ți fie utile aceste sugestii când lucrezi la probleme, dar ele sunt și prompt-uri bune pe care să i le dai mai departe unui asistent virtual.

### Exercițiu {#exercise}

În acest capitol am spus că tuplurile pot fi folosite ca chei în dicționare pentru că sunt hashable, și că sunt hashable pentru că sunt imutabile.
Dar asta nu e mereu adevărat.

Dacă un tuplu conține o valoare mutabilă, ca o listă sau un dicționar, tuplul nu mai este hashable, pentru că are elemente care nu sunt hashable. Ca exemplu, iată un tuplu care conține două liste de numere întregi.

```python
list0 = [1, 2, 3]
list1 = [4, 5]

t = (list0, list1)
t
```

```text
([1, 2, 3], [4, 5])
```

Scrie o linie de cod care adaugă valoarea `6` la sfârșitul celei de-a doua liste din `t`. Dacă afișezi `t`, rezultatul ar trebui să fie `([1, 2, 3], [4, 5, 6])`.

Încearcă să creezi un dicționar care asociază lui `t` un string și verifică faptul că primești un `TypeError`.

```python
d = {t: 'this tuple contains two lists'}
```

```text
---------------------------------------------------------------------------
TypeError                                 Traceback (most recent call last)
Cell In[77], line 1
----> 1 d = {t: 'this tuple contains two lists'}
        d = {1: 'a', 2: 'b', 3: 'c'}
        t = ([1, 2, 3], [4, 5, 6])

TypeError: cannot use 'tuple' as a dict key (unhashable type: 'list')
```

Ca să afli mai multe despre acest subiect, întreabă un asistent virtual: „Sunt tuplurile din Python mereu hashable?”

### Exercițiu {#exercise-1}

În acest capitol am făcut un dicționar care asociază fiecărei litere indexul ei în alfabet.

```python
letters = 'abcdefghijklmnopqrstuvwxyz'
numbers = range(len(letters))
letter_map = dict(zip(letters, numbers))
```

De exemplu, indexul lui `'a'` este `0`.

```python
letter_map['a']
```

```text
0
```

Ca să mergem în sens invers, putem folosi indexarea listelor.
De exemplu, litera de la indexul `1` este `'b'`.

```python
letters[1]
```

```text
'b'
```

Putem folosi `letter_map` și `letters` ca să codificăm și să decodificăm cuvinte cu cifrul lui Cezar.

Cifrul lui Cezar este o formă slabă de criptare, care constă în deplasarea fiecărei litere
cu un număr fix de poziții în alfabet, reluând de la început dacă e nevoie. De exemplu, `'a'` deplasat cu 2 este `'c'`, iar `'z'` deplasat cu 1 este `'a'`.

Scrie o funcție numită `shift_word` care primește ca parametri un string și un număr întreg și returnează un string nou, care conține literele din string deplasate cu numărul de poziții dat.

Ca să-ți testezi funcția, verifică faptul că „cheer” deplasat cu 7 este „jolly”, iar „melon” deplasat cu 16 este „cubed”.

Indicii: Folosește operatorul modulo ca să treci de la `'z'` înapoi la `'a'`.
Parcurge literele cuvântului, deplasează-le pe fiecare și adaugă rezultatul într-o listă de litere.
Apoi folosește `join` ca să concatenezi literele într-un string.

### Exercițiu {#exercise-2}

Scrie o funcție numită `most_frequent_letters` care primește un string și afișează literele în ordinea descrescătoare a frecvenței.

Ca să obții elementele în ordine descrescătoare, poți folosi `reversed` împreună cu `sorted` sau poți da `reverse=True` lui `sorted` ca parametru cu nume.

### Exercițiu {#exercise-3}

Într-un exercițiu anterior, am testat dacă două string-uri sunt anagrame sortând literele din ambele cuvinte și verificând dacă literele sortate sunt aceleași.
Acum hai să facem problema un pic mai provocatoare.

Vom scrie un program care primește o listă de cuvinte și afișează toate grupurile de cuvinte care sunt anagrame.
Iată un exemplu de cum ar putea arăta rezultatul:

    ['deltas', 'desalt', 'lasted', 'salted', 'slated', 'staled']
    ['retainers', 'ternaries']
    ['generating', 'greatening']
    ['resmelts', 'smelters', 'termless']

Indiciu: Pentru fiecare cuvânt din lista de cuvinte, sortează literele și unește-le înapoi într-un string. Fă un dicționar care asociază acestui string sortat o listă de cuvinte care sunt anagrame ale lui.

### Exercițiu {#exercise-4}

Scrie o funcție numită `word_distance` care primește două cuvinte de aceeași lungime și returnează numărul de poziții în care cele două cuvinte diferă.

Indiciu: Folosește `zip` ca să parcurgi literele corespunzătoare ale cuvintelor.

### Exercițiu {#exercise-5}

„Metateza” este schimbarea locului literelor într-un cuvânt.
Două cuvinte formează o „pereche de metateză” dacă îl poți transforma pe unul în celălalt interschimbând două litere, ca `converse` și `conserve`.
Scrie un program care găsește toate perechile de metateză din lista de cuvinte.

Indiciu: Cuvintele dintr-o pereche de metateză trebuie să fie anagrame unul al celuilalt.

Mulțumiri: Acest exercițiu este inspirat de un exemplu de pe <http://puzzlers.org>.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
