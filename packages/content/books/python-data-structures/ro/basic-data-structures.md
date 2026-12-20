# 3 Structuri de date de bază {#3-basic-data-structures}

## 3.1 Obiective {#31-objectives}

- Să înțelegi tipurile abstracte de date stivă, coadă, deque și listă.
- Să poți implementa TAD-urile stivă, coadă și deque folosind liste Python.
- Să înțelegi performanța implementărilor structurilor de date liniare de bază.
- Să înțelegi formatele de expresii prefixate, infixate și postfixate.
- Să folosești stive pentru a evalua expresii postfixate.
- Să folosești stive pentru a converti expresii din forma infixată în cea postfixată.
- Să folosești cozi pentru simulări simple de timp.
- Să poți recunoaște proprietățile unei probleme pentru care stivele, cozile și deque-urile sunt structurile de date potrivite.
- Să poți implementa tipul abstract de date listă ca listă înlănțuită, folosind modelul nod și referință.
- Să poți compara performanța implementării noastre de listă înlănțuită cu implementarea listei din Python.

## 3.2 Ce sunt structurile liniare? {#32-what-are-linear-structures}

Ne vom începe studiul structurilor de date cu patru concepte simple, dar foarte puternice. Stivele, cozile, deque-urile și listele sunt exemple de colecții de date ale căror elemente sunt ordonate în funcție de felul în care sunt adăugate sau scoase. Odată ce un element a fost adăugat, el rămâne în aceeași poziție față de celelalte elemente, cele care au venit înaintea lui și cele care au venit după el. Colecții ca acestea sunt numite adesea **structuri de date liniare**.

Ne putem gândi la structurile liniare ca având două capete. Uneori aceste capete sunt numite *stânga* și *dreapta*, iar în unele cazuri *față* și *spate*. Le-ai putea numi și „vârf” și *bază*. Numele date capetelor nu au importanță. Ce deosebește o structură liniară de alta este felul în care elementele sunt adăugate și scoase, în special locul unde au loc aceste adăugări și scoateri. De exemplu, o structură ar putea permite adăugarea de elemente noi doar la un capăt. Unele structuri ar putea permite scoaterea elementelor de la oricare capăt.

Aceste variații dau naștere unora dintre cele mai utile structuri de date din informatică. Ele apar în mulți algoritmi și pot fi folosite pentru a rezolva o varietate de probleme importante.

## 3.3 Stive {#33-stacks}

O **stivă** (numită uneori și *push-down stack*) este o colecție ordonată de elemente în care adăugarea elementelor noi și scoaterea celor existente au loc întotdeauna la același capăt. Acest capăt este numit de obicei *vârf*. Capătul opus vârfului este cunoscut drept *bază*.

Baza stivei este importantă, pentru că elementele din stivă aflate mai aproape de bază sunt cele care stau în stivă de cel mai mult timp. Elementul adăugat cel mai recent este cel care va fi scos primul. Acest principiu de ordonare este numit uneori **LIFO**, sau **last in, first out** (ultimul intrat, primul ieșit). El dă o ordine bazată pe cât timp a stat elementul în colecție. Elementele mai noi sunt aproape de vârf, iar cele mai vechi sunt aproape de bază.

Multe exemple de stive apar în situații de zi cu zi. Aproape orice cantină are un teanc de tăvi sau farfurii din care o iei pe cea de deasupra, descoperind o tavă sau o farfurie nouă pentru următorul client din rând. Imaginează-ți un teanc de cărți pe un birou ([Figura 3.3.1](#bookstack2)). Singura carte a cărei copertă se vede este cea de deasupra. Ca să ajungem la celelalte din teanc, trebuie să le dăm la o parte pe cele care stau peste ele. [Figura 3.3.2](#primitive) arată o altă stivă, care conține câteva obiecte de date primitive din Python.

![Figura 1: Un teanc de cărți](pictures/basic-data-structures/bookstack2.png "Figura 3.3.1. Figura 1: Un teanc de cărți")

![Figura 2: O stivă de obiecte de date primitive din Python](pictures/basic-data-structures/primitive.png "Figura 3.3.2. Figura 2: O stivă de obiecte de date primitive din Python")

Una dintre cele mai utile proprietăți ale stivelor se vede când elementele sunt adăugate și apoi scoase. Presupune că pornești de la un birou gol. Acum pune cărțile una câte una, una peste alta. Construiești o stivă. Gândește-te ce se întâmplă când începi să iei cărțile de acolo. Ordinea în care sunt luate este exact inversa ordinii în care au fost puse. Stivele sunt fundamental importante, pentru că pot fi folosite ca să inversezi ordinea elementelor. Ordinea inserării este inversa ordinii scoaterii. [Figura 3.3.3](#simplereversal) arată stiva de obiecte de date Python așa cum a fost creată și apoi din nou pe măsură ce elementele sunt scoase. Observă ordinea obiectelor.

![Figura 3: Proprietatea de inversare a stivelor](pictures/basic-data-structures/simplereversal.png "Figura 3.3.3. Figura 3: Proprietatea de inversare a stivelor")

Având în vedere această proprietate de inversare, poate te gândești la exemple de stive care apar când folosești calculatorul. De exemplu, orice browser web are un buton Înapoi (Back). Pe măsură ce navighezi de la o pagină web la alta, paginile acelea sunt puse pe o stivă (de fapt, URL-urile sunt cele care ajung pe stivă). Pagina curentă pe care o vezi este în vârf, iar prima pagină pe care te-ai uitat este la bază. Dacă dai clic pe butonul Înapoi, începi să te miști în ordine inversă prin pagini.

## 3.4 Tipul abstract de date stivă {#34-the-stack-abstract-data-type}

Tipul abstract de date stivă este definit de următoarea structură și de următoarele operații. O stivă este structurată, cum am descris mai sus, ca o colecție ordonată de elemente în care elementele sunt adăugate și scoase la capătul numit *vârf*. Stivele sunt ordonate LIFO. Operațiile pe stivă sunt date mai jos.

- `Stack()` creează o stivă nouă, goală. Nu are nevoie de parametri și returnează o stivă goală.
- `push(item)` adaugă un element nou în vârful stivei. Are nevoie de element și nu returnează nimic.
- `pop()` scoate elementul din vârful stivei. Nu are nevoie de parametri și returnează elementul. Stiva este modificată.
- `peek()` returnează elementul din vârful stivei, dar nu îl scoate. Nu are nevoie de parametri. Stiva nu este modificată.
- `is_empty()` verifică dacă stiva este goală. Nu are nevoie de parametri și returnează o valoare booleană.
- `size()` returnează numărul de elemente din stivă. Nu are nevoie de parametri și returnează un număr întreg.

De exemplu, dacă `s` este o stivă care a fost creată și pornește goală, atunci [Tabelul 3.4.1](#34-the-stack-abstract-data-type) arată rezultatele unei secvențe de operații pe stivă. La Conținutul stivei, elementul din vârf este scris cel mai la dreapta.

**Tabelul 3.4.1.** Tabelul 1: Exemple de operații pe stivă

| **Operația pe stivă** | **Conținutul stivei** | **Valoarea returnată** |
| --- | --- | --- |
| `s.is_empty()` | `[]` | `True` |
| `s.push(4)` | `[4]` |  |
| `s.push('dog')` | `[4, 'dog']` |  |
| `s.peek()` | `[4, 'dog']` | `'dog'` |
| `s.push(True)` | `[4, 'dog', True]` |  |
| `s.size()` | `[4, 'dog', True]` | `3` |
| `s.is_empty()` | `[4, 'dog', True]` | `False` |
| `s.push(8.4)` | `[4, 'dog', True, 8.4]` |  |
| `s.pop()` | `[4, 'dog', True]` | `8.4` |
| `s.pop()` | `[4, 'dog']` | `True` |
| `s.size()` | `[4, 'dog']` | `2` |

## 3.5 Implementarea unei stive în Python {#35-implementing-a-stack-in-python}

Acum că am definit clar stiva ca tip abstract de date, ne vom îndrepta atenția spre folosirea limbajului Python pentru a implementa stiva. Amintește-ți că atunci când dăm unui tip abstract de date o implementare fizică, numim implementarea *structură de date*.

Cum am descris în Capitolul 1, în Python, ca în orice limbaj de programare orientat pe obiecte, implementarea preferată pentru un tip abstract de date precum stiva este crearea unei clase noi. Operațiile pe stivă sunt implementate ca metode. Mai mult, ca să implementăm o stivă, care este o colecție de elemente, are sens să folosim puterea și simplitatea colecțiilor primitive oferite de Python. Vom folosi o listă.

Amintește-ți că clasa listă din Python oferă un mecanism de colecție ordonată și un set de metode. De exemplu, dacă avem lista \[2, 5, 3, 6, 7, 4\], trebuie doar să decidem care capăt al listei va fi considerat vârful stivei și care va fi baza. Odată luată această decizie, operațiile pot fi implementate folosind metodele listei, precum `append` și `pop`.

Implementarea de stivă următoare ([Listing 3.5.1](#35-implementing-a-stack-in-python)) presupune că sfârșitul listei va ține elementul din vârful stivei. Pe măsură ce stiva crește (pe măsură ce au loc operații `push`), elementele noi vor fi adăugate la sfârșitul listei. Operațiile `pop` vor lucra pe același capăt.

```python title="Listing 3.5.1."
class Stack:
    """Stack implementation as a list"""

    def __init__(self):
        """Create new stack"""
        self._items = []

    def is_empty(self):
        """Check if the stack is empty"""
        return not bool(self._items)

    def push(self, item):
        """Add an item to the stack"""
        self._items.append(item)

    def pop(self):
        """Remove an item from the stack"""
        return self._items.pop()

    def peek(self):
        """Get the value of the top item in the stack"""
        return self._items[-1]

    def size(self):
        """Get the number of items in the stack"""
        return len(self._items)
```

Ține minte că atunci când dăm clic pe butonul `run` nu se întâmplă nimic în afară de definirea clasei. Trebuie să creăm un obiect `Stack` și apoi să îl folosim. [Listing 3.5.1](#35-implementing-a-stack-in-python) arată clasa `Stack` în acțiune, pe măsură ce facem secvența de operații din [Secțiunea 3.4](#34-the-stack-abstract-data-type). Observă că definiția clasei `Stack` este importată din modulul `pythonds3`, care este inclus în materialele acestei cărți sau poate fi descărcat din [Python Package Index](https://pypi.org/).

### Exerciții {#exercises}

Modulul `pythonds3` conține implementări ale tuturor structurilor de date discutate în această carte. Este structurat după secțiuni: basic, trees și graphs. Modulul poate fi descărcat de pe [GitHub](https://github.com/psads/pythonds3) sau instalat din linia de comandă astfel:

`python3 -m pip install -U pythonds3`

```python
from pythonds3.basic import Stack

s = Stack()

print(s.is_empty())
s.push(4)
s.push("dog")
print(s.peek())
s.push(True)
print(s.size())
print(s.is_empty())
s.push(8.4)
print(s.pop())
print(s.pop())
print(s.size())
```

Este important de observat că am fi putut alege să implementăm stiva folosind o listă în care vârful este la început în loc de sfârșit. În acest caz, metodele `pop` și `append` de dinainte nu ar mai funcționa și ar trebui să indexăm explicit poziția 0 (primul element din listă) folosind `pop` și `insert`. Implementarea este arătată în [Listing 3.5.2](#35-implementing-a-stack-in-python).

```python title="Listing 3.5.2."
class Stack:
    def __init__(self):
        self.items = []

    def is_empty(self):
        return self.items == []

    def push(self, item):
        self.items.insert(0, item)

    def pop(self):
        return self.items.pop(0)

    def peek(self):
        return self.items[0]

    def size(self):
        return len(self.items)

s = Stack()
s.push("hello")
s.push("true")
print(s.pop())
```

Această posibilitate de a schimba implementarea fizică a unui tip abstract de date păstrându-i caracteristicile logice este un exemplu de abstractizare la lucru. Totuși, chiar dacă stiva va funcționa în ambele feluri, dacă ne uităm la performanța celor două implementări, există cu siguranță o diferență. Amintește-ți că operațiile `append()` și `pop()` erau amândouă $O(1)$. Asta înseamnă că prima implementare va face `push` și `pop` în timp constant, oricâte elemente ar fi pe stivă. Performanța celei de-a doua implementări are de suferit, pentru că operațiile `insert(0)` și `pop(0)` vor necesita amândouă $O(n)$ pentru o stivă de dimensiune `n`. Clar, chiar dacă implementările sunt echivalente logic, ele ar avea timpi foarte diferiți la un test de benchmark.

### Verifică-te {#self-check}

**1.** Q-4: Dată fiind următoarea secvență de operații pe stivă, care este elementul din vârful stivei după ce secvența se încheie?

```python
m = Stack()
m.push("x")
m.push("y")
m.pop()
m.push("z")
m.peek()
```

- A. "x"
- B. "y"
- C. "z"
- D. Stiva este goală

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Ține minte că o stivă se construiește de jos în sus.
> - B. Ține minte că o stivă se construiește de jos în sus.
> - C. Bravo.
> - D. Ține minte că o stivă se construiește de jos în sus.

**2.** Q-5: Dată fiind următoarea secvență de operații pe stivă, care este elementul din vârful stivei după ce secvența se încheie?

```python
m = Stack()
m.push("x")
m.push("y")
m.push("z")
while not m.is_empty():
   m.pop()
   m.pop()
```

- A. "x"
- B. stiva este goală
- C. va apărea o eroare
- D. "z"

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Poate vrei să te uiți în documentația pentru isEmpty
> - B. Sunt un număr impar de lucruri pe stivă, dar la fiecare trecere prin buclă sunt scoase 2 lucruri.
> - C. Bravo.
> - D. Poate vrei să te uiți în documentația pentru isEmpty

Scrie o funcție rev\_string(my\_str) care folosește o stivă pentru a inversa caracterele dintr-un string.

```python
from test import testEqual
from pythonds3.basic import Stack

def rev_string(my_str):
    # your code here

testEqual(rev_string("apple"), "elppa")
testEqual(rev_string("x"), "x")
testEqual(rev_string("1234567890"), "0987654321")
```

[Video pe YouTube](https://www.youtube.com/watch?v=fZtLSM7k_54)

## 3.6 Paranteze echilibrate simple {#36-simple-balanced-parentheses}

Ne îndreptăm acum atenția spre folosirea stivelor pentru a rezolva probleme reale de informatică. Fără îndoială ai scris expresii aritmetice precum

$(5 + 6) * (7 + 8) / (4 + 3)$

în care parantezele sunt folosite ca să stabilească ordinea în care se fac operațiile. Poate ai și ceva experiență de programare într-un limbaj precum Lisp, cu construcții ca

```text
(defun square(n)
     (* n n))
```

Aceasta definește o funcție numită `square` care va returna pătratul argumentului ei, `n`. Lisp este faimos pentru că folosește foarte, foarte multe paranteze.

În ambele exemple, parantezele trebuie să apară într-un mod echilibrat. **Paranteze echilibrate** înseamnă că fiecare simbol de deschidere are un simbol de închidere corespunzător și că perechile de paranteze sunt imbricate corect. Uită-te la următoarele string-uri de paranteze echilibrate corect:

```text
(()()()())

(((())))

(()((())()))
```

Compară-le cu următoarele, care nu sunt echilibrate:

```text
((((((())

()))

(()()(()
```

Capacitatea de a deosebi parantezele echilibrate corect de cele neechilibrate este o parte importantă a recunoașterii multor structuri din limbajele de programare.

Provocarea este, așadar, să scriem un algoritm care citește un string de paranteze de la stânga la dreapta și decide dacă simbolurile sunt echilibrate. Ca să rezolvăm această problemă, trebuie să facem o observație importantă. Pe măsură ce procesezi simbolurile de la stânga la dreapta, cea mai recentă paranteză deschisă trebuie să se potrivească cu următorul simbol de închidere (vezi [Figura 3.6.1](#simpleparcheck)). De asemenea, primul simbol de deschidere procesat s-ar putea să trebuiască să aștepte până la ultimul simbol pentru perechea lui. Simbolurile de închidere se potrivesc cu cele de deschidere în ordinea inversă apariției lor; ele se potrivesc din interior spre exterior. Acesta e un indiciu că stivele pot fi folosite pentru a rezolva problema.

![Figura 4: Potrivirea parantezelor](pictures/basic-data-structures/simpleparcheck.png "Figura 3.6.1. Figura 4: Potrivirea parantezelor")

Odată ce ești de acord că o stivă este structura de date potrivită pentru a ține parantezele, enunțul algoritmului e simplu. Pornind de la o stivă goală, procesează string-urile de paranteze de la stânga la dreapta. Dacă un simbol este o paranteză deschisă, pune-l pe stivă, ca semn că mai târziu trebuie să apară un simbol de închidere corespunzător. Dacă, pe de altă parte, un simbol este o paranteză închisă, scoate un element de pe stivă. Cât timp se poate scoate de pe stivă câte un element pentru fiecare simbol de închidere, parantezele rămân echilibrate. Dacă la un moment dat nu există pe stivă niciun simbol de deschidere care să se potrivească cu un simbol de închidere, string-ul nu este echilibrat corect. La sfârșitul string-ului, când toate simbolurile au fost procesate, stiva ar trebui să fie goală. Codul Python care implementează acest algoritm este arătat în [Listing 3.6.2](#36-simple-balanced-parentheses).

```python title="Listing 3.6.2."
from pythonds3.basic import Stack


def par_checker(symbol_string):
    s = Stack()
    for symbol in symbol_string:
        if symbol == "(":
            s.push(symbol)
        else:
            if s.is_empty():
                return False
            else:
                s.pop()

    return s.is_empty()


print(par_checker("((()))"))  # expected True
print(par_checker("((()()))"))  # expected True
print(par_checker("(()"))  # expected False
print(par_checker(")("))  # expected False
```

Această funcție, `par_checker`, presupune că există o clasă `Stack` și returnează un rezultat boolean care spune dacă string-ul de paranteze este echilibrat. Dacă simbolul curent este `(`, atunci este pus pe stivă (liniile 7–8). Observă și că la linia 13 `pop` doar scoate un simbol de pe stivă. Valoarea returnată nu este folosită, pentru că știm că trebuie să fie un simbol de deschidere văzut mai devreme. Dacă stiva devine goală înainte să ajungem la sfârșitul lui `symbol_string`, atunci sunt prea multe paranteze închise și string-ul nu este echilibrat, așa că returnăm imediat `False` (linia 11). La sfârșit (linia 15), string-ul reprezintă o secvență de paranteze echilibrată corect, dacă stiva a fost golită complet.

## 3.7 Simboluri echilibrate (cazul general) {#37-balanced-symbols-a-general-case}

Problema parantezelor echilibrate arătată mai sus este un caz particular al unei situații mai generale care apare în multe limbaje de programare. Problema generală a echilibrării și imbricării diferitelor feluri de simboluri de deschidere și de închidere apare des. De exemplu, în Python parantezele drepte, `[` și `]`, sunt folosite pentru liste; acoladele, `{` și `}`, sunt folosite pentru mulțimi și dicționare; iar parantezele rotunde, `(` și `)`, sunt folosite pentru tupluri și expresii aritmetice. Simbolurile se pot amesteca, atâta timp cât fiecare își păstrează propria relație de deschidere și închidere. String-uri de simboluri precum

```text
{ { ( [ ] [ ] ) } ( ) }

[ [ { { ( ( ) ) } } ] ]

[ ] [ ] [ ] ( ) { }
```

sunt echilibrate corect, în sensul că nu numai că fiecare simbol de deschidere are un simbol de închidere corespunzător, dar și tipurile simbolurilor se potrivesc.

Compară-le cu următoarele string-uri, care nu sunt echilibrate:

```text
( [ ) ]

( ( ( ) ] ) )

[ { ( ) ]
```

Verificatorul simplu de paranteze din secțiunea anterioară poate fi extins ușor ca să trateze aceste tipuri noi de simboluri. Amintește-ți că fiecare simbol de deschidere este pur și simplu pus pe stivă, ca să aștepte simbolul de închidere potrivit care va apărea mai târziu în secvență. Când apare un simbol de închidere, singura diferență este că trebuie să verificăm că se potrivește corect cu tipul simbolului de deschidere din vârful stivei. Dacă cele două simboluri nu se potrivesc, string-ul nu este echilibrat. Încă o dată, dacă tot string-ul este procesat și pe stivă nu rămâne nimic, string-ul este echilibrat corect.

Programul Python care implementează asta este arătat în [Listing 3.7.1](#37-balanced-symbols-a-general-case). Singura schimbare apare la linia 13, unde apelăm o funcție ajutătoare, `matches`, care ne ajută la potrivirea simbolurilor. Fiecare simbol scos de pe stivă trebuie verificat ca să vedem dacă se potrivește cu simbolul de închidere curent. Dacă apare o nepotrivire, verificatorul de echilibru returnează imediat `False`.

```python title="Listing 3.7.1."
from pythonds3.basic import Stack


def balance_checker(symbol_string):
    s = Stack()
    for symbol in symbol_string:
        if symbol in "([{":
            s.push(symbol)
        else:
            if s.is_empty():
                return False
            else:
                if not matches(s.pop(), symbol):
                    return False

    return s.is_empty()

def matches(sym_left, sym_right):
    all_lefts = "([{"
    all_rights = ")]}"
    return all_lefts.index(sym_left) == all_rights.index(sym_right)


print(balance_checker('{({([][])}())}'))
print(balance_checker('[{()]'))
```

Aceste două exemple arată că stivele sunt structuri de date foarte importante pentru procesarea construcțiilor de limbaj în informatică. Aproape orice notație la care te poți gândi are un fel de simboluri imbricate care trebuie potrivite într-o ordine echilibrată. Există și alte utilizări importante ale stivelor în informatică. Vom continua să le explorăm în secțiunile următoare.

## 3.8 Conversia numerelor zecimale în numere binare {#38-converting-decimal-numbers-to-binary-numbers}

În studiul informaticii ai întâlnit probabil, într-un fel sau altul, ideea de număr binar. Reprezentarea binară este importantă în informatică, pentru că toate valorile stocate într-un calculator există ca un șir de cifre binare, un șir de 0 și 1. Fără posibilitatea de a converti înainte și înapoi între reprezentările obișnuite și numerele binare, ar trebui să interacționăm cu calculatoarele în moduri foarte incomode.

Valorile întregi sunt date foarte des întâlnite. Sunt folosite tot timpul în programe și în calcule. Învățăm despre ele la ora de matematică și, desigur, le reprezentăm folosind sistemul de numerație zecimal, adică baza 10. Numărul zecimal $233_{10}$ și echivalentul lui binar $11101001_{2}$ sunt interpretate, respectiv, ca

$2\times10^{2} + 3\times10^{1} + 3\times10^{0}$

și

$1\times2^{7} + 1\times2^{6} + 1\times2^{5} + 0\times2^{4} + 1\times2^{3} + 0\times2^{2} + 0\times2^{1} + 1\times2^{0}$

Dar cum putem converti ușor valori întregi în numere binare? Răspunsul este un algoritm numit „Împarte la 2” (Divide by 2), care folosește o stivă pentru a ține evidența cifrelor rezultatului binar.

Algoritmul „Împarte la 2” presupune că pornim de la un număr întreg mai mare decât 0. O iterație simplă împarte apoi încontinuu numărul zecimal la 2 și ține evidența restului. Prima împărțire la 2 ne spune dacă valoarea este pară sau impară. O valoare pară va avea restul 0 și va avea cifra 0 pe poziția unităților. O valoare impară va avea restul 1 și va avea cifra 1 pe poziția unităților. Ne gândim la construirea numărului binar ca la o secvență de cifre; primul rest pe care îl calculăm va fi de fapt ultima cifră din secvență. Cum se vede în [Figura 3.8.1](#dectobin), întâlnim din nou proprietatea de inversare, care ne semnalează că o stivă este probabil structura de date potrivită pentru rezolvarea problemei.

![Figura 5: Conversia din zecimal în binar](pictures/basic-data-structures/dectobin.png "Figura 3.8.1. Figura 5: Conversia din zecimal în binar")

Codul Python din [Listing 3.8.2](#38-converting-decimal-numbers-to-binary-numbers) implementează algoritmul „Împarte la 2”. Funcția `divide_by_2` primește ca argument un număr zecimal și îl împarte în mod repetat la 2. Linia 8 folosește operatorul modulo predefinit, `%`, pentru a extrage restul, iar linia 9 îl pune apoi pe stivă. După ce procesul de împărțire ajunge la 0, în liniile 12-14 se construiește un string binar. Linia 12 creează un string gol. Cifrele binare sunt scoase de pe stivă una câte una și adăugate la capătul din dreapta al string-ului. Apoi string-ul binar este returnat.

```python title="Listing 3.8.2."
from pythonds3.basic import Stack


def divide_by_2(decimal_num):
    rem_stack = Stack()

    while decimal_num > 0:
        rem = decimal_num % 2
        rem_stack.push(rem)
        decimal_num = decimal_num // 2

    bin_string = ""
    while not rem_stack.is_empty():
        bin_string = bin_string + str(rem_stack.pop())

    return bin_string

print(divide_by_2(42))
print(divide_by_2(31))
```

Algoritmul de conversie în binar poate fi extins ușor ca să facă conversia în orice bază. În informatică este obișnuit să se folosească mai multe codificări diferite. Cele mai comune dintre ele sunt binarul, octalul (baza 8) și hexazecimalul (baza 16).

Numărul zecimal $233$ și echivalentele lui în octal și hexazecimal, $351_{8}$ și $E9_{16}$, sunt interpretate ca

$3\times8^{2} + 5\times8^{1} + 1\times8^{0}$

și

$14\times16^{1} + 9\times16^{0}$

Funcția `divide_by_2` poate fi modificată ca să primească nu doar o valoare zecimală, ci și o bază pentru conversia dorită. Ideea „Împarte la 2” este pur și simplu înlocuită cu una mai generală, „Împarte la bază”. O funcție nouă, numită `base_converter`, arătată în [Listing 3.8.3](#38-converting-decimal-numbers-to-binary-numbers), primește ca parametri un număr zecimal și orice bază între 2 și 16. Resturile sunt în continuare puse pe stivă până când valoarea convertită devine 0. Se poate folosi aceeași tehnică de construire a string-ului de la stânga la dreapta, cu o mică schimbare. Numerele în bazele de la 2 la 10 au nevoie de cel mult 10 cifre, deci caracterele obișnuite pentru cifre, de la 0 la 9, merg foarte bine. Problema apare când trecem de baza 10. Nu mai putem folosi pur și simplu resturile, pentru că ele însele sunt reprezentate ca numere zecimale de două cifre. În schimb, trebuie să creăm un set de cifre care să poată reprezenta resturile mai mari decât 9.

```python title="Listing 3.8.3."
from pythonds3.basic import Stack


def base_converter(decimal_num, base):
    digits = "0123456789ABCDEF"
    rem_stack = Stack()

    while decimal_num > 0:
        rem = decimal_num % base
        rem_stack.push(rem)
        decimal_num = decimal_num // base

    new_string = ""
    while not rem_stack.is_empty():
        new_string = new_string + digits[rem_stack.pop()]

    return new_string

print(base_converter(25, 2))
print(base_converter(25, 16))
```

O soluție la această problemă este să extindem setul de cifre ca să includă câteva litere ale alfabetului. De exemplu, hexazecimalul folosește cele zece cifre zecimale împreună cu primele șase litere ale alfabetului pentru cele 16 cifre. Ca să implementăm asta, creăm un string de cifre (linia 5 din [Listing 3.8.3](#38-converting-decimal-numbers-to-binary-numbers)) care stochează cifrele pe pozițiile lor corespunzătoare. 0 este pe poziția 0, 1 este pe poziția 1, A este pe poziția 10, B este pe poziția 11 și așa mai departe. Când un rest este scos de pe stivă, el poate fi folosit ca index în string-ul de cifre, iar cifra rezultată corectă poate fi adăugată la răspuns. De exemplu, dacă de pe stivă este scos restul 13, la string-ul rezultat se adaugă cifra D.

### Verifică-te {#self-check-1}

**1.** Q-3: Care este valoarea lui 25 exprimată ca număr în octal? \_\_\_\_\_

> [!NOTE] Răspuns
> `31`: Corect.
>
> Orice alt răspuns: Greșit.

**2.** Q-4: Care este valoarea lui 256 exprimată ca număr în hexazecimal? \_\_\_\_\_

> [!NOTE] Răspuns
> `100`: Corect.
>
> Orice alt răspuns: Greșit.

**3.** Q-5: Care este valoarea lui 26 exprimată în baza 26? \_\_\_\_\_

> [!NOTE] Răspuns
> `10`: Corect.
>
> Orice alt răspuns: Greșit.

[Video pe YouTube](https://www.youtube.com/watch?v=Q6B8k8INeq8)

## 3.9 Expresii infixate, prefixate și postfixate {#39-infix-prefix-and-postfix-expressions}

Când scrii o expresie aritmetică precum B · C, forma expresiei îți dă informații ca s-o poți interpreta corect. În acest caz știm că variabila B este înmulțită cu variabila C, pentru că operatorul de înmulțire · apare între ele în expresie. Acest tip de notație este numit **infixat**, pentru că operatorul este *între* cei doi operanzi asupra cărora lucrează.

Uită-te la un alt exemplu infixat, A + B · C. Operatorii + și · apar tot între operanzi, dar există o problemă. Asupra căror operanzi lucrează? Lucrează + asupra lui A și B, sau · îi ia pe B și C? Expresia pare ambiguă.

De fapt, citești și scrii acest tip de expresii de mult timp și nu îți fac nicio problemă. Motivul este că știi ceva despre operatorii + și ·. Fiecare operator are un nivel de **precedență**. Operatorii cu precedență mai mare sunt aplicați înaintea operatorilor cu precedență mai mică. Singurul lucru care poate schimba această ordine este prezența parantezelor. Ordinea de precedență a operatorilor aritmetici pune înmulțirea și împărțirea deasupra adunării și scăderii. Dacă apar doi operatori cu aceeași precedență, atunci se folosește o ordine de la stânga la dreapta, adică asociativitatea.

Hai să interpretăm expresia problematică A + B · C folosind precedența operatorilor. Mai întâi se înmulțesc B și C, apoi A se adună la acel rezultat. (A + B) · C ar forța adunarea lui A și B să se facă înaintea înmulțirii. În expresia A + B + C, după precedență (prin asociativitate), + cel mai din stânga s-ar face primul.

Chiar dacă toate acestea ți se pot părea evidente, ține minte că un calculator trebuie să știe exact ce operații să facă și în ce ordine. Un mod de a scrie o expresie care garantează că nu va exista nicio confuzie legată de ordinea operațiilor este să creezi ceea ce se numește o expresie **complet parantezată**. Acest tip de expresie folosește câte o pereche de paranteze pentru fiecare operator. Parantezele dictează ordinea operațiilor; nu există ambiguitate. Nici nu mai e nevoie să ții minte vreo regulă de precedență.

Expresia A + B · C + D poate fi rescrisă ca ((A + (B · C)) + D) ca să arate că înmulțirea are loc prima, urmată de adunarea cea mai din stânga. A + B + C + D poate fi scrisă ca (((A + B) + C) + D), pentru că adunările se asociază de la stânga la dreapta.

Există alte două formate de expresii foarte importante, care s-ar putea să nu ți se pară evidente la început. Uită-te la expresia infixată A + B. Ce s-ar întâmpla dacă am muta operatorul înaintea celor doi operanzi? Expresia rezultată ar fi + A B. La fel, am putea muta operatorul la sfârșit, ceea ce ar da A B +. Arată cam ciudat.

Aceste schimbări ale poziției operatorului față de operanzi creează două formate noi de expresii, **prefixat** și **postfixat**. Notația prefixată cere ca toți operatorii să stea înaintea celor doi operanzi asupra cărora lucrează. Notația postfixată, pe de altă parte, cere ca operatorii ei să vină după operanzii corespunzători. Încă câteva exemple ar trebui să lămurească puțin lucrurile (vezi [Tabelul 3.9.1](#39-infix-prefix-and-postfix-expressions)).

A + B · C s-ar scrie + A · B C în forma prefixată. Operatorul de înmulțire vine imediat înaintea operanzilor B și C, arătând că · are precedență față de +. Operatorul de adunare apare apoi înaintea lui A și a rezultatului înmulțirii.

În forma postfixată, expresia ar fi A B C · +. Din nou, ordinea operațiilor este păstrată, pentru că · apare imediat după B și C, arătând că · are precedență, iar + vine după. Chiar dacă operatorii s-au mutat și acum apar fie înaintea, fie după operanzii lor, ordinea operanzilor unul față de altul a rămas exact aceeași.

**Tabelul 3.9.1.** Tabelul 2: Exemple de expresii infixate, prefixate și postfixate

| **Expresie infixată** | **Expresie prefixată** | **Expresie postfixată** |
| --- | --- | --- |
| A + B | \+ A B | A B + |
| A + B · C | \+ A · B C | A B C · + |

Acum uită-te la expresia infixată (A + B) · C. Amintește-ți că în acest caz notația infixată are nevoie de paranteze ca să forțeze adunarea înaintea înmulțirii. Totuși, când A + B a fost scrisă în forma prefixată, operatorul de adunare a fost pur și simplu mutat înaintea operanzilor, + A B. Rezultatul acestei operații devine primul operand al înmulțirii. Operatorul de înmulțire este mutat în fața întregii expresii, ceea ce ne dă · + A B C. La fel, în forma postfixată, A B + forțează adunarea să aibă loc prima. Înmulțirea se poate face apoi între acest rezultat și operandul rămas, C. Expresia postfixată corectă este atunci A B + C ·.

Uită-te din nou la aceste trei expresii (vezi [Tabelul 3.9.2](#39-infix-prefix-and-postfix-expressions)). S-a întâmplat ceva foarte important. Unde au dispărut parantezele? De ce nu avem nevoie de ele în formele prefixată și postfixată? Răspunsul este că operatorii nu mai sunt ambigui în privința operanzilor asupra cărora lucrează. Doar notația infixată are nevoie de simboluri suplimentare. Ordinea operațiilor în expresiile prefixate și postfixate este determinată complet de poziția operatorului și de nimic altceva. Din multe puncte de vedere, asta face din notația infixată cea mai puțin dorită notație.

**Tabelul 3.9.2.** Tabelul 3: Comparație între expresii infixate, prefixate și postfixate

| **Expresie infixată** | **Expresie prefixată** | **Expresie postfixată** |
| --- | --- | --- |
| (A + B) · C | · + A B C | A B + C · |

[Tabelul 3.9.3](#39-infix-prefix-and-postfix-expressions) arată câteva exemple suplimentare de expresii infixate și expresiile prefixate și postfixate echivalente. Asigură-te că înțelegi de ce sunt echivalente din punctul de vedere al ordinii în care se fac operațiile.

**Tabelul 3.9.3.** Tabelul 4: Exemple suplimentare de expresii infixate, prefixate și postfixate

| **Expresie infixată** | **Expresie prefixată** | **Expresie postfixată** |
| --- | --- | --- |
| A + B · C + D | \+ + A · B C D | A B C · + D + |
| (A + B) · (C + D) | · + A B + C D | A B + C D + · |
| A · B + C · D | \+ · A B · C D | A B · C D · + |
| A + B + C + D | \+ + + A B C D | A B + C + D + |

### 3.9.1 Conversia expresiilor infixate în forma prefixată și postfixată {#391-conversion-of-infix-expressions-to-prefix-and-postfix}

Până acum am folosit metode ad hoc pentru a converti între expresiile infixate și notațiile prefixată și postfixată echivalente. Cum probabil te aștepți, există moduri algoritmice de a face conversia, care permit ca orice expresie, oricât de complexă, să fie transformată corect.

Prima tehnică pe care o vom analiza folosește noțiunea de expresie complet parantezată, discutată mai devreme. Amintește-ți că A + B · C poate fi scrisă ca (A + (B · C)) ca să arate explicit că înmulțirea are precedență față de adunare. Privind mai atent, totuși, poți vedea că fiecare pereche de paranteze marchează și începutul și sfârșitul unei perechi de operanzi, cu operatorul corespunzător la mijloc.

Uită-te la paranteza dreaptă din subexpresia (B · C) de mai sus. Dacă am muta simbolul înmulțirii pe acea poziție și am șterge paranteza stângă pereche, obținând B C ·, am fi convertit de fapt subexpresia în notație postfixată. Dacă și operatorul de adunare ar fi mutat pe poziția parantezei drepte corespunzătoare și paranteza stângă pereche ar fi ștearsă, ar rezulta expresia postfixată completă (vezi [Figura 3.9.4](#moveright)).

![Figura 6: Mutarea operatorilor la dreapta pentru notația postfixată](pictures/basic-data-structures/moveright.png "Figura 3.9.4. Figura 6: Mutarea operatorilor la dreapta pentru notația postfixată")

Dacă facem același lucru, dar în loc să mutăm simbolul pe poziția parantezei drepte îl mutăm la stânga, obținem notația prefixată (vezi [Figura 3.9.5](#moveleft)). Poziția perechii de paranteze este de fapt un indiciu pentru poziția finală a operatorului dintre ele.

![Figura 7: Mutarea operatorilor la stânga pentru notația prefixată](pictures/basic-data-structures/moveleft.png "Figura 3.9.5. Figura 7: Mutarea operatorilor la stânga pentru notația prefixată")

Așadar, ca să convertești o expresie, oricât de complexă, în notația prefixată sau postfixată, parantezează complet expresia folosind ordinea operațiilor. Apoi mută operatorul dintre paranteze pe poziția parantezei stângi sau a celei drepte, după cum vrei notația prefixată sau postfixată.

Iată o expresie mai complexă: (A + B) · C - (D - E) · (F + G). [Figura 3.9.6](#complexmove) arată conversia în notațiile prefixată și postfixată.

![Figura 8: Conversia unei expresii complexe în notațiile prefixată și postfixată](pictures/basic-data-structures/complexmove.png "Figura 3.9.6. Figura 8: Conversia unei expresii complexe în notațiile prefixată și postfixată")

### 3.9.2 Conversia generală din infixat în postfixat {#392-general-infix-to-postfix-conversion}

Trebuie să dezvoltăm un algoritm care să convertească orice expresie infixată într-o expresie postfixată. Pentru asta ne vom uita mai atent la procesul de conversie.

Uită-te încă o dată la expresia A + B · C. Cum am arătat mai sus, A B C · + este echivalentul postfixat. Am observat deja că operanzii A, B și C își păstrează pozițiile relative. Doar operatorii își schimbă poziția. Hai să ne uităm din nou la operatorii din expresia infixată. Primul operator care apare de la stânga la dreapta este +. Totuși, în expresia postfixată, + este la sfârșit, pentru că următorul operator, ·, are precedență față de adunare. Ordinea operatorilor din expresia inițială este inversată în expresia postfixată rezultată.

Pe măsură ce procesăm expresia, operatorii trebuie păstrați undeva, pentru că operanzii lor din dreapta nu au fost văzuți încă. De asemenea, ordinea acestor operatori păstrați s-ar putea să trebuiască inversată din cauza precedenței lor. Acesta e cazul adunării și înmulțirii din acest exemplu. Pentru că operatorul de adunare vine înaintea operatorului de înmulțire și are precedență mai mică, trebuie să apară după ce operatorul de înmulțire a fost folosit. Din cauza acestei inversări a ordinii, are sens să ne gândim la folosirea unei stive pentru a ține operatorii până când este nevoie de ei.

Dar (A + B) · C? Amintește-ți că A B + C · este echivalentul postfixat. Din nou, procesând această expresie infixată de la stânga la dreapta, vedem mai întâi +. În acest caz, când vedem ·, + a fost deja pus în expresia rezultat, pentru că are precedență față de · datorită parantezelor. Acum putem începe să vedem cum va funcționa algoritmul de conversie. Când vedem o paranteză stângă, o vom păstra ca să arătăm că va urma un alt operator cu precedență mare. Acel operator va trebui să aștepte până apare paranteza dreaptă corespunzătoare, care îi arată poziția (amintește-ți tehnica parantezării complete). Când apare acea paranteză dreaptă, operatorul poate fi scos de pe stivă.

Pe măsură ce parcurgem expresia infixată de la stânga la dreapta, vom folosi o stivă pentru a ține operatorii. Asta ne va da inversarea pe care am observat-o în primul exemplu. Vârful stivei va fi întotdeauna operatorul păstrat cel mai recent. De fiecare dată când citim un operator nou, va trebui să vedem cum se compară precedența lui cu cea a operatorilor aflați deja pe stivă, dacă există.

Presupune că expresia infixată este un string de token-uri despărțite prin spații. Token-urile operator sunt ·, /, + și -, împreună cu parantezele stângă și dreaptă, ( și ). Token-urile operand sunt identificatorii de un singur caracter A, B, C și așa mai departe. Pașii următori vor produce un string de token-uri în ordine postfixată.

1. Creează o stivă goală numită `op_stack` pentru a ține operatorii. Creează o listă goală pentru rezultat.
2. Convertește string-ul infixat de intrare într-o listă folosind metoda de string `split`.
3. Parcurge lista de token-uri de la stânga la dreapta.

   - Dacă token-ul este un operand, adaugă-l la sfârșitul listei rezultat.
   - Dacă token-ul este o paranteză stângă, pune-o pe `op_stack`.
   - Dacă token-ul este o paranteză dreaptă, scoate de pe `op_stack` până când este scoasă paranteza stângă corespunzătoare. Adaugă fiecare operator la sfârșitul listei rezultat.
   - Dacă token-ul este un operator, ·, /, + sau -, pune-l pe `op_stack`. Totuși, mai întâi scoate toți operatorii aflați deja pe `op_stack` care au precedență mai mare sau egală și adaugă-i la lista rezultat.
4. Când expresia de intrare a fost procesată complet, verifică `op_stack`. Toți operatorii rămași pe stivă pot fi scoși și adăugați la sfârșitul listei rezultat.

[Figura 3.9.7](#intopost) arată algoritmul de conversie lucrând pe expresia A · B + C · D. Observă că primul operator · este scos când este văzut operatorul +. De asemenea, + rămâne pe stivă când apare al doilea ·, pentru că înmulțirea are precedență față de adunare. La sfârșitul expresiei infixate, de pe stivă se scoate de două ori, ceea ce îi scoate pe ambii operatori și îl pune pe + ca ultim operator în expresia postfixată.

![Figura 9: Conversia lui A · B + C · D în notație postfixată](pictures/basic-data-structures/intopost.png "Figura 3.9.7. Figura 9: Conversia lui A · B + C · D în notație postfixată")

Ca să scriem algoritmul în Python, vom folosi un dicționar numit `prec` care ține valorile de precedență ale operatorilor, cum se vede în [Listing 3.9.8](#392-general-infix-to-postfix-conversion). Acest dicționar va asocia fiecărui operator un număr întreg care poate fi comparat cu nivelurile de precedență ale celorlalți operatori (am folosit arbitrar numerele întregi 3, 2 și 1). Paranteza stângă va primi cea mai mică valoare posibilă. Astfel, orice operator comparat cu ea va avea precedență mai mare și va fi pus deasupra ei. Linia 15 definește operanzii ca fiind orice literă mare sau cifră.

```python title="Listing 3.9.8."
from pythonds3.basic import Stack

def infix_to_postfix(infix_expr):
    prec = {}
    prec["*"] = 3
    prec["/"] = 3
    prec["+"] = 2
    prec["-"] = 2
    prec["("] = 1
    op_stack = Stack()
    postfix_list = []
    token_list = infix_expr.split()

    for token in token_list:
        if token in "ABCDEFGHIJKLMNOPQRSTUVWXYZ" or token in "0123456789":
            postfix_list.append(token)
        elif token == "(":
            op_stack.push(token)
        elif token == ")":
            top_token = op_stack.pop()
            while top_token != "(":
                postfix_list.append(top_token)
                top_token = op_stack.pop()
        else:
            while (not op_stack.is_empty()) and (prec[op_stack.peek()] >= prec[token]):
                postfix_list.append(op_stack.pop())
            op_stack.push(token)

    while not op_stack.is_empty():
        postfix_list.append(op_stack.pop())

    return " ".join(postfix_list)

print(infix_to_postfix("A * B + C * D"))
print(infix_to_postfix("( A + B ) * C - ( D - E ) * ( F + G )"))
```

Mai jos sunt încă câteva exemple de execuție în interpretorul Python.

```text
>>> infix_to_postfix("( A + B ) * ( C + D )")
'A B + C D + *'
>>> infix_to_postfix("( A + B ) * C")
'A B + C *'
>>> infix_to_postfix("A + B * C")
'A B C * +'
>>>
```

### 3.9.3 Evaluarea expresiilor postfixate {#393-postfix-evaluation}

Ca ultim exemplu cu stive, ne vom uita la evaluarea unei expresii care este deja în notație postfixată. În acest caz, o stivă este din nou structura de date preferată. Totuși, pe măsură ce parcurgi expresia postfixată, operanzii sunt cei care trebuie să aștepte, nu operatorii, ca în algoritmul de conversie de mai sus. Un alt mod de a te gândi la soluție este că, de fiecare dată când la intrare apare un operator, în evaluare vor fi folosiți cei mai recenți doi operanzi.

Ca să vezi asta mai în detaliu, uită-te la expresia postfixată 4 5 6 · +. Pe măsură ce parcurgi expresia de la stânga la dreapta, întâlnești mai întâi operanzii 4 și 5. În acest punct încă nu știi sigur ce să faci cu ei până nu vezi simbolul următor. Dacă îi pui pe fiecare pe stivă, te asiguri că sunt la îndemână dacă urmează un operator.

În acest caz, simbolul următor este un alt operand. Așa că, la fel ca înainte, pune-l pe stivă și verifică simbolul următor. Acum vedem un operator, ·. Asta înseamnă că cei mai recenți doi operanzi trebuie folosiți într-o operație de înmulțire. Scoțând de două ori de pe stivă, putem obține operanzii potriviți și apoi putem face înmulțirea (în acest caz obținând rezultatul 30).

Putem trata acum acest rezultat punându-l înapoi pe stivă, ca să poată fi folosit ca operand pentru operatorii de mai târziu din expresie. Când ultimul operator este procesat, pe stivă va rămâne o singură valoare. Scoate-o și returneaz-o ca rezultat al expresiei. [Figura 3.9.9](#evalpostfix1) arată conținutul stivei pe măsură ce este procesată întreaga expresie din acest exemplu.

![Figura 10: Conținutul stivei în timpul evaluării](pictures/basic-data-structures/evalpostfix1.png "Figura 3.9.9. Figura 10: Conținutul stivei în timpul evaluării")

[Figura 3.9.10](#evalpostfix2) arată un exemplu ceva mai complex, 7 8 + 3 2 + /. În acest exemplu sunt două lucruri de observat. În primul rând, dimensiunea stivei crește, scade și apoi crește din nou pe măsură ce subexpresiile sunt evaluate. În al doilea rând, operația de împărțire trebuie tratată cu grijă. Amintește-ți că operanzii din expresia postfixată sunt în ordinea lor inițială, pentru că notația postfixată schimbă doar poziția operatorilor. Când operanzii împărțirii sunt scoși de pe stivă, ei sunt inversați. Pentru că împărțirea *nu* este un operator comutativ, cu alte cuvinte $15/5$ nu este același lucru cu $5/15$, trebuie să ne asigurăm că ordinea operanzilor nu este inversată.

![Figura 11: Un exemplu mai complex de evaluare](pictures/basic-data-structures/evalpostfix2.png "Figura 3.9.10. Figura 11: Un exemplu mai complex de evaluare")

Presupune că expresia postfixată este un string de token-uri despărțite prin spații. Operatorii sunt ·, /, + și -, iar operanzii sunt presupuși a fi valori întregi de o singură cifră. Rezultatul va fi un număr întreg.

1. Creează o stivă goală numită `operand_stack`.
2. Convertește string-ul într-o listă folosind metoda de string `split`.
3. Parcurge lista de token-uri de la stânga la dreapta.

   - Dacă token-ul este un operand, convertește-l din string în număr întreg și pune valoarea pe `operand_stack`.
   - Dacă token-ul este un operator, ·, /, + sau -, va avea nevoie de doi operanzi. Scoate de două ori de pe `operand_stack`. Prima scoatere dă al doilea operand, iar a doua scoatere dă primul operand. Fă operația aritmetică. Pune rezultatul înapoi pe `operand_stack`.
4. Când expresia de intrare a fost procesată complet, rezultatul este pe stivă. Scoate-l de pe `operand_stack` și returnează valoarea.

Funcția completă pentru evaluarea expresiilor postfixate este arătată în [Listing 3.9.11](#393-postfix-evaluation). Ca să ne ajute cu aritmetica, este definită o funcție ajutătoare, `do_math`. Ea va primi doi operanzi și un operator și va face apoi operația aritmetică potrivită.

```python title="Listing 3.9.11."
from pythonds3.basic import Stack

def postfix_eval(postfix_expr):
    operand_stack = Stack()
    token_list = postfix_expr.split()

    for token in token_list:
        if token in "0123456789":
            operand_stack.push(int(token))
        else:
            operand2 = operand_stack.pop()
            operand1 = operand_stack.pop()
            result = do_math(token, operand1, operand2)
            operand_stack.push(result)
    return operand_stack.pop()


def do_math(op, op1, op2):
    if op == "*":
        return op1 * op2
    elif op == "/":
        return op1 / op2
    elif op == "+":
        return op1 + op2
    else:
        return op1 - op2


print(postfix_eval("7 8 + 3 2 + /"))
```

Este important de observat că, atât în programul de conversie în forma postfixată, cât și în cel de evaluare a formei postfixate, am presupus că expresia de intrare nu conține erori. Pornind de la aceste programe, poți vedea ușor cum se pot adăuga detectarea și raportarea erorilor. Lăsăm asta ca exercițiu la sfârșitul capitolului.

#### Verifică-te {#self-check-2}

**1.** Q-3: Fără să folosești funcția activecode `infix_to_postfix`, convertește în forma postfixată următoarea expresie: `10 + 3 * 5 / (16 - 4)` . \_\_\_\_\_

> [!NOTE] Răspuns
> `10 3 5 * 16 4 - / +`: Corect.
>
> Numerele în această ordine, cu alți operatori: Numerele par să fie în ordinea corectă, verifică-ți operatorii

**2.** Q-4: Care este rezultatul evaluării următoarei expresii: `17 10 + 3 * 9 / ==` ? \_\_\_\_\_

> [!NOTE] Răspuns
> `9`: Corect.
>
> Orice alt răspuns: Greșit.

**3.** Q-5: Modifică funcția `infix_to_postfix` astfel încât să poată converti următoarea expresie: `5 * 3 ^ (4 - 2)`. Rulează funcția pe expresie și lipește răspunsul aici: \_\_\_\_\_

> [!NOTE] Răspuns
> `5 3 4 2 - ** *`: Corect.
>
> Orice alt răspuns: Greșit.

[Video pe YouTube](https://www.youtube.com/watch?v=LO-2q4pSsdM)

## 3.10 Cozi {#310-queues}

O **coadă** este o colecție ordonată de elemente în care adăugarea elementelor noi are loc la un capăt, numit *spate*, iar scoaterea elementelor existente are loc la celălalt capăt, numit de obicei *față*. Când un element intră în coadă, el pornește din spate și înaintează spre față, așteptând momentul în care devine următorul element care va fi scos.

Elementul adăugat cel mai recent în coadă trebuie să aștepte la sfârșitul colecției. Elementul care stă în colecție de cel mai mult timp este în față. Acest principiu de ordonare este numit uneori **FIFO**, **first in, first out** (primul intrat, primul ieșit). Mai este cunoscut și ca *primul venit, primul servit*.

Cel mai simplu exemplu de coadă este obișnuitul rând la care stăm cu toții din când în când. Stăm la rând la film, stăm la rând la casa unui magazin alimentar și stăm la rând la cantină (ca să putem scoate o tavă de pe stiva de tăvi). Rândurile civilizate, sau cozile, sunt foarte restrictive, pentru că au o singură intrare și o singură ieșire. Nu se intră la mijloc și nu se pleacă înainte să fi așteptat cât trebuie ca să ajungi în față.

Și în informatică există exemple obișnuite de cozi. [Figura 3.10.1](#basicqueue) arată o coadă simplă de obiecte de date Python. Laboratorul nostru de calculatoare are 30 de calculatoare legate în rețea la o singură imprimantă. Când studenții vor să tipărească, sarcinile lor de tipărire „se așază la rând” împreună cu toate celelalte sarcini de tipărire care așteaptă. Prima sarcină intrată este următoarea care va fi terminată. Dacă ești ultimul la rând, trebuie să aștepți ca toate celelalte sarcini din fața ta să fie tipărite. Vom explora mai în detaliu acest exemplu interesant mai târziu.

![Figura 1: O coadă de obiecte de date Python](pictures/basic-data-structures/basicqueue.png "Figura 3.10.1. Figura 1: O coadă de obiecte de date Python")

Pe lângă cozile de tipărire, sistemele de operare folosesc mai multe cozi diferite pentru a controla procesele dintr-un calculator. Planificarea a ceea ce se face în continuare se bazează de obicei pe un algoritm cu cozi care încearcă să execute programele cât mai repede posibil și să servească cât mai mulți utilizatori. De asemenea, când tastăm, uneori apăsările de taste o iau înaintea caracterelor care apar pe ecran. Asta se întâmplă pentru că în acel moment calculatorul face altă treabă. Apăsările de taste sunt puse într-un buffer de tip coadă, ca să poată fi afișate în cele din urmă pe ecran în ordinea corectă.

## 3.11 Tipul abstract de date coadă {#311-the-queue-abstract-data-type}

Tipul abstract de date coadă este definit de următoarea structură și de următoarele operații. O coadă este structurată, cum am descris mai sus, ca o colecție ordonată de elemente care sunt adăugate la un capăt, numit *spate*, și scoase de la celălalt capăt, numit *față*. Cozile păstrează proprietatea de ordonare FIFO. Operațiile pe coadă sunt date mai jos.

- `Queue()` creează o coadă nouă, goală. Nu are nevoie de parametri și returnează o coadă goală.
- `enqueue(item)` adaugă un element nou în spatele cozii. Are nevoie de element și nu returnează nimic.
- `dequeue()` scoate elementul din fața cozii. Nu are nevoie de parametri și returnează elementul. Coada este modificată.
- `is_empty()` verifică dacă coada este goală. Nu are nevoie de parametri și returnează o valoare booleană.
- `size()` returnează numărul de elemente din coadă. Nu are nevoie de parametri și returnează un număr întreg.

De exemplu, dacă presupunem că `q` este o coadă care a fost creată și este momentan goală, atunci [Tabelul 3.11.1](#311-the-queue-abstract-data-type) arată rezultatele unei secvențe de operații pe coadă. Conținutul cozii este arătat astfel încât fața este în dreapta. Primul element adăugat în coadă a fost `4`, așa că el este primul element returnat de `dequeue`.

**Tabelul 3.11.1.** Tabelul 5: Exemple de operații pe coadă

| **Operația pe coadă** | **Conținutul cozii** | **Valoarea returnată** |
| --- | --- | --- |
| `q.is_empty()` | `[]` | `True` |
| `q.enqueue(4)` | `[4]` |  |
| `q.enqueue("dog")` | `['dog',4]` |  |
| `q.enqueue(True)` | `[True, 'dog', 4]` |  |
| `q.size()` | `[True, 'dog', 4]` | `3` |
| `q.is_empty()` | `[True, 'dog', 4]` | `False` |
| `q.enqueue(8.4)` | `[8.4,True, 'dog', 4]` |  |
| `q.dequeue()` | `[8.4, True, 'dog']` | `4` |
| `q.dequeue()` | `[8.4, True]` | `'dog'` |
| `q.size()` | `[8.4, True]` | `2` |

## 3.12 Implementarea unei cozi în Python {#312-implementing-a-queue-in-python}

Este din nou potrivit să creăm o clasă nouă pentru implementarea tipului abstract de date coadă. Ca înainte, vom folosi puterea și simplitatea colecției listă pentru a construi reprezentarea internă a cozii.

Trebuie să decidem care capăt al listei va fi spatele și care va fi fața. Implementarea arătată în [Listing 3.12.1](#312-implementing-a-queue-in-python) presupune că spatele este pe poziția 0 a listei. Asta ne permite să folosim funcția `insert` a listelor pentru a adăuga elemente noi în spatele cozii. Operația `pop` poate fi folosită pentru a scoate elementul din față (ultimul element al listei). Amintește-ți că asta înseamnă și că `enqueue` va fi $O(n)$, iar `dequeue` va fi $O(1)$.

```text title="Listing 3.12.1."
class Queue:
    """Queue implementation as a list"""

    def __init__(self):
        """Create new queue"""
        self._items = []

    def is_empty(self):
        """Check if the queue is empty"""
        return not bool(self._items)

    def enqueue(self, item):
        """Add an item to the queue"""
        self._items.insert(0, item)

    def dequeue(self):
        """Remove an item from the queue"""
        return self._items.pop()

    def size(self):
        """Get the number of items in the queue"""
        return len(self._items)
```

CodeLens 1 arată clasa `Queue` în acțiune, pe măsură ce facem secvența de operații din [Secțiunea 3.11](#311-the-queue-abstract-data-type).

```python
class Queue:
    """Queue implementation as a list"""

    def __init__(self):
        """Create new queue"""
        self._items = []

    def is_empty(self):
        """Check if the queue is empty"""
        return not bool(self._items)

    def enqueue(self, item):
        """Add an item to the queue"""
        self._items.insert(0, item)

    def dequeue(self):
        """Remove an item from the queue"""
        return self._items.pop()

    def size(self):
        """Get the number of items in the queue"""
        return len(self._items)

q = Queue()
q.enqueue(4)
q.enqueue("dog")
q.enqueue(True)
print(q.size())
```

Dacă lucrăm în continuare cu această coadă, obținem următoarele rezultate:

```text
>>> q.size()
3
>>> q.is_empty()
False
>>> q.enqueue(8.4)
>>> q.dequeue()
4
>>> q.dequeue()
'dog'
>>> q.size()
2
```

### Verifică-te {#self-check-3}

**1.** Q-2: Presupune că ai următoarea serie de operații pe coadă.

```text
q = Queue()
q.enqueue("hello")
q.enqueue("dog")
q.enqueue(3)
q.dequeue()
```

Ce elemente rămân în coadă?

- A. 'hello', 'dog'
- B. 'dog', 3
- C. 'hello', 3
- D. 'hello', 'dog', 3

> [!NOTE] Răspuns
> Răspunsul corect: B.
>
> - A. Ține minte că primul lucru adăugat în coadă este primul lucru scos. FIFO
> - B. Da, primul intrat, primul ieșit înseamnă că hello a plecat
> - C. Cozile și stivele sunt amândouă structuri de date în care poți ajunge doar la primul și la ultimul lucru.
> - D. Hopa, poate ți-a scăpat apelul dequeue de la sfârșit?

## 3.13 Simulare cu coadă: Cartoful fierbinte {#313-queue-simulation-hot-potato}

Una dintre aplicațiile tipice care arată o coadă în acțiune este simularea unei situații reale în care datele trebuie gestionate în mod FIFO. Pentru început, hai să ne uităm la jocul copiilor numit cartoful fierbinte (hot potato). În acest joc (vezi [Figura 3.13.1](#hotpotato)) copiii se așază în cerc și își dau un obiect de la un vecin la altul cât de repede pot. La un moment dat în joc, acțiunea este oprită, iar copilul care are obiectul (cartoful) este scos din cerc. Jocul continuă până când rămâne un singur copil.

![Figura 2: Un joc de cartoful fierbinte cu șase persoane](pictures/basic-data-structures/hotpotato.png "Figura 3.13.1. Figura 2: Un joc de cartoful fierbinte cu șase persoane")

Acest joc este echivalentul modern al faimoasei probleme a lui Josephus. Pe baza unei legende despre faimosul istoric din secolul I Flavius Josephus, se povestește că, în timpul revoltei evreilor împotriva Romei, Josephus și 39 dintre tovarășii lui au rezistat romanilor într-o peșteră. Cu înfrângerea iminentă, au hotărât că ar prefera să moară decât să fie sclavii romanilor. S-au așezat în cerc. Un om a fost desemnat drept numărul unu și, mergând în sensul acelor de ceasornic, l-au ucis pe fiecare al șaptelea om. Josephus, conform legendei, era, printre altele, un matematician priceput. Și-a dat seama pe loc unde ar trebui să stea ca să fie ultimul. Când i-a venit timpul, în loc să se sinucidă, a trecut de partea romanilor. Poți găsi multe versiuni diferite ale acestei povești. Unele numără fiecare al treilea om, iar unele îl lasă pe ultimul om să scape călare. Oricum ar fi, ideea e aceeași.

Vom implementa o **simulare** generală a jocului Cartoful fierbinte. Programul nostru va primi ca intrare o listă de nume și o constantă, să-i spunem „num”, folosită la numărare. Va returna numele ultimei persoane rămase după numărarea repetată până la `num`. Ce se întâmplă în acel moment depinde de tine.

Ca să simulăm cercul, vom folosi o coadă (vezi [Figura 3.13.2](#namequeue)). Presupune că copilul care ține cartoful va fi în fața cozii. Când dă cartoful mai departe, simularea pur și simplu îl scoate pe acel copil din coadă și îl adaugă imediat înapoi, punându-l la capătul rândului. Copilul va aștepta apoi până când toți ceilalți au trecut prin față, înainte să-i vină iar rândul. După `num` operații de scoatere/adăugare, copilul din față va fi scos definitiv și va începe un nou ciclu. Acest proces va continua până când rămâne un singur nume (dimensiunea cozii este 1).

![Figura 3: O implementare cu coadă a jocului Cartoful fierbinte](pictures/basic-data-structures/namequeue.png "Figura 3.13.2. Figura 3: O implementare cu coadă a jocului Cartoful fierbinte")

Programul este arătat în [Listing 3.13.3](#313-queue-simulation-hot-potato). Un apel al funcției `hot_potato` cu 7 drept constantă de numărare returnează `'Susan'`.

```python title="Listing 3.13.3."
from pythonds3.basic import Queue


def hot_potato(name_list, num):
    sim_queue = Queue()
    for name in name_list:
        sim_queue.enqueue(name)

    while sim_queue.size() > 1:
        for i in range(num):
            sim_queue.enqueue(sim_queue.dequeue())

        sim_queue.dequeue()

    return sim_queue.dequeue()


print(hot_potato(["Bill", "David", "Susan", "Jane", "Kent", "Brad"], 7))
```

Observă că în acest exemplu valoarea constantei de numărare este mai mare decât numărul de nume din listă. Nu e o problemă, pentru că coada se comportă ca un cerc, iar numărarea continuă de la început până se ajunge la valoare. Observă și că lista este încărcată în coadă astfel încât primul nume din listă va fi în fața cozii. În acest caz, `'Bill'` este primul element din listă și, prin urmare, ajunge în fața cozii. O variantă a acestei implementări, descrisă în exerciții, permite un numărător aleator.

## 3.14 Simulare cu coadă: sarcini de tipărire {#314-queue-simulation-printing-tasks}

O simulare mai interesantă ne permite să studiem comportamentul cozii de tipărire descrise mai devreme în această secțiune. Amintește-ți că, pe măsură ce studenții trimit sarcini de tipărire la imprimanta comună, sarcinile sunt puse într-o coadă ca să fie procesate după regula primul venit, primul servit. Cu această configurație apar multe întrebări. Cea mai importantă dintre ele ar putea fi dacă imprimanta poate face față unei anumite cantități de lucru. Dacă nu poate, studenții vor aștepta prea mult după tipărire și s-ar putea să piardă ora următoare.

Uită-te la următoarea situație dintr-un laborator de informatică. Într-o zi obișnuită, în fiecare oră lucrează în laborator în jur de 10 studenți. Acești studenți tipăresc de obicei de cel mult două ori în acest timp, iar lungimea acestor sarcini variază între 1 și 20 de pagini. Imprimanta din laborator e mai veche și poate procesa 10 pagini pe minut la calitate de ciornă. Imprimanta ar putea fi trecută pe o calitate mai bună, dar atunci ar produce doar cinci pagini pe minut. Viteza mai mică de tipărire i-ar putea face pe studenți să aștepte prea mult. Ce viteză ar trebui folosită?

Am putea decide construind o simulare care modelează laboratorul. Va trebui să construim reprezentări pentru studenți, sarcini de tipărire și imprimantă ([Figura 3.14.1](#simulationsetup)). Pe măsură ce studenții trimit sarcini de tipărire, le vom adăuga pe o listă de așteptare, o coadă de sarcini de tipărire legată de imprimantă. Când imprimanta termină o sarcină, se va uita în coadă ca să vadă dacă mai sunt sarcini de procesat. Pe noi ne interesează timpul mediu cât vor aștepta studenții ca lucrările lor să fie tipărite. Acesta este egal cu timpul mediu cât stă o sarcină în coadă.

![Figura 4: Coada de tipărire din laboratorul de informatică](pictures/basic-data-structures/simulationsetup.png "Figura 3.14.1. Figura 4: Coada de tipărire din laboratorul de informatică")

Ca să modelăm această situație, trebuie să folosim niște probabilități. De exemplu, studenții pot tipări o lucrare cu lungimea între 1 și 20 de pagini. Dacă fiecare lungime de la 1 la 20 este la fel de probabilă, lungimea reală a unei sarcini de tipărire poate fi simulată folosind un număr aleator între 1 și 20 inclusiv. Asta înseamnă că orice lungime de la 1 la 20 are aceeași șansă să apară.

Dacă în laborator sunt 10 studenți și fiecare tipărește de două ori, atunci în medie sunt 20 de sarcini de tipărire pe oră. Care este șansa ca, într-o secundă oarecare, să fie creată o sarcină de tipărire? Modul de a răspunde este să ne uităm la raportul dintre sarcini și timp. Douăzeci de sarcini pe oră înseamnă că în medie va fi o sarcină la fiecare 180 de secunde:

$\frac {20\ tasks}{1\ hour} \times \frac {1\ hour} {60\ minutes} \times \frac {1\ minute} {60\ seconds}=\frac {1\ task} {180\ seconds}$

Pentru fiecare secundă putem simula șansa ca o sarcină de tipărire să apară generând un număr aleator între 1 și 180 inclusiv. Dacă numărul este 180, spunem că a fost creată o sarcină. Observă că e posibil ca multe sarcini să fie create una după alta sau să așteptăm destul de mult până apare o sarcină. Asta ține de natura simulării. Vrei să simulezi situația reală cât mai fidel, știind parametrii generali.

### 3.14.1 Pașii principali ai simulării {#3141-main-simulation-steps}

Iată simularea principală.

1. Creează o coadă de sarcini de tipărire. Fiecare sarcină va primi un marcaj de timp (timestamp) când sosește. La început coada este goală.
2. Pentru fiecare secundă (`current_second`):

   - Este creată o nouă sarcină de tipărire? Dacă da, adaug-o în coadă cu `current_second` drept marcaj de timp.
   - Dacă imprimanta nu este ocupată și dacă așteaptă o sarcină,

     - Scoate următoarea sarcină din coada de tipărire și dă-o imprimantei.
     - Scade marcajul de timp din `current_second` ca să calculezi timpul de așteptare al acelei sarcini.
     - Adaugă timpul de așteptare al acelei sarcini la o listă, pentru procesare ulterioară.
     - Pe baza numărului de pagini din sarcina de tipărire, calculează cât timp va fi necesar.
   - Imprimanta face acum o secundă de tipărire, dacă e nevoie. De asemenea, scade o secundă din timpul necesar pentru acea sarcină.
   - Dacă sarcina a fost terminată, cu alte cuvinte timpul necesar a ajuns la zero, imprimanta nu mai este ocupată.
3. După ce simularea s-a încheiat, calculează timpul mediu de așteptare din lista de timpi de așteptare generată.

### 3.14.2 Implementarea în Python {#3142-python-implementation}

Ca să proiectăm această simulare, vom crea clase pentru cele trei obiecte din lumea reală descrise mai sus: `Printer`, `Task` și `PrintQueue`.

Clasa `Printer` ([Listing 3.14.2](#3142-python-implementation)) va trebui să țină evidența dacă are o sarcină curentă. Dacă are, atunci este ocupată (liniile 13–17), iar timpul necesar poate fi calculat din numărul de pagini al sarcinii. Constructorul va permite și inițializarea setării de pagini pe minut. Metoda `tick` scade timer-ul intern și trece imprimanta în repaus (linia 11) dacă sarcina este terminată.

```python title="Listing 3.14.2."
class Printer:
    def __init__(self, ppm):
        self.page_rate = ppm
        self.current_task = None
        self.time_remaining = 0

    def tick(self):
        if self.current_task is not None:
            self.time_remaining = self.time_remaining - 1
            if self.time_remaining <= 0:
                self.current_task = None

    def busy(self):
        return self.current_task is not None

    def start_next(self, new_task):
        self.current_task = new_task
        self.time_remaining = new_task.get_pages() * 60 / self.page_rate
```

Clasa `Task` ([Listing 3.14.3](#3142-python-implementation)) va reprezenta o singură sarcină de tipărire. Când sarcina este creată, un generator de numere aleatoare îi va da o lungime între 1 și 20 de pagini. Am ales să folosim funcția `randrange` din modulul `random`.

```python
>>> import random
>>> random.randrange(1,21)
18
>>> random.randrange(1,21)
8
>>>
```

Fiecare sarcină va trebui să păstreze și un marcaj de timp, folosit la calculul timpului de așteptare. Acest marcaj de timp va reprezenta momentul în care sarcina a fost creată și pusă în coada imprimantei. Metoda `wait_time` poate fi apoi folosită ca să aflăm cât timp a stat sarcina în coadă înainte să înceapă tipărirea.

```python title="Listing 3.14.3."
import random


class Task:
    def __init__(self, time):
        self.timestamp = time
        self.pages = random.randrange(1, 21)

    def get_stamp(self):
        return self.timestamp

    def get_pages(self):
        return self.pages

    def wait_time(self, current_time):
        return current_time - self.timestamp
```

Simularea principală ([Listing 3.14.4](#3142-python-implementation)) implementează algoritmul descris mai sus. Obiectul `print_queue` este o instanță a TAD-ului coadă pe care îl avem deja. O funcție ajutătoare booleană, `new_print_task`, decide dacă a fost creată o nouă sarcină de tipărire. Am ales din nou să folosim funcția `randrange` din modulul `random` ca să returnăm un număr întreg aleator între 1 și 180. Sarcinile de tipărire sosesc o dată la fiecare 180 de secunde. Alegând arbitrar 180 din intervalul de numere întregi aleatoare (linia 31), putem simula acest eveniment aleator. Funcția de simulare ne permite să stabilim timpul total și numărul de pagini pe minut ale imprimantei.

```python title="Listing 3.14.4."
import random
from pythonds3.basic.queue Queue


def simulation(num_seconds, pages_per_minute):
    lab_printer = Printer(pages_per_minute)
    print_queue = Queue()
    waiting_times = []

    for current_second in range(num_seconds):
        if new_print_task():
            task = Task(current_second)
            print_queue.enqueue(task)

        if (not lab_printer.busy()) and (not print_queue.is_empty()):
            nexttask = print_queue.dequeue()
            waiting_times.append(nexttask.wait_time(current_second))
            lab_printer.start_next(nexttask)

        lab_printer.tick()

    average_wait = sum(waiting_times) / len(waiting_times)
    print(
        f"Average Wait {average_wait:6.2f} secs" \
        + f"{print_queue.size():3d} tasks remaining."
    )


def new_print_task():
    num = random.randrange(1, 181)
    return num == 180


for i in range(10):
    simulation(3600, 5)
```

Când rulăm simularea, nu ar trebui să ne îngrijoreze că rezultatele sunt diferite de fiecare dată. Asta se datorează naturii probabilistice a numerelor aleatoare. Ne interesează tendințele care pot apărea pe măsură ce ajustăm parametrii simulării. Iată câteva rezultate.

Mai întâi vom rula simularea pe o perioadă de 60 de minute (3600 de secunde) folosind o viteză de cinci pagini pe minut. În plus, vom face 10 încercări independente. Ține minte că, pentru că simularea lucrează cu numere aleatoare, fiecare rulare va returna rezultate diferite.

```python
>>> for i in range(10):
...     simulation(3600, 5)
...
Average Wait 165.38 secs 2 tasks remaining.
Average Wait  95.07 secs 1 tasks remaining.
Average Wait  65.05 secs 2 tasks remaining.
Average Wait  99.74 secs 1 tasks remaining.
Average Wait  17.27 secs 0 tasks remaining.
Average Wait 239.61 secs 5 tasks remaining.
Average Wait  75.11 secs 1 tasks remaining.
Average Wait  48.33 secs 0 tasks remaining.
Average Wait  39.31 secs 3 tasks remaining.
Average Wait 376.05 secs 1 tasks remaining.
>>>
```

După cele 10 încercări, putem vedea că media timpilor medii de așteptare este (165,38 + 95,07 + 65,05 + 99,74 + 17,27 + 239,61 + 75,11 + 48,33 + 39,31 + 376,05) / 10 = 122,09 secunde. Poți vedea și că timpul mediu de așteptare variază mult, cu o medie minimă de 17,27 secunde și una maximă de 376,05 secunde. Poate observi și că doar în două dintre cazuri au fost terminate toate sarcinile.

Acum vom ajusta viteza la 10 pagini pe minut și vom face din nou cele 10 încercări. Cu o viteză mai mare, speranța noastră ar fi ca mai multe sarcini să fie terminate în intervalul de o oră.

```python
>>> for i in range(10):
...     simulation(3600, 10)
...
Average Wait   1.29 secs 0 tasks remaining.
Average Wait   7.00 secs 0 tasks remaining.
Average Wait  28.96 secs 1 tasks remaining.
Average Wait  13.55 secs 0 tasks remaining.
Average Wait  12.67 secs 0 tasks remaining.
Average Wait   6.46 secs 0 tasks remaining.
Average Wait  22.33 secs 0 tasks remaining.
Average Wait  12.39 secs 0 tasks remaining.
Average Wait   7.27 secs 0 tasks remaining.
Average Wait  18.17 secs 0 tasks remaining.
>>>
```

Poți rula singur simularea în ActiveCode 2.

```python
import random
from pythonds3.basic import Queue


class Printer:
    def __init__(self, ppm):
        self.page_rate = ppm
        self.current_task = None
        self.time_remaining = 0

    def tick(self):
        if self.current_task is not None:
            self.time_remaining = self.time_remaining - 1
            if self.time_remaining <= 0:
                self.current_task = None

    def busy(self):
        return self.current_task is not None

    def start_next(self, new_task):
        self.current_task = new_task
        self.time_remaining = new_task.get_pages() * 60 / self.page_rate


class Task:
    def __init__(self, time):
        self.timestamp = time
        self.pages = random.randrange(1, 21)

    def get_stamp(self):
        return self.timestamp

    def get_pages(self):
        return self.pages

    def wait_time(self, current_time):
        return current_time - self.timestamp


def simulation(num_seconds, pages_per_minute):
    lab_printer = Printer(pages_per_minute)
    print_queue = Queue()
    waiting_times = []

    for current_second in range(num_seconds):
        if new_print_task():
            task = Task(current_second)
            print_queue.enqueue(task)

        if (not lab_printer.busy()) and (not print_queue.is_empty()):
            nexttask = print_queue.dequeue()
            waiting_times.append(nexttask.wait_time(current_second))
            lab_printer.start_next(nexttask)

        lab_printer.tick()

    average_wait = sum(waiting_times) / len(waiting_times)
    print("Average Wait %6.2f secs %3d tasks remaining." % (average_wait, print_queue.size()))


def new_print_task():
    num = random.randrange(1, 181)
    return num == 180


for i in range(10):
    simulation(3600, 5)
```

### 3.14.3 Discuție {#3143-discussion}

Încercam să răspundem la întrebarea dacă imprimanta actuală ar face față volumului de sarcini dacă ar fi setată să tipărească la o calitate mai bună, dar cu o viteză mai mică. Abordarea noastră a fost să scriem o simulare care modelează sarcinile de tipărire ca evenimente aleatoare cu diferite lungimi și momente de sosire.

Rezultatele de mai sus arată că, la o tipărire de 5 pagini pe minut, timpul mediu de așteptare a variat de la un minim de 17 secunde până la un maxim de 376 de secunde (aproximativ 6 minute). Cu o viteză de tipărire mai mare, valoarea minimă a fost de 1 secundă, iar cea maximă de doar 28. În plus, în 8 din 10 rulări la 5 pagini pe minut, la sfârșitul orei mai erau sarcini de tipărire care așteptau în coadă.

Prin urmare, suntem poate convinși că încetinirea imprimantei pentru o calitate mai bună s-ar putea să nu fie o idee bună. Studenții nu își permit să aștepte atât de mult după lucrări, mai ales când trebuie să plece la ora următoare. O așteptare de șase minute ar fi pur și simplu prea lungă.

Acest tip de analiză prin simulare ne permite să răspundem la multe întrebări, cunoscute de obicei ca întrebări de tipul „ce-ar fi dacă” (what-if). Tot ce trebuie să facem este să variem parametrii folosiți de simulare și putem simula oricâte comportamente interesante. De exemplu,

- Ce-ar fi dacă numărul de înscrieri ar crește și numărul mediu de studenți ar crește cu 20?
- Ce-ar fi dacă ar fi sâmbătă și studenții n-ar trebui să ajungă la ore? Își permit să aștepte?
- Ce-ar fi dacă dimensiunea medie a unei sarcini de tipărire ar scădea, pentru că Python este un limbaj atât de puternic, iar programele tind să fie mult mai scurte?

Toate aceste întrebări și-ar putea primi răspunsul modificând simularea de mai sus. Totuși, este important să ții minte că simularea este doar atât de bună cât sunt presupunerile pe care e construită. Ca să construim o simulare robustă, au fost necesare date reale despre numărul de sarcini de tipărire pe oră și numărul de studenți pe oră.

#### Verifică-te {#self-check-4}

Cum ai modifica simularea imprimantei ca să reflecte un număr mai mare de studenți? Presupune că numărul de studenți s-a dublat. S-ar putea să trebuiască să faci niște presupuneri rezonabile despre cum a fost construită această simulare, dar ce ai schimba? Modifică codul. Presupune și că lungimea medie a unei sarcini de tipărire a scăzut la jumătate. Schimbă codul ca să reflecte această schimbare. În sfârșit, cum ai face din numărul de studenți un parametru? În loc să schimbăm codul, am vrea ca numărul de studenți să fie un parametru al simulării.

```python
import random
from pythonds3.basic import Queue


class Printer:
    def __init__(self, ppm):
        self.page_rate = ppm
        self.current_task = None
        self.time_remaining = 0

    def tick(self):
        if self.current_task is not None:
            self.time_remaining = self.time_remaining - 1
            if self.time_remaining <= 0:
                self.current_task = None

    def busy(self):
        return self.current_task is not None

    def start_next(self, new_task):
        self.current_task = new_task
        self.time_remaining = new_task.get_pages() * 60 / self.page_rate


class Task:
    def __init__(self, time):
        self.timestamp = time
        self.pages = random.randrange(1, 21)

    def get_stamp(self):
        return self.timestamp

    def get_pages(self):
        return self.pages

    def wait_time(self, current_time):
        return current_time - self.timestamp


def simulation(num_seconds, pages_per_minute):
    lab_printer = Printer(pages_per_minute)
    print_queue = Queue()
    waiting_times = []

    for current_second in range(num_seconds):
        if new_print_task():
            task = Task(current_second)
            print_queue.enqueue(task)

        if (not lab_printer.busy()) and (not print_queue.is_empty()):
            nexttask = print_queue.dequeue()
            waiting_times.append(nexttask.wait_time(current_second))
            lab_printer.start_next(nexttask)

        lab_printer.tick()

    average_wait = sum(waiting_times) / len(waiting_times)
    print("Average Wait %6.2f secs %3d tasks remaining." % (average_wait, print_queue.size()))


def new_print_task():
    num = random.randrange(1, 181)
    return num == 180


for i in range(10):
    simulation(3600, 5)
```

## 3.15 Deque-uri {#315-deques}

Un **deque**, cunoscut și drept coadă cu două capete, este o colecție ordonată de elemente asemănătoare cu coada. Are două capete, o față și un spate, iar elementele își păstrează poziția în colecție. Ce face un deque diferit este faptul că adăugarea și scoaterea elementelor nu sunt îngrădite. Elementele noi pot fi adăugate fie în față, fie în spate. La fel, elementele existente pot fi scoase de la oricare capăt. Într-un fel, această structură liniară hibridă oferă toate posibilitățile stivelor și cozilor într-o singură structură de date. [Figura 3.15.1](#basicdeque) arată un deque de obiecte de date Python.

Este important de observat că, deși deque-ul poate prelua multe dintre caracteristicile stivelor și cozilor, el nu cere ordonările LIFO și FIFO impuse de acele structuri de date. Depinde de tine să folosești consecvent operațiile de adăugare și de scoatere.

![Figura 1: Un deque de obiecte de date Python](pictures/basic-data-structures/basicdeque.png "Figura 3.15.1. Figura 1: Un deque de obiecte de date Python")

## 3.16 Tipul abstract de date deque {#316-the-deque-abstract-data-type}

Tipul abstract de date deque este definit de următoarea structură și de următoarele operații. Un deque este structurat, cum am descris mai sus, ca o colecție ordonată de elemente în care elementele sunt adăugate și scoase la oricare capăt, fie în față, fie în spate. Operațiile pe deque sunt date mai jos.

- `Deque()` creează un deque nou, gol. Nu are nevoie de parametri și returnează un deque gol.
- `add_front(item)` adaugă un element nou în fața deque-ului. Are nevoie de element și nu returnează nimic.
- `add_rear(item)` adaugă un element nou în spatele deque-ului. Are nevoie de element și nu returnează nimic.
- `remove_front()` scoate elementul din fața deque-ului. Nu are nevoie de parametri și returnează elementul. Deque-ul este modificat.
- `remove_rear()` scoate elementul din spatele deque-ului. Nu are nevoie de parametri și returnează elementul. Deque-ul este modificat.
- `is_empty()` verifică dacă deque-ul este gol. Nu are nevoie de parametri și returnează o valoare booleană.
- `size()` returnează numărul de elemente din deque. Nu are nevoie de parametri și returnează un număr întreg.

De exemplu, dacă presupunem că `d` este un deque care a fost creat și este momentan gol, atunci [Tabelul 3.16.1](#316-the-deque-abstract-data-type) arată rezultatele unei secvențe de operații pe deque. Observă că elementele din față sunt scrise în dreapta. Este foarte important să ții evidența feței și a spatelui pe măsură ce pui și scoți elemente din colecție, pentru că lucrurile pot deveni puțin încurcate.

**Tabelul 3.16.1.** Tabelul 6: Exemple de operații pe deque

| **Operația pe deque** | **Conținutul deque-ului** | **Valoarea returnată** |
| --- | --- | --- |
| `d.is_empty()` | `[]` | `True` |
| `d.add_rear(4)` | `[4]` |  |
| `d.add_rear("dog")` | `['dog', 4]` |  |
| `d.add_front("cat")` | `['dog', 4, 'cat']` |  |
| `d.add_front(True)` | `['dog', 4, 'cat', True]` |  |
| `d.size()` | `['dog', 4, 'cat', True]` | `4` |
| `d.is_empty()` | `['dog', 4, 'cat', True]` | `False` |
| `d.add_rear(8.4)` | `[8.4,'dog', 4, 'cat', True]` |  |
| `d.remove_rear()` | `['dog', 4, 'cat', True]` | `8.4` |
| `d.remove_front()` | `['dog', 4, 'cat']` | `True` |

## 3.17 Implementarea unui deque în Python {#317-implementing-a-deque-in-python}

Ca în secțiunile anterioare, vom crea o clasă nouă pentru implementarea tipului abstract de date deque. Din nou, lista Python ne va oferi un set foarte bun de metode pe care să construim detaliile deque-ului. Implementarea noastră ([Listing 3.17.1](#317-implementing-a-deque-in-python)) va presupune că spatele deque-ului este pe poziția 0 a listei.

```python title="Listing 3.17.1."
class Deque:
    """Deque implementation as a list"""

    def __init__(self):
        """Create new deque"""
        self._items = []

    def is_empty(self):
        """Check if the deque is empty"""
        return not bool(self._items)

    def add_front(self, item):
        """Add an item to the front of the deque"""
        self._items.append(item)

    def add_rear(self, item):
        """Add an item to the rear of the deque"""
        self._items.insert(0, item)

    def remove_front(self):
        """Remove an item from the front of the deque"""
        return self._items.pop()

    def remove_rear(self):
        """Remove an item from the rear of the deque"""
        return self._items.pop(0)

    def size(self):
        """Get the number of items in the deque"""
        return len(self._items)
```

În `remove_front` folosim metoda `pop` ca să scoatem ultimul element din listă. În schimb, în `remove_rear`, metoda `pop(0)` trebuie să scoată primul element al listei. La fel, trebuie să folosim metoda `insert` (linia 12) în `add_rear`, pentru că metoda `append` presupune adăugarea unui element nou la sfârșitul listei.

CodeLens 1 arată clasa `Deque` în acțiune, pe măsură ce facem secvența de operații din [Secțiunea 3.16](#316-the-deque-abstract-data-type).

```python
class Deque:
    """Queue implementation as a list"""

    def __init__(self):
        """Create new deque"""
        self._items = []

    def is_empty(self):
        """Check if the deque is empty"""
        return not bool(self._items)

    def add_front(self, item):
        """Add an item to the front of the deque"""
        self._items.append(item)

    def add_rear(self, item):
        """Add an item to the rear of the deque"""
        self._items.insert(0, item)

    def remove_front(self):
        """Remove an item from the front of the deque"""
        return self._items.pop()

    def remove_rear(self):
        """Remove an item from the rear of the deque"""
        return self._items.pop(0)

    def size(self):
        """Get the number of items in the deque"""
        return len(self._items)

d=Deque()
print(d.is_empty())
d.add_rear(4)
d.add_rear('dog')
d.add_front('cat')
d.add_front(True)
print(d.size())
print(d.is_empty())
d.add_rear(8.4)
print(d.remove_rear())
print(d.remove_front())
```

Poți vedea multe asemănări cu codul Python descris deja pentru stive și cozi. Probabil vei observa și că în această implementare adăugarea și scoaterea elementelor din față sunt $O(1)$, în timp ce adăugarea și scoaterea din spate sunt $O(n)$. Este de așteptat, având în vedere operațiile obișnuite care apar la adăugarea și scoaterea elementelor. Din nou, important este să știm sigur unde sunt puse fața și spatele în implementare.

## 3.18 Verificator de palindroame {#318-palindrome-checker}

O problemă interesantă care poate fi rezolvată ușor folosind structura de date deque este problema clasică a palindromului. Un **palindrom** este un string care se citește la fel de la stânga la dreapta și de la dreapta la stânga, de exemplu *radar*, *toot* și *madam*. Am vrea să construim un algoritm care primește un string de caractere și verifică dacă este palindrom.

Soluția acestei probleme va folosi un deque ca să stocheze caracterele string-ului. Vom procesa string-ul de la stânga la dreapta și vom adăuga fiecare caracter în spatele deque-ului. În acest punct, deque-ul se va comporta foarte asemănător cu o coadă obișnuită. Totuși, acum putem folosi funcționalitatea dublă a deque-ului. Fața deque-ului va ține primul caracter al string-ului, iar spatele deque-ului va ține ultimul caracter (vezi [Figura 3.18.1](#palindromesetup)).

![Figura 2: Un deque](pictures/basic-data-structures/palindromesetup.png "Figura 3.18.1. Figura 2: Un deque")

Pentru că putem scoate direct atât caracterul din față, cât și pe cel din spate, le putem compara și putem continua doar dacă se potrivesc. Dacă primul și ultimul element continuă să se potrivească, în cele din urmă fie vom rămâne fără caractere, fie vom rămâne cu un deque de dimensiune 1, în funcție de lungimea pară sau impară a string-ului inițial. În ambele cazuri, string-ul trebuie să fie palindrom. Funcția completă de verificare a palindroamelor apare în [Listing 3.18.2](#318-palindrome-checker).

```python title="Listing 3.18.2."
from pythonds3.basic import Deque


def pal_checker(a_string):
    char_deque = Deque()

    for ch in a_string:
        char_deque.add_rear(ch)

    while char_deque.size() > 1:
        first = char_deque.remove_front()
        last = char_deque.remove_rear()
        if first != last:
            return False

    return True

print(pal_checker("lsdkjfskf"))
print(pal_checker("radar"))
```

## 3.19 Liste {#319-lists}

Pe tot parcursul discuției despre structurile de date de bază, am folosit liste Python ca să implementăm tipurile abstracte de date prezentate. Lista este un mecanism de colecție puternic, dar simplu, care îi oferă programatorului o mare varietate de operații. Totuși, nu toate limbajele de programare au o colecție de tip listă. În aceste cazuri, noțiunea de listă trebuie implementată de programator.

O **listă** este o colecție de elemente în care fiecare element are o poziție relativă față de celelalte. Mai exact, ne vom referi la acest tip de listă drept *listă neordonată*. Ne putem gândi la listă ca având un prim element, un al doilea element, un al treilea element și așa mai departe. Ne putem referi și la începutul listei (primul element) sau la sfârșitul listei (ultimul element). Pentru simplitate, vom presupune că listele nu pot conține elemente duplicate.

De exemplu, colecția de numere întregi 54, 26, 93, 17, 77 și 31 ar putea reprezenta o listă neordonată simplă de note la examen. Observă că le-am scris ca valori despărțite prin virgulă, un mod obișnuit de a arăta structura listei. Desigur, Python ar arăta această listă drept `[54, 26, 93, 17, 77, 31]`.

## 3.20 Tipul abstract de date listă neordonată {#320-the-unordered-list-abstract-data-type}

Structura unei liste neordonate, cum am descris mai sus, este o colecție de elemente în care fiecare element are o poziție relativă față de celelalte. Câteva operații posibile pe o listă neordonată sunt date mai jos.

- `List()` creează o listă nouă, goală. Nu are nevoie de parametri și returnează o listă goală.
- `add(item)` adaugă un element nou în listă. Are nevoie de element și nu returnează nimic. Presupune că elementul nu este deja în listă.
- `remove(item)` scoate elementul din listă. Are nevoie de element și modifică lista. Ridică o eroare dacă elementul nu este în listă.
- `search(item)` caută elementul în listă. Are nevoie de element și returnează o valoare booleană.
- `is_empty()` verifică dacă lista este goală. Nu are nevoie de parametri și returnează o valoare booleană.
- `size()` returnează numărul de elemente din listă. Nu are nevoie de parametri și returnează un număr întreg.
- `append(item)` adaugă un element nou la sfârșitul listei, făcându-l ultimul element din colecție. Are nevoie de element și nu returnează nimic. Presupune că elementul nu este deja în listă.
- `index(item)` returnează poziția elementului în listă. Are nevoie de element și returnează indexul. Presupune că elementul este în listă.
- `insert(pos, item)` adaugă un element nou în listă pe poziția `pos`. Are nevoie de element și nu returnează nimic. Presupune că elementul nu este deja în listă și că există destule elemente încât să existe poziția `pos`.
- `pop()` scoate și returnează ultimul element din listă. Nu are nevoie de nimic și returnează un element. Presupune că lista are cel puțin un element.
- `pop(pos)` scoate și returnează elementul de pe poziția `pos`. Are nevoie de poziție și returnează elementul. Presupune că elementul este în listă.

## 3.21 Implementarea unei liste neordonate: liste înlănțuite {#321-implementing-an-unordered-list-linked-lists}

Ca să implementăm o listă neordonată, vom construi ceea ce se numește de obicei o **listă înlănțuită**. Amintește-ți că trebuie să ne asigurăm că putem păstra poziționarea relativă a elementelor. Totuși, nu se cere să păstrăm această poziționare într-o zonă continuă de memorie. De exemplu, uită-te la colecția de elemente arătată în [Figura 3.21.1](#idea). Pare că aceste valori au fost puse la întâmplare. Dacă putem păstra în fiecare element o informație explicită, și anume locul următorului element (vezi [Figura 3.21.2](#idea2)), atunci poziția relativă a fiecărui element poate fi exprimată pur și simplu urmând legătura de la un element la următorul.

![Figura 1: Elemente neconstrânse în așezarea lor fizică](pictures/basic-data-structures/idea.png "Figura 3.21.1. Figura 1: Elemente neconstrânse în așezarea lor fizică")

![Figura 2: Poziții relative păstrate prin legături explicite](pictures/basic-data-structures/idea2.png "Figura 3.21.2. Figura 2: Poziții relative păstrate prin legături explicite")

Este important de observat că locul primului element al listei trebuie precizat explicit. Odată ce știm unde este primul element, primul element ne poate spune unde este al doilea și așa mai departe. Referința externă este numită adesea **capul** listei (head). La fel, ultimul element trebuie să știe că nu există un element următor.

### 3.21.1 Clasa `Node` {#3211-the-node-class}

Blocul de bază al implementării listei înlănțuite este **nodul**. Fiecare obiect nod trebuie să țină cel puțin două informații. În primul rând, nodul trebuie să conțină elementul listei. Îl vom numi **câmpul de date** al nodului. În plus, fiecare nod trebuie să țină o referință către nodul următor. [Listing 3.21.3](#3211-the-node-class) arată implementarea în Python. Ca să construiești un nod, trebuie să dai valoarea inițială a datelor nodului. Evaluarea instrucțiunii de atribuire de mai jos va produce un obiect `Node` care conține valoarea `93` (vezi [Figura 3.21.1](#idea)). Ar trebui să observi că de obicei vom reprezenta un obiect nod cum se vede în [Figura 3.21.2](#idea2). Câmpurile ascunse `_data` și `_next` ale clasei `Node` sunt transformate în proprietăți și pot fi accesate ca `data` și, respectiv, `next`.

```python title="Listing 3.21.3."
class Node:
    """A node of a linked list"""

    def __init__(self, node_data):
        self._data = node_data
        self._next = None

    def get_data(self):
        """Get node data"""
        return self._data

    def set_data(self, node_data):
        """Set node data"""
        self._data = node_data

    data = property(get_data, set_data)

    def get_next(self):
        """Get next node"""
        return self._next

    def set_next(self, node_next):
        """Set next node"""
        self._next = node_next

    next = property(get_next, set_next)

    def __str__(self):
        """String"""
        return str(self._data)
```

Creăm obiecte `Node` în modul obișnuit.

```text
>>> temp = Node(93)
>>> temp.data
93
```

Valoarea de referință specială din Python, `None`, va juca un rol important în clasa `Node` și mai târziu în lista înlănțuită însăși. O referință către `None` va arăta faptul că nu există un nod următor. Observă în constructor că un nod este creat la început cu `next` setat la `None`. Pentru că asta se numește uneori „legarea nodului la pământ” (grounding the node), vom folosi simbolul standard pentru împământare ca să arătăm o referință care trimite la `None`. Este întotdeauna o idee bună să atribui explicit `None` valorilor inițiale ale referințelor către nodul următor.

![Figura 3: Un obiect nod conține elementul și o referință către nodul următor](pictures/basic-data-structures/node.png "Figura 3.21.4. Figura 3: Un obiect nod conține elementul și o referință către nodul următor")

![Figura 4: O reprezentare obișnuită a unui nod](pictures/basic-data-structures/node2.png "Figura 3.21.5. Figura 4: O reprezentare obișnuită a unui nod")

### 3.21.2 Clasa `UnorderedList` {#3212-the-unorderedlist-class}

Cum am sugerat mai sus, lista neordonată va fi construită dintr-o colecție de noduri, fiecare legat de următorul prin referințe explicite. Cât timp știm unde să găsim primul nod (care conține primul element), fiecare element de după el poate fi găsit urmând pe rând legăturile către nodul următor. Ținând cont de asta, clasa `UnorderedList` trebuie să păstreze o referință către primul nod. [Listing 3.21.6](#3212-the-unorderedlist-class) arată constructorul. Observă că fiecare obiect listă va păstra o singură referință către capul listei.

```python title="Listing 3.21.6."
class UnorderedList:

    def __init__(self):
        self.head = None
```

La început, când construim o listă, nu există niciun element. Instrucțiunea de atribuire

```text
>>> my_list = UnorderedList()
```

creează reprezentarea de listă înlănțuită arătată în [Figura 3.21.7](#initlinkedlist). Cum am discutat la clasa `Node`, referința specială `None` va fi folosită din nou ca să spunem că, de fapt, capul listei nu trimite la nimic. În cele din urmă, lista dată ca exemplu mai devreme va fi reprezentată printr-o listă înlănțuită cum se vede în [Figura 3.21.8](#linkedlist). Capul listei trimite la primul nod, care conține primul element al listei. La rândul lui, acel nod ține o referință către nodul următor (elementul următor) și așa mai departe. Este foarte important de observat că clasa listă însăși nu conține niciun obiect nod. În schimb, conține o singură referință, doar către primul nod din structura înlănțuită.

![Figura 5: O listă goală](pictures/basic-data-structures/initlinkedlist.png "Figura 3.21.7. Figura 5: O listă goală")

![Figura 6: O listă înlănțuită de numere întregi](pictures/basic-data-structures/linkedlist.png "Figura 3.21.8. Figura 6: O listă înlănțuită de numere întregi")

Metoda `is_empty`, arătată în [Listing 3.21.9](#3212-the-unorderedlist-class), verifică pur și simplu dacă capul listei este o referință către `None`. Rezultatul expresiei booleene `self.head == None` va fi adevărat doar dacă nu există noduri în lista înlănțuită. Pentru că o listă nouă este goală, constructorul și verificarea dacă lista e goală trebuie să fie în acord una cu cealaltă. Asta arată avantajul folosirii referinței `None` pentru a marca sfârșitul structurii înlănțuite. În Python, `None` poate fi comparat cu orice referință. Două referințe sunt egale dacă amândouă trimit la același obiect. Vom folosi asta des în metodele rămase.

```text title="Listing 3.21.9."
def is_empty(self):
    return self.head == None
```

Deci cum punem elemente în lista noastră? Trebuie să implementăm metoda `add`. Totuși, înainte de asta, trebuie să lămurim întrebarea importantă: unde punem elementul nou în lista înlănțuită? Pentru că această listă este neordonată, locul exact al elementului nou față de celelalte elemente aflate deja în listă nu are importanță. Elementul nou poate merge oriunde. Ținând cont de asta, are sens să punem elementul nou în locul cel mai ușor posibil.

Amintește-ți că structura de listă înlănțuită ne oferă un singur punct de intrare, capul listei. Toate celelalte noduri pot fi atinse doar accesând primul nod și urmând apoi legăturile `next`. Asta înseamnă că locul cel mai ușor în care putem adăuga nodul nou este chiar la cap, adică la începutul listei. Cu alte cuvinte, vom face din elementul nou primul element al listei, iar elementele existente vor trebui legate de acest nou prim element, ca să vină după el.

Lista înlănțuită arătată în [Figura 3.21.8](#linkedlist) a fost construită apelând de mai multe ori metoda `add`.

```text
>>> my_list.add(31)
>>> my_list.add(77)
>>> my_list.add(17)
>>> my_list.add(93)
>>> my_list.add(26)
>>> my_list.add(54)
```

Observă că, pentru că `31` este primul element adăugat în listă, el va ajunge în cele din urmă ultimul nod din lista înlănțuită, pentru că toate celelalte elemente sunt adăugate înaintea lui. De asemenea, pentru că `54` este ultimul element adăugat, el va deveni valoarea din primul nod al listei înlănțuite.

Metoda `add` este arătată în [Listing 3.21.10](#3212-the-unorderedlist-class). Fiecare element al listei trebuie să stea într-un obiect nod. Linia 2 creează un nod nou și pune elementul ca date ale lui. Acum trebuie să încheiem procesul legând nodul nou de structura existentă. Asta cere doi pași, cum se vede în [Figura 3.21.11](#addtohead). Pasul 1 (linia 3) schimbă referința `next` a nodului nou ca să trimită la vechiul prim nod al listei. Acum că restul listei a fost atașat corect de nodul nou, putem modifica capul listei ca să trimită la nodul nou. Instrucțiunea de atribuire de la linia 4 setează capul listei.

```python title="Listing 3.21.10."
def add(self, item):
    temp = Node(item)
    temp.set_next(self.head)
    self.head = temp
```

![Figura 7: Adăugarea unui nod nou se face în doi pași](pictures/basic-data-structures/addtohead.png "Figura 3.21.11. Figura 7: Adăugarea unui nod nou se face în doi pași")

Ordinea celor doi pași descriși mai sus este foarte importantă. Ce se întâmplă dacă ordinea liniilor 3 și 4 este inversată? Dacă modificarea capului listei are loc prima, rezultatul se poate vedea în [Figura 3.21.12](#wrongorder). Pentru că acel cap era singura referință externă către nodurile listei, toate nodurile inițiale sunt pierdute și nu mai pot fi accesate.

![Figura 8: Rezultatul inversării ordinii celor doi pași](pictures/basic-data-structures/wrongorder.png "Figura 3.21.12. Figura 8: Rezultatul inversării ordinii celor doi pași")

Următoarele metode pe care le vom implementa (`size`, `search` și `remove`) se bazează toate pe o tehnică numită **parcurgerea listei înlănțuite**. *Parcurgerea* înseamnă procesul de a vizita sistematic fiecare nod. Pentru asta folosim o referință externă care pornește de la primul nod din listă. Pe măsură ce vizităm fiecare nod, mutăm referința la nodul următor „parcurgând” referința către nodul următor.

Ca să implementăm metoda `size`, trebuie să parcurgem lista înlănțuită și să numărăm nodurile întâlnite. [Listing 3.21.13](#3212-the-unorderedlist-class) arată codul Python care numără nodurile din listă. Referința externă se numește `current` și este inițializată cu capul listei la linia 2. La începutul procesului nu am văzut niciun nod, așa că numărătoarea este setată la $0$. Liniile 4–6 implementează de fapt parcurgerea. Cât timp referința curentă nu a ajuns la sfârșitul listei (`None`), mutăm current la nodul următor prin instrucțiunea de atribuire de la linia 6. Din nou, posibilitatea de a compara o referință cu `None` este foarte utilă. De fiecare dată când current se mută la un nod nou, adăugăm $1$ la `count`. În final, `count` este returnat după ce iterația se oprește. [Figura 3.21.14](#traversal) arată acest proces pe măsură ce înaintează prin listă.

```python title="Listing 3.21.13."
def size(self):
    current = self.head
    count = 0
    while current is not None:
        count = count + 1
        current = current.next

    return count
```

![Figura 9: Parcurgerea listei înlănțuite de la cap până la sfârșit](pictures/basic-data-structures/traversal.png "Figura 3.21.14. Figura 9: Parcurgerea listei înlănțuite de la cap până la sfârșit")

Căutarea unei valori într-o listă neordonată implementată ca listă înlănțuită folosește tot tehnica parcurgerii. Pe măsură ce vizităm fiecare nod din lista înlănțuită, ne vom întreba dacă datele stocate acolo se potrivesc cu elementul pe care îl căutăm. În acest caz însă s-ar putea să nu fie nevoie să parcurgem lista până la capăt. De fapt, dacă ajungem la sfârșitul listei, înseamnă că elementul pe care îl căutăm nu este acolo. De asemenea, dacă găsim elementul, nu mai e nevoie să continuăm.

[Listing 3.21.15](#3212-the-unorderedlist-class) arată implementarea metodei `search`. Ca în metoda `size`, parcurgerea este inițializată să pornească de la capul listei (linia 2). Continuăm să iterăm prin listă cât timp mai sunt noduri de vizitat. Întrebarea de la linia 4 verifică dacă elementul de date se află în nodul curent. Dacă da, returnăm imediat `True`.

```python title="Listing 3.21.15."
def search(self, item):
    current = self.head
    while current is not None:
        if current.data == item:
            return True
        current = current.next

    return False
```

De exemplu, să apelăm metoda `search` căutând elementul 17.

```python
>>> my_list.search(17)
True
```

Pentru că `17` este în listă, procesul de parcurgere trebuie să ajungă doar până la nodul care conține `17`. În acel punct, condiția de la linia 4 devine `True` și returnăm rezultatul căutării. Acest proces se poate vedea în [Figura 3.21.16](#search).

![Figura 10: Căutare reușită a valorii 17](pictures/basic-data-structures/search.png "Figura 3.21.16. Figura 10: Căutare reușită a valorii 17")

Metoda `remove` cere doi pași logici. Mai întâi trebuie să parcurgem lista căutând elementul pe care vrem să îl scoatem. Odată ce găsim elementul, trebuie să îl scoatem. Dacă elementul nu este în listă, metoda noastră ar trebui să ridice un `ValueError`.

Primul pas seamănă foarte mult cu `search`. Pornind cu o referință externă setată la capul listei, parcurgem legăturile până descoperim elementul pe care îl căutăm.

Când elementul este găsit și ieșim din buclă, `current` va fi o referință către nodul care conține elementul de scos. Dar cum îl scoatem? O posibilitate ar fi să înlocuim valoarea elementului cu un marcaj care să arate că elementul nu mai este acolo. Problema acestei abordări este că numărul de noduri nu va mai corespunde cu numărul de elemente. Ar fi mult mai bine să scoatem elementul scoțând tot nodul.

Ca să scoatem nodul care conține elementul, trebuie să modificăm legătura din nodul anterior, astfel încât să trimită la nodul care vine după `current`. Din păcate, nu există nicio cale de a merge înapoi în lista înlănțuită. Pentru că `current` trimite la nodul aflat după nodul în care am vrea să facem schimbarea, e prea târziu ca să facem modificarea necesară.

Soluția acestei dileme este să folosim două referințe externe pe măsură ce parcurgem lista înlănțuită. `current` se va comporta exact ca înainte, marcând locul curent al parcurgerii. Noua referință, pe care o vom numi `previous`, va merge mereu cu un nod în urma lui `current`. Astfel, când `current` se oprește la nodul de scos, `previous` va trimite la locul potrivit din lista înlănțuită pentru modificare.

[Listing 3.21.17](#3212-the-unorderedlist-class) arată metoda `remove` completă. Liniile 2–3 dau valori inițiale celor două referințe. Observă că `current` pornește de la capul listei, ca în celelalte exemple de parcurgere. `previous`, în schimb, se presupune că merge mereu cu un nod în urma lui `current`. Din acest motiv, `previous` pornește cu valoarea `None`, pentru că nu există niciun nod înaintea capului (vezi [Figura 3.21.18](#removeinit)).

La liniile 6–7 verificăm dacă elementul stocat în nodul curent este elementul pe care vrem să îl scoatem. Dacă da, ieșim din buclă. Dacă nu găsim elementul, `previous` și `current` trebuie mutate amândouă cu un nod înainte. Din nou, ordinea acestor două instrucțiuni este esențială. `previous` trebuie mutat mai întâi cu un nod înainte, pe locul lui `current`. Abia apoi poate fi mutat `current`. Acest proces este numit adesea *mers de omidă* (inchworming), pentru că `previous` trebuie să îl ajungă din urmă pe `current` înainte ca `current` să înainteze. [Figura 3.21.19](#prevcurr) arată mișcarea lui `previous` și `current` pe măsură ce înaintează prin listă căutând nodul care conține valoarea 17.

```python title="Listing 3.21.17."
def remove(self, item):
    current = self.head
    previous = None

    while current is not None:
        if current.data == item:
            break
        previous = current
        current = current.next

    if current is None:
        raise ValueError("{} is not in the list".format(item))
    if previous is None:
        self.head = current.next
    else:
        previous.next = current.next
```

![Figura 11: Valorile inițiale ale referințelor previous și current](pictures/basic-data-structures/removeinit.png "Figura 3.21.18. Figura 11: Valorile inițiale ale referințelor previous și current")

![Figura 12: previous și current înaintează prin listă](pictures/basic-data-structures/prevcurr.png "Figura 3.21.19. Figura 12: previous și current înaintează prin listă")

După ce pasul de căutare din `remove` s-a încheiat, trebuie să scoatem nodul din lista înlănțuită. [Figura 3.21.20](#remove) arată legătura care trebuie modificată. Există însă un caz special de care trebuie să ne ocupăm. Dacă elementul de scos este chiar primul element din listă, atunci `current` va trimite la primul nod din lista înlănțuită. Asta înseamnă și că `previous` va fi `None`. Am spus mai devreme că `previous` va trimite la nodul a cărui referință către nodul următor trebuie modificată ca să încheiem scoaterea. În acest caz, nu `previous` trebuie schimbat, ci capul listei (vezi [Figura 3.21.21](#remove2)). Un alt caz special apare dacă elementul nu este în listă. În acest caz, `current is None` se evaluează la `True` și este ridicată o eroare.

![Figura 13: Scoaterea unui element din mijlocul listei](pictures/basic-data-structures/remove.png "Figura 3.21.20. Figura 13: Scoaterea unui element din mijlocul listei")

![Figura 14: Scoaterea primului nod din listă](pictures/basic-data-structures/remove2.png "Figura 3.21.21. Figura 14: Scoaterea primului nod din listă")

Linia 13 ne permite să verificăm dacă avem de-a face cu cazul special descris mai sus. Dacă `previous` nu s-a mișcat, va avea în continuare valoarea `None` când se iese din buclă. În acest caz, capul listei este modificat ca să trimită la nodul de după nodul curent (linia 14), ceea ce scoate de fapt primul nod din lista înlănțuită. Dacă însă `previous` nu este `None`, nodul de scos este undeva mai încolo în structura înlănțuită. În acest caz, referința `previous` ne dă nodul a cărui referință către nodul următor trebuie schimbată. Linia 16 modifică proprietatea `next` a lui `previous` ca să facă scoaterea. Observă că în ambele cazuri destinația schimbării de referință este `current.next`. O întrebare care apare des este dacă cele două cazuri arătate aici se descurcă și în situația în care elementul de scos este în ultimul nod al listei înlănțuite. Te lăsăm pe tine să te gândești la asta.

Poți încerca clasa `UnorderedList` în ActiveCode 1.

```python
class Node:
    """A node of a linked list"""

    def __init__(self, node_data):
        self._data = node_data
        self._next = None

    def get_data(self):
        """Get node data"""
        return self._data

    def set_data(self, node_data):
        """Set node data"""
        self._data = node_data

    data = property(get_data, set_data)

    def get_next(self):
        """Get next node"""
        return self._next

    def set_next(self, node_next):
        """Set next node"""
        self._next = node_next

    next = property(get_next, set_next)

    def __str__(self):
        """String"""
        return str(self._data)


class UnorderedList:
    def __init__(self):
        self.head = None

    def is_empty(self):
        return self.head == None

    def add(self, item):
        temp = Node(item)
        temp.set_next(self.head)
        self.head = temp

    def size(self):
        current = self.head
        count = 0
        while current is not None:
            count = count + 1
            current = current.next

        return count

    def search(self, item):
        current = self.head
        while current is not None:
            if current.data == item:
                return True
            current = current.next

        return False

    def remove(self, item):
        current = self.head
        previous = None

        while current is not None:
            if current.data == item:
                break
            previous = current
            current = current.next

        if current is None:
            raise ValueError("{} is not in the list".format(item))
        if previous is None:
            self.head = current.next
        else:
            previous.next = current.next


my_list = UnorderedList()

my_list.add(31)
my_list.add(77)
my_list.add(17)
my_list.add(93)
my_list.add(26)
my_list.add(54)

print(my_list.size())
print(my_list.search(93))
print(my_list.search(100))

my_list.add(100)
print(my_list.search(100))
print(my_list.size())

my_list.remove(54)
print(my_list.size())
my_list.remove(93)
print(my_list.size())
my_list.remove(31)
print(my_list.size())
print(my_list.search(93))

try:
    my_list.remove(27)
except ValueError as ve:
    print(ve)
```

Metodele rămase, `append`, `insert`, `index` și `pop`, sunt lăsate ca exerciții. Ține minte că fiecare dintre ele trebuie să țină cont dacă schimbarea are loc la capul listei sau în altă parte. De asemenea, `insert`, `index` și `pop` cer să numim pozițiile din listă. Vom presupune că numele pozițiilor sunt numere întregi care încep de la 0.

#### Verifică-te {#self-check-5}

Partea I: Implementează metoda append pentru UnorderedList. Care este complexitatea în timp a metodei pe care ai creat-o?

```python
class Node:
    """A node of a linked list"""

    def __init__(self, node_data):
        self._data = node_data
        self._next = None

    def get_data(self):
        """Get node data"""
        return self._data

    def set_data(self, node_data):
        """Set node data"""
        self._data = node_data

    data = property(get_data, set_data)

    def get_next(self):
        """Get next node"""
        return self._next

    def set_next(self, node_next):
        """Set next node"""
        self._next = node_next

    next = property(get_next, set_next)

    def __str__(self):
        """String"""
        return str(self._data)


class UnorderedList:
    def __init__(self):
        self.head = None

    def is_empty(self):
        return self.head == None

    def add(self, item):
        temp = Node(item)
        temp.set_next(self.head)
        self.head = temp

    def size(self):
        current = self.head
        count = 0
        while current is not None:
            count = count + 1
            current = current.next

        return count

    def search(self, item):
        current = self.head
        while current is not None:
            if current.data == item:
                return True
            current = current.next

        return False

    def remove(self, item):
        current = self.head
        previous = None

        while current is not None:
            if current.data == item:
                break
            previous = current
            current = current.next

        if current is None:
            raise ValueError("{} is not in the list".format(item))
        if previous is None:
            self.head = current.next
        else:
            previous.next = current.next


my_list = UnorderedList()
```

Partea a II-a: În problema anterioară, cel mai probabil ai creat o metodă append care este $O(n)$. Dacă adaugi o variabilă de instanță clasei UnorderedList, poți crea o metodă append care este $O(1)$. Modifică metoda append ca să fie $O(1)$. Ai grijă! Ca să faci asta cu adevărat corect, va trebui să iei în calcul câteva cazuri speciale care s-ar putea să te oblige să modifici și metoda add.

```python
class Node:
    """A node of a linked list"""

    def __init__(self, node_data):
        self._data = node_data
        self._next = None

    def get_data(self):
        """Get node data"""
        return self._data

    def set_data(self, node_data):
        """Set node data"""
        self._data = node_data

    data = property(get_data, set_data)

    def get_next(self):
        """Get next node"""
        return self._next

    def set_next(self, node_next):
        """Set next node"""
        self._next = node_next

    next = property(get_next, set_next)

    def __str__(self):
        """String"""
        return str(self._data)


class UnorderedList:
    def __init__(self):
        self.head = None

    def is_empty(self):
        return self.head == None

    def add(self, item):
        temp = Node(item)
        temp.set_next(self.head)
        self.head = temp

    def size(self):
        current = self.head
        count = 0
        while current is not None:
            count = count + 1
            current = current.next

        return count

    def search(self, item):
        current = self.head
        while current is not None:
            if current.data == item:
                return True
            current = current.next

        return False

    def remove(self, item):
        current = self.head
        previous = None

        while current is not None:
            if current.data == item:
                break
            previous = current
            current = current.next

        if current is None:
            raise ValueError("{} is not in the list".format(item))
        if previous is None:
            self.head = current.next
        else:
            previous.next = current.next


my_list = UnorderedList()
```

## 3.22 Tipul abstract de date listă ordonată {#322-the-ordered-list-abstract-data-type}

Vom discuta acum un tip de listă numit *listă ordonată*. De exemplu, dacă lista de numere întregi arătată mai sus ar fi o listă ordonată (în ordine crescătoare), atunci ar putea fi scrisă 17, 26, 31, 54, 77 și 93. Pentru că 17 este cel mai mic element, el ocupă prima poziție din listă. La fel, pentru că 93 este cel mai mare, el ocupă ultima poziție.

Structura unei liste ordonate este o colecție de elemente în care fiecare element are o poziție relativă bazată pe o anumită caracteristică a elementului. Ordinea este de obicei fie crescătoare, fie descrescătoare, iar noi presupunem că elementele listei au deja definită o operație de comparare cu sens. Multe dintre operațiile listei ordonate sunt aceleași cu ale listei neordonate.

- `OrderedList()` creează o listă ordonată nouă, goală. Nu are nevoie de parametri și returnează o listă goală.
- `add(item)` adaugă un element nou în listă, având grijă ca ordinea să fie păstrată. Are nevoie de element și nu returnează nimic. Presupune că elementul nu este deja în listă.
- `remove(item)` scoate elementul din listă. Are nevoie de element și modifică lista. Va ridica o eroare dacă elementul nu este în listă.
- `search(item)` caută elementul în listă. Are nevoie de element și returnează o valoare booleană.
- `is_empty()` verifică dacă lista este goală. Nu are nevoie de parametri și returnează o valoare booleană.
- `size()` returnează numărul de elemente din listă. Nu are nevoie de parametri și returnează un număr întreg.
- `index(item)` returnează poziția unui element în listă. Are nevoie de element și returnează indexul. Presupune că elementul este în listă.
- `pop()` scoate și returnează ultimul element din listă. Nu are nevoie de nimic și returnează un element. Presupune că lista are cel puțin un element.
- `pop(pos)` scoate și returnează elementul de pe poziția `pos`. Are nevoie de poziție și returnează elementul. Presupune că elementul este în listă.

## 3.23 Implementarea unei liste ordonate {#323-implementing-an-ordered-list}

Ca să implementăm lista ordonată, trebuie să ne amintim că pozițiile relative ale elementelor se bazează pe o anumită caracteristică. Lista ordonată de numere întregi dată mai sus (17, 26, 31, 54, 77 și 93) poate fi reprezentată printr-o structură înlănțuită, cum se vede în [Figura 3.23.1](#orderlinkedlist). Din nou, structura de noduri și legături este ideală pentru a reprezenta poziționarea relativă a elementelor.

![Figura 15: O listă înlănțuită ordonată](pictures/basic-data-structures/orderlinkedlist.png "Figura 3.23.1. Figura 15: O listă înlănțuită ordonată")

Ca să implementăm clasa `OrderedList`, vom folosi aceeași tehnică pe care am văzut-o mai devreme la listele neordonate. Încă o dată, o listă goală va fi marcată de o referință `head` către `None` (vezi [Listing 3.23.2](#323-implementing-an-ordered-list)).

```text title="Listing 3.23.2."
class OrderedList:
    def __init__(self):
        self.head = None
```

Când ne gândim la operațiile listei ordonate, ar trebui să observăm că metodele `is_empty` și `size` pot fi implementate la fel ca la listele neordonate, pentru că ele se ocupă doar de numărul de noduri din listă, fără să le pese de valorile efective ale elementelor. La fel, metoda `remove` va funcționa foarte bine, pentru că tot trebuie să găsim elementul și apoi să ocolim nodul prin legături ca să îl scoatem. Cele două metode rămase, `search` și `add`, vor avea nevoie de câteva modificări.

Căutarea într-o listă înlănțuită neordonată cerea să parcurgem nodurile unul câte unul până fie găseam elementul căutat, fie rămâneam fără noduri (`None`). Se dovedește că aceeași abordare ar merge și la lista ordonată și nu e nevoie de nicio schimbare dacă elementul este în listă. Totuși, în cazul în care elementul nu este în listă, putem profita de ordonare ca să oprim căutarea cât mai devreme.

De exemplu, [Figura 3.23.3](#orderedsearch) arată lista înlănțuită ordonată în timp ce o căutare caută valoarea 45. Pe măsură ce parcurgem lista, pornind de la capul ei, comparăm mai întâi cu 17. Pentru că 17 nu este elementul căutat, trecem la nodul următor, în acest caz 26. Nici acesta nu este ce vrem, așa că trecem la 31 și apoi la 54. Acum, în acest punct, ceva este diferit. Pentru că 54 nu este elementul căutat, vechea noastră strategie ar fi să mergem mai departe. Totuși, pentru că aceasta este o listă ordonată, nu va fi nevoie. Odată ce valoarea din nod devine mai mare decât elementul căutat, căutarea se poate opri și poate returna `False`. Nu există nicio posibilitate ca elementul să se afle mai încolo în lista înlănțuită.

![Figura 16: Căutarea într-o listă înlănțuită ordonată](pictures/basic-data-structures/orderedsearch.png "Figura 3.23.3. Figura 16: Căutarea într-o listă înlănțuită ordonată")

[Listing 3.23.4](#323-implementing-an-ordered-list) arată metoda `search` completă. Noua condiție discutată mai sus se adaugă ușor printr-o verificare în plus (linia 6). Putem continua să căutăm înainte în listă (linia 3). Dacă descoperim vreodată un nod care conține date mai mari decât elementul căutat, vom returna imediat `False`. Celelalte linii sunt identice cu cele ale căutării în lista neordonată.

```text title="Listing 3.23.4."
def search(self,item):
    current = self.head
    while current is not None:
        if current.data == item:
            return True
        if current.data > item:
            return False
        current = current.next

    return False
```

Cea mai importantă modificare de metodă va avea loc în `add`. Amintește-ți că, la listele neordonate, metoda `add` putea pur și simplu să pună un nod nou la capul listei. Era punctul de acces cel mai ușor. Din păcate, asta nu mai merge la listele ordonate. Acum este necesar să descoperim locul exact în care trebuie pus un element nou în lista ordonată existentă.

Presupune că avem lista ordonată formată din 17, 26, 54, 77 și 93 și vrem să adăugăm valoarea 31. Metoda `add` trebuie să decidă că elementul nou trebuie pus între 26 și 54. [Figura 3.23.5](#linkedlistinsert) arată configurația de care avem nevoie. Cum am explicat mai devreme, trebuie să parcurgem lista înlănțuită căutând locul în care va fi adăugat nodul nou. Știm că am găsit acel loc când fie rămânem fără noduri (`current` devine `None`), fie valoarea nodului curent devine mai mare decât elementul pe care vrem să îl adăugăm. În exemplul nostru, când vedem valoarea 54, ne oprim.

![Figura 17: Adăugarea unui element într-o listă înlănțuită ordonată](pictures/basic-data-structures/linkedlistinsert.png "Figura 3.23.5. Figura 17: Adăugarea unui element într-o listă înlănțuită ordonată")

Cum am văzut la listele neordonate, este nevoie de o referință suplimentară, numită tot `previous`, pentru că `current` nu ne va da acces la nodul care trebuie modificat. [Listing 3.23.6](#323-implementing-an-ordered-list) arată metoda `add` completă. Liniile 3–4 pregătesc cele două referințe externe, iar liniile 8–9 îi permit din nou lui `previous` să meargă cu un nod în urma lui `current` la fiecare trecere prin iterație. Condiția (linia 7) permite iterației să continue cât timp mai sunt noduri și valoarea din nodul curent nu este mai mare decât elementul. În ambele cazuri, când iterația se oprește, am găsit locul pentru nodul nou.

Restul metodei încheie procesul în doi pași arătat în [Figura 3.23.5](#linkedlistinsert). Odată ce a fost creat un nod nou pentru element, singura întrebare rămasă este dacă nodul nou va fi adăugat la începutul listei înlănțuite sau undeva la mijloc. Din nou, `previous is None` (linia 11) poate fi folosit ca să aflăm răspunsul.

```text title="Listing 3.23.6."
def add(self, item):
    """Add a new node"""
    current = self.head
    previous = None
    temp = Node(item)

    while current is not None and current.data < item:
        previous = current
        current = current.next

    if previous is None:
        temp.next = self.head
        self.head = temp
    else:
        temp.next = current
        previous.next = temp
```

Clasa `OrderedList`, cu metodele discutate până acum, poate fi găsită în ActiveCode 1. Lăsăm metodele rămase ca exerciții. Ar trebui să te gândești cu atenție dacă implementările de la lista neordonată vor funcționa, dat fiind că acum lista este ordonată.

```python
class Node:
    """A node of a linked list"""

    def __init__(self, node_data):
        self._data = node_data
        self._next = None

    def get_data(self):
        """Get node data"""
        return self._data

    def set_data(self, node_data):
        """Set node data"""
        self._data = node_data

    data = property(get_data, set_data)

    def get_next(self):
        """Get next node"""
        return self._next

    def set_next(self, node_next):
        """Set next node"""
        self._next = node_next

    next = property(get_next, set_next)

    def __str__(self):
        """String"""
        return str(self._data)


class OrderedList:
    """Ordered linked list implementation"""
    def __init__(self):
        self.head = None

    def search(self, item):
        """Search for a node with a specific value"""
        current = self.head
        while current is not None:
            if current.data == item:
                return True
            if current.data > item:
                return False
            current = current.next

        return False

    def add(self, item):
        """Add a new node"""
        current = self.head
        previous = None
        temp = Node(item)

        while current is not None and current.data < item:
            previous = current
            current = current.next

        if previous is None:
            temp.next = self.head
            self.head = temp
        else:
            temp.next = current
            previous.next = temp

    def is_empty(self):
        """Is the list empty"""
        return self.head == None

    def size(self):
        """Size of the list"""
        current = self.head
        count = 0
        while current is not None:
            count = count + 1
            current = current.next

        return count


my_list = OrderedList()
my_list.add(31)
my_list.add(77)
my_list.add(17)
my_list.add(93)
my_list.add(26)
my_list.add(54)

print(my_list.size())
print(my_list.search(93))
print(my_list.search(100))
```

### 3.23.1 Analiza listelor înlănțuite {#3231-analysis-of-linked-lists}

Ca să analizăm complexitatea operațiilor pe lista înlănțuită, trebuie să ne gândim dacă ele cer o parcurgere. Să luăm o listă înlănțuită care are $n$ noduri. Metoda `is_empty` este $O(1)$, pentru că cere un singur pas ca să verifice dacă referința head este `None`. `size`, pe de altă parte, va cere întotdeauna $n$ pași, pentru că nu există nicio cale de a ști câte noduri sunt în lista înlănțuită fără să o parcurgi de la cap până la sfârșit. Prin urmare, `size` este $O(n)$. Adăugarea unui element într-o listă neordonată va fi întotdeauna $O(1)$, pentru că pur și simplu punem nodul nou la capul listei înlănțuite. Totuși, `search` și `remove`, precum și `add` la o listă ordonată, cer toate procesul de parcurgere. Deși în medie s-ar putea să trebuiască să parcurgă doar jumătate din noduri, aceste metode sunt toate $O(n)$, pentru că în cazul cel mai rău fiecare va procesa fiecare nod din listă.

Poate ai observat și că performanța acestei implementări diferă de performanța reală dată mai devreme pentru listele Python. Asta sugerează că listele Python nu sunt implementate ca liste înlănțuite. Implementarea reală a unei liste Python se bazează pe noțiunea de array. Discutăm asta mai în detaliu în ultimul capitol.

## 3.24 Rezumat {#324-summary}

- Structurile de date liniare își păstrează datele într-un mod ordonat.
- Stivele sunt structuri de date simple care păstrează o ordonare LIFO (ultimul intrat, primul ieșit).
- Operațiile fundamentale ale unei stive sunt `push`, `pop` și `is_empty`.
- Cozile sunt structuri de date simple care păstrează o ordonare FIFO (primul intrat, primul ieșit).
- Operațiile fundamentale ale unei cozi sunt `enqueue`, `dequeue` și `is_empty`.
- Prefixată, infixată și postfixată sunt toate moduri de a scrie expresii.
- Stivele sunt foarte utile pentru proiectarea algoritmilor care evaluează și traduc expresii.
- Stivele pot oferi o proprietate de inversare.
- Cozile pot ajuta la construirea simulărilor de timp.
- Simulările folosesc generatoare de numere aleatoare ca să creeze o situație din viața reală și ne permit să răspundem la întrebări de tipul „ce-ar fi dacă”.
- Deque-urile sunt structuri de date care permit un comportament hibrid, ca al stivelor și al cozilor.
- Operațiile fundamentale ale unui deque sunt `add_front`, `add_rear`, `remove_front`, `remove_rear` și `is_empty`.
- Listele sunt colecții de elemente în care fiecare element are o poziție relativă.
- O implementare cu listă înlănțuită păstrează ordinea logică fără să impună cerințe de stocare fizică.
- Modificarea capului listei înlănțuite este un caz special.

## 3.25 Termeni cheie {#325-key-terms}

**Tabelul 3.25.1.**

|  |  |  |
| --- | --- | --- |
| paranteze echilibrate | ultimul intrat, primul ieșit (LIFO) | postfixat |
| câmp de date | structură de date liniară | precedență |
| deque | listă înlănțuită | prefixat |
| primul intrat, primul ieșit (FIFO) | parcurgerea listei înlănțuite | coadă |
| complet parantezat | listă | simulare |
| capul listei | nod | stivă |
| infixat | palindrom |  |
