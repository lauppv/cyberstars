# Array-uri de obiecte {#arrays-of-objects}

În următoarele trei capitole vom dezvolta programe care lucrează cu cărți de joc și cu pachete de cărți. Iată pe scurt drumul care ne așteaptă:

- În acest capitol definim o clasă `Card` și scriem metode care lucrează cu cărți și cu array-uri de cărți.

- În Capitolul [13.1](objects-of-arrays.md#131-decks-of-cards) definim o clasă `Deck` care încapsulează un array de cărți și scriem metode care lucrează cu pachete.

- În Capitolul [14](extending-classes.md) prezentăm un mod de a defini clase noi care extind clase existente. Apoi folosim `Card` și `Deck` ca să implementăm jocul Crazy Eights.

Un pachet standard are 52 de cărți. Fiecare carte are una dintre cele patru culori și una dintre cele 13 valori. Culorile sunt Treflă, Caro, Cupă și Pică. Valorile sunt As, 2, 3, 4, 5, 6, 7, 8, 9, 10, Valet, Damă și Rege.

Dacă nu cunoști cărțile de joc obișnuite, acum ar fi un moment bun să îți iei un pachet sau să citești <https://en.wikipedia.org/wiki/Standard_52-card_deck>.

## 12.1 Obiecte Card {#121-card-objects}

Dacă vrem să definim o clasă care să reprezinte o carte de joc, e destul de clar care ar trebui să fie variabilele de instanță: `rank` (valoarea) și `suit` (culoarea). Nu e la fel de clar ce tipuri ar trebui să aibă.

O posibilitate este un `String` care să conțină lucruri precum `"Spade"` pentru culori și `"Queen"` pentru valori. O problemă cu această alegere este că nu ar fi ușor să compari cărțile ca să vezi care are valoarea sau culoarea mai mare.

O alternativă este să folosim numere întregi ca să **codificăm** valorile și culorile. Prin „a codifica” *nu* înțelegem a cripta sau a traduce într-un cod secret. Înțelegem a defini o corespondență între un șir de numere și lucrurile pe care vrem să le reprezentăm.

Iată o corespondență pentru culori:

| | | |
| :--- | :---: | :--- |
| Treflă | $\mapsto$ | 0 |
| Caro | $\mapsto$ | 1 |
| Cupă | $\mapsto$ | 2 |
| Pică | $\mapsto$ | 3 |

Folosim simbolul matematic $\mapsto$ ca să fie clar că aceste corespondențe nu fac parte din program. Ele fac parte din proiectarea programului, dar nu apar niciodată explicit în cod.

Fiecare dintre valorile numerice (de la 2 la 10) corespunde numărului întreg cu aceeași valoare. Pentru figuri, putem folosi următoarele:

| | | |
| :--- | :---: | :--- |
| As | $\mapsto$ | 1 |
| Valet | $\mapsto$ | 11 |
| Damă | $\mapsto$ | 12 |
| Rege | $\mapsto$ | 13 |

Cu această codificare, definiția clasei pentru tipul `Card` arată așa:

```java
public class Card {
    private int rank;
    private int suit;

    public Card(int rank, int suit) {
        this.rank = rank;
        this.suit = suit;
    }
}
```

Variabilele de instanță sunt `private`: le putem accesa din interiorul acestei clase, dar nu și din alte clase.

Constructorul primește câte un parametru pentru fiecare variabilă de instanță. Ca să creăm un obiect `Card`, folosim operatorul `new`:

```java
Card threeOfClubs = new Card(3, 0);
```

Rezultatul este o referință la un `Card` care reprezintă 3 de treflă.

## 12.2 Metoda toString a clasei Card {#122-card-tostring}

Când creezi o clasă nouă, primul pas este să declari variabilele de instanță și să scrii constructorii. Un pas următor bun este să scrii `toString`, care e util pentru depanare și pentru dezvoltarea incrementală.

Ca să afișăm obiectele `Card` într-un fel ușor de citit pentru oameni, trebuie să „decodificăm” valorile întregi în cuvinte. Un mod firesc de a face asta este cu un array de `String`-uri. De exemplu, putem crea array-ul așa:

```java
String[] suits = new String[4];
```

Și apoi să atribuim valori elementelor:

```java
suits[0] = "Clubs";
suits[1] = "Diamonds";
suits[2] = "Hearts";
suits[3] = "Spades";
```

Sau putem crea array-ul și inițializa elementele în același timp, așa cum ai văzut în Secțiunea [7.3](arrays-and-references.md#73-displaying-arrays):

```java
String[] suits = {"Clubs", "Diamonds", "Hearts", "Spades"};
```

Diagrama de memorie din Figura [12.1](#stringarray) arată rezultatul. Fiecare element al array-ului este o referință la un `String`.

![Diagramă de memorie care arată un array de referințe la stringuri, care indică spre obiecte String ce conțin „Clubs”, „Diamonds”, „Hearts” și „Spades”](pictures/stringarray.svg "Diagramă de memorie a unui array de stringuri.")

Avem nevoie și de un array ca să decodificăm valorile:

```java
String[] ranks = {null, "Ace", "2", "3", "4", "5", "6",
           "7", "8", "9", "10", "Jack", "Queen", "King"};
```

Elementul al zero-lea nu ar trebui folosit niciodată, pentru că singurele valori valide sunt de la 1 la 13. Îl punem pe `null` ca să arătăm că este un element nefolosit.

Cu aceste array-uri, putem crea un `String` care are sens, folosind `suit` și `rank` ca indecși.

```java
String s = ranks[this.rank] + " of " + suits[this.suit];
```

Expresia `ranks[this.rank]` înseamnă „folosește variabila de instanță `rank` a obiectului `this` ca index în array-ul `ranks`”. Alegem stringul pentru `this.suit` în mod asemănător.

Acum putem pune tot codul de mai sus într-o metodă `toString`:

```java
public String toString() {
    String[] ranks = {null, "Ace", "2", "3", "4", "5", "6",
               "7", "8", "9", "10", "Jack", "Queen", "King"};
    String[] suits = {"Clubs", "Diamonds", "Hearts", "Spades"};
    String s = ranks[this.rank] + " of " + suits[this.suit];
    return s;
}
```

Când afișăm o carte, `println` apelează automat `toString`. Rezultatul afișat de codul următor este `Jack of Diamonds`:

```java
Card card = new Card(11, 1);
System.out.println(card);
```

## 12.3 Variabile de clasă {#123-class-variables}

Până acum ai văzut variabile locale, care sunt declarate în interiorul unei metode, și variabile de instanță, care sunt declarate în definiția unei clase, de obicei înaintea definițiilor de metode. Acum e momentul să înveți despre **variabilele de clasă**. Ele sunt comune tuturor instanțelor clasei.

La fel ca variabilele de instanță, variabilele de clasă sunt definite în definiția clasei, înaintea definițiilor de metode. Dar ele se recunosc după cuvântul cheie `static`. Iată o versiune a clasei `Card` în care `RANKS` și `SUITS` sunt definite ca variabile de clasă:

```java
public class Card {

    public static final String[] RANKS = {
        null, "Ace", "2", "3", "4", "5", "6", "7",
        "8", "9", "10", "Jack", "Queen", "King"};

    public static final String[] SUITS = {
        "Clubs", "Diamonds", "Hearts", "Spades"};

    // instance variables and constructors go here

    public String toString() {
        return RANKS[this.rank] + " of " + SUITS[this.suit];
    }
}
```

Variabilele de clasă sunt alocate când pornește programul și rămân până când programul se termină. În schimb, variabilele de instanță precum `rank` și `suit` sunt alocate când programul creează obiecte cu `new` și sunt șterse când obiectul este eliminat prin garbage collection (vezi Secțiunea [10.9](mutable-objects.md#109-garbage-collection)).

Variabilele de clasă sunt folosite des ca să stocheze valori constante de care e nevoie în mai multe locuri. În acest caz, ar trebui declarate și ca `final`. Observă că faptul că o variabilă este `static` sau `final` ține de două lucruri separate: `static` înseamnă că variabila este *comună*, iar `final` înseamnă că variabila (sau, în cazul de față, referința) este *constantă*.

Să scrii numele variabilelor `static final` cu litere mari este o convenție obișnuită, care face mai ușor de recunoscut rolul lor în clasă. În metoda `toString` ne referim la `SUITS` și `RANKS` ca și cum ar fi variabile locale, dar ne dăm seama că sunt variabile de clasă.

Un avantaj al definirii lui `SUITS` și `RANKS` ca variabile de clasă este că nu trebuie create (și eliminate prin garbage collection) de fiecare dată când este apelată `toString`. S-ar putea să fie nevoie de ele și în alte metode și clase, așa că e util să fie disponibile peste tot.

## 12.4 Metoda compareTo {#124-the-compareto-method}

Așa cum ai văzut în Secțiunea [11.7](designing-classes.md#117-the-equals-method), e util să creezi o metodă `equals` ca să testezi dacă două obiecte sunt echivalente:

```java
public boolean equals(Card that) {
    return this.rank == that.rank
        && this.suit == that.suit;
}
```

Ar fi bine să avem și o metodă care să compare cărțile, ca să putem spune dacă una este mai mare sau mai mică decât alta. Pentru tipurile primitive putem folosi operatori de comparare precum `<` și `>` ca să comparăm valori. Dar acești operatori nu funcționează pentru tipurile obiect.

Pentru stringuri, Java oferă o metodă `compareTo`, așa cum ai văzut în Secțiunea [6.10](loops-and-strings.md#610-string-comparison). Putem scrie propria noastră versiune de `compareTo` pentru clasele pe care le definim, așa cum am făcut pentru metoda `equals`.

Unele tipuri sunt „total ordonate”, ceea ce înseamnă că poți compara oricare două valori și poți spune care e mai mare. Numerele întregi și stringurile sunt total ordonate. Alte tipuri sunt „neordonate”, ceea ce înseamnă că nu există un mod care să aibă sens prin care să spui că un element este mai mare decât altul. În Java, tipul `boolean` este neordonat; dacă încerci să compari `true < false`, primești o eroare de compilare.

Mulțimea cărților de joc este „parțial ordonată”, ceea ce înseamnă că uneori putem compara cărțile și uneori nu. De exemplu, știm că 3 de treflă este mai mare decât 2 de treflă, iar 3 de caro este mai mare decât 3 de treflă. Dar care e mai bună, 3 de treflă sau 2 de caro? Una are valoarea mai mare, dar cealaltă are culoarea mai mare.

Ca să facem cărțile comparabile, trebuie să decidem ce e mai important: valoarea sau culoarea. Alegerea e arbitrară și poate fi diferită de la un joc la altul. Dar când cumperi un pachet nou de cărți, el vine sortat, cu toate treflele la un loc, urmate de toate carourile și așa mai departe. Așa că, deocamdată, să spunem că este mai importantă culoarea. Cu asta hotărât, putem scrie `compareTo` așa:

```java
public int compareTo(Card that) {
    if (this.suit < that.suit) {
        return -1;
    }
    if (this.suit > that.suit) {
        return 1;
    }
    if (this.rank < that.rank) {
        return -1;
    }
    if (this.rank > that.rank) {
        return 1;
    }
    return 0;
}
```

`compareTo` returnează `-1` dacă `this` este o carte mai mică, `+1` dacă `this` este o carte mai mare și `0` dacă `this` și `that` sunt echivalente. Compară mai întâi culorile. Dacă culorile sunt aceleași, compară valorile. Dacă și valorile sunt aceleași, returnează `0`.

## 12.5 Cărțile sunt imutabile {#125-cards-are-immutable}

Variabilele de instanță ale clasei `Card` sunt `private`, deci nu pot fi accesate din alte clase. Putem oferi getteri ca să le permitem altor clase să citească valorile `rank` și `suit`:

```java
public int getRank() {
    return this.rank;
}

public int getSuit() {
    return this.suit;
}
```

Dacă oferim sau nu setteri este o decizie de proiectare. Dacă am face-o, cărțile ar fi mutabile, așa că ai putea transforma o carte în alta. Probabil că nu ne dorim așa ceva și, în general, obiectele mutabile sunt mai predispuse la erori. Așa că ar fi mai bine să facem cărțile imutabile. Ca să facem asta, tot ce avem de făcut este să *nu* oferim nicio metodă modificatoare (inclusiv setteri).

Asta e destul de simplu, dar nu e la adăpost de prostie (*foolproof*), pentru că mai târziu ar putea veni un prost care să adauge un modificator. Putem preveni această posibilitate declarând variabilele de instanță `final`:

```java
public class Card {
    private final int rank;
    private final int suit;

    ...
}
```

Poți inițializa aceste variabile într-un constructor, dar dacă cineva scrie o metodă care încearcă să le modifice, va primi o eroare de compilare. Acest fel de protecție ajută la prevenirea greșelilor viitoare și a orelor de depanare.

## 12.6 Array-uri de cărți {#126-arrays-of-cards}

Așa cum poți crea un array de obiecte `String`, poți crea și un array de obiecte `Card`. Instrucțiunea următoare creează un array de 52 de cărți. Figura [12.2](#cardarray) arată diagrama de memorie pentru acest array.

```java
Card[] cards = new Card[52];
```

![Diagramă de memorie care arată un array Card cu 52 de elemente, toate conținând la început referințe null, adică un pachet de cărți încă necompletat](pictures/cardarray.svg "Diagramă de memorie a unui array Card necompletat.")

Deși îi spunem „array de cărți”, array-ul conține *referințe* la cărți; nu conține obiectele `Card` în sine. La început, toate referințele sunt `null`.

Chiar și așa, poți accesa elementele array-ului în mod obișnuit:

```java
if (cards[0] == null) {
    System.out.println("No card yet!");
}
```

Dar dacă încerci să accesezi variabilele de instanță ale unor obiecte `Card` care nu există, vei primi o `NullPointerException`:

```java
System.out.println(cards[0].rank);  // NullPointerException
```

Codul acesta nu va funcționa până nu punem cărți în array. Un mod de a completa array-ul este să scriem bucle `for` imbricate:

```java
int index = 0;
for (int suit = 0; suit <= 3; suit++) {
    for (int rank = 1; rank <= 13; rank++) {
        cards[index] = new Card(rank, suit);
        index++;
    }
}
```

Bucla exterioară parcurge culorile de la 0 la 3. Pentru fiecare culoare, bucla interioară parcurge valorile de la 1 la 13. Pentru că bucla exterioară rulează de 4 ori, iar bucla interioară rulează de 13 ori pentru fiecare culoare, corpul este executat de 52 de ori.

Folosim o variabilă separată, `index`, ca să ținem minte unde în array trebuie pusă următoarea carte. Figura [12.3](#cardarray2) arată cum arată array-ul după ce au fost create primele două cărți.

![Diagramă de memorie care arată un array Card în care primele două elemente indică spre obiecte Card (As de treflă și 2 de treflă), în timp ce restul elementelor conțin încă referințe null](pictures/cardarray2.svg "Diagramă de memorie a unui array Card cu două cărți.")

Când lucrezi cu array-uri, e comod să ai o metodă care afișează conținutul. Ai văzut de mai multe ori tiparul de parcurgere a unui array, așa că metoda următoare ar trebui să-ți fie cunoscută:

```java
public static void printDeck(Card[] cards) {
    for (Card card : cards) {
        System.out.println(card);
    }
}
```

Pentru că `cards` are tipul `Card[]`, care se citește „array de Card”, un element din `cards` are tipul `Card`. Așa că `println` invocă metoda `toString` din clasa `Card`.

Pe de altă parte, nu e nevoie să scriem propria noastră metodă `printDeck`. Clasa `Arrays` oferă o metodă `toString` care invocă `toString` pe elementele unui array și concatenează rezultatele:

```java
System.out.println(Arrays.toString(cards))
```

## 12.7 Căutarea secvențială {#127-sequential-search}

Următoarea metodă pe care o scriem este `search`, care primește ca parametri un array de cărți și un obiect `Card`. Ea returnează indexul la care apare `Card` în array sau `-1` dacă nu apare. Această versiune de `search` folosește algoritmul din Secțiunea [7.5](arrays-and-references.md#75-traversing-arrays), care se numește **căutare secvențială**:

```java
public static int search(Card[] cards, Card target) {
    for (int i = 0; i < cards.length; i++) {
        if (cards[i].equals(target)) {
            return i;
        }
    }
    return -1;
}
```

Metoda returnează imediat ce găsește cartea, ceea ce înseamnă că nu trebuie să parcurgem tot array-ul dacă găsim ce căutăm. Dacă ajungem la sfârșitul buclei, știm că acea carte nu este în array.

Dacă cărțile din array nu sunt în ordine, nu există niciun mod de a căuta mai repede decât căutarea secvențială. Trebuie să ne uităm la fiecare carte, pentru că altfel nu putem fi siguri că cartea pe care o vrem nu e acolo. Dar dacă cărțile sunt în ordine, putem folosi algoritmi mai buni.

Căutarea secvențială este relativ ineficientă, mai ales pentru array-uri mari. Dacă plătești prețul de a ține array-ul sortat, găsirea elementelor devine mult mai ușoară.

## 12.8 Căutarea binară {#128-binary-search}

Când cauți un cuvânt într-un dicționar, nu cauți pagină cu pagină, de la început la sfârșit. Pentru că cuvintele sunt în ordine alfabetică, probabil folosești un algoritm de **căutare binară**:

1. Începe de la o pagină aflată pe la mijlocul dicționarului.

2. Compară un cuvânt de pe pagină cu cuvântul pe care îl cauți. Dacă l-ai găsit, oprește-te.

3. Dacă acel cuvânt de pe pagină vine înaintea cuvântului pe care îl cauți, sari undeva mai încolo în dicționar și mergi la pasul 2.

4. Dacă acel cuvânt de pe pagină vine după cuvântul pe care îl cauți, sari undeva mai înapoi în dicționar și mergi la pasul 2.

Acest algoritm este mult mai rapid decât căutarea secvențială, pentru că elimină jumătate din cuvintele rămase de fiecare dată când faci o comparație. Dacă la un moment dat găsești pe pagină două cuvinte alăturate, iar cuvântul tău ar veni între ele, poți trage concluzia că acel cuvânt nu este în dicționar.

Revenind la array-ul de cărți, putem scrie o versiune mai rapidă a lui `search` dacă știm că cărțile sunt în ordine:

```java
public static int binarySearch(Card[] cards, Card target) {
    int low = 0;
    int high = cards.length - 1;
    while (low <= high) {
        int mid = (low + high) / 2;                 // step 1
        int comp = cards[mid].compareTo(target);

        if (comp == 0) {                            // step 2
            return mid;
        } else if (comp < 0) {                      // step 3
            low = mid + 1;
        } else {                                    // step 4
            high = mid - 1;
        }
    }
    return -1;
}
```

Mai întâi declarăm variabilele `low` și `high`, care reprezintă intervalul în care căutăm. La început căutăm în tot array-ul, de la `0` la `cards.length - 1`.

În bucla `while` repetăm cei patru pași ai căutării binare:

1. Alege un index între `low` și `high` (să-i spunem `mid`) și compară cartea de la `mid` cu cea căutată.

2. Dacă ai găsit cartea căutată, returnează-i indexul (care este `mid`).

3. Dacă cartea de la `mid` este mai mică decât cea căutată, caută în intervalul de la `mid + 1` la `high`.

4. Dacă cartea de la `mid` este mai mare decât cea căutată, caută în intervalul de la `low` la `mid - 1`.

Dacă `low` îl depășește pe `high`, nu mai există cărți în interval, așa că oprim bucla și returnăm `-1`.

Acest algoritm depinde doar de metoda `compareTo` a obiectului, așa că putem folosi acest cod cu orice tip obiect care oferă `compareTo`.

## 12.9 Urmărirea codului {#129-tracing-the-code}

Ca să vezi cum funcționează căutarea binară, e util să adaugi următoarea instrucțiune de afișare la începutul buclei:

```java
System.out.println(low + ", " + high);
```

Folosind un pachet de cărți sortat, putem căuta valetul de treflă așa:

```java
Card card = new Card(11, 0);
System.out.println(binarySearch(cards, card));
```

Ne așteptăm să găsim această carte pe poziția 10 (pentru că asul de treflă este pe poziția 0). Iată rezultatul afișat de `binarySearch`:

```text
0, 51
0, 24
0, 11
6, 11
9, 11
10
```

Poți vedea cum intervalul de cărți se micșorează pe măsură ce rulează bucla `while`, până când, în cele din urmă, este găsit indexul 10. Dacă căutăm o carte care nu este în array (precum `new Card(15, 1)`, adică 15 de caro), obținem următoarele:

```text
0, 51
26, 51
26, 37
26, 30
26, 27
-1
```

La fiecare trecere prin buclă, înjumătățim distanța dintre `low` și `high`. După $k$ iterații, numărul de cărți rămase este $52 / 2^k$. Ca să aflăm câte iterații îi trebuie ca să se termine, punem $52 / 2^k = 1$ și rezolvăm pentru $k$. Rezultatul este $\log_2 52$, adică aproximativ 5,7. Așa că s-ar putea să trebuiască să ne uităm la 5 sau 6 cărți, față de toate cele 52 dacă am face o căutare secvențială.

Mai general, dacă array-ul conține $n$ elemente, căutarea binară are nevoie de $\log_2 n$ comparații, iar căutarea secvențială de $n$. Pentru valori mari ale lui $n$, căutarea binară este mult mai rapidă.

## 12.10 Vocabular {#1210-vocabulary}

**a codifica:** A reprezenta o mulțime de valori folosind o altă mulțime de valori, construind o corespondență între ele.

**variabilă de clasă:** O variabilă declarată într-o clasă ca `static`. Există o singură copie a unei variabile de clasă, indiferent câte obiecte există.

**căutare secvențială:** Un algoritm care caută printre elementele unui array, unul câte unul, până când găsește valoarea căutată.

**căutare binară:** Un algoritm care caută într-un array sortat pornind de la mijloc, comparând un element cu valoarea căutată și eliminând jumătate din elementele rămase.

## 12.11 Exerciții {#1211-exercises}

Codul pentru acest capitol se află în folderul *ch12* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 12.1**. *Încapsulează codul care construiește pachetul din Secțiunea [12.6](#126-arrays-of-cards) într-o metodă numită `makeDeck` care nu primește niciun parametru și returnează un array complet de `Card`-uri.*

**Exercițiul 12.2**. *În unele jocuri de cărți, așii sunt mai mari decât regii. Modifică metoda `compareTo` ca să implementezi această ordine.*

**Exercițiul 12.3**. *În Poker, o „culoare” (flush) este o mână care conține cinci sau mai multe cărți de aceeași culoare. O mână poate conține oricâte cărți.*

1. *Scrie o metodă numită `suitHist` care primește ca parametru un array de cărți și returnează o histogramă a culorilor din mână. Soluția ta ar trebui să parcurgă array-ul o singură dată, ca în Secțiunea [7.7](arrays-and-references.md#77-building-a-histogram).*

2. *Scrie o metodă numită `hasFlush` care primește ca parametru un array de cărți și returnează `true` dacă mâna conține o culoare (și `false` în caz contrar).*

3. *O „chintă roială” (royal flush) conține asul, regele, dama, valetul și 10 (toate de aceeași culoare). Scrie o metodă numită `hasRoyal` care stabilește dacă un array de cărți conține o chintă roială.*

**Exercițiul 12.4**. *E mai distractiv să lucrezi cu cărți dacă le poți afișa pe ecran. Dacă nu ai citit deja Anexa [20](graphics.md) despre grafica 2D, ar trebui să o citești înainte să lucrezi la acest exercițiu. În folderul cu codul pentru acest capitol,* ch12, *vei găsi următoarele:*

- cardset-oxymoron\
  *Un folder care conține imagini cu cărți de joc.*

- CardTable.java\
  *Un program de exemplu care arată cum să citești și să afișezi imagini.*

CardTable.java *arată cum se folosește un array 2D; mai exact, un array de imagini de cărți. Declarația arată așa:*

```java
private Image[][] images;
```

*Variabila `images` se referă la un array 2D de obiecte `Image`, care sunt definite în pachetul `java.awt`. Iată codul care creează array-ul propriu-zis:*

```java
images = new Image[14][4];
```

*Array-ul are 14 rânduri (câte unul pentru fiecare valoare, plus un rând nefolosit pentru valoarea 0) și 4 coloane (câte una pentru fiecare culoare). Iată bucla care completează array-ul:*

```java
String cardset = "cardset-oxymoron";
String suits = "cdhs";

for (int suit = 0; suit <= 3; suit++) {
    char c = suits.charAt(suit);

    for (int rank = 1; rank <= 13; rank++) {
        String s = String.format("%s/%02d%c.gif",
                                 cardset, rank, c);
        images[rank][suit] = new ImageIcon(s).getImage();
    }
}
```

*Variabila `cardset` este numele folderului care conține fișierele cu imagini. `suits` este un string care conține abrevierile de o literă ale culorilor. Aceste stringuri sunt folosite ca să se construiască `s`, care conține numele fișierului pentru fiecare imagine. De exemplu, când `rank=1` și `suit=2`, valoarea lui `s` este `"cardset-oxymoron/01h.gif"`, care este o imagine a asului de cupă.*

*Ultima linie a buclei citește fișierul cu imaginea, extrage un obiect `Image` și îl atribuie unei poziții din array, așa cum arată indecșii `rank` și `suit`. De exemplu, imaginea asului de cupă este stocată în rândul 1, coloana 2.*

*Dacă compilezi și rulezi* CardTable.java, *ar trebui să vezi imaginile unui pachet de cărți așezate pe o masă verde. Poți folosi această clasă ca punct de plecare ca să implementezi propriile tale jocuri de cărți.*

*Ca punct de plecare, încearcă să așezi cărțile pe masă în configurația de început a jocului de solitaire Klondike (<https://en.wikipedia.org/wiki/Klondike_(solitaire)>).*

*Poți obține imaginea pentru spatele cărții citind fișierul* back192.gif.
