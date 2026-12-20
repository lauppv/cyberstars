# Obiecte care conțin array-uri {#objects-of-arrays}

În capitolul anterior, am definit o clasă care reprezintă cărți de joc și am folosit un array de obiecte `Card` ca să reprezentăm un pachet. În acest capitol, facem încă câțiva pași spre programarea orientată pe obiecte.

Mai întâi definim o clasă care reprezintă un pachet de cărți. Apoi prezentăm algoritmi pentru amestecarea și sortarea pachetelor. La final, îți prezentăm `ArrayList` din biblioteca Java și îl folosim ca să reprezentăm colecții de cărți.

## 13.1 Pachete de cărți {#131-decks-of-cards}

Iată începutul unei clase `Deck` care încapsulează un array de obiecte `Card`:

```java
public class Deck {
    private Card[] cards;

    public Deck(int n) {
        this.cards = new Card[n];
    }

    public Card[] getCards() {
        return this.cards;
    }
}
```

Constructorul inițializează variabila de instanță cu un array de `n` cărți, dar nu creează niciun obiect `Card`. Figura [13.1](#deckobject) arată cum arată un `Deck` fără cărți.

![Diagramă de memorie care arată un obiect Deck cu un array cards ce conține referințe null, adică un pachet încă necompletat](pictures/deckobject.svg "Diagramă de memorie a unui obiect Deck necompletat.")

Vom adăuga încă un constructor, care creează un array standard de 52 de cărți și îl completează cu obiecte `Card`:

```java
public Deck() {
    this.cards = new Card[52];
    int index = 0;
    for (int suit = 0; suit <= 3; suit++) {
        for (int rank = 1; rank <= 13; rank++) {
            this.cards[index] = new Card(rank, suit);
            index++;
        }
    }
}
```

Această metodă seamănă cu exemplul din Secțiunea [12.6](arrays-of-objects.md#126-arrays-of-cards); doar am transformat-o într-un constructor. O putem folosi ca să creăm un `Deck` complet, așa:

```java
Deck deck = new Deck();
```

Acum că avem o clasă `Deck`, avem un loc logic în care să punem metodele care țin de pachete. Dacă ne uităm la metodele scrise până acum, un candidat evident este `printDeck` din Secțiunea [12.6](arrays-of-objects.md#126-arrays-of-cards). Iată cum arată, rescrisă ca metodă de instanță a clasei `Deck`:

```java
public void print() {
    for (Card card : this.cards) {
        System.out.println(card);
    }
}
```

Observă că, atunci când transformăm o metodă statică într-o metodă de instanță, codul devine mai scurt. Iată cum o invocăm:

```java
deck.print();
```

## 13.2 Amestecarea pachetelor {#132-shuffling-decks}

La majoritatea jocurilor de cărți, trebuie să amesteci pachetul, adică să pui cărțile într-o ordine aleatoare. În Secțiunea [7.6](arrays-and-references.md#76-random-numbers) ai văzut cum să generezi numere aleatoare, dar nu e evident cum să le folosești ca să amesteci un pachet.

O posibilitate este să imităm felul în care amestecă oamenii; de exemplu, am putea împărți pachetul în două jumătăți și apoi să luăm pe rând câte o carte din fiecare. De obicei, oamenii nu amestecă perfect, așa că după vreo șapte iterații ordinea pachetului este destul de bine amestecată.

Dar un program de calculator ar avea proprietatea enervantă de a face de fiecare dată o amestecare perfectă, care nu este prea aleatoare. De fapt, după opt amestecări perfecte, ai găsi pachetul înapoi în ordinea de la care ai pornit! Pentru mai multe despre asta, vezi <https://en.wikipedia.org/wiki/Faro_shuffle>.

Un algoritm de amestecare mai bun este să parcurgi pachetul câte o carte pe rând și, la fiecare iterație, să alegi două cărți și să le interschimbi. Ca să schițăm acest algoritm, vom folosi o combinație de instrucțiuni Java și comentarii în engleză. Această tehnică se numește uneori **pseudocod**:

```java
public void shuffle() {
    for each index i {
        // choose a random number between i and length - 1
        // swap the ith card and the randomly-chosen card
    }
}
```

Partea bună a pseudocodului este că deseori arată clar de ce alte metode vei avea nevoie. În cazul nostru, avem nevoie de o metodă care alege un număr întreg aleator dintr-un interval dat și de o metodă care primește doi indecși și interschimbă cărțile de pe acele poziții:

```java
private static int randomInt(int low, int high) {
    // return a random number between low and high,
    // including both
}

private void swapCards(int i, int j) {
    // swap the ith and the jth cards in the array
}
```

Metodele precum `randomInt` și `swapCards` se numesc **metode ajutătoare**, pentru că te ajută să rezolvi părți din problemă. Metodele ajutătoare sunt deseori `private`, pentru că sunt folosite doar de metodele din clasă și nu sunt necesare metodelor din alte clase.

Procesul în care scrii mai întâi pseudocodul și apoi scrii metode ajutătoare ca să-l faci să funcționeze este un fel de **proiectare de sus în jos** (vezi <https://en.wikipedia.org/wiki/Top-down_and_bottom-up_design>). Este o alternativă la „dezvoltarea incrementală” și la „încapsulare și generalizare”, celelalte procese de proiectare pe care le-ai văzut în această carte.

Unul dintre exercițiile de la sfârșitul capitolului îți cere să scrii metodele ajutătoare `randomInt` și `swapCards` și să le folosești ca să implementezi `shuffle`.

Când faci exercițiul, observă că `randomInt` este o metodă de clasă, iar `swapCards` este o metodă de instanță. Înțelegi de ce?

## 13.3 Sortarea prin selecție {#133-selection-sort}

Acum că am amestecat pachetul, avem nevoie de o cale să-l punem înapoi în ordine. Există un algoritm de sortare care, în mod ironic, seamănă cu algoritmul de amestecare. Se numește **sortare prin selecție**, pentru că funcționează parcurgând array-ul în mod repetat și selectând de fiecare dată cea mai mică (sau cea mai mare) carte rămasă.

La prima iterație, găsim cea mai mică carte și o interschimbăm cu cartea de pe poziția zero. La a $i$-a iterație, găsim cea mai mică carte aflată la dreapta lui $i$ și o interschimbăm cu a $i$-a carte. Iată pseudocodul pentru sortarea prin selecție:

```java
public void selectionSort() {
    for each index i {
        // find the lowest card at or to the right of i
        // swap the ith card and the lowest card found
    }
}
```

Din nou, pseudocodul ne ajută să proiectăm metodele ajutătoare. Pentru acest algoritm, putem refolosi `swapCards` din secțiunea anterioară, așa că avem nevoie doar de o metodă care găsește cea mai mică carte; o vom numi `indexLowest`:

```java
private int indexLowest(int low, int high) {
    // find the lowest card between low and high
}
```

Unul dintre exercițiile de la sfârșitul capitolului îți cere să scrii `indexLowest` și apoi să folosești această metodă și `swapCards` ca să implementezi `selectionSort`.

## 13.4 Sortarea prin interclasare {#134-merge-sort}

Sortarea prin selecție este un algoritm simplu, dar nu foarte eficient. Ca să sorteze $n$ elemente, trebuie să parcurgă array-ul de $n-1$ ori. Fiecare parcurgere durează un timp proporțional cu $n$. Prin urmare, timpul total este proporțional cu $n^2$.

Vom dezvolta un algoritm mai eficient, numit **sortare prin interclasare** (merge sort). Ca să sorteze $n$ elemente, sortarea prin interclasare are nevoie de un timp proporțional cu $n \log_2 n$. Poate nu pare impresionant, dar pe măsură ce $n$ crește, diferența dintre $n^2$ și $n \log_2 n$ poate fi enormă.

De exemplu, $\log_2$ din un milion este în jur de 20. Deci, dacă ar trebui să sortezi un milion de numere, sortarea prin interclasare ar avea nevoie de 20 de milioane de pași. Dar sortarea prin selecție ar avea nevoie de o mie de miliarde de pași!

Ideea din spatele sortării prin interclasare este aceasta: dacă ai două pachete, fiecare dintre ele deja sortat, le poți interclasa rapid într-un singur pachet sortat. Încearcă asta cu un pachet de cărți:

1. Formează două pachete cu câte vreo 10 cărți fiecare și sortează-le așa încât să fie cu fața în sus și cu cărțile cele mai mici deasupra. Pune pachetele în fața ta.

2. Compară cartea de deasupra din fiecare pachet și alege-o pe cea mai mică. Întoarce-o și adaug-o la pachetul interclasat.

3. Repetă pasul 2 până când unul dintre pachete este gol. Apoi ia cărțile rămase și adaugă-le la pachetul interclasat.

Rezultatul ar trebui să fie un singur pachet sortat. În următoarele câteva secțiuni, explicăm cum să implementezi acest algoritm în Java.

## 13.5 Subpachete {#135-subdecks}

Primul pas al sortării prin interclasare este să împarți pachetul în două „subpachete”, fiecare cu aproximativ jumătate din cărți. Deci avem nevoie de o metodă care primește un pachet și un interval de indecși și returnează un pachet nou care conține submulțimea de cărți specificată:

```java
public Deck subdeck(int low, int high) {
    Deck sub = new Deck(high - low + 1);
    for (int i = 0; i < sub.cards.length; i++) {
        sub.cards[i] = this.cards[low + i];
    }
    return sub;
}
```

Prima linie creează un obiect `Deck` necompletat, care conține un array de referințe `null`. În interiorul buclei `for`, subpachetul este completat cu referințe la obiecte `Card`.

Lungimea subpachetului este `high - low + 1`, pentru că sunt incluse și cartea de la poziția low, și cea de la poziția high. Un astfel de calcul poate fi derutant, iar uitarea lui „`+ 1`” duce deseori la erori **off-by-one** (cu unu în plus sau în minus). Să desenezi o figură este de obicei cea mai bună cale de a le evita.

Figura [13.2](#subdeck) este o diagramă de memorie a unui subpachet cu `low = 0` și `high = 4`. Rezultatul este o mână de cinci cărți care sunt *comune* cu pachetul original; adică sunt aliasuri.

![Diagramă de memorie care arată un subpachet cu low=0 și high=4, cu 5 cărți care sunt aliasuri (comune) cu pachetul original](pictures/subdeck.svg "Diagramă de memorie care arată efectul metodei subdeck.")

Aliasingul s-ar putea să nu fie o idee bună, pentru că schimbările făcute cărților comune s-ar vedea în mai multe pachete. Dar, cum obiectele `Card` sunt imutabile, acest fel de aliasing nu este o problemă. Și economisește puțină memorie, pentru că nu creăm obiecte `Card` duplicate.

## 13.6 Interclasarea pachetelor {#136-merging-decks}

Următoarea metodă ajutătoare de care avem nevoie este `merge`, care primește două subpachete sortate și returnează un pachet nou ce conține toate cărțile din ambele pachete, în ordine. Iată cum arată algoritmul în pseudocod, presupunând că subpachetele se numesc `d1` și `d2`:

```java
private static Deck merge(Deck d1, Deck d2) {
    // create a new deck, d3, big enough for all the cards

    // use the index i to keep track of where we are at in
    // the first deck, and the index j for the second deck
    int i = 0;
    int j = 0;

    // the index k traverses the result deck
    for (int k = 0; k < d3.length; k++) {
        // if d1 is empty, use top card from d2
        // if d2 is empty, use top card from d1
        // otherwise, compare the top two cards

        // add lowest card to the new deck at k
        // increment i or j (depending on card)
    }
    // return the new deck
}
```

Un exercițiu de la sfârșitul capitolului îți cere să implementezi `merge`. E puțin înșelătoare, așa că testeaz-o neapărat cu subpachete diferite. După ce metoda ta `merge` funcționează, o poți folosi ca să scrii o versiune simplificată a sortării prin interclasare:

```java
public Deck almostMergeSort() {
    // divide the deck into two subdecks
    // sort the subdecks using selectionSort
    // merge the subdecks, return the result
}
```

Dacă ai versiuni funcționale ale metodelor `subdeck`, `selectionSort` și `merge`, n-ar trebui să ai nicio problemă să faci această metodă să funcționeze. Dar tot nu este foarte eficientă, pentru că folosește `selectionSort` ca să sorteze subpachetele. O putem face mai eficientă dacă folosim în schimb `mergeSort`, dar asta înseamnă că trebuie s-o facem recursivă!

## 13.7 Adăugarea recursivității {#137-adding-recursion}

Ca `mergeSort` să funcționeze recursiv, trebuie să adaugi un caz de bază; altfel, se repetă la nesfârșit. Cel mai simplu caz de bază este un subpachet cu o singură carte. Dacă există o singură carte, ea nu poate fi în altă ordine decât cea bună, așa că o considerăm sortată. Iar dacă e deja sortată, o putem pur și simplu returna.

Și o să se dovedească util să tratăm încă un caz de bază, un subpachet cu zero cărți. După aceeași logică, dacă nu există cărți, ele nu pot fi în altă ordine decât cea bună. Așa că un pachet gol îl considerăm sortat și îl returnăm.

Cu aceste cazuri de bază, o versiune recursivă a metodei `mergeSort` arată așa:

```java
public Deck mergeSort() {
    // if the deck has 0 or 1 cards, return it
    // otherwise, divide the deck into two subdecks
    // sort the subdecks using mergeSort
    // merge the subdecks
    // return the result
}
```

Ca de obicei, există două moduri de a te gândi la programele recursive: poți urmări fluxul de execuție sau poți face „saltul de încredere” (vezi Secțiunea [8.4](recursive-methods.md#84-the-leap-of-faith)). Acest exemplu ar trebui să te încurajeze să faci saltul de încredere.

Când folosești `selectionSort` ca să sortezi subpachetele, nu simți nevoia să urmărești fluxul de execuție. Presupui că funcționează, pentru că ai depanat-o deja. Când faci `mergeSort` recursivă, doar înlocuiești un algoritm de sortare cu altul. Nu există niciun motiv să citești programul altfel.

Ei bine, aproape. Trebuie să te gândești la cazurile de bază și să te asiguri că ajungi la ele. Dar în afară de asta, scrierea versiunii recursive n-ar trebui să fie o problemă. Într-un exercițiu de la sfârșitul acestui capitol, vei avea ocazia să termini acest exemplu.

## 13.8 Contextul static {#138-static-context}

Figura [13.3](#deck) arată o diagramă de clasă UML pentru `Deck`, cu variabila de instanță `cards` și metodele pe care le avem până acum. În diagramele UML, atributele și metodele `private` încep cu un semn minus (`-`), iar metodele `static` sunt subliniate.

![Diagramă de clasă UML care arată clasa Deck, cu atributul privat cards (un array) și metodele publice, printre care constructorii, print, shuffle, selectionSort, mergeSort și subdeck](pictures/deck.svg "Diagramă UML pentru clasa Deck.")

Metodele ajutătoare `randomInt` și `merge` sunt `static`, pentru că nu citesc și nu scriu nicio variabilă de instanță. Toate celelalte metode sunt metode de instanță, pentru că accesează variabila de instanță `cards`.

Când ai metode statice și metode de instanță în aceeași clasă, e ușor să le încurci.

Ca să invoci o metodă de instanță, ai nevoie de o instanță:

```java
Deck deck = new Deck();
deck.print();  // correct
```

`Deck` cu `D` mare este o clasă, iar `deck` cu `d` mic este un obiect.

Să zicem că încerci să invoci `print` așa:

```java
Deck.print();  // wrong!
```

Primești o eroare de compilare ca aceasta:

```text
Non-static method print() cannot be referenced from a
static context.
```

Prin „static context” (context static), compilatorul vrea să spună că încerci să invoci o metodă într-un context care cere o metodă statică.

Pe de altă parte, dacă ai un obiect `Deck`, îl poți folosi ca să invoci o metodă statică:

```java
Deck deck = new Deck();
int i = deck.randomInt(0, 51);  // legal, but not good style
```

Este valid, dar nu e considerat un stil bun, pentru că cineva care citește acest cod s-ar aștepta ca `randomInt` să fie o metodă de instanță.

O altă greșeală frecventă este să folosești `this` într-o metodă statică. De exemplu, să zicem că scrii ceva de genul:

```java
private static Deck merge(Deck d1, Deck d2) {
    return this.cards;  // wrong!
}
```

Primești o eroare de compilare ca aceasta:

```text
Non-static variable this cannot be referenced from a
static context.
```

Problema este că `cards` este o variabilă de instanță, deci este *nestatică*; prin urmare, nu o poți accesa dintr-o metodă statică. În general, nu poți folosi `this` într-o metodă statică, pentru că o metodă statică nu este invocată pe un obiect.

Pentru începători, mesajele de eroare despre contextul nestatic pot fi derutante și frustrante. Sperăm că această secțiune te ajută.

## 13.9 Teancuri de cărți {#139-piles-of-cards}

Acum că avem clase care reprezintă cărți și pachete, hai să le folosim ca să facem un joc. Unul dintre cele mai simple jocuri de cărți pe care le joacă copiii se numește „Război” (vezi <https://en.wikipedia.org/wiki/War_(card_game)>).

La început, pachetul este împărțit în mod egal în două teancuri, câte unul pentru fiecare jucător. În fiecare rundă, fiecare jucător ia cartea de deasupra din teancul lui și o pune, cu fața în sus, la mijloc. Cine are cartea cu valoarea cea mai mare, fără să conteze culoarea, ia cele două cărți și le adaugă sub teancul lui. Jocul continuă până când un jucător a câștigat tot pachetul.

Am putea folosi clasa `Deck` ca să reprezentăm fiecare teanc în parte. Însă implementarea noastră pentru `Deck` folosește un array de `Card`, iar lungimea unui array nu se poate schimba. Pe măsură ce jocul avansează, trebuie să putem adăuga cărți în teancuri și să scoatem cărți din ele.

Putem rezolva această problemă cu un `ArrayList`, care se află în pachetul `java.util`. Un `ArrayList` este o **colecție**, adică un obiect care conține alte obiecte. Oferă metode ca să adaugi și să elimini elemente, și crește și scade automat.

Definim o clasă nouă numită `Pile`, care reprezintă un teanc de cărți. Folosește un `ArrayList` ca să stocheze obiecte `Card`:

```java
public class Pile {
    private ArrayList<Card> cards;

    public Pile() {
        this.cards = new ArrayList<Card>();
    }
}
```

Când declari un `ArrayList`, specifici între paranteze unghiulare (`<>`) tipul pe care îl conține. Această declarație spune că `cards` nu este doar un `ArrayList`; este un `ArrayList` de obiecte `Card`. Constructorul inițializează `this.cards` cu un `ArrayList` gol.

Acum să ne gândim la metodele de care avem nevoie ca să jucăm jocul. La începutul fiecărei runde, fiecare jucător trage o carte de deasupra teancului lui. Așa că definim o metodă care face asta:

```java
public Card popCard() {
    return this.cards.remove(0);  // from the top of the pile
}
```

`popCard` elimină obiectul `Card` de la începutul lui `ArrayList`, pe care ni-l închipuim ca fiind partea de deasupra a teancului. Pentru că folosim `ArrayList.remove`, aceasta mută automat cărțile rămase ca să umple golul.

La sfârșitul fiecărei runde, câștigătorul adaugă cărți sub teancul lui. Așa că definim o metodă care face asta:

```java
public void addCard(Card card) {
    this.cards.add(card);        // to the bottom of the pile
}
```

`ArrayList` oferă o metodă, `add`, care adaugă un element la sfârșitul colecției, pe care ni-l închipuim ca fiind partea de jos a teancului.

Ca să știm când să oprim jocul, trebuie să verificăm dacă unul dintre teancuri este gol. Iată o metodă care face asta:

```java
public boolean isEmpty() {
    return this.cards.isEmpty();
}
```

Deocamdată, aceste metode nu fac mare lucru; doar invocă metode pe variabila de instanță `cards`. Metodele de felul acesta se numesc **metode wrapper**, pentru că „înfășoară” (wrap) o metodă în alta.

În sfârșit, ca să începem jocul, trebuie să împărțim pachetul în două părți egale. Putem face asta cu `subdeck` din Secțiunea [13.5](#135-subdecks) și cu o metodă nouă, `addDeck`:

```java
public void addDeck(Deck deck) {
    for (Card card : deck.getCards()) {
        this.cards.add(card);
    }
}
```

`addDeck` primește un obiect `Deck`, parcurge cărțile într-o buclă și le adaugă la `Pile`. Observă că nu elimină cărțile din `Deck`, așa că obiectele `Deck` și `Pile` împart aceleași cărți. Dar asta nu va fi o problemă, pentru că cărțile sunt imutabile.

## 13.10 Jocul „Război” {#1310-playing-war}

Acum putem folosi `Deck` și `Pile` ca să implementăm jocul. Începem prin a crea un pachet și a-l amesteca:

```java
Deck deck = new Deck();
deck.shuffle();
```

Apoi împărțim obiectul `Deck` în două teancuri:

```java
Pile p1 = new Pile();
p1.addDeck(deck.subdeck(0, 25));

Pile p2 = new Pile();
p2.addDeck(deck.subdeck(26, 51));
```

Jocul propriu-zis este o buclă care se repetă până când unul dintre teancuri este gol. La fiecare iterație, tragem câte o carte din fiecare teanc și le comparăm valorile:

```java
while (!p1.isEmpty() && !p2.isEmpty()) {
    // pop a card from each pile
    Card c1 = p1.popCard();
    Card c2 = p2.popCard();

    // compare the cards
    int diff = c1.getRank() - c2.getRank();
    if (diff > 0) {
        p1.addCard(c1);
        p1.addCard(c2);
    } else if (diff < 0) {
        p2.addCard(c1);
        p2.addCard(c2);
    } else {
        // it's a tie
    }
```

Dacă cele două cărți au aceeași valoare, e egalitate. În acest caz, fiecare jucător mai trage patru cărți. Cine are a patra carte mai mare ia toate cărțile aflate în joc. Dacă e din nou egalitate, mai trag încă patru cărți și tot așa.

Unul dintre exercițiile de la sfârșitul acestui capitol îți cere să implementezi blocul `else` pentru cazul de egalitate.

După ce bucla `while` se termină, afișăm câștigătorul în funcție de teancul care nu este gol:

```java
if (p2.isEmpty()) {
    System.out.println("Player 1 wins!");
} else {
    System.out.println("Player 2 wins!");
}
```

`ArrayList` oferă multe alte metode pe care nu le-am folosit în acest exemplu. Fă-ți un minut să citești documentația, pe care o găsești căutând pe internet „Java ArrayList”.

## 13.11 Vocabular {#1311-vocabulary}

**pseudocod:** Un mod de a proiecta programe scriind ciorne aproximative într-o combinație de engleză și Java.

**metodă ajutătoare:** O metodă care implementează o parte dintr-un algoritm mai complex; deseori nu este prea utilă de una singură.

**proiectare de sus în jos:** Descompunerea unei probleme în subprobleme și rezolvarea fiecărei subprobleme, pe rând.

**sortare prin selecție:** Un algoritm simplu de sortare care caută de $n$ ori cel mai mic sau cel mai mare element.

**sortare prin interclasare:** Un algoritm recursiv de sortare care împarte un array în două părți, sortează fiecare parte (folosind sortarea prin interclasare) și interclasează rezultatele.

**off-by-one:** O greșeală de programare frecventă, care face ca o buclă să se repete o dată prea mult sau o dată prea puțin.

**context static:** Părțile unei clase care rulează fără să se refere la o instanță anume a clasei.

**colecție:** O clasă din biblioteca Java, precum `ArrayList`, care reprezintă un grup de obiecte.

**metodă wrapper:** O metodă care apelează altă metodă fără să facă prea multă muncă în plus.

## 13.12 Exerciții {#1312-exercises}

Codul pentru acest capitol se află în folderul *ch13* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 13.1**. *Scrie o metodă `toString` pentru clasa `Deck`. Ar trebui să returneze un singur string care reprezintă cărțile din pachet. Când este afișat, acest string ar trebui să arate același rezultat ca metoda `print` din Secțiunea [13.1](#131-decks-of-cards).*

Indiciu: *Poți folosi operatorul `+` ca să concatenezi stringuri, dar nu este foarte eficient. Gândește-te să folosești în schimb `StringBuilder`; vezi Secțiunea [10.11](mutable-objects.md#1011-stringbuilder-objects).*

**Exercițiul 13.2**.

*Scopul acestui exercițiu este să implementezi algoritmul de amestecare din acest capitol.*

1. *În repository-ul acestei cărți, ar trebui să găsești fișierul numit* Deck.java. *Verifică dacă îl poți compila în mediul tău.*

2. *Implementează metoda `randomInt`. Poți folosi metoda `nextInt` oferită de `java.util.Random`, pe care ai văzut-o în Secțiunea [7.6](arrays-and-references.md#76-random-numbers).*

   Indiciu: *Ca să nu creezi un obiect `Random` de fiecare dată când este invocată `randomInt`, gândește-te să definești o variabilă de clasă.*

3. *Scrie o metodă `swapCards` care primește doi indecși și interschimbă cărțile de pe pozițiile date.*

4. *Completează metoda `shuffle` folosind algoritmul din Secțiunea [13.2](#132-shuffling-decks).*

**Exercițiul 13.3**. *Scopul acestui exercițiu este să implementezi algoritmii de sortare din acest capitol. Folosește fișierul* Deck.java *din exercițiul anterior sau creează unul nou de la zero.*

1. *Implementează metoda `indexLowest`. Folosește metoda `Card.compareTo` ca să găsești cea mai mică carte dintr-un interval dat al pachetului, de la `lowIndex` la `highIndex`, inclusiv amândouă.*

2. *Completează `selectionSort` folosind algoritmul din Secțiunea [13.3](#133-selection-sort).*

3. *Folosind pseudocodul din Secțiunea [13.4](#134-merge-sort), implementează metoda `merge`. Cel mai bun mod de a o testa este să construiești și să amesteci un pachet. Apoi folosește `subdeck` ca să formezi două subpachete mici și folosește sortarea prin selecție ca să le sortezi. La final, dă cele două jumătăți metodei `merge` și vezi dacă funcționează.*

4. *Completează `almostMergeSort`, care împarte pachetul în două, apoi folosește `selectionSort` ca să sorteze cele două jumătăți și folosește `merge` ca să creeze un pachet nou, sortat. Ar trebui să poți refolosi cod de la pasul anterior.*

5. *Implementează `mergeSort` recursiv. Amintește-ți că `selectionSort` este `void`, iar `mergeSort` returnează un `Deck` nou, ceea ce înseamnă că sunt invocate diferit:*

   ```java
   deck.selectionSort();      // modifies an existing deck
   deck = deck.mergeSort();   // replaces old deck with new
   ```

**Exercițiul 13.4**. *Poți afla mai multe despre algoritmii de sortare prezentați în acest capitol la <https://www.toptal.com/developers/sorting-algorithms>. Acest site oferă explicații ale algoritmilor, împreună cu animații care arată cum funcționează. Include și o analiză a eficienței lor.*

*De exemplu, „insertion sort” (sortarea prin inserție) este un algoritm care inserează elementele la locul lor, unul câte unul. Citește despre el pe site și pornește animațiile. Apoi scrie o metodă numită `insertionSort` care implementează acest algoritm.*

*Unul dintre scopurile acestui exercițiu este să exersezi proiectarea de sus în jos. Soluția ta ar trebui să folosească o metodă ajutătoare, numită `insert`, care implementează bucla interioară a algoritmului. `insertionSort` ar trebui să invoce această metodă de $n-1$ ori.*

**Exercițiul 13.5**. *Găsește și deschide fișierul* War.java *din repository. Metoda `main` conține tot codul din ultima secțiune a acestui capitol. Verifică dacă poți compila și rula acest cod înainte să mergi mai departe.*

*Programul este incomplet; nu tratează cazul în care două cărți au aceeași valoare. Termină de implementat metoda `main`, începând de la linia pe care scrie: `// it's a tie`.*

*Când e egalitate, trage câte trei cărți din fiecare teanc și stochează-le într-o colecție, împreună cu cele două de la început. Apoi trage încă o carte din fiecare teanc și compară-le. Cine câștigă egalitatea ia toate aceste zece cărți.*

*Dacă unul dintre teancuri nu are cel puțin patru cărți, jocul se termină imediat. Dacă o egalitate se termină tot cu egalitate, trage încă trei cărți și tot așa.*

*Observă că acest program depinde de `Deck.shuffle`, așa că s-ar putea să trebuiască să faci mai întâi Exercițiul [13.2](#1312-exercises).*
