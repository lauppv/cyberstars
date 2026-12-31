Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Dicționare {#dictionaries}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap10.ipynb)

Acest capitol prezintă un tip predefinit numit dicționar.
Este una dintre cele mai bune funcționalități ale Python-ului și piesa de bază a multor algoritmi eficienți și eleganți.

Vom folosi dicționare ca să calculăm numărul de cuvinte distincte dintr-o carte și de câte ori apare fiecare.
Iar în exerciții vom folosi dicționare ca să rezolvăm jocuri de cuvinte.

## Un dicționar este o asociere {#a-dictionary-is-a-mapping}

Un **dicționar** seamănă cu o listă, dar este mai general.
Într-o listă, indecșii trebuie să fie numere întregi; într-un dicționar, pot fi de (aproape) orice tip.
De exemplu, să presupunem că facem o listă de numere scrise în cuvinte, așa.

```python
lst = ['zero', 'one', 'two']
```

Putem folosi un număr întreg ca index ca să obținem cuvântul corespunzător.

```python
lst[1]
```

```text
'one'
```

Dar să presupunem că vrem să mergem în sens invers și să căutăm un cuvânt ca să obținem numărul întreg corespunzător.
Asta nu putem face cu o listă, dar putem cu un dicționar.
Vom începe prin a crea un dicționar gol și a-l atribui lui `numbers`.

```python
numbers = {}
numbers
```

```text
{}
```

Acoladele, `{}`, reprezintă un dicționar gol.
Ca să adăugăm elemente în dicționar, vom folosi paranteze drepte.

```python
numbers['zero'] = 0
```

Această atribuire adaugă în dicționar un **element**, care reprezintă asocierea dintre o **cheie** și o **valoare**.
În acest exemplu, cheia este string-ul `'zero'`, iar valoarea este numărul întreg `0`.
Dacă afișăm dicționarul, vedem că acesta conține un element, care conține o cheie și o valoare separate prin două puncte, `:`.

```python
numbers
```

```text
{'zero': 0}
```

Putem adăuga mai multe elemente așa.

```python
numbers['one'] = 1
numbers['two'] = 2
numbers
```

```text
{'zero': 0, 'one': 1, 'two': 2}
```

Acum dicționarul conține trei elemente.

Ca să căutăm o cheie și să obținem valoarea corespunzătoare, folosim operatorul paranteze drepte.

```python
numbers['two']
```

```text
2
```

Dacă cheia nu este în dicționar, primim un `KeyError`.

```python
numbers['three']
```

```text
KeyError: 'three'
```

Funcția `len` merge și pe dicționare; returnează numărul de elemente.

```python
len(numbers)
```

```text
3
```

În limbaj matematic, un dicționar reprezintă o **asociere** (mapping) de la chei la valori, așa că poți spune și că fiecărei chei îi „este asociată” o valoare.
În acest exemplu, fiecărui număr scris în cuvinte îi este asociat numărul întreg corespunzător.

Figura următoare arată diagrama de stare pentru `numbers`.

![Diagramă](pictures/chap10-1.png)

Un dicționar este reprezentat printr-o casetă cu cuvântul „dict” în afară și elementele înăuntru.
Fiecare element este reprezentat printr-o cheie și o săgeată care arată spre o valoare.
Ghilimelele arată că aici cheile sunt string-uri, nu nume de variabile.

## Crearea dicționarelor {#creating-dictionaries}

În secțiunea anterioară am creat un dicționar gol și am adăugat elementele unul câte unul, folosind operatorul paranteze drepte.
În schimb, am fi putut crea dicționarul dintr-o dată, așa.

```python
numbers = {'zero': 0, 'one': 1, 'two': 2}
```

Fiecare element este alcătuit dintr-o cheie și o valoare separate prin două puncte.
Elementele sunt separate prin virgule și puse între acolade.

Un alt mod de a crea un dicționar este să folosești funcția `dict`.
Putem face un dicționar gol așa.

```python
empty = dict()
empty
```

```text
{}
```

Și putem face o copie a unui dicționar așa.

```python
numbers_copy = dict(numbers)
numbers_copy
```

```text
{'zero': 0, 'one': 1, 'two': 2}
```

Deseori e util să faci o copie înainte de operații care modifică dicționare.

## Operatorul in {#the-in-operator}

Operatorul `in` merge și pe dicționare; îți spune dacă ceva apare ca *cheie* în dicționar.

```python
'one' in numbers
```

```text
True
```

Operatorul `in` *nu* verifică dacă ceva apare ca valoare.

```python
1 in numbers
```

```text
False
```

Ca să vezi dacă ceva apare ca valoare într-un dicționar, poți folosi metoda `values`, care returnează o secvență de valori, și apoi operatorul `in`.

```python
1 in numbers.values()
```

```text
True
```

Elementele dintr-un dicționar Python sunt stocate într-o **tabelă hash** (hash table), care este un mod de a organiza datele cu o proprietate remarcabilă: operatorul `in` durează cam la fel de mult, oricâte elemente ar fi în dicționar.
Asta face posibil să scriem niște algoritmi remarcabil de eficienți.

Ca să demonstrăm, vom compara doi algoritmi care găsesc perechi de cuvinte în care unul este inversul celuilalt, ca `stressed` și `desserts`.
Vom începe prin a citi lista de cuvinte.

```python
word_list = open('words.txt').read().split()
len(word_list)
```

```text
113783
```

Și iată funcția `reverse_word` din capitolul anterior.

```python
def reverse_word(word):
    return ''.join(reversed(word))
```

Funcția următoare parcurge cuvintele din listă.
Pentru fiecare, inversează literele și apoi verifică dacă cuvântul inversat este în lista de cuvinte.

```python
def too_slow():
    count = 0
    for word in word_list:
        if reverse_word(word) in word_list:
            count += 1
    return count
```

Această funcție are nevoie de mai mult de un minut ca să ruleze.
Problema este că operatorul `in` verifică cuvintele din listă unul câte unul, începând de la început.
Dacă nu găsește ce caută, ceea ce se întâmplă de cele mai multe ori, trebuie să caute până la capăt.

Iar operatorul `in` este în interiorul buclei, așa că rulează o dată pentru fiecare cuvânt.
Pentru că în listă sunt peste 100.000 de cuvinte și pentru fiecare verificăm peste 100.000 de cuvinte, numărul total de comparații este, aproximativ, numărul de cuvinte la pătrat, adică aproape 13 miliarde.

```python
len(word_list)**2
```

```text
12946571089
```

Putem face această funcție mult mai rapidă cu un dicționar.
Bucla următoare creează un dicționar care conține cuvintele ca chei.

```python
word_dict = {}
for word in word_list:
    word_dict[word] = 1
```

Valorile din `word_dict` sunt toate `1`, dar ar putea fi orice, pentru că nu le vom căuta niciodată. Vom folosi acest dicționar doar ca să verificăm dacă o cheie există.

Iată acum o versiune a funcției anterioare care înlocuiește `word_list` cu `word_dict`.

```python
def much_faster():
    count = 0
    for word in word_dict:
        if reverse_word(word) in word_dict:
            count += 1
    return count
```

Această funcție are nevoie de mai puțin de o sutime de secundă, deci este de vreo 10.000 de ori mai rapidă decât versiunea anterioară.

În general, timpul necesar ca să găsești un element într-o listă este proporțional cu lungimea listei.
Timpul necesar ca să găsești o cheie într-un dicționar este aproape constant, indiferent de numărul de elemente.

## O colecție de contoare {#a-collection-of-counters}

Să presupunem că primești un string și vrei să numeri de câte ori apare fiecare literă.
Un dicționar este o unealtă bună pentru treaba asta.
Vom începe cu un dicționar gol.

```python
counter = {}
```

Pe măsură ce parcurgem literele din string, să presupunem că vedem litera `'a'` pentru prima dată.
O putem adăuga în dicționar așa.

```python
counter['a'] = 1
```

Valoarea `1` arată că am văzut litera o dată.
Mai târziu, dacă vedem din nou aceeași literă, putem incrementa contorul așa.

```python
counter['a'] += 1
```

Acum valoarea asociată cu `'a'` este `2`, pentru că am văzut litera de două ori.

```python
counter
```

```text
{'a': 2}
```

Funcția următoare folosește aceste lucruri ca să numere de câte ori apare fiecare literă dintr-un string.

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

La fiecare trecere prin buclă, dacă `letter` nu este în dicționar, creăm un element nou cu cheia `letter` și valoarea `1`.
Dacă `letter` este deja în dicționar, incrementăm valoarea asociată cu `letter`.

Iată un exemplu.

```python
counter = value_counts('brontosaurus')
counter
```

```text
{'b': 1, 'r': 2, 'o': 2, 'n': 1, 't': 1, 's': 2, 'a': 1, 'u': 2}
```

Elementele din `counter` arată că litera `'b'` apare o dată, `'r'` apare de două ori și așa mai departe.

## Bucle și dicționare {#looping-and-dictionaries}

Dacă folosești un dicționar într-o instrucțiune `for`, aceasta parcurge cheile dicționarului.
Ca să demonstrăm, hai să facem un dicționar care numără literele din `'banana'`.

```python
counter = value_counts('banana')
counter
```

```text
{'b': 1, 'a': 3, 'n': 2}
```

Bucla următoare afișează cheile, adică literele.

```python
for key in counter:
    print(key)
```

```text
b
a
n
```

Ca să afișăm valorile, putem folosi metoda `values`.

```python
for value in counter.values():
    print(value)
```

```text
1
3
2
```

Ca să afișăm cheile și valorile, putem parcurge cheile și căuta valorile corespunzătoare.

```python
for key in counter:
    value = counter[key]
    print(key, value)
```

```text
b 1
a 3
n 2
```

În capitolul următor vom vedea un mod mai concis de a face același lucru.

## Liste și dicționare {#lists-and-dictionaries}

Poți pune o listă într-un dicționar ca valoare.
De exemplu, iată un dicționar care asociază numărului `4` o listă de patru litere.

```python
d = {4: ['r', 'o', 'u', 's']}
d
```

```text
{4: ['r', 'o', 'u', 's']}
```

Dar nu poți pune o listă într-un dicționar ca cheie.
Iată ce se întâmplă dacă încercăm.

```python
letters = list('abcd')
d[letters] = 4
```

```text
TypeError: cannot use 'list' as a dict key (unhashable type: 'list')
```

Am spus mai devreme că dicționarele folosesc tabele hash, iar asta înseamnă că cheile trebuie să fie **hashable**.

Un **hash** este o funcție care primește o valoare (de orice fel) și returnează un număr întreg.
Dicționarele folosesc aceste numere întregi, numite valori hash, ca să stocheze și să caute chei.

Sistemul acesta merge doar dacă o cheie este imutabilă, ca valoarea ei hash să fie mereu aceeași.
Dar dacă o cheie este mutabilă, valoarea ei hash s-ar putea schimba, iar dicționarul n-ar mai funcționa.
De aceea cheile trebuie să fie hashable și de aceea tipurile mutabile, cum sunt listele, nu sunt.

Pentru că dicționarele sunt mutabile, nici ele nu pot fi folosite ca chei.
Dar *pot* fi folosite ca valori.

## Acumularea unei liste {#accumulating-a-list}

La multe sarcini de programare e util să parcurgi o listă sau un dicționar în timp ce construiești altul.
Ca exemplu, vom parcurge cuvintele din `word_dict` și vom face o listă de palindroame, adică de cuvinte care se scriu la fel și de la coadă la cap, și de la cap la coadă, ca „noon” și „rotator”.

În capitolul anterior, unul dintre exerciții îți cerea să scrii o funcție care verifică dacă un cuvânt este palindrom.
Iată o soluție care folosește `reverse_word`.

```python
def is_palindrome(word):
    """Check if a word is a palindrome."""
    return reverse_word(word) == word
```

Dacă parcurgem cuvintele din `word_dict`, putem număra palindroamele așa.

```python
count = 0

for word in word_dict:
    if is_palindrome(word):
        count +=1
        
count
```

```text
91
```

Până acum, tiparul acesta îți este cunoscut.

* Înainte de buclă, `count` este inițializat cu `0`.

* În interiorul buclei, dacă `word` este palindrom, incrementăm `count`.

* Când bucla se termină, `count` conține numărul total de palindroame.

Putem folosi un tipar asemănător ca să facem o listă de palindroame.

```python
palindromes = []

for word in word_dict:
    if is_palindrome(word):
        palindromes.append(word)

palindromes[:10]
```

```text
['aa', 'aba', 'aga', 'aha', 'ala', 'alula', 'ama', 'ana', 'anna', 'ava']
```

Iată cum funcționează:

* Înainte de buclă, `palindromes` este inițializat cu o listă goală.

* În interiorul buclei, dacă `word` este palindrom, îl adăugăm la sfârșitul lui `palindromes`.

* Când bucla se termină, `palindromes` este o listă de palindroame.

În această buclă, `palindromes` este folosit ca **acumulator**, adică o variabilă care adună sau acumulează date în timpul unui calcul.

Acum să presupunem că vrem să alegem doar palindroamele cu șapte litere sau mai multe.
Putem parcurge `palindromes` și face o listă nouă care conține doar palindroamele lungi.

```python
long_palindromes = []

for word in palindromes:
    if len(word) >= 7:
        long_palindromes.append(word)
        
long_palindromes
```

```text
['deified', 'halalah', 'reifier', 'repaper', 'reviver', 'rotator', 'sememes']
```

Parcurgerea unei liste în felul acesta, alegând unele elemente și lăsându-le pe altele deoparte, se numește **filtrare**.

## Memo-uri {#memos}

Dacă ai rulat funcția `fibonacci` din [capitolul 6](return-values.md#fibonacci), poate ai observat că, cu cât argumentul pe care îl dai e mai mare, cu atât funcția are nevoie de mai mult timp ca să ruleze.

```python
def fibonacci(n):
    if n == 0:
        return 0
    
    if n == 1:
        return 1

    return fibonacci(n-1) + fibonacci(n-2)
```

Mai mult, timpul de rulare crește repede.
Ca să înțelegi de ce, uită-te la figura următoare, care arată **graful de apeluri** pentru
`fibonacci` cu `n=4`:

![Diagramă](pictures/chap10-2.png)

Un graf de apeluri arată un set de cadre de funcții, cu linii care leagă fiecare cadru de cadrele funcțiilor pe care le apelează.
În partea de sus a grafului, `fibonacci` cu `n=4` apelează `fibonacci` cu ` n=3` și `n=2`.
La rândul său, `fibonacci` cu `n=3` apelează `fibonacci` cu `n=2` și `n=1`. Și așa mai departe.

Numără de câte ori sunt apelate `fibonacci(0)` și `fibonacci(1)`.
Aceasta este o soluție ineficientă a problemei și devine tot mai rea cu cât argumentul crește.

O soluție este să ținem evidența valorilor deja calculate, stocându-le într-un dicționar.
O valoare calculată anterior și stocată ca s-o folosim mai târziu se numește **memo**.
Iată o versiune „memoizată” a lui `fibonacci`:

```python
known = {0:0, 1:1}

def fibonacci_memo(n):
    if n in known:
        return known[n]

    res = fibonacci_memo(n-1) + fibonacci_memo(n-2)
    known[n] = res
    return res
```

`known` este un dicționar care ține evidența numerelor Fibonacci pe care le știm deja.
Începe cu două elemente: lui `0` îi este asociat `0` și lui `1` îi este asociat `1`.

De fiecare dată când `fibonacci_memo` este apelată, verifică `known`.
Dacă rezultatul este deja acolo, îl poate returna imediat.
Altfel, trebuie să calculeze valoarea nouă, s-o adauge în dicționar și s-o returneze.

Comparând cele două funcții, `fibonacci(40)` are nevoie de vreo 30 de secunde ca să ruleze.
`fibonacci_memo(40)` are nevoie de vreo 30 de microsecunde, deci e de un milion de ori mai rapidă.
În notebook-ul acestui capitol vei vedea de unde vin aceste măsurători.

## Debugging {#debugging}

Când lucrezi cu seturi de date mai mari, debugging-ul prin afișare și verificarea de mână a rezultatului poate deveni greu de stăpânit. Iată câteva sugestii pentru debugging-ul seturilor mari de date:

1.  Micșorează datele de intrare: Dacă se poate, redu dimensiunea setului de date. De exemplu, dacă
    programul citește un fișier text, începe doar cu primele 10 linii sau
    cu cel mai mic exemplu pe care îl poți găsi. Poți fie să modifici
    chiar fișierele, fie (mai bine) să modifici programul ca să citească doar
    primele `n` linii.

    Dacă apare o eroare, poți reduce `n` la cea mai mică valoare la care apare eroarea.
    Pe măsură ce găsești și corectezi erori, poți crește `n` treptat.


2. Verifică rezumate și tipuri: În loc să afișezi și să verifici întregul set de date, gândește-te
    să afișezi rezumate ale datelor, de exemplu numărul de elemente dintr-un
    dicționar sau totalul unei liste de numere.

    O cauză frecventă a erorilor la rulare este o valoare care nu are tipul potrivit. Pentru debugging-ul acestui fel de eroare, deseori e de ajuns să afișezi tipul unei valori.


3. Scrie verificări automate: Uneori poți scrie cod care verifică automat erorile. De
    exemplu, dacă calculezi media unei liste de numere, ai putea
    verifica că rezultatul nu este mai mare decât cel mai mare element
    din listă sau mai mic decât cel mai mic. Asta se numește „verificare de bun-simț”
    (sanity check), pentru că detectează rezultatele „fără niciun sens” (insane).

    Un alt fel de verificare compară rezultatele a două calcule diferite ca să vadă dacă se potrivesc. Asta se numește „verificare de consecvență” (consistency check).


4. Formatează rezultatul: Formatarea rezultatului de debugging poate face o eroare mai ușor de observat. Am văzut un exemplu în [capitolul 6](return-values.md#debugging). O altă unealtă care ți-ar putea fi de folos este modulul `pprint`, care oferă o funcție `pprint` ce afișează tipurile predefinite într-un format mai ușor de citit pentru oameni (`pprint` vine de la „pretty print”, adică „afișare frumoasă”).

    Din nou, timpul pe care îl petreci construind schela poate reduce timpul pe care îl petreci făcând debugging.


## Glosar {#glossary}

**dicționar (dictionary):**
 Un obiect care conține perechi cheie-valoare, numite și elemente.

**element (item):**
 Într-un dicționar, alt nume pentru o pereche cheie-valoare.

**cheie (key):**
 Un obiect care apare într-un dicționar ca prima parte a unei perechi cheie-valoare.

**valoare (value):**
 Un obiect care apare într-un dicționar ca a doua parte a unei perechi cheie-valoare. Acesta este un sens mai precis decât cel în care am folosit până acum cuvântul „valoare”.

**asociere (mapping):**
  O relație în care fiecărui element al unei mulțimi îi corespunde un element al altei mulțimi.

**tabelă hash (hash table):**
O colecție de perechi cheie-valoare organizată astfel încât să putem căuta o cheie și să-i găsim valoarea eficient.

**hashable:**
 Tipurile imutabile, ca numerele întregi, numerele cu virgulă și string-urile, sunt hashable.
 Tipurile mutabile, ca listele și dicționarele, nu sunt.

**funcție hash (hash function):**
O funcție care primește un obiect și calculează un număr întreg folosit ca să găsească o cheie într-o tabelă hash.

**acumulator (accumulator):**
 O variabilă folosită într-o buclă ca să adune sau să acumuleze un rezultat.

**filtrare (filtering):**
Parcurgerea unei secvențe, alegând sau lăsând deoparte elemente.

**graf de apeluri (call graph):**
O diagramă care arată fiecare cadru creat în timpul execuției unui program, cu o săgeată de la fiecare funcție care apelează la fiecare funcție apelată.

**memo:**
 O valoare calculată, stocată ca să evităm calcule inutile pe viitor.

## Exerciții {#exercises}

```python
# This cell tells Jupyter to provide detailed debugging information
# when a runtime error occurs. Run it before working on the exercises.

%xmode Verbose
```

### Întreabă un asistent virtual {#ask-a-virtual-assistant}

În acest capitol am spus că cheile dintr-un dicționar trebuie să fie hashable și am dat o explicație scurtă. Dacă vrei mai multe detalii, întreabă un asistent virtual: „De ce trebuie ca cheile din dicționarele Python să fie hashable?”

Într-o [secțiune anterioară](#the-in-operator), am stocat o listă de cuvinte ca chei într-un dicționar, ca să putem folosi o versiune eficientă a operatorului `in`.
Am fi putut face același lucru folosind un `set`, care este un alt tip de date predefinit.
Întreabă un asistent virtual: „Cum fac o mulțime (set) în Python dintr-o listă de string-uri și cum verific dacă un string este element al mulțimii?”

### Exercițiu {#exercise}

Dicționarele au o metodă numită `get`, care primește o cheie și o valoare implicită.
Dacă cheia apare în dicționar, `get` returnează valoarea corespunzătoare; altfel, returnează valoarea implicită.
De exemplu, iată un dicționar care asociază fiecărei litere dintr-un string de câte ori apare.

```python
counter = value_counts('brontosaurus')
```

Dacă căutăm o literă care apare în cuvânt, `get` returnează de câte ori apare.

```python
counter.get('b', 0)
```

```text
1
```

Dacă căutăm o literă care nu apare, primim valoarea implicită, `0`.

```python
counter.get('c', 0)
```

```text
0
```

Folosește `get` ca să scrii o versiune mai concisă a lui `value_counts`.
Ar trebui să poți scăpa de instrucțiunea `if`.

### Exercițiu {#exercise-1}

Care este cel mai lung cuvânt care îți vine în minte în care fiecare literă apare o singură dată?
Hai să vedem dacă putem găsi unul mai lung decât `unpredictably`.

Scrie o funcție numită `has_duplicates` care primește ca parametru o secvență, ca o listă sau un string, și returnează `True` dacă există vreun element care apare în secvență de mai multe ori.

### Exercițiu {#exercise-2}

Scrie o funcție numită `find_repeats` care primește un dicționar care asociază fiecărei chei un contor, ca rezultatul lui `value_counts`.
Ar trebui să parcurgă dicționarul și să returneze o listă cu cheile care au contoare mai mari decât `1`.
Poți porni de la schița următoare.

```python
def find_repeats(counter):
    """Makes a list of keys with values greater than 1.
    
    counter: dictionary that maps from keys to counts
    
    returns: list of keys
    """
    return []
```

### Exercițiu {#exercise-3}

Să presupunem că rulezi `value_counts` cu două cuvinte diferite și salvezi rezultatele în două dicționare.

```python
counter1 = value_counts('brontosaurus')
counter2 = value_counts('apatosaurus')
```

Fiecare dicționar asociază fiecărei litere dintr-o mulțime de litere de câte ori apare.
Scrie o funcție numită `add_counters` care primește două dicționare ca acestea și returnează un dicționar nou care conține toate literele și de câte ori apar în total în cele două cuvinte.

Există multe moduri de a rezolva această problemă.
După ce ai o soluție care merge, gândește-te să ceri unui asistent virtual alte soluții.

### Exercițiu {#exercise-4}

Un cuvânt este „întrețesut” (interlocking) dacă îl putem despărți în două cuvinte luând literele pe sărite.
De exemplu, „schooled” este un cuvânt întrețesut, pentru că poate fi despărțit în „shoe” și „cold”.

Ca să alegi literele pe sărite dintr-un string, poți folosi un operator slice cu trei componente, care arată unde să începi, unde să te oprești și „mărimea pasului” dintre litere.

În slice-ul următor, prima componentă este `0`, așa că începem cu prima literă.
A doua componentă este `None`, ceea ce înseamnă că trebuie să mergem până la capătul string-ului.
Iar a treia componentă este `2`, așa că între literele pe care le alegem sunt doi pași.

```python
word = 'schooled'
first = word[0:None:2]
first
```

```text
'shoe'
```

În loc să dăm `None` ca a doua componentă, putem obține același efect lăsând-o de tot afară.
De exemplu, slice-ul următor alege literele pe sărite, începând cu a doua literă.

```python
second = word[1::2]
second
```

```text
'cold'
```

Scrie o funcție numită `is_interlocking` care primește un cuvânt ca argument și returnează `True` dacă acesta poate fi despărțit în două cuvinte întrețesute.

```python
for word in word_list:
    if len(word) >= 8 and is_interlocking(word):
        first = word[0::2]
        second = word[1::2]
        print(word, first, second)
```

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
