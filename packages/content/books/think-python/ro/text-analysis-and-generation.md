Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Analiza și generarea textului {#text-analysis-and-generation}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap12.ipynb)

Până aici am acoperit structurile de date de bază din Python (liste, dicționare și tupluri) și câțiva algoritmi care le folosesc.
În acest capitol le vom folosi ca să explorăm analiza textului și generarea Markov:

* Analiza textului este un mod de a descrie relațiile statistice dintre cuvintele unui document, de exemplu probabilitatea ca un cuvânt să fie urmat de altul, iar

* Generarea Markov este un mod de a genera text nou, cu cuvinte și expresii asemănătoare cu cele din textul original.

Acești algoritmi seamănă cu unele părți ale unui model mare de limbaj (Large Language Model, LLM), care este componenta cheie a unui chatbot.

Vom începe prin a număra de câte ori apare fiecare cuvânt într-o carte.
Apoi ne vom uita la perechi de cuvinte și vom face o listă cu cuvintele care pot urma după fiecare cuvânt.
Vom face o versiune simplă a unui generator Markov, iar ca exercițiu vei avea ocazia să faci o versiune mai generală.

## Cuvinte unice {#unique-words}

Ca prim pas spre analiza textului, hai să citim o carte, *The Strange Case Of Dr. Jekyll And Mr. Hyde* (Ciudatul caz al doctorului Jekyll și al domnului Hyde) de Robert Louis Stevenson, și să numărăm cuvintele unice.
Instrucțiunile pentru descărcarea cărții sunt în notebook-ul acestui capitol.

```python
filename = 'dr_jekyll.txt'
```

Vom folosi o buclă `for` ca să citim liniile din fișier și `split` ca să împărțim liniile în cuvinte.
Apoi, ca să ținem evidența cuvintelor unice, vom păstra fiecare cuvânt ca o cheie într-un dicționar.

Argumentul cu nume `encoding='utf-8'` nu apare în cartea tipărită.
E nevoie de el doar pe Windows.

```python
unique_words = {}
for line in open(filename, encoding='utf-8'):
    seq = line.split()
    for word in seq:
        unique_words[word] = 1

len(unique_words)
```

```text
6040
```

Lungimea dicționarului este numărul de cuvinte unice, cam `6000` dacă le numărăm așa.
Dar dacă ne uităm la ele, vom vedea că unele nu sunt cuvinte adevărate.

De exemplu, hai să ne uităm la cele mai lungi cuvinte din `unique_words`.
Putem folosi `sorted` ca să sortăm cuvintele, dându-i funcția `len` ca argument cu nume, astfel încât cuvintele să fie sortate după lungime.

```python
sorted(unique_words, key=len)[-5:]
```

```text
['chocolate-coloured',
 'superiors—behold!”',
 'coolness—frightened',
 'gentleman—something',
 'pocket-handkerchief.']
```

Indexul slice-ului, `[-5:]`, selectează ultimele `5` elemente din lista sortată, care sunt cele mai lungi cuvinte.

Lista conține câteva cuvinte care chiar sunt lungi, cum ar fi „circumscription”, și câteva cuvinte cu cratimă, cum ar fi „chocolate-coloured”.
Dar unele dintre cele mai lungi „cuvinte” sunt de fapt două cuvinte despărțite de o linie de pauză.
Iar alte cuvinte conțin semne de punctuație, cum ar fi puncte, semne de exclamare și ghilimele.

Așa că, înainte să mergem mai departe, hai să ne ocupăm de liniile de pauză și de celelalte semne de punctuație.

## Punctuația {#punctuation}

Ca să identificăm cuvintele din text, trebuie să rezolvăm două probleme:

* Când într-o linie apare o linie de pauză, ar trebui s-o înlocuim cu un spațiu. Apoi, când folosim `split`, cuvintele vor fi despărțite.

* După ce despărțim cuvintele, putem folosi `strip` ca să eliminăm punctuația.

Pentru prima problemă putem folosi funcția următoare, care primește un string, înlocuiește liniile de pauză cu spații, împarte string-ul și returnează lista rezultată.

```python
def split_line(line):
    return line.replace('—', ' ').split()
```

Observă că `split_line` înlocuiește doar liniile de pauză (dashes), nu și cratimele (hyphens).
Iată un exemplu.

```python
split_line('coolness—frightened')
```

```text
['coolness', 'frightened']
```

Acum, ca să eliminăm punctuația de la începutul și de la sfârșitul fiecărui cuvânt, putem folosi `strip`, dar avem nevoie de o listă cu caracterele considerate semne de punctuație.

Caracterele din string-urile Python sunt în Unicode, un standard internațional folosit ca să reprezinte literele din aproape toate alfabetele, cifre, simboluri, semne de punctuație și altele.
Modulul `unicodedata` are o funcție `category` pe care o putem folosi ca să aflăm care caractere sunt semne de punctuație.
Dacă îi dai o literă, returnează un string cu informații despre categoria din care face parte litera.

```python
import unicodedata

unicodedata.category('A')
```

```text
'Lu'
```

String-ul de categorie al lui `'A'` este `'Lu'`. `'L'` înseamnă că este o literă, iar `'u'` înseamnă că este majusculă (uppercase).

String-ul de categorie al lui `'.'` este `'Po'`. `'P'` înseamnă că este un semn de punctuație, iar `'o'` înseamnă că subcategoria lui este „other” (altele).

```python
unicodedata.category('.')
```

```text
'Po'
```

Putem găsi semnele de punctuație din carte căutând caracterele ale căror categorii încep cu `'P'`.
Bucla următoare păstrează semnele de punctuație unice într-un dicționar.

```python
punc_marks = {}
for line in open(filename, encoding='utf-8'):
    for char in line:
        category = unicodedata.category(char)
        if category.startswith('P'):
            punc_marks[char] = 1
```

Ca să facem o listă de semne de punctuație, putem uni cheile dicționarului într-un string.

```python
punctuation = ''.join(punc_marks)
print(punctuation)
```

```text
.’;,-“”:?—‘!()_
```

Acum că știm care caractere din carte sunt semne de punctuație, putem scrie o funcție care primește un cuvânt, elimină punctuația de la început și de la sfârșit și îl transformă în litere mici.

```python
def clean_word(word):
    return word.strip(punctuation).lower()
```

Iată un exemplu.

```python
clean_word('“Behold!”')
```

```text
'behold'
```

Pentru că `strip` elimină caractere doar de la început și de la sfârșit, nu se atinge de cuvintele cu cratimă.

```python
clean_word('pocket-handkerchief')
```

```text
'pocket-handkerchief'
```

Acum iată o buclă care folosește `split_line` și `clean_word` ca să identifice cuvintele unice din carte.

```python
unique_words2 = {}
for line in open(filename, encoding='utf-8'):
    for word in split_line(line):
        word = clean_word(word)
        unique_words2[word] = 1

len(unique_words2)
```

```text
4005
```

Cu această definiție mai strictă a ceea ce este un cuvânt, avem cam 4000 de cuvinte unice.
Și putem confirma că lista celor mai lungi cuvinte a fost curățată.

```python
sorted(unique_words2, key=len)[-5:]
```

```text
['circumscription',
 'unimpressionable',
 'fellow-creatures',
 'chocolate-coloured',
 'pocket-handkerchief']
```

Acum hai să vedem de câte ori este folosit fiecare cuvânt.

## Frecvența cuvintelor {#word-frequencies}

Bucla următoare calculează frecvența fiecărui cuvânt unic.

```python
word_counter = {}
for line in open(filename, encoding='utf-8'):
    for word in split_line(line):
        word = clean_word(word)
        if word not in word_counter:
            word_counter[word] = 1
        else:
            word_counter[word] += 1
```

Prima dată când vedem un cuvânt, îi inițializăm frecvența cu `1`. Dacă vedem din nou același cuvânt mai târziu, îi incrementăm frecvența.

Ca să vedem care cuvinte apar cel mai des, putem folosi `items` ca să luăm perechile cheie-valoare din `word_counter` și să le sortăm după al doilea element al perechii, care este frecvența.
Mai întâi vom defini o funcție care selectează al doilea element.

```python
def second_element(t):
    return t[1]
```

Acum putem folosi `sorted` cu două argumente cu nume:

* `key=second_element` înseamnă că elementele vor fi sortate după frecvențele cuvintelor.

* `reverse=True` înseamnă că elementele vor fi sortate în ordine inversă, cu cele mai frecvente cuvinte la început.

```python
items = sorted(word_counter.items(), key=second_element, reverse=True)
```

Iată cele cinci cuvinte cele mai frecvente.

```python
for word, freq in items[:5]:
    print(freq, word, sep='\t')
```

```text
1614	the
972	and
941	of
640	to
640	i
```

În secțiunea următoare vom încapsula această buclă într-o funcție.
Și o vom folosi ca să prezentăm ceva nou: parametrii opționali.

## Parametri opționali {#optional-parameters}

Am folosit deja funcții predefinite care primesc parametri opționali.
De exemplu, `round` primește un parametru opțional numit `ndigits`, care arată câte zecimale să păstreze.

```python
round(3.141592653589793, ndigits=3)
```

```text
3.142
```

Dar nu e vorba doar de funcțiile predefinite. Putem scrie și noi funcții cu parametri opționali.
De exemplu, funcția următoare primește doi parametri, `word_counter` și `num`.

```python
def print_most_common(word_counter, num=5):
    items = sorted(word_counter.items(), key=second_element, reverse=True)

    for word, freq in items[:num]:
        print(freq, word, sep='\t')
```

Al doilea parametru arată ca o instrucțiune de atribuire, dar nu este. Este un parametru opțional.

Dacă apelezi această funcție cu un singur argument, `num` primește **valoarea implicită**, care este `5`.

```python
print_most_common(word_counter)
```

```text
1614	the
972	and
941	of
640	to
640	i
```

Dacă apelezi această funcție cu două argumente, al doilea argument este atribuit lui `num` în locul valorii implicite.

```python
print_most_common(word_counter, 3)
```

```text
1614	the
972	and
941	of
```

În acest caz, am spune că argumentul opțional **suprascrie** valoarea implicită.

Dacă o funcție are și parametri obligatorii, și parametri opționali, toți parametrii obligatorii trebuie să vină primii, urmați de cei opționali.

## Scăderea dicționarelor {#dictionary-subtraction}

Să presupunem că vrem să verificăm ortografia unei cărți, adică să găsim o listă de cuvinte care s-ar putea să fie scrise greșit.
Un mod de a face asta este să găsim cuvintele din carte care nu apar într-o listă de cuvinte valide.
În capitolele anterioare am folosit o listă de cuvinte considerate valide în jocuri de cuvinte precum Scrabble.
Acum vom folosi această listă ca să-i verificăm ortografia lui Robert Louis Stevenson.

Putem privi această problemă ca pe o scădere de mulțimi, adică vrem să găsim toate cuvintele dintr-o mulțime (cuvintele din carte) care nu sunt în cealaltă (cuvintele din listă).

Ca și până acum, putem citi conținutul fișierului `words.txt` și îl putem împărți într-o listă de string-uri.

```python
word_list = open('words.txt').read().split()
```

Apoi vom păstra cuvintele ca chei într-un dicționar, ca să putem folosi operatorul `in` și să verificăm repede dacă un cuvânt este valid.

```python
valid_words = {}
for word in word_list:
    valid_words[word] = 1
```

Acum, ca să identificăm cuvintele care apar în carte, dar nu și în lista de cuvinte, vom folosi `subtract`, care primește două dicționare ca parametri și returnează un dicționar nou care conține toate cheile din primul care nu sunt în celălalt.

```python
def subtract(d1, d2):
    res = {}
    for key in d1:
        if key not in d2:
            res[key] = d1[key]
    return res
```

Iată cum o folosim.

```python
diff = subtract(word_counter, valid_words)
```

Ca să luăm un eșantion de cuvinte care s-ar putea să fie scrise greșit, putem afișa cele mai frecvente cuvinte din `diff`.

```python
print_most_common(diff)
```

```text
640	i
628	a
128	utterson
124	mr
98	hyde
```

Cele mai frecvente cuvinte „scrise greșit” sunt mai ales nume și câteva cuvinte dintr-o singură literă (domnul Utterson este prietenul și avocatul doctorului Jekyll).

Dacă alegem cuvintele care apar o singură dată, e mai probabil să fie greșeli de scriere adevărate.
Putem face asta parcurgând elementele și făcând o listă cu cuvintele care au frecvența `1`.

```python
singletons = []
for word, freq in diff.items():
    if freq == 1:
        singletons.append(word)
```

Iată ultimele câteva elemente ale listei.

```python
singletons[-5:]
```

```text
['gesticulated', 'abjection', 'circumscription', 'reindue', 'fearstruck']
```

Cele mai multe sunt cuvinte valide care nu sunt în lista de cuvinte.
Dar `'reindue'` pare să fie o greșeală de scriere pentru `'reinduce'`, așa că măcar am găsit o greșeală adevărată.

## Numere aleatoare {#random-numbers}

Ca pas spre generarea de text Markov, vom alege acum o secvență aleatoare de cuvinte din `word_counter`.
Dar mai întâi hai să vorbim despre caracterul aleator.

Dacă primesc aceleași date de intrare, cele mai multe programe sunt **deterministe**, ceea ce înseamnă că generează de fiecare dată aceleași rezultate.
De obicei, determinismul e un lucru bun, pentru că ne așteptăm ca același calcul să dea același rezultat.
Totuși, pentru unele aplicații vrem ca un calculator să fie imprevizibil.
Jocurile sunt un exemplu, dar mai sunt și altele.

Se pare că e greu să faci un program cu adevărat nedeterminist, dar există moduri de a-l imita.
Unul este să folosești algoritmi care generează numere **pseudoaleatoare**.
Numerele pseudoaleatoare nu sunt cu adevărat aleatoare, pentru că sunt generate de un calcul determinist, dar doar uitându-te la numere e aproape imposibil să le deosebești de cele aleatoare.

Modulul `random` are funcții care generează numere pseudoaleatoare, pe care de acum încolo le voi numi pur și simplu „aleatoare”.
Îl putem importa așa.

```python
import random
```

Modulul `random` are o funcție numită `choice`, care alege la întâmplare un element dintr-o listă, fiecare element având aceeași probabilitate să fie ales.

```python
t = [1, 2, 3]
random.choice(t)
```

```text
1
```

Dacă apelezi funcția din nou, s-ar putea să primești din nou același element, sau unul diferit.

```python
random.choice(t)
```

```text
2
```

Pe termen lung, ne așteptăm să primim fiecare element de aproximativ același număr de ori.

Dacă folosești `choice` cu un dicționar, primești un `KeyError`.

```python
random.choice(word_counter)
```

```text
KeyError: 422
```

Ca să alegi o cheie la întâmplare, trebuie să pui cheile într-o listă și apoi să apelezi `choice`.

```python
words = list(word_counter)
random.choice(words)
```

```text
'posture'
```

Dacă generăm o secvență aleatoare de cuvinte, nu prea are sens.

```python
for i in range(6):
    word = random.choice(words)
    print(word, end=' ')
```

```text
ill-contained written apocryphal nor busy spoke 
```

O parte din problemă este că nu ținem cont că unele cuvinte sunt mai frecvente decât altele.
Rezultatele vor fi mai bune dacă alegem cuvintele cu „ponderi” diferite, astfel încât unele să fie alese mai des decât altele.

Dacă folosim valorile din `word_counter` ca ponderi, fiecare cuvânt este ales cu o probabilitate care depinde de frecvența lui.

```python
weights = word_counter.values()
```

Modulul `random` mai are o funcție, numită `choices`, care primește ponderile ca argument opțional.

```python
random.choices(words, weights=weights)
```

```text
['than']
```

Și mai primește un argument opțional, `k`, care precizează câte cuvinte să selecteze.

```python
random_words = random.choices(words, weights=weights, k=6)
random_words
```

```text
['reach', 'streets', 'edward', 'a', 'said', 'to']
```

Rezultatul este o listă de string-uri pe care le putem uni în ceva care seamănă mai mult cu o propoziție.

```python
' '.join(random_words)
```

```text
'reach streets edward a said to'
```

Dacă alegi la întâmplare cuvinte din carte, îți faci o idee despre vocabular, dar un șir de cuvinte aleatoare rareori are sens, pentru că nu există nicio legătură între cuvintele care vin unul după altul.
De exemplu, într-o propoziție adevărată te aștepți ca un articol precum „the” să fie urmat de un adjectiv sau de un substantiv, și probabil nu de un verb sau de un adverb.
Așa că pasul următor este să ne uităm la aceste legături dintre cuvinte.

## Bigrame {#bigrams}

În loc să ne uităm la câte un cuvânt pe rând, acum ne vom uita la secvențe de două cuvinte, numite **bigrame**.
O secvență de trei cuvinte se numește **trigramă**, iar o secvență cu un număr oarecare de cuvinte se numește **n-gramă**.

Hai să scriem un program care găsește toate bigramele din carte și de câte ori apare fiecare.
Ca să păstrăm rezultatele, vom folosi un dicționar în care

* Cheile sunt tupluri de string-uri care reprezintă bigrame, iar

* Valorile sunt numere întregi care reprezintă frecvențe.

Hai să-l numim `bigram_counter`.

```python
bigram_counter = {}
```

Funcția următoare primește ca parametru o listă de două string-uri.
Mai întâi face un tuplu din cele două string-uri, care poate fi folosit drept cheie într-un dicționar.
Apoi adaugă cheia în `bigram_counter`, dacă nu există, sau îi incrementează frecvența, dacă există.

```python
def count_bigram(bigram):
    key = tuple(bigram)
    if key not in bigram_counter:
        bigram_counter[key] = 1
    else:
        bigram_counter[key] += 1
```

Pe măsură ce parcurgem cartea, trebuie să ținem evidența fiecărei perechi de cuvinte consecutive.
Așa că, dacă vedem secvența „man is not truly one”, vom adăuga bigramele „man is”, „is not”, „not truly” și așa mai departe.

Ca să ținem evidența acestor bigrame, vom folosi o listă numită `window` (fereastră), pentru că seamănă cu o fereastră care alunecă peste paginile cărții și arată doar două cuvinte odată.
La început, `window` este goală.

```python
window = []
```

Vom folosi funcția următoare ca să procesăm cuvintele unul câte unul.

```python
def process_word(word):
    window.append(word)
    
    if len(window) == 2:
        count_bigram(window)
        window.pop(0)
```

Prima dată când este apelată, această funcție adaugă cuvântul primit în `window`.
Pentru că în fereastră este un singur cuvânt, încă nu avem o bigramă, așa că funcția se termină.

A doua oară când este apelată, și de fiecare dată după aceea, adaugă un al doilea cuvânt în `window`.
Pentru că în fereastră sunt două cuvinte, apelează `count_bigram` ca să țină evidența numărului de apariții ale fiecărei bigrame.
Apoi folosește `pop` ca să scoată primul cuvânt din fereastră.

Programul următor parcurge cuvintele din carte și le procesează unul câte unul.

```python
for line in open(filename, encoding='utf-8'):
    for word in split_line(line):
        word = clean_word(word)
        process_word(word)
```

Rezultatul este un dicționar care asociază fiecărei bigrame numărul de apariții.
Putem folosi `print_most_common` ca să vedem cele mai frecvente bigrame.

```python
print_most_common(bigram_counter)
```

```text
178	('of', 'the')
139	('in', 'the')
94	('it', 'was')
80	('and', 'the')
73	('to', 'the')
```

Uitându-ne la aceste rezultate, ne putem face o idee despre care perechi de cuvinte au cele mai mari șanse să apară împreună.
Putem folosi rezultatele și ca să generăm text aleator, așa.

```python
bigrams = list(bigram_counter)
weights = bigram_counter.values()
random_bigrams = random.choices(bigrams, weights=weights, k=6)
```

`bigrams` este o listă cu bigramele care apar în cărți.
`weights` este o listă cu frecvențele lor, așa că `random_bigrams` este un eșantion în care probabilitatea ca o bigramă să fie selectată este proporțională cu frecvența ei.

Iată rezultatele.

```python
for pair in random_bigrams:
    print(' '.join(pair), end=' ')
```

```text
to suggest this preface to detain fact is above all the laboratory 
```

Acest mod de a genera text e mai bun decât alegerea unor cuvinte aleatoare, dar tot nu prea are sens.

## Analiza Markov {#markov-analysis}

Putem face mai bine cu analiza textului prin lanțuri Markov, care calculează, pentru fiecare cuvânt dintr-un text, lista cuvintelor care vin după el.
Ca exemplu, vom analiza aceste versuri din cântecul celor de la Monty Python *Eric, the Half a Bee*:

```python
song = """
Half a bee, philosophically,
Must, ipso facto, half not be.
But half the bee has got to be
Vis a vis, its entity. D'you see?
"""
```

Ca să păstrăm rezultatele, vom folosi un dicționar care asociază fiecărui cuvânt lista cuvintelor care îl urmează.

```python
successor_map = {}
```

Ca exemplu, hai să începem cu primele două cuvinte ale cântecului.

```python
first = 'half'
second = 'a'
```

Dacă primul cuvânt nu este în `successor_map`, trebuie să adăugăm un element nou care asociază primului cuvânt o listă ce conține al doilea cuvânt.

```python
successor_map[first] = [second]
successor_map
```

```text
{'half': ['a']}
```

Dacă primul cuvânt este deja în dicționar, îl putem căuta ca să luăm lista succesorilor văzuți până acum și să adăugăm succesorul nou.

```python
first = 'half'
second = 'not'

successor_map[first].append(second)
successor_map
```

```text
{'half': ['a', 'not']}
```

Funcția următoare încapsulează acești pași.

```python
def add_bigram(bigram):
    first, second = bigram
    
    if first not in successor_map:
        successor_map[first] = [second]
    else:
        successor_map[first].append(second)
```

Dacă aceeași bigramă apare de mai multe ori, al doilea cuvânt este adăugat în listă de mai multe ori.
Așa, `successor_map` ține evidența numărului de apariții ale fiecărui succesor.

Ca în secțiunea anterioară, vom folosi o listă numită `window` ca să păstrăm perechile de cuvinte consecutive.
Și vom folosi funcția următoare ca să procesăm cuvintele unul câte unul.

```python
def process_word_bigram(word):
    window.append(word)
    
    if len(window) == 2:
        add_bigram(window)
        window.pop(0)
```

Iată cum o folosim ca să procesăm cuvintele din cântec.

```python
successor_map = {}
window = []

for word in song.split():
    word = clean_word(word)
    process_word_bigram(word)
```

Și iată rezultatele.

```python
successor_map
```

```text
{'half': ['a', 'not', 'the'],
 'a': ['bee', 'vis'],
 'bee': ['philosophically', 'has'],
 'philosophically': ['must'],
 'must': ['ipso'],
 'ipso': ['facto'],
 'facto': ['half'],
 'not': ['be'],
 'be': ['but', 'vis'],
 'but': ['half'],
 'the': ['bee'],
 'has': ['got'],
 'got': ['to'],
 'to': ['be'],
 'vis': ['a', 'its'],
 'its': ['entity'],
 'entity': ["d'you"],
 "d'you": ['see']}
```

Cuvântul `'half'` poate fi urmat de `'a'`, `'not'` sau `'the'`.
Cuvântul `'a'` poate fi urmat de `'bee'` sau `'vis'`.
Cele mai multe dintre celelalte cuvinte apar o singură dată, așa că sunt urmate de un singur cuvânt.

Acum hai să analizăm cartea.

```python
successor_map = {}
window = []

for line in open(filename, encoding='utf-8'):
    for word in split_line(line):
        word = clean_word(word)
        process_word_bigram(word)
```

Putem căuta orice cuvânt și găsi cuvintele care pot veni după el.

```python
successor_map['going']
```

```text
['east', 'in', 'to', 'to', 'up', 'to', 'of']
```

În această listă de succesori, observă că cuvântul `'to'` apare de trei ori. Ceilalți succesori apar o singură dată.

## Generarea textului {#generating-text}

Putem folosi rezultatele din secțiunea anterioară ca să generăm text nou, cu aceleași legături între cuvintele consecutive ca în original.
Iată cum funcționează:

* Pornind de la orice cuvânt care apare în text, căutăm succesorii lui posibili și alegem unul la întâmplare.

* Apoi, pentru cuvântul ales, căutăm succesorii lui posibili și alegem unul la întâmplare.

Putem repeta acest proces ca să generăm oricâte cuvinte vrem.
Ca exemplu, hai să pornim de la cuvântul `'although'`.
Iată cuvintele care pot veni după el.

```python
word = 'although'
successors = successor_map[word]
successors
```

```text
['i', 'a', 'it', 'the', 'we', 'they', 'i']
```

Putem folosi `choice` ca să alegem din listă cu probabilitate egală.

```python
word = random.choice(successors)
word
```

```text
'i'
```

Dacă același cuvânt apare de mai multe ori în listă, are șanse mai mari să fie selectat.

Repetând acești pași, putem folosi bucla următoare ca să generăm un șir mai lung.

```python
for i in range(10):
    successors = successor_map[word]
    word = random.choice(successors)
    print(word, end=' ')
```

```text
continue to hesitate and swallowed the smile withered from that 
```

Rezultatul sună mai mult a propoziție adevărată, dar tot nu prea are sens.

Putem face mai bine dacă folosim mai mult de un cuvânt drept cheie în `successor_map`.
De exemplu, putem face un dicționar care asociază fiecărei bigrame, sau trigrame, lista cuvintelor care vin după ea.
Ca exercițiu, vei avea ocazia să implementezi această analiză și să vezi cum arată rezultatele.

## Debugging {#debugging}

Acum scriem programe mai consistente și s-ar putea să observi că petreci mai mult timp făcând debugging.
Dacă te-ai blocat la un bug dificil, iată câteva lucruri pe care să le încerci:

* Citire (reading): Examinează-ți codul, citește-l din nou pentru tine și verifică dacă spune ce ai vrut să spună.

* Rulare (running): Experimentează făcând modificări și rulând versiuni diferite. Deseori, dacă afișezi ce trebuie în locul potrivit din program, problema devine evidentă, dar uneori trebuie să construiești o schelă (scaffolding).

* Rumegare (ruminating): Ia-ți puțin timp să te gândești! Ce fel de eroare este: de sintaxă, la rulare
    sau semantică? Ce informații poți afla din mesajele de eroare
    sau din ce afișează programul? Ce fel de eroare ar putea provoca
    problema pe care o vezi? Ce ai schimbat ultima dată, înainte să
    apară problema?

* Rubber-ducking: Dacă îi explici problema altcuiva, uneori găsești
    răspunsul înainte să termini de pus întrebarea. Deseori nu ai nevoie
    de cealaltă persoană; poți vorbi pur și simplu cu o rățușcă de cauciuc. De aici
    vine și strategia binecunoscută numită **rubber duck
    debugging** (debugging cu rățușca de cauciuc). Nu inventez. Vezi
    <https://en.wikipedia.org/wiki/Rubber_duck_debugging>.

* Retragere (retreating): La un moment dat, cel mai bun lucru pe care îl poți face este să dai înapoi, anulând modificările
    recente, până ajungi la un program care funcționează. Apoi poți începe să reconstruiești.

* Odihnă (resting): Dacă îi dai creierului o pauză, uneori o să găsească el problema în locul tău.

Programatorii începători se blochează uneori într-una dintre aceste activități și le uită pe celelalte. Fiecare activitate are felul ei de a da greș.

De exemplu, citirea codului funcționează dacă problema este o greșeală de tastare, dar nu și dacă problema este o neînțelegere a conceptelor.
Dacă nu înțelegi ce face programul tău, poți să-l citești de 100 de ori și tot nu vei vedea eroarea, pentru că eroarea e în capul tău.

Experimentele pot funcționa, mai ales dacă rulezi teste mici și simple.
Dar dacă faci experimente fără să te gândești sau fără să-ți citești codul, poate dura mult până îți dai seama ce se întâmplă.

Trebuie să-ți iei timp să te gândești. Debugging-ul seamănă cu o știință experimentală. Ar trebui să ai cel puțin o ipoteză despre care este problema. Dacă există două sau mai multe posibilități, încearcă să te gândești la un test care ar elimina una dintre ele.

Dar chiar și cele mai bune tehnici de debugging vor da greș dacă sunt prea multe
erori sau dacă codul pe care încerci să-l repari este prea mare și complicat.
Uneori, cea mai bună variantă este să te retragi și să simplifici programul până
ajungi din nou la ceva care funcționează.

Programatorii începători nu prea vor să se retragă, pentru că nu suportă
să șteargă o linie de cod (chiar dacă e greșită). Dacă te face să
te simți mai bine, copiază-ți programul în alt fișier înainte să începi
să-l reduci. Apoi poți copia înapoi bucățile una câte una.

Ca să găsești un bug greu ai nevoie de citire, rulare, rumegare, retragere și uneori odihnă.
Dacă te blochezi la una dintre aceste activități, încearcă-le pe celelalte.

## Glosar {#glossary}

**valoare implicită (default value):**
Valoarea atribuită unui parametru dacă nu se dă niciun argument.

**a suprascrie (override):**
 A înlocui o valoare implicită cu un argument.

**determinist (deterministic):**
 Un program determinist face același lucru de fiecare dată când rulează, dacă primește aceleași date de intrare.

**pseudoaleator (pseudorandom):**
 O secvență pseudoaleatoare de numere pare să fie aleatoare, dar este generată de un program determinist.

**bigramă (bigram):**
O secvență de două elemente, de obicei cuvinte.

**trigramă (trigram):**
O secvență de trei elemente.

**n-gramă (n-gram):**
O secvență cu un număr oarecare de elemente.

**rubber duck debugging:**
Un mod de a face debugging explicând cu voce tare o problemă unui obiect neînsuflețit.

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

În `add_bigram`, instrucțiunea `if` creează o listă nouă sau adaugă un element într-o listă existentă, în funcție de faptul că cheia este deja sau nu în dicționar.

```python
def add_bigram(bigram):
    first, second = bigram
    
    if first not in successor_map:
        successor_map[first] = [second]
    else:
        successor_map[first].append(second)
```

Dicționarele au o metodă numită `setdefault`, pe care o putem folosi ca să facem același lucru mai concis.
Întreabă un asistent virtual cum funcționează sau copiază `add_bigram` într-un asistent virtual și întreabă „Poți să rescrii asta folosind `setdefault`?”

În acest capitol am implementat analiza și generarea textului cu lanțuri Markov.
Dacă ești curios, poți cere unui asistent virtual mai multe informații despre subiect.
Unul dintre lucrurile pe care s-ar putea să le afli este că asistenții virtuali folosesc algoritmi care se aseamănă în multe privințe, dar sunt și diferiți în privințe importante.
Întreabă un asistent virtual: „Care sunt diferențele dintre modelele mari de limbaj precum GPT și analiza textului cu lanțuri Markov?”

### Exercițiu {#exercise}

Scrie o funcție care numără de câte ori apare fiecare trigramă (secvență de trei cuvinte).
Dacă îți testezi funcția cu textul din _Dr. Jekyll and Mr. Hyde_, ar trebui să descoperi că cea mai frecventă trigramă este „said the lawyer”.

Indiciu: Scrie o funcție numită `count_trigram` care seamănă cu `count_bigram`. Apoi scrie o funcție numită `process_word_trigram` care seamănă cu `process_word_bigram`.

### Exercițiu {#exercise-1}

Acum hai să implementăm analiza textului prin lanțuri Markov cu o asociere de la fiecare bigramă la o listă de succesori posibili.

Pornind de la `add_bigram`, scrie o funcție numită `add_trigram` care primește o listă de trei cuvinte și fie adaugă, fie actualizează un element în `successor_map`, folosind primele două cuvinte drept cheie și al treilea cuvânt drept succesor posibil.

Iată o versiune a lui `process_word_trigram` care apelează `add_trigram`.

```python
def process_word_trigram(word):
    window.append(word)
    
    if len(window) == 3:
        add_trigram(window)
        window.pop(0)
```

Poți folosi bucla următoare ca să-ți testezi funcția cu cuvintele din carte.

```python
successor_map = {}
window = []

for line in open(filename, encoding='utf-8'):
    for word in split_line(line):
        word = clean_word(word)
        process_word_trigram(word)
```

În exercițiul următor vei folosi rezultatele ca să generezi text aleator nou.

### Exercițiu {#exercise-2}

Pentru acest exercițiu, vom presupune că `successor_map` este un dicționar care asociază fiecărei bigrame lista cuvintelor care o urmează.

Ca să generăm text aleator, vom începe prin a alege la întâmplare o cheie din `successor_map`.

```python
successors = list(successor_map)
bigram = random.choice(successors)
bigram
```

```text
('doubted', 'if')
```

Acum scrie o buclă care generează încă 50 de cuvinte urmând acești pași:

1. În `successor_map`, caută lista cuvintelor care pot veni după `bigram`.

2. Alege unul dintre ele la întâmplare și afișează-l.

3. Pentru iterația următoare, fă o bigramă nouă care conține al doilea cuvânt din `bigram` și succesorul ales.

De exemplu, dacă pornim de la bigrama `('doubted', 'if')` și alegem `'from'` ca succesor, următoarea bigramă este `('if', 'from')`.

Dacă totul merge cum trebuie, ar trebui să vezi că textul generat seamănă ca stil cu originalul și că unele expresii au sens, dar s-ar putea ca textul să sară de la un subiect la altul.

Ca exercițiu bonus, modifică-ți soluția de la ultimele două exerciții ca să folosească trigrame drept chei în `successor_map` și vezi ce efect are asta asupra rezultatelor.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
