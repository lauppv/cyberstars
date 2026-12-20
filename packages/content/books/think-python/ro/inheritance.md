Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Moștenire {#inheritance}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap17.ipynb)

Funcționalitatea de limbaj asociată cel mai des cu programarea orientată pe obiecte e **moștenirea**.
Moștenirea e posibilitatea de a defini o clasă nouă care e o versiune modificată a unei clase existente.
În acest capitol arăt moștenirea cu ajutorul unor clase care reprezintă cărți de joc, pachete de cărți și mâini de poker.
Dacă nu joci poker, nu-ți face griji. Îți spun eu ce trebuie să știi.

## Reprezentarea cărților {#representing-cards}

Un pachet standard are 52 de cărți de joc. Fiecare aparține uneia dintre cele patru culori și unuia dintre cele treisprezece ranguri (valoarea cărții). 
Culorile sunt Pică (Spades), Cupă (Hearts), Caro (Diamonds) și Treflă (Clubs).
Rangurile sunt As (Ace), 2, 3, 4, 5, 6, 7, 8, 9, 10, Valet (Jack), Damă (Queen) și Rege (King).
În funcție de jocul pe care îl joci, Asul poate fi mai mare decât Regele sau mai mic decât 2.

Dacă vrem să definim un obiect nou care să reprezinte o carte de joc, e evident care ar trebui să fie atributele: `rank` (rangul) și `suit` (culoarea).
E mai puțin evident de ce tip ar trebui să fie atributele.
O variantă e să folosim string-uri ca `'Spade'` pentru culori și `'Queen'` pentru ranguri.
O problemă a acestei implementări e că n-ar fi ușor să comparăm cărțile ca să vedem care are rangul sau culoarea mai mare.

O alternativă e să folosim numere întregi ca să **codificăm** rangurile și culorile.
În acest context, „a codifica” înseamnă că vom defini o asociere între numere și culori sau între numere și ranguri.
Codificarea asta nu are scopul să fie secretă (aia ar fi „criptare”).

De exemplu, tabelul următor arată culorile și codurile întregi corespunzătoare:


| Culoare | Cod |
| --- | --- |
|  Pică (Spades)     |   3  |
|  Cupă (Hearts)     |   2  |
|  Caro (Diamonds)   |   1  |
|  Treflă (Clubs)      |   0  |

Cu această codificare, putem compara culorile comparându-le codurile.

Ca să codificăm rangurile, vom folosi întregul `2` ca să reprezentăm rangul `2`, `3` ca să reprezentăm `3` și tot așa până la `10`.
Tabelul următor arată codurile figurilor.

  
| Rang | Cod |
| --- | --- |
|  Valet (Jack)     |   11  |
|  Damă (Queen)   |   12  |
|  Rege (King)      |   13  |

Iar pentru As putem folosi fie `1`, fie `14`, după cum vrem să fie considerat mai mic sau mai mare decât celelalte ranguri.

Ca să reprezentăm aceste codificări, vom folosi două liste de string-uri, una cu numele culorilor și cealaltă cu numele rangurilor.

Iată definiția unei clase care reprezintă o carte de joc, cu aceste liste de string-uri ca **variabile de clasă**, adică variabile definite în interiorul definiției unei clase, dar nu în interiorul unei metode.

```python
class Card:
    """Represents a standard playing card."""

    suit_names = ['Clubs', 'Diamonds', 'Hearts', 'Spades']
    rank_names = [None, 'Ace', '2', '3', '4', '5', '6', '7', 
                  '8', '9', '10', 'Jack', 'Queen', 'King', 'Ace']
```

Primul element din `rank_names` e `None` pentru că nu există nicio carte cu rangul zero. Dacă includem `None` ca substituent, obținem o listă cu proprietatea convenabilă că indexul `2` corespunde string-ului `'2'` și tot așa.

Variabilele de clasă sunt asociate cu clasa, nu cu o instanță a clasei, așa că le putem accesa așa.

```python
Card.suit_names
```

```text
['Clubs', 'Diamonds', 'Hearts', 'Spades']
```

Putem folosi `suit_names` ca să căutăm o culoare și să obținem string-ul corespunzător.

```python
Card.suit_names[0]
```

```text
'Clubs'
```

Și `rank_names` ca să căutăm un rang.

```python
Card.rank_names[11]
```

```text
'Jack'
```

## Atributele cărților {#card-attributes}

Iată o metodă `__init__` pentru clasa `Card`. Primește ca parametri `suit` și `rank` și îi atribuie unor atribute cu aceleași nume.

```python
%%add_method_to Card

    def __init__(self, suit, rank):
        self.suit = suit
        self.rank = rank
```

Acum putem crea un obiect `Card` așa.

```python
queen = Card(1, 12)
```

Putem folosi noua instanță ca să accesăm atributele.

```python
queen.suit, queen.rank
```

```text
(1, 12)
```

E permis și să folosim instanța ca să accesăm variabilele de clasă.

```python
queen.suit_names
```

```text
['Clubs', 'Diamonds', 'Hearts', 'Spades']
```

Dar dacă folosești clasa, e mai clar că sunt variabile de clasă, nu atribute.

## Afișarea cărților {#printing-cards}

Iată o metodă `__str__` pentru obiectele `Card`.

```python
%%add_method_to Card

    def __str__(self):
        rank_name = Card.rank_names[self.rank]
        suit_name = Card.suit_names[self.suit]
        return f'{rank_name} of {suit_name}' 
```

Când afișăm un `Card` cu print, Python apelează metoda `__str__` ca să obțină o reprezentare a cărții ușor de citit de un om.

```python
print(queen)
```

```text
Queen of Diamonds
```

Mai jos e o diagramă a obiectului clasă `Card` și a instanței Card.
`Card` e un obiect clasă, așa că tipul lui e `type`.
`queen` e o instanță a lui `Card`, așa că tipul ei e `Card`.
Ca să economisesc spațiu, n-am desenat conținutul lui `suit_names` și `rank_names`.

![Diagramă](pictures/chap17-1.png)

Fiecare instanță `Card` are propriile atribute `suit` și `rank`, dar există un singur obiect clasă `Card` și o singură copie a variabilelor de clasă `suit_names` și `rank_names`.

## Compararea cărților {#comparing-cards}

Să zicem că facem un al doilea obiect `Card`, cu aceeași culoare și același rang.

```python
queen2 = Card(1, 12)
print(queen2)
```

```text
Queen of Diamonds
```

Dacă folosim operatorul `==` ca să le comparăm, el verifică dacă `queen` și `queen2` se referă la același obiect.

```python
queen == queen2
```

```text
False
```

Nu se referă, așa că returnează `False`.
Putem schimba acest comportament dacă definim metoda specială `__eq__`.

```python
%%add_method_to Card

    def __eq__(self, other):
        return self.suit == other.suit and self.rank == other.rank
```

`__eq__` primește ca parametri două obiecte `Card` și returnează `True` dacă au aceeași culoare și același rang, chiar dacă nu sunt același obiect.
Cu alte cuvinte, verifică dacă sunt echivalente, chiar dacă nu sunt identice.

Când folosim operatorul `==` cu obiecte `Card`, Python apelează metoda `__eq__`.

```python
queen == queen2
```

```text
True
```

Ca un al doilea test, hai să creăm o carte cu aceeași culoare și alt rang.

```python
six = Card(1, 6)
print(six)
```

```text
6 of Diamonds
```

Putem confirma că `queen` și `six` nu sunt echivalente.

```python
queen == six
```

```text
False
```

Dacă folosim operatorul `!=`, Python invocă o metodă specială numită `__ne__`, dacă există.
Altfel invocă `__eq__` și inversează rezultatul, așa că dacă `__eq__` returnează `True`, rezultatul operatorului `!=` e `False`.

```python
queen != queen2
```

```text
False
```

```python
queen != six
```

```text
True
```

Acum să zicem că vrem să comparăm două cărți ca să vedem care e mai mare.
Dacă folosim unul dintre operatorii relaționali, primim un `TypeError`.

```python
queen < queen2
```

```text
TypeError: '<' not supported between instances of 'Card' and 'Card'
```

Ca să schimbăm comportamentul operatorului `<`, putem defini o metodă specială numită `__lt__`, prescurtare de la „less than” (mai mic decât).
Pentru acest exemplu, să presupunem că culoarea contează mai mult decât rangul, așa că orice Pică bate orice Cupă, care bate orice Caro și tot așa.
Dacă două cărți au aceeași culoare, câștigă cea cu rangul mai mare.

Ca să implementăm această logică, vom folosi metoda următoare, care returnează un tuplu ce conține culoarea și rangul unei cărți, în această ordine.

```python
%%add_method_to Card

    def to_tuple(self):
        return (self.suit, self.rank)
```

Putem folosi metoda asta ca să scriem `__lt__`.

```python
%%add_method_to Card

    def __lt__(self, other):
        return self.to_tuple() < other.to_tuple()
```

Compararea tuplurilor compară întâi primele elemente din fiecare tuplu, care reprezintă culorile.
Dacă sunt egale, compară al doilea element, care reprezintă rangurile.

Acum, dacă folosim operatorul `<`, el invocă metoda `__lt__`.

```python
six < queen
```

```text
True
```

Dacă folosim operatorul `>`, el invocă o metodă specială numită `__gt__`, dacă există.
Altfel invocă `__lt__` cu argumentele în ordine inversă.

```python
queen < queen2
```

```text
False
```

```python
queen > queen2
```

```text
False
```

În sfârșit, dacă folosim operatorul `<=`, el invocă o metodă specială numită `__le__`.

```python
%%add_method_to Card

    def __le__(self, other):
        return self.to_tuple() <= other.to_tuple()
```

Așa că putem verifica dacă o carte e mai mică sau egală cu alta.

```python
queen <= queen2
```

```text
True
```

```python
queen <= six
```

```text
False
```

Dacă folosim operatorul `>=`, el folosește `__ge__`, dacă există. Altfel invocă `__le__` cu argumentele în ordine inversă.

```python
queen >= six
```

```text
True
```

Așa cum le-am definit, aceste metode sunt complete, în sensul că putem compara oricare două obiecte `Card`, și consistente, în sensul că rezultatele diferiților operatori nu se contrazic.
Cu aceste două proprietăți, putem spune că obiectele `Card` sunt **total ordonate**.
Iar asta înseamnă, cum vom vedea în curând, că pot fi sortate.

## Pachete {#decks}

Acum că avem obiecte care reprezintă cărți, hai să definim obiecte care reprezintă pachete.
Mai jos e definiția clasei `Deck`, cu
o metodă `__init__` care primește ca parametru o listă de obiecte `Card` și o atribuie unui atribut numit `cards`.

```python
class Deck:

    def __init__(self, cards):
        self.cards = cards
```

Ca să creăm o listă care conține cele 52 de cărți dintr-un pachet standard, vom folosi metoda statică următoare.

```python
%%add_method_to Deck

    def make_cards():
        cards = []
        for suit in range(4):
            for rank in range(2, 15):
                card = Card(suit, rank)
                cards.append(card)
        return cards
```

În `make_cards`, bucla exterioară parcurge culorile de la `0` la `3`.
Bucla interioară parcurge rangurile de la `2` la `14`, unde `14` reprezintă un As care bate Regele.
Fiecare iterație creează un `Card` nou cu culoarea și rangul curente și îl adaugă la `cards`.

Iată cum facem o listă de cărți și un obiect `Deck` care o conține.

```python
cards = Deck.make_cards()
deck = Deck(cards)
len(deck.cards)
```

```text
52
```

Conține 52 de cărți, cum voiam.

## Afișarea pachetului {#printing-the-deck}

Iată o metodă `__str__` pentru `Deck`.

```python
%%add_method_to Deck

    def __str__(self):
        res = []
        for card in self.cards:
            res.append(str(card))
        return '\n'.join(res)
```

Metoda arată un mod eficient de a construi un string mare: construim o listă de string-uri și apoi folosim metoda de string `join`. 

Vom testa metoda cu un pachet care conține doar două cărți.

```python
small_deck = Deck([queen, six])
```

Dacă apelăm `str`, ea invocă `__str__`.

```python
str(small_deck)
```

```text
'Queen of Diamonds\n6 of Diamonds'
```

Când Jupyter afișează un string, arată forma de „reprezentare” a string-ului, care reprezintă o linie nouă prin secvența `\n`.

Totuși, dacă afișăm rezultatul cu print, Jupyter arată forma „de afișare” a string-ului, care afișează linia nouă ca spațiu alb.

```python
print(small_deck)
```

```text
Queen of Diamonds
6 of Diamonds
```

Așa că fiecare carte apare pe rândul ei.

## Adăugare, scoatere, amestecare și sortare {#add-remove-shuffle-and-sort}

Ca să împărțim cărți, am vrea o metodă care scoate o carte din pachet
și o returnează. Metoda de listă `pop` ne oferă un mod comod de a face
asta.

```python
%%add_method_to Deck

    def take_card(self):
        return self.cards.pop()
```

Iată cum o folosim.

```python
card = deck.take_card()
print(card)
```

```text
Ace of Spades
```

Putem confirma că au rămas `51` de cărți în pachet.

```python
len(deck.cards)
```

```text
51
```

Ca să adăugăm o carte, putem folosi metoda de listă `append`.

```python
%%add_method_to Deck

    def put_card(self, card):
        self.cards.append(card)
```

De exemplu, putem pune la loc cartea pe care tocmai am scos-o cu pop.

```python
deck.put_card(card)
len(deck.cards)
```

```text
52
```

Ca să amestecăm pachetul, putem folosi funcția `shuffle` din modulul `random`:

```python
import random
```

```python
%%add_method_to Deck
            
    def shuffle(self):
        random.shuffle(self.cards)
```

Dacă amestecăm pachetul și afișăm primele câteva cărți, vedem că nu sunt în nicio ordine anume.

```python
deck.shuffle()
for card in deck.cards[:4]:
    print(card)
```

```text
2 of Diamonds
4 of Hearts
5 of Clubs
8 of Diamonds
```

Ca să sortăm cărțile, putem folosi metoda de listă `sort`, care sortează elementele „pe loc” (in place), adică modifică lista în loc să creeze una nouă.

```python
%%add_method_to Deck
            
    def sort(self):
        self.cards.sort()
```

Când invocăm `sort`, ea folosește metoda `__lt__` ca să compare cărțile.

```python
deck.sort()
```

Dacă afișăm primele câteva cărți, putem confirma că sunt în ordine crescătoare.

```python
for card in deck.cards[:4]:
    print(card)
```

```text
2 of Clubs
3 of Clubs
4 of Clubs
5 of Clubs
```

În acest exemplu, `Deck.sort` nu face altceva decât să invoce `list.sort`.
Pasarea responsabilității în felul ăsta se numește **delegare**.

## Părinți și copii {#parents-and-children}

Moștenirea e posibilitatea de a defini o clasă nouă care e o versiune modificată a unei clase existente.
De exemplu, să zicem că vrem o clasă care să reprezinte o „mână”, adică cărțile ținute de un jucător.

* O mână seamănă cu un pachet. Amândouă sunt formate dintr-o colecție de cărți și amândouă au nevoie de operații ca adăugarea și scoaterea de cărți.

* O mână e totodată diferită de un pachet. Există operații pe care le vrem pentru mâini și care n-au sens pentru un pachet. De exemplu, la poker am putea compara două mâini ca să vedem care câștigă. La bridge, am putea calcula un scor pentru o mână ca să facem o licitație.

Relația asta dintre clase, în care una e o versiune specializată a celeilalte, se potrivește bine cu moștenirea. 

Ca să definim o clasă nouă bazată pe o clasă existentă, punem numele clasei existente între paranteze.

```python
class Hand(Deck):
    """Represents a hand of playing cards."""
```

Această definiție arată că `Hand` moștenește de la `Deck`, ceea ce înseamnă că obiectele `Hand` pot accesa metodele definite în `Deck`, ca `take_card` și `put_card`.

`Hand` moștenește și `__init__` de la `Deck`, dar dacă definim `__init__` în clasa `Hand`, ea o înlocuiește pe cea din clasa `Deck`.

```python
%%add_method_to Hand

    def __init__(self, label=''):
        self.label = label
        self.cards = []
```

Această versiune a lui `__init__` primește ca parametru un string opțional și pornește mereu cu o listă goală de cărți.
Când creăm un `Hand`, Python invocă această metodă, nu pe cea din `Deck`, lucru pe care îl putem confirma verificând că rezultatul are un atribut `label`.

```python
hand = Hand('player 1')
hand.label
```

```text
'player 1'
```

Ca să împărțim o carte, putem folosi `take_card` ca să scoatem o carte dintr-un `Deck` și `put_card` ca s-o adăugăm la un `Hand`.

```python
deck = Deck(cards)
card = deck.take_card()
hand.put_card(card)
print(hand)
```

```text
Ace of Spades
```

Hai să încapsulăm acest cod într-o metodă a clasei `Deck` numită `move_cards`.

```python
%%add_method_to Deck

    def move_cards(self, other, num):
        for i in range(num):
            card = self.take_card()
            other.put_card(card)
```

Metoda e polimorfică, adică merge cu mai multe tipuri: `self` și `other` pot fi fie un `Hand`, fie un `Deck`.
Așa că putem folosi metoda ca să împărțim o carte dintr-un `Deck` la un `Hand`, de la un `Hand` la altul sau de la un `Hand` înapoi la un `Deck`.

Când o clasă nouă moștenește de la una existentă, cea existentă se numește **părinte**, iar clasa nouă se numește **copil**. În general:

* Instanțele clasei copil ar trebui să aibă toate atributele clasei părinte, dar pot avea și atribute în plus.

* Clasa copil ar trebui să aibă toate metodele clasei părinte, dar poate avea și metode în plus.

* Dacă o clasă copil înlocuiește o metodă a clasei părinte, metoda nouă ar trebui să primească aceiași parametri și să returneze un rezultat compatibil.

Acest set de reguli se numește „principiul substituției Liskov” (Liskov substitution principle), după informaticiana Barbara Liskov.

Dacă respecți aceste reguli, orice funcție sau metodă gândită să lucreze cu o instanță a clasei părinte, ca `Deck`, va merge și cu instanțe ale clasei copil, ca `Hand`.
Dacă le încalci, codul tău se va prăbuși ca un castel din cărți de joc (scuze).

## Specializare {#specialization}

Hai să facem o clasă numită `BridgeHand`, care reprezintă o mână la bridge, un joc de cărți foarte răspândit.
Vom moșteni de la `Hand` și vom adăuga o metodă nouă, numită `high_card_point_count`, care evaluează o mână prin metoda „punctelor de onoare” (high card points), care adună puncte pentru cărțile mari din mână.

Iată o definiție de clasă care conține ca variabilă de clasă un dicționar ce asociază numele cărților cu punctele lor.

```python
class BridgeHand(Hand):
    """Represents a bridge hand."""

    hcp_dict = {
        'Ace': 4,
        'King': 3,
        'Queen': 2,
        'Jack': 1,
    }
```

Dat fiind rangul unei cărți, ca `12`, putem folosi `Card.rank_names` ca să obținem reprezentarea ca string a rangului și apoi `hcp_dict` ca să obținem scorul.

```python
rank = 12
rank_name = Card.rank_names[rank]
score = BridgeHand.hcp_dict.get(rank_name, 0)
rank_name, score
```

```text
('Queen', 2)
```

Metoda următoare parcurge cărțile dintr-un `BridgeHand` și le adună scorurile.

```python
%%add_method_to BridgeHand

    def high_card_point_count(self):
        count = 0
        for card in self.cards:
            rank_name = Card.rank_names[card.rank]
            count += BridgeHand.hcp_dict.get(rank_name, 0)
        return count
```

Ca s-o testăm, vom împărți o mână de cinci cărți. O mână de bridge are de obicei treisprezece, dar e mai ușor să testezi codul pe exemple mici.

```python
hand = BridgeHand('player 2')

deck.shuffle()
deck.move_cards(hand, 5)
print(hand)
```

```text
4 of Diamonds
King of Hearts
10 of Hearts
10 of Clubs
Queen of Diamonds
```

Și iată scorul total pentru Rege și Damă.

```python
hand.high_card_point_count()
```

```text
5
```

`BridgeHand` moștenește variabilele și metodele lui `Hand` și adaugă o variabilă de clasă și o metodă specifice bridge-ului.
Acest mod de a folosi moștenirea se numește **specializare**, pentru că definește o clasă nouă, specializată pentru o anumită utilizare, ca jocul de bridge.

## Debugging {#debugging}

Moștenirea e o funcționalitate utilă.
Unele programe care fără moștenire ar fi repetitive pot fi scrise mai concis cu ea.
De asemenea, moștenirea poate ușura refolosirea codului, pentru că poți adapta comportamentul unei clase părinte fără s-o modifici.
În unele cazuri, structura de moștenire reflectă structura naturală a problemei, ceea ce face proiectarea mai ușor de înțeles.

Pe de altă parte, moștenirea poate face programele greu de citit.
Când e invocată o metodă, uneori nu e clar unde îi găsești definiția. Codul relevant poate fi împrăștiat prin mai multe module.

Ori de câte ori nu ești sigur de fluxul de execuție prin program, cea mai simplă soluție e să adaugi instrucțiuni print la începutul metodelor relevante.
Dacă `Deck.shuffle` afișează un mesaj care spune ceva de genul `Running Deck.shuffle`, atunci, pe măsură ce programul rulează, el urmărește fluxul de execuție.

Ca alternativă, ai putea folosi funcția următoare, care primește un obiect și un nume de metodă (ca string) și returnează clasa care conține definiția metodei.

```python
def find_defining_class(obj, method_name):
    """Find the class where the given method is defined."""
    for typ in type(obj).mro():
        if method_name in vars(typ):
            return typ
    return f'Method {method_name} not found.'
```

`find_defining_class` folosește metoda `mro` ca să obțină lista obiectelor clasă (tipurile) în care se vor căuta metodele.
„MRO” vine de la „method resolution order” (ordinea de rezolvare a metodelor), adică secvența de clase în care caută Python ca să „rezolve” un nume de metodă, adică să găsească obiectul funcție la care se referă numele.

De exemplu, hai să instanțiem un `BridgeHand` și apoi să găsim clasa care definește `shuffle`.

```python
hand = BridgeHand('player 3')
find_defining_class(hand, 'shuffle')
```

```text
__main__.Deck
```

Metoda `shuffle` a obiectului `BridgeHand` e cea din `Deck`.

## Glosar {#glossary}

**moștenire (inheritance):**
 Posibilitatea de a defini o clasă nouă care e o versiune modificată a unei clase definite anterior.

**a codifica (encode):**
 A reprezenta un set de valori folosind alt set de valori, construind o asociere între ele.

**variabilă de clasă (class variable):**
O variabilă definită în interiorul definiției unei clase, dar nu în interiorul vreunei metode.

**total ordonat (totally ordered):**
Un set de obiecte e total ordonat dacă putem compara oricare două elemente și rezultatele sunt consistente.

**delegare (delegation):**
Situația în care o metodă pasează altei metode responsabilitatea de a face cea mai mare parte a muncii sau toată munca.

**clasă părinte (parent class):**
O clasă de la care se moștenește.

**clasă copil (child class):**
O clasă care moștenește de la altă clasă.

**specializare (specialization):**
Un mod de a folosi moștenirea ca să creezi o clasă nouă care e o versiune specializată a unei clase existente.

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

Când merge bine, programarea orientată pe obiecte poate face programele mai ușor de citit, de testat și de refolosit.
Dar le poate face și complicate și greu de întreținut.
De aceea, OOP e un subiect controversat. Unii oameni o iubesc, alții nu.

Ca să afli mai multe despre subiect, întreabă un asistent virtual:

* Care sunt câteva avantaje și dezavantaje ale programării orientate pe obiecte?

* Ce înseamnă când oamenii spun „favor composition over inheritance” (preferă compunerea în locul moștenirii)?

* Ce e principiul substituției Liskov?

* Este Python un limbaj orientat pe obiecte?

* Ce condiții trebuie să îndeplinească un set ca să fie total ordonat?

Și, ca întotdeauna, gândește-te să folosești un asistent virtual ca să te ajute la exercițiile următoare.

### Exercițiu {#exercise}

În contract bridge, o „levată” (trick) e o tură de joc în care fiecare dintre cei patru jucători joacă o carte.
Ca să reprezentăm acele cărți, vom defini o clasă care moștenește de la `Deck`.

```python
class Trick(Deck):
    """Represents a trick in contract bridge."""
```

De exemplu, să luăm levata asta, în care primul jucător deschide cu 3 de Caro, ceea ce înseamnă că Caro e „culoarea cerută” (led suit).
Al doilea și al treilea jucător „răspund la culoare” (follow suit), adică joacă o carte din culoarea cerută.
Al patrulea jucător joacă o carte de altă culoare, ceea ce înseamnă că nu poate câștiga levata.
Așa că levata e câștigată de al treilea jucător, pentru că a jucat cartea cea mai mare din culoarea cerută.

```python
cards = [Card(1, 3),
         Card(1, 10),
         Card(1, 12),
         Card(2, 13)]
trick = Trick(cards)
print(trick)
```

```text
3 of Diamonds
10 of Diamonds
Queen of Diamonds
King of Hearts
```

Scrie o metodă a clasei `Trick`, numită `find_winner`, care parcurge cărțile din `Trick` și returnează indexul cărții care câștigă.
În exemplul anterior, indexul cărții câștigătoare e `2`.

### Exercițiu {#exercise-1}

Următoarele câteva exerciții îți cer să scrii funcții care clasifică mâinile de poker.
Dacă nu cunoști pokerul, îți explic eu ce trebuie să știi.
Vom folosi clasa următoare ca să reprezentăm mâinile de poker.

```python
class PokerHand(Hand):
    """Represents a poker hand."""

    def get_suit_counts(self):
        counter = {}
        for card in self.cards:
            key = card.suit
            counter[key] = counter.get(key, 0) + 1
        return counter
    
    def get_rank_counts(self):
        counter = {}
        for card in self.cards:
            key = card.rank
            counter[key] = counter.get(key, 0) + 1
        return counter    
```

`PokerHand` are două metode care te vor ajuta la exerciții.

* `get_suit_counts` parcurge cărțile din `PokerHand`, numără câte cărți sunt din fiecare culoare și returnează un dicționar care asociază fiecărui cod de culoare de câte ori apare.

* `get_rank_counts` face același lucru cu rangurile cărților și returnează un dicționar care asociază fiecărui cod de rang de câte ori apare.

Toate exercițiile care urmează se pot face folosind doar funcționalitățile Python pe care le-am învățat până acum, dar unele sunt mai grele decât majoritatea exercițiilor de până acum.
Te încurajez să ceri ajutorul unui asistent virtual.

Pentru probleme ca acestea, merge adesea bine să ceri sfaturi generale despre strategii și algoritmi.
Apoi poți fie să scrii codul singur, fie să ceri cod.
Dacă ceri cod, ar fi bine să dai în prompt definițiile claselor relevante.

Ca prim exercițiu, vom scrie o metodă numită `has_flush` care verifică dacă o mână are „culoare” (flush), adică dacă are cel puțin cinci cărți de aceeași culoare.

În cele mai multe variante de poker, o mână are fie cinci, fie șapte cărți, dar există și câteva variante exotice în care o mână are alt număr de cărți.
Dar indiferent câte cărți are o mână, singurele care contează sunt cele cinci care formează cea mai bună combinație.

### Exercițiu {#exercise-2}

Scrie o metodă numită `has_straight` care verifică dacă o mână conține o chintă (straight), adică un set de cinci cărți cu ranguri consecutive.
De exemplu, dacă o mână conține rangurile `5`, `6`, `7`, `8` și `9`, conține o chintă.

Un As poate veni înainte de un doi sau după un Rege, așa că `Ace`, `2`, `3`, `4`, `5` e o chintă, la fel și `10`, `Jack`, `Queen`, `King`, `Ace`.
Dar o chintă nu poate „trece peste capăt”, așa că `King`, `Ace`, `2`, `3`, `4` nu e o chintă.

### Exercițiu {#exercise-3}

O mână are o chintă de culoare (straight flush) dacă conține un set de cinci cărți care sunt și chintă, și culoare, adică cinci cărți de aceeași culoare cu ranguri consecutive.
Scrie o metodă a clasei `PokerHand` care verifică dacă o mână are o chintă de culoare.

### Exercițiu {#exercise-4}

O mână de poker are o pereche dacă conține două sau mai multe cărți cu același rang.
Scrie o metodă a clasei `PokerHand` care verifică dacă o mână conține o pereche.

Ca să-ți testezi metoda, iată o mână care are o pereche.

```python
pair = deepcopy(bad_hand)
pair.put_card(Card(1, 2))
print(pair)
```

```text
2 of Clubs
3 of Clubs
4 of Hearts
5 of Spades
7 of Clubs
2 of Diamonds
```

```python
pair.has_pair()    # should return True
```

```text
True
```

```python
bad_hand.has_pair()    # should return False
```

```text
False
```

```python
good_hand.has_pair()   # should return False
```

```text
False
```

### Exercițiu {#exercise-5}

O mână are full house dacă conține trei cărți de un rang și două cărți de alt rang.
Scrie o metodă a clasei `PokerHand` care verifică dacă o mână are full house.

### Exercițiu {#exercise-6}

Exercițiul ăsta e o poveste cu tâlc despre o greșeală frecventă, care poate fi greu de depanat.
Uită-te la următoarea definiție de clasă.

```python
class Kangaroo:
    """A Kangaroo is a marsupial."""
    
    def __init__(self, name, contents=[]):
        """Initialize the pouch contents.

        name: string
        contents: initial pouch contents.
        """
        self.name = name
        self.contents = contents

    def __str__(self):
        """Return a string representaion of this Kangaroo.
        """
        t = [ self.name + ' has pouch contents:' ]
        for obj in self.contents:
            s = '    ' + object.__str__(obj)
            t.append(s)
        return '\n'.join(t)

    def put_in_pouch(self, item):
        """Adds a new item to the pouch contents.

        item: object to be added
        """
        self.contents.append(item)
```

`__init__` primește doi parametri: `name` e obligatoriu, dar `contents` e opțional. Dacă nu e dat, valoarea implicită e o listă goală.

`__str__` returnează o reprezentare ca string a obiectului, care include numele și conținutul marsupiului.

`put_in_pouch` primește orice obiect și îl adaugă la `contents`.

Acum hai să vedem cum merge clasa.
Vom crea două obiecte `Kangaroo`, cu numele `'Kanga'` și `'Roo'`.

```python
kanga = Kangaroo('Kanga')
roo = Kangaroo('Roo')
```

În marsupiul lui Kanga vom pune două string-uri și pe Roo.

```python
kanga.put_in_pouch('wallet')
kanga.put_in_pouch('car keys')
kanga.put_in_pouch(roo)
```

Dacă afișăm `kanga`, pare că totul a mers bine.

```python
print(kanga)
```

```text
Kanga has pouch contents:
    'wallet'
    'car keys'
    <__main__.Kangaroo object at 0x7f44f9b4e500>
```

Dar ce se întâmplă dacă afișăm `roo`?

```python
print(roo)
```

```text
Roo has pouch contents:
    'wallet'
    'car keys'
    <__main__.Kangaroo object at 0x7f44f9b4e500>
```

Marsupiul lui Roo are același conținut ca al lui Kanga, inclusiv o referință la `roo`!

Vezi dacă îți dai seama ce a mers prost.
Apoi întreabă un asistent virtual: „Ce e greșit în programul următor?” și lipește definiția lui `Kangaroo`.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
