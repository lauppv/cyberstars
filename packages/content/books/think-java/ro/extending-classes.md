# Extinderea claselor {#extending-classes}

În acest capitol prezentăm un exemplu mai complet de programare orientată pe obiecte.

*Crazy Eights* este un joc clasic de cărți pentru doi sau mai mulți jucători. Scopul principal este să fii primul jucător care scapă de toate cărțile. Iată cum se joacă:

- Împarte cinci sau mai multe cărți fiecărui jucător, apoi întoarce o carte cu fața în sus ca să formezi „teancul de aruncat”. Pune cărțile rămase cu fața în jos ca să formezi „teancul de tras”.

- Pe rând, fiecare jucător pune o singură carte pe teancul de aruncat. Cartea trebuie să aibă aceeași valoare sau aceeași culoare ca ultima carte jucată, sau să fie un opt, care este o „carte joker”.

- Când jucătorii nu au o carte potrivită sau un opt, trebuie să tragă cărți noi până primesc una.

- Dacă teancul de tras se termină vreodată, teancul de aruncat este amestecat (în afară de cartea de deasupra) și devine noul teanc de tras.

- Imediat ce un jucător rămâne fără cărți, jocul se termină, iar toți ceilalți jucători primesc puncte de penalizare pentru cărțile care le-au rămas. Optarii valorează 20, figurile valorează 10, iar toate celelalte cărți valorează cât valoarea lor.

Poți citi <https://en.wikipedia.org/wiki/Crazy_Eights> pentru mai multe detalii, dar avem destul ca să începem.

## 14.1 CardCollection {#141-cardcollection}

Ca să implementăm Crazy Eights, trebuie să reprezentăm un pachet de cărți, un teanc de aruncat, un teanc de tras și o mână pentru fiecare jucător. Și trebuie să putem împărți, trage și arunca cărți.

Clasele `Deck` și `Pile` din capitolul anterior îndeplinesc o parte din aceste cerințe. Dar dacă nu facem câteva schimbări, niciuna dintre ele nu reprezintă prea bine o mână de cărți.

În plus, `Deck` și `Pile` sunt în esență două versiuni ale aceluiași cod: una bazată pe array-uri, iar cealaltă pe `ArrayList`. Ar fi util să le combinăm trăsăturile într-o singură clasă, care să răspundă nevoilor amândurora.

Vom defini o clasă numită `CardCollection` și vom adăuga codul pe care îl vrem pas cu pas. Pentru că această clasă va reprezenta diferite teancuri și mâini de cărți, vom adăuga un atribut `label` ca să le deosebim:

```java
public class CardCollection {

    private String label;
    private ArrayList<Card> cards;

    public CardCollection(String label) {
        this.label = label;
        this.cards = new ArrayList<Card>();
    }
}
```

Ca la clasa `Pile`, avem nevoie de o modalitate de a adăuga cărți în colecție. Iată metoda `addCard` din capitolul anterior:

```java
public void addCard(Card card) {
    this.cards.add(card);
}
```

Până acum am folosit `this` explicit, ca să fie ușor de recunoscut atributele. În interiorul lui `addCard` și al altor metode de instanță, poți accesa variabilele de instanță fără să folosești cuvântul cheie `this`. Așa că de aici înainte îl vom lăsa deoparte:

```java
public void addCard(Card card) {
    cards.add(card);
}
```

Trebuie să putem și să scoatem cărți din colecție. Metoda următoare primește un index, scoate cartea de pe acea poziție și mută cărțile de după ea spre stânga ca să umple golul:

```java
public Card popCard(int i) {
    return cards.remove(i);
}
```

Dacă împărțim cărți dintr-un pachet amestecat, nu ne pasă ce carte este scoasă. Cel mai eficient este să o alegem pe ultima, ca să nu trebuiască să mutăm nicio carte spre stânga. Iată o versiune supraîncărcată a lui `popCard`, care scoate și returnează ultima carte:

```java
public Card popCard() {
    int i = cards.size() - 1;    // from the end of the list
    return popCard(i);
}
```

`CardCollection` oferă și `isEmpty`, care returnează `true` dacă nu a mai rămas nicio carte, și `size`, care returnează numărul de cărți:

```java
public boolean isEmpty() {
    return cards.isEmpty();
}
```

```java
public int size() {
    return cards.size();
}
```

Ca să accesezi elementele unui `ArrayList`, nu poți folosi operatorul `[]` al array-urilor. În schimb, trebuie să folosești metodele `get` și `set`. Iată o metodă wrapper pentru `get`:

```java
public Card getCard(int i) {
    return cards.get(i);
}
```

`lastCard` ia ultima carte (dar nu o scoate):

```java
public Card lastCard() {
    int i = cards.size() - 1;
    return cards.get(i);
}
```

Ca să controlăm felul în care sunt modificate colecțiile de cărți, nu oferim o metodă wrapper pentru `set`. Singurii modificatori pe care îi oferim sunt cele două versiuni ale lui `popCard` și următoarea versiune a lui `swapCards`:

```java
public void swapCards(int i, int j) {
    Card temp = cards.get(i);
    cards.set(i, cards.get(j));
    cards.set(j, temp);
}
```

În sfârșit, folosim `swapCards` ca să implementăm `shuffle`, pe care am descris-o în Secțiunea [13.2](objects-of-arrays.md#132-shuffling-decks):

```java
public void shuffle() {
    Random random = new Random();
    for (int i = cards.size() - 1; i > 0; i--) {
        int j = random.nextInt(i + 1);
        swapCards(i, j);
    }
}
```

## 14.2 Moștenirea {#142-inheritance}

Am ajuns la o clasă care reprezintă o colecție de cărți. Ea oferă funcționalitatea comună pachetelor de cărți, teancurilor de cărți, mâinilor de cărți și, eventual, altor colecții.

Totuși, fiecare fel de colecție va fi puțin diferit. În loc să adăugăm în `CardCollection` toate trăsăturile posibile, putem folosi **moștenirea** ca să definim subclase. O **subclasă** este o clasă care „extinde” o clasă existentă; adică are atributele și metodele clasei existente, plus altele.

Iată definiția completă a noii noastre clase `Deck`, îmbunătățite:

```java
public class Deck extends CardCollection {

    public Deck(String label) {
        super(label);
        for (int suit = 0; suit <= 3; suit++) {
            for (int rank = 1; rank <= 13; rank++) {
                addCard(new Card(rank, suit));
            }
        }
    }
}
```

Prima linie folosește cuvântul cheie `extends` ca să arate că `Deck` extinde clasa `CardCollection`. Asta înseamnă că un obiect `Deck` are aceleași variabile de instanță și metode ca un `CardCollection`. Un alt mod de a spune același lucru este că `Deck` „moștenește de la” `CardCollection`. Am putea spune și că `CardCollection` este o **superclasă**, iar `Deck` este una dintre subclasele ei.

În Java, o clasă poate extinde o singură superclasă. Clasele care nu își declară o superclasă cu `extends` moștenesc automat de la `java.lang.Object`. Deci în acest exemplu, `Deck` extinde `CardCollection`, care la rândul ei extinde `Object`. Clasa `Object` oferă, printre altele, metodele implicite `equals` și `toString`.

Constructorii *nu* se moștenesc, dar toate celelalte atribute și metode `public` se moștenesc. Singura metodă în plus din `Deck`, cel puțin deocamdată, este un constructor. Așa că poți crea un obiect `Deck` astfel:

```java
Deck deck = new Deck("Deck");
```

Prima linie a constructorului folosește `super`, un cuvânt cheie care se referă la superclasa clasei curente. Când `super` este folosit ca o metodă, ca în acest exemplu, el invocă constructorul superclasei.

Deci în acest caz, `super` invocă constructorul lui `CardCollection`, care inițializează atributele `label` și `cards`. Când acesta se termină, constructorul lui `Deck` își continuă execuția și umple `ArrayList`-ul (gol) cu obiecte `Card`.

Asta e tot pentru clasa `Deck`. Mai departe avem nevoie de o modalitate de a reprezenta o mână, adică o colecție de cărți ținute de un jucător, și un teanc, adică o colecție de cărți de pe masă. Am putea defini două clase, una pentru mâini și una pentru teancuri, dar nu există mare diferență între ele. Așa că vom folosi o singură clasă, numită `Hand`, atât pentru mâini, cât și pentru teancuri. Iată cum arată definiția:

```java
public class Hand extends CardCollection {

    public Hand(String label) {
        super(label);
    }

    public void display() {
        System.out.println(getLabel() + ": ");
        for (int i = 0; i < size(); i++) {
            System.out.println(getCard(i));
        }
        System.out.println();
    }
}
```

La fel ca `Deck`, clasa `Hand` extinde `CardCollection`. Deci moștenește metode precum `getLabel`, `size` și `getCard`, care sunt folosite în `display`. `Hand` oferă și un constructor, care invocă constructorul lui `CardCollection`.

Pe scurt, un `Deck` este exact ca un `CardCollection`, dar oferă un alt constructor. Iar un `Hand` este exact ca un `CardCollection`, dar oferă o metodă în plus, `display`.

## 14.3 Împărțirea cărților {#143-dealing-cards}

Ca să începem jocul, trebuie să împărțim cărți fiecărui jucător. Iar în timpul jocului, trebuie să mutăm cărți între mâini și teancuri. Dacă adăugăm metoda următoare în `CardCollection`, ea poate îndeplini ambele cerințe:

```java
public void deal(CardCollection that, int n) {
    for (int i = 0; i < n; i++) {
        Card card = popCard();
        that.addCard(card);
    }
}
```

Metoda `deal` scoate cărți din colecția pe care este invocată, `this`, și le adaugă în colecția pe care o primește ca parametru, `that`. Al doilea parametru, `n`, este numărul de cărți de împărțit. Vom folosi această metodă ca să implementăm `dealAll`, care împarte (sau mută) toate cărțile rămase:

```java
public void dealAll(CardCollection that) {
    int n = cards.size();
    deal(that, n);
}
```

Acum putem crea un `Deck` și putem începe să împărțim cărți. Iată un exemplu simplu care împarte cinci cărți într-o mână și pune restul într-un teanc de tras:

```java
Deck deck = new Deck("Deck");
deck.shuffle();

Hand hand = new Hand("Hand");
deck.deal(hand, 5);
hand.display();

Hand drawPile = new Hand("Draw Pile");
deck.dealAll(drawPile);
System.out.printf("Draw Pile has %d cards.\n",
                  drawPile.size());
```

Pentru că pachetul este amestecat aleator, ar trebui să obții o mână diferită de fiecare dată când rulezi acest exemplu. Rezultatul va arăta cam așa:

```text
Hand:
5 of Diamonds
Ace of Hearts
6 of Clubs
6 of Diamonds
2 of Clubs

Draw Pile has 47 cards.
```

Dacă ești un cititor atent, s-ar putea să observi ceva ciudat la acest exemplu. Mai uită-te o dată la definiția lui `deal`. Observă că primul parametru ar trebui să fie un `CardCollection`. Dar noi am invocat-o așa:

```java
Hand hand = new Hand("Hand");
deck.deal(hand, 5);
```

Argumentul este un `Hand`, nu un `CardCollection`. Atunci de ce este valid acest exemplu?

Pentru că `Hand` este o subclasă a lui `CardCollection`, așa că un obiect `Hand` este considerat și un obiect `CardCollection`. Dacă o metodă așteaptă un `CardCollection`, îi poți da un `Hand`, un `Deck` sau un `CardCollection`.

Dar invers nu merge: nu orice `CardCollection` este un `Hand`, deci dacă o metodă așteaptă un `Hand`, trebuie să-i dai un `Hand`, nu un `CardCollection` sau un `Deck`.

Dacă ți se pare ciudat că un obiect poate aparține mai multor tipuri, amintește-ți că asta se întâmplă și în viața reală. Orice pisică este și mamifer, iar orice mamifer este și animal. Dar nu orice animal este mamifer și nu orice mamifer este pisică.

## 14.4 Clasa Player {#144-the-player-class}

Clasele `Deck` și `Hand` pe care le-am definit până acum ar putea fi folosite pentru orice joc de cărți; nu am implementat încă niciuna dintre regulile specifice jocului Crazy Eights. Și probabil că e un lucru bun, pentru că așa e ușor să refolosim aceste clase dacă vrem să facem alt joc în viitor.

Dar acum e momentul să implementăm regulile. Vom folosi două clase: `Player`, care încapsulează strategia jucătorului, și `Eights`, care creează și păstrează starea jocului. Iată începutul definiției lui `Player`:

```java
public class Player {

    private String name;
    private Hand hand;

    public Player(String name) {
        this.name = name;
        this.hand = new Hand(name);
    }
```

Un `Player` are două atribute `private`: un nume și o mână. Constructorul primește numele jucătorului ca string și îl salvează într-o variabilă de instanță. În acest exemplu, trebuie să folosim `this` ca să facem diferența între variabila de instanță și parametrul cu același nume.

Metoda principală pe care o oferă `Player` este `play`, care decide ce carte să arunce la fiecare tură:

```java
public Card play(Eights eights, Card prev) {
    Card card = searchForMatch(prev);
    if (card == null) {
        card = drawForMatch(eights, prev);
    }
    return card;
}
```

Primul parametru este o referință la obiectul `Eights`, care încapsulează starea jocului (îl vedem în secțiunea următoare). Al doilea parametru, `prev`, este cartea de deasupra teancului de aruncat.

`play` invocă două metode ajutătoare: `searchForMatch` și `drawForMatch`. Pentru că nu le-am scris încă, acesta este un exemplu de proiectare de sus în jos.

Iată `searchForMatch`, care caută în mâna jucătorului o carte care se potrivește cu ultima carte jucată:

```java
public Card searchForMatch(Card prev) {
    for (int i = 0; i < hand.size(); i++) {
        Card card = hand.getCard(i);
        if (cardMatches(card, prev)) {
            return hand.popCard(i);
        }
    }
    return null;
}
```

Strategia este destul de simplă: bucla `for` caută prima carte care poate fi jucată conform regulilor și o returnează. Dacă nu există nicio carte potrivită, returnează `null`. În acest caz, trebuie să tragem cărți până găsim una potrivită, iar asta face `drawForMatch`:

```java
public Card drawForMatch(Eights eights, Card prev) {
    while (true) {
        Card card = eights.drawCard();
        System.out.println(name + " draws " + card);
        if (cardMatches(card, prev)) {
            return card;
        }
        hand.addCard(card);
    }
}
```

Bucla `while` rulează până găsește o carte potrivită (deocamdată presupunem că găsește mereu una). Bucla folosește obiectul `Eights` ca să tragă o carte. Dacă se potrivește, `drawForMatch` returnează cartea. Altfel, adaugă cartea în mâna jucătorului și repetă.

Atât `searchForMatch`, cât și `drawForMatch` folosesc `cardMatches`, o metodă statică definită tot în `Player`. Această metodă este o traducere directă a regulilor jocului:

```java
public static boolean cardMatches(Card card1, Card card2) {
    return card1.getSuit() == card2.getSuit()
        || card1.getRank() == card2.getRank()
        || card1.getRank() == 8;
}
```

În sfârșit, `Player` oferă o metodă `score`, care calculează punctele de penalizare pentru cărțile rămase în mâna unui jucător la sfârșitul jocului.

## 14.5 Clasa Eights {#145-the-eights-class}

În Secțiunea [13.2](objects-of-arrays.md#132-shuffling-decks), am prezentat proiectarea de sus în jos. În acest mod de a dezvolta programe, identificăm obiectivele de nivel înalt, precum amestecarea unui pachet, și le împărțim în probleme mai mici, precum alegerea unui element aleator sau interschimbarea a două elemente.

În această secțiune prezentăm **proiectarea de jos în sus**, care merge în sens invers: mai întâi identificăm piesele simple de care avem nevoie, apoi le asamblăm în algoritmi mai complecși.

Uitându-ne la regulile jocului Crazy Eights, putem identifica o parte din metodele de care vom avea nevoie:

- Creează pachetul, jucătorii și teancurile de aruncat și de tras. Împarte cărțile și pregătește jocul. (constructorul lui `Eights`)

- Verifică dacă jocul s-a terminat. (`isDone`)

- Dacă teancul de tras este gol, amestecă teancul de aruncat și mută cărțile în teancul de tras. (`reshuffle`)

- Trage o carte, amestecând din nou teancul de aruncat dacă e nevoie. (`drawCard`)

- Ține evidența jucătorului care este la rând și treci de la un jucător la următorul. (`nextPlayer`)

- Afișează starea jocului și așteaptă utilizatorul înainte de a rula tura următoare. (`displayState`)

Acum putem începe să implementăm piesele. Iată începutul definiției clasei `Eights`, care încapsulează starea jocului:

```java
public class Eights {

    private Player one;
    private Player two;
    private Hand drawPile;
    private Hand discardPile;
    private Scanner in;
```

În această versiune, sunt mereu doi jucători. Unul dintre exercițiile de la sfârșitul capitolului îți cere să modifici acest cod ca să lucreze cu mai mulți jucători. Clasa `Eights` mai conține un teanc de tras, un teanc de aruncat și un `Scanner`, pe care îl vom folosi ca să-i dăm un prompt utilizatorului după fiecare tură.

Constructorul lui `Eights` inițializează variabilele de instanță și împarte cărțile, la fel ca în Secțiunea [14.3](#143-dealing-cards). Următoarea piesă de care vom avea nevoie este o metodă care verifică dacă jocul s-a terminat. Dacă oricare dintre mâini este goală, am terminat:

```java
public boolean isDone() {
    return one.getHand().isEmpty() || two.getHand().isEmpty();
}
```

Când teancul de tras este gol, trebuie să amestecăm teancul de aruncat. Iată o metodă pentru asta:

```java
public void reshuffle() {
    Card prev = discardPile.popCard();
    discardPile.dealAll(drawPile);
    discardPile.addCard(prev);
    drawPile.shuffle();
}
```

Prima linie salvează cartea de deasupra din `discardPile`. Linia următoare mută restul cărților în `drawPile`. Apoi punem cartea salvată înapoi în `discardPile` și amestecăm `drawPile`. Putem folosi `reshuffle` ca parte din metoda `draw`:

```java
public Card drawCard() {
    if (drawPile.isEmpty()) {
        reshuffle();
    }
    return drawPile.popCard();
}
```

Metoda `nextPlayer` primește jucătorul curent ca parametru și returnează jucătorul care urmează la rând:

```java
public Player nextPlayer(Player current) {
    if (current == one) {
        return two;
    } else {
        return one;
    }
}
```

Ultima metodă din proiectarea noastră de jos în sus este `displayState`. Ea afișează mâna fiecărui jucător, conținutul teancului de aruncat și numărul de cărți din teancul de tras. La final, așteaptă ca utilizatorul să apese tasta Enter:

```java
public void displayState() {
    one.display();
    two.display();
    discardPile.display();
    System.out.println("Draw pile:");
    System.out.println(drawPile.size() + " cards");
    in.nextLine();
}
```

Folosind aceste piese, putem scrie `takeTurn`, care execută tura unui jucător. Ea citește cartea de deasupra teancului de aruncat și o transmite lui `player.play`, pe care ai văzut-o în secțiunea anterioară. Rezultatul este cartea aleasă de jucător, care este adăugată în teancul de aruncat:

```java
public void takeTurn(Player player) {
    Card prev = discardPile.lastCard();
    Card next = player.play(this, prev);
    discardPile.addCard(next);

    System.out.println(player.getName() + " plays " + next);
    System.out.println();
}
```

În sfârșit, folosim `takeTurn` și celelalte metode ca să scriem `playGame`:

```java
public void playGame() {
    Player player = one;

    // keep playing until there's a winner
    while (!isDone()) {
        displayState();
        takeTurn(player);
        player = nextPlayer(player);
    }

    // display the final score
    one.displayScore();
    two.displayScore();
}
```

Gata! Rezultatul proiectării de jos în sus seamănă cu cel al proiectării de sus în jos: avem o metodă de nivel înalt care apelează metode ajutătoare. Diferența este procesul de dezvoltare prin care am ajuns la această soluție.

## 14.6 Relații între clase {#146-class-relationships}

Acest capitol arată două relații frecvente între clase:

**compunere:** Instanțele unei clase conțin referințe la instanțe ale altei clase. De exemplu, o instanță a lui `Eights` conține referințe la două obiecte `Player`, două obiecte `Hand` și un `Scanner`.

**moștenire:** O clasă extinde altă clasă. De exemplu, `Hand` extinde `CardCollection`, deci orice instanță a lui `Hand` este și un `CardCollection`.

Compunerea mai este cunoscută ca relație **HAS-A** („are un”), ca în „`Eights` are un `Scanner`”. Moștenirea mai este cunoscută ca relație **IS-A** („este un”), ca în „`Hand` este un `CardCollection`”. Acest vocabular oferă un mod concis de a vorbi despre o proiectare orientată pe obiecte.

Există și un mod standard de a reprezenta grafic aceste relații în diagramele de clasă UML. Cum ai văzut în Secțiunea [10.7](mutable-objects.md#107-class-diagrams), reprezentarea UML a unei clase este o casetă cu trei secțiuni: numele clasei, atributele și metodele. Ultimele două secțiuni sunt opționale când arăți relații.

![Diagramă de clasă UML care arată relațiile de moștenire dintre clasele Card, Hand, Deck și Player, cu săgeți de compunere care arată relațiile HAS-A dintre clase](pictures/uml1.png "Diagramă UML pentru clasele din acest capitol.")

Relațiile dintre clase sunt reprezentate prin săgeți: săgețile de compunere au un vârf de săgeată obișnuit, iar săgețile de moștenire au ca vârf un triunghi gol (de obicei îndreptat în sus). Figura [14.1](#uml1) arată clasele definite în acest capitol și relațiile dintre ele.

UML este un standard internațional, așa că aproape orice inginer software din lume s-ar putea uita la această diagramă și ar înțelege cum am proiectat programul. Iar diagramele de clasă sunt doar una dintre multele reprezentări grafice definite în standardul UML.

## 14.7 Vocabular {#147-vocabulary}

**moștenire:** Posibilitatea de a defini o clasă nouă care are aceleași variabile de instanță și metode ca o clasă existentă.

**subclasă:** O clasă care moștenește de la o clasă existentă, sau o extinde.

**superclasă:** O clasă existentă care este extinsă de altă clasă.

**proiectare de jos în sus:** Un mod de a dezvolta programe în care identifici piese simple, le implementezi mai întâi pe ele, apoi le asamblezi în algoritmi mai complecși.

**HAS-A:** O relație între două clase în care o clasă „are” o instanță a altei clase ca unul dintre atributele ei.

**IS-A:** O relație între două clase în care o clasă extinde altă clasă; subclasa „este” o instanță a superclasei.

## 14.8 Exerciții {#148-exercises}

Codul pentru acest capitol se află în folderul *ch14* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 14.1**. *Proiectează o strategie mai bună pentru metoda `Player.play`. De exemplu, dacă poți juca mai multe cărți și una dintre ele este un 8, poate vrei să joci acel 8.*

*Gândește-te la alte moduri prin care poți reduce la minimum punctele de penalizare, de exemplu jucând mai întâi cărțile cu valoarea cea mai mare. Scrie o clasă nouă care extinde `Player` și suprascrie `play` ca să implementeze strategia ta.*

**Exercițiul 14.2**. *Scrie o buclă care joacă jocul de 100 de ori și ține evidența numărului de victorii ale fiecărui jucător. Dacă ai implementat mai multe strategii în exercițiul anterior, le poți pune să joace una împotriva celeilalte, ca să vezi care merge cel mai bine.*

Indiciu: *Proiectează o clasă `Genius` care extinde `Player` și suprascrie metoda `play`, apoi înlocuiește unul dintre jucători cu un obiect `Genius`.*

**Exercițiul 14.3**. *O limitare a programului pe care l-am scris în acest capitol este că merge doar cu doi jucători. Modifică clasa `Eights` ca să creeze un `ArrayList` de jucători și modifică `nextPlayer` ca să aleagă jucătorul următor.*

**Exercițiul 14.4**. *Când am proiectat programul pentru acest capitol, am încercat să folosim cât mai puține clase. Ca urmare, am ajuns la câteva metode stângace. De exemplu, `cardMatches` este o metodă statică în `Player`, dar ar fi mai natural să fie o metodă de instanță în `Card`.*

*Problema este că `Card` ar trebui să fie utilă pentru orice joc de cărți, nu doar pentru Crazy Eights. Poți rezolva această problemă adăugând o clasă nouă, `EightsCard`, care extinde `Card` și oferă o metodă, `match`, care verifică dacă două cărți se potrivesc după regulile jocului Crazy Eights.*

*În același timp, ai putea crea o clasă nouă, `EightsHand`, care extinde `Hand` și oferă o metodă, `scoreHand`, care adună punctele cărților din mână. Și, dacă tot ești la asta, ai putea adăuga în `EightsCard` o metodă numită `scoreCard`.*

*Indiferent dacă faci sau nu aceste schimbări, desenează o diagramă de clasă UML care arată această ierarhie alternativă de obiecte.*
