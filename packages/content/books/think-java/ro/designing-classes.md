# Proiectarea claselor {#designing-classes}

De fiecare dată când creezi o clasă nouă, creezi un tip de obiect nou cu același nume. Așa că, demult, în Secțiunea [1.3](computer-programming.md#13-the-hello-world-program), când am creat clasa `Hello`, am creat și un tip de obiect numit `Hello`.

Nu am declarat nicio variabilă de tip `Hello` și nu am folosit `new` ca să creăm obiecte `Hello`. Nici nu ne-ar fi folosit la mare lucru dacă am fi făcut-o, dar am fi putut!

În acest capitol vei învăța să proiectezi clase care reprezintă obiecte *utile*. Iată ideile principale:

- Din nou, definirea unei **clase** creează un tip de obiect nou cu același nume.

- O definiție de clasă este un șablon pentru obiecte: ea stabilește ce atribute au obiectele și ce metode pot lucra cu ele.

- Fiecare obiect aparține unui tip de obiect, adică este o **instanță** a unei clase.

- Operatorul `new` **instanțiază** obiecte, adică creează instanțe noi ale unei clase.

Gândește-te la o clasă ca la planul unei case: poți folosi același plan ca să construiești oricâte case vrei.

## 11.1 Clasa Time {#111-the-time-class}

Un motiv obișnuit pentru a defini o clasă nouă este să încapsulezi date înrudite într-un obiect care poate fi tratat ca o singură unitate. Așa, putem folosi obiecte ca parametri și ca valori returnate, în loc să transmitem și să returnăm mai multe valori. Ai văzut deja două tipuri care încapsulează date în acest fel: `Point` și `Rectangle`.

Un alt exemplu, pe care îl vom implementa chiar noi, este `Time`, care reprezintă o oră din zi. Datele încapsulate într-un obiect `Time` sunt o oră, un minut și un număr de secunde. Pentru că fiecare obiect `Time` conține aceste valori, definim atribute care să le păstreze.

Atributele se mai numesc și **variabile de instanță**, pentru că fiecare instanță are propriile variabile (spre deosebire de „variabilele de clasă”, care apar în Secțiunea [12.3](arrays-of-objects.md#123-class-variables)).

Primul pas este să decidem ce tip ar trebui să aibă fiecare variabilă. Pare clar că `hour` și `minute` ar trebui să fie numere întregi. Doar ca lucrurile să rămână interesante, hai să facem `second` de tip double.

Variabilele de instanță se declară la începutul definiției clasei, în afara oricărei metode. Luat singur, acest fragment de cod este o definiție de clasă validă:

```java
public class Time {
    private int hour;
    private int minute;
    private double second;
}
```

Clasa `Time` este `public`, ceea ce înseamnă că poate fi folosită în alte clase. Dar variabilele de instanță sunt `private`, ceea ce înseamnă că pot fi accesate doar din interiorul clasei `Time`. Dacă încerci să le citești sau să le scrii dintr-o altă clasă, vei primi o eroare de compilare.

Variabilele de instanță private ajută la păstrarea claselor izolate unele de altele, astfel încât schimbările dintr-o clasă să nu ceară schimbări în alte clase. Ele simplifică și ce trebuie să știe alți programatori ca să-ți folosească clasele. Acest fel de izolare se numește **ascunderea informațiilor**.

## 11.2 Constructori {#112-constructors}

După ce declarăm variabilele de instanță, următorul pas este să definim un **constructor**, care este o metodă specială ce inițializează obiectul. Sintaxa constructorilor seamănă cu cea a altor metode, cu următoarele excepții:

- Numele constructorului este același cu numele clasei.

- Constructorii nu au tip returnat (și nici valoare returnată).

- Cuvântul cheie `static` lipsește.

Iată un exemplu de constructor pentru clasa `Time`:

```java
public Time() {
    this.hour = 0;
    this.minute = 0;
    this.second = 0.0;
}
```

Acest constructor nu primește niciun argument. Fiecare linie inițializează o variabilă de instanță cu `0` (ceea ce, pentru un obiect `Time`, înseamnă miezul nopții).

Numele `this` este un cuvânt cheie care se referă la obiectul pe care îl creăm. Poți folosi `this` la fel cum folosești numele oricărui alt obiect. De exemplu, poți citi și scrie variabilele de instanță ale lui `this` și poți transmite `this` ca argument altor metode. Dar nu declari `this` și nu îi poți face o atribuire.

O greșeală frecventă când scrii constructori este să pui o instrucțiune `return` la final. La fel ca metodele `void`, constructorii nu returnează valori.

Ca să creezi un obiect `Time`, trebuie să folosești operatorul `new`:

```java
public static void main(String[] args) {
    Time time = new Time();
}
```

Când folosești `new`, Java creează obiectul și îți invocă constructorul ca să inițializeze variabilele de instanță. Când constructorul termină, `new` returnează o referință la obiectul nou. În acest exemplu, referința este atribuită variabilei `time`, care are tipul `Time`. Figura [11.1](#time) arată rezultatul.

![Diagramă de memorie care arată un obiect Time cu atributele private hour=11, minute=59 și second=59.9](pictures/time.svg "Diagrama de memorie a unui obiect Time.")

Începătorii fac uneori greșeala de a folosi `new` în constructor:

```java
public Time() {
    new Time();         // StackOverflowError
    this.hour = 0;
    this.minute = 0;
    this.second = 0.0;
}
```

Asta duce la o recursivitate infinită, pentru că `new` invocă *același* constructor, care folosește din nou `new`, care invocă din nou constructorul și tot așa mai departe.

## 11.3 Constructori cu valori {#113-value-constructors}

La fel ca alte metode, constructorii pot fi supraîncărcați, adică poți oferi mai mulți constructori cu parametri diferiți. Java știe ce constructor să invoce potrivind argumentele pe care le dai cu parametrii constructorului.

Este obișnuit să oferi atât un „constructor implicit”, care nu primește argumente, ca cel de mai înainte, cât și un „constructor cu valori”, ca acesta:

```java
public Time(int hour, int minute, double second) {
    this.hour = hour;
    this.minute = minute;
    this.second = second;
}
```

Ca să invoci acest constructor, trebuie să dai argumente operatorului `new`. Exemplul următor creează un obiect `Time` care reprezintă o fracțiune de secundă înainte de prânz:

```java
Time time = new Time(11, 59, 59.9);
```

Supraîncărcarea constructorilor îți dă flexibilitatea de a crea mai întâi un obiect și apoi de a-i completa atributele, sau de a strânge toate informațiile înainte de a crea obiectul propriu-zis.

După ce prinzi mișcarea, scrisul constructorilor devine plictisitor. Îi poți scrie repede doar uitându-te la lista variabilelor de instanță. De fapt, unele IDE-uri ți-i pot genera singure.

Iată definiția completă a clasei de până acum:

```java
public class Time {
    private int hour;
    private int minute;
    private double second;

    public Time() {
        this.hour = 0;
        this.minute = 0;
        this.second = 0.0;
    }

    public Time(int hour, int minute, double second) {
        this.hour = hour;
        this.minute = minute;
        this.second = second;
    }
}
```

Observă cum al doilea constructor declară parametrii `hour`, `minute` și `second`. Java îți permite să declari parametri (și variabile locale) cu aceleași nume ca variabilele de instanță. Nu e obligatoriu să folosească aceleași nume, dar așa se obișnuiește.

Partea dreaptă a lui `this.hour = hour;` se referă la parametrul `hour`, pentru că el a fost declarat cel mai recent. Această situație se numește **umbrire** (shadowing), pentru că parametrul „ascunde” variabila de instanță cu același nume.

Java oferă cuvântul cheie `this` ca să poți accesa variabilele de instanță, indiferent de umbrire. Prin urmare, acest constructor copiază valorile din parametri în variabilele de instanță.

## 11.4 Getteri și setteri {#114-getters-and-setters}

Amintește-ți că variabilele de instanță ale lui `Time` sunt `private`. Le putem accesa din interiorul clasei `Time`, dar dacă încercăm să le citim sau să le scriem dintr-o altă clasă, compilatorul raportează o eroare.

O clasă care folosește obiecte definite într-o altă clasă se numește **client**. De exemplu, iată o clasă nouă numită `TimeClient`:

```java
public class TimeClient {

    public static void main(String[] args) {
        Time time = new Time(11, 59, 59.9);
        System.out.println(time.hour);      // compiler error
    }
}
```

Dacă compilezi acest cod, primești un mesaj de eroare de felul „hour has private access in Time”. Există trei moduri de a rezolva această problemă:

- Faci variabilele de instanță publice.

- Oferi metode care accesează variabilele de instanță.

- Decizi că nu e o problemă și refuzi să lași alte clase să acceseze variabilele de instanță.

Prima variantă este atrăgătoare pentru că e simplă. Dar iată problema: când clasa $A$ accesează direct variabilele de instanță ale clasei $B$, $A$ devine dependentă de $B$. Dacă ceva din $B$ se schimbă mai târziu, probabil că va trebui să se schimbe și $A$.

Dar dacă $A$ folosește doar metode ca să lucreze cu $B$, $A$ și $B$ sunt mai puțin dependente, ceea ce înseamnă că putem face schimbări în $B$ fără să o afectăm pe $A$ (atâta timp cât nu schimbăm parametrii metodelor). Așa că, în general, evităm să facem variabilele de instanță publice.

A doua variantă este să oferim metode care accesează variabilele de instanță. De exemplu, s-ar putea să vrem ca variabilele de instanță să fie „doar pentru citire”, adică codul din alte clase să le poată citi, dar nu și scrie. Putem face asta oferind câte o metodă pentru fiecare variabilă de instanță:

```java
public int getHour() {
    return this.hour;
}

public int getMinute() {
    return this.minute;
}

public double getSecond() {
    return this.second;
}
```

Metodele de acest fel se numesc formal „accesori” (accessors), dar mai des li se spune **getteri**. Prin convenție, metoda care obține o variabilă numită `something` se numește `getSomething`.

Putem repara eroarea de compilare din `TimeClient` folosind getterul:

```java
System.out.println(time.getHour());
```

Dacă decidem că `TimeClient` ar trebui să poată și modifica variabilele de instanță ale lui `Time`, putem oferi metode și pentru asta:

```java
public void setHour(int hour) {
    this.hour = hour;
}

public void setMinute(int minute) {
    this.minute = minute;
}

public void setSecond(double second) {
    this.second = second;
}
```

Aceste metode se numesc formal „mutatori” (mutators), dar sunt cunoscute mai des ca **setteri**. Convenția de denumire e asemănătoare: metoda care setează `something` se numește de obicei `setSomething`.

Scrisul getterilor și al setterilor poate deveni plictisitor, dar multe IDE-uri ți-i pot genera singure, pornind de la variabilele de instanță.

## 11.5 Afișarea obiectelor {#115-displaying-objects}

Ca să afișăm obiecte `Time`, putem scrie o metodă care să afișeze ora, minutul și secunda. Pornind de la `printTime` din Secțiunea [4.4](methods-and-testing.md#44-multiple-parameters), am putea scrie următoarele:

```java
public static void printTime(Time t) {
    System.out.print(t.hour);
    System.out.print(":");
    System.out.print(t.minute);
    System.out.print(":");
    System.out.println(t.second);
}
```

Ieșirea acestei metode, pentru obiectul `time` din primul exemplu, ar fi `11:59:59.9`. Putem folosi `printf` ca să facem codul mai concis:

```java
public static void printTime(Time t) {
    System.out.printf("%02d:%02d:%04.1f\n",
        t.hour, t.minute, t.second);
}
```

Ca să-ți amintești, trebuie să folosești `%d` cu numere întregi și `%f` cu numere în virgulă mobilă. Opțiunea `02` înseamnă „lățime totală 2, cu zerouri în față dacă e nevoie”, iar opțiunea `04.1` înseamnă „lățime totală 4, o cifră după virgulă, zerouri în față dacă e nevoie”. Ieșirea este aceeași: `11:59:59.9`.

Nu e nimic greșit la o metodă ca `printTime`, dar ea nu se potrivește cu stilul orientat pe obiecte. O soluție mai idiomatică este să oferi o metodă specială numită `toString`.

## 11.6 Metoda toString {#116-the-tostring-method}

Fiecare obiect are o metodă numită `toString`, care returnează o reprezentare a obiectului ca string. Când afișezi un obiect cu `print` sau `println`, Java invocă metoda `toString` a obiectului.

În mod implicit, ea afișează pur și simplu tipul obiectului și adresa lui în hexazecimal. Așa că, să zicem că creezi un obiect `Time` și îl afișezi cu `println`:

```java
public static void main(String[] args) {
    Time time = new Time(11, 59, 59.9);
    System.out.println(time);
}
```

Ieșirea arată cam așa:

```text
Time@80cc7c0
```

Această adresă poate fi utilă la depanare, dacă vrei să urmărești obiecte individuale.

Dar poți **suprascrie** acest comportament oferind propria ta metodă `toString`. De exemplu, iată o metodă `toString` pentru `Time`:

```java
public String toString() {
    return String.format("%02d:%02d:%04.1f\n",
        this.hour, this.minute, this.second);
}
```

Definiția nu are cuvântul cheie `static`, pentru că nu este o metodă statică. Este o **metodă de instanță**, numită așa pentru că, atunci când o invoci, o invoci pe o instanță a clasei. Metodele de instanță se mai numesc uneori „non-static”; s-ar putea să vezi acest termen într-un mesaj de eroare.

Corpul metodei seamănă cu `printTime` din secțiunea anterioară, cu două schimbări:

- În interiorul metodei, folosim `this` ca să ne referim la instanța curentă, adică la obiectul pe care este invocată metoda.

- În loc de `printf`, folosește `String.format`, care returnează un `String` formatat în loc să-l afișeze.

Acum poți apela `toString` direct:

```java
Time time = new Time(11, 59, 59.9);
String s = time.toString();
```

Valoarea lui `s` este stringul `"11:59:59.9"`. Poți invoca `toString` și indirect, invocând `print` sau `println`:

```java
System.out.println(time);
```

Acest cod afișează stringul `"11:59:59.9"`. Oricum ai face, când folosești `this` în `toString`, el se referă la același obiect ca `time`.

## 11.7 Metoda equals {#117-the-equals-method}

Am văzut două moduri de a verifica dacă niște valori sunt egale: operatorul `==` și metoda `equals`. La obiecte, le poți folosi pe oricare dintre ele, dar nu sunt același lucru:

- Operatorul `==` verifică dacă două referințe sunt **identice**, adică dacă se referă la același obiect.

- Metoda `equals` verifică dacă două obiecte sunt **echivalente**, adică dacă au aceleași valori.

Definiția *identității* este mereu aceeași, deci operatorul `==` face mereu același lucru. Dar definiția *echivalenței* diferă de la un fel de obiect la altul, așa că obiectele își pot defini propriile metode `equals`.

Ia în considerare următoarele variabile și diagrama de memorie corespunzătoare din Figura [11.2](#time2):

```java
Time time1 = new Time(9, 30, 0.0);
Time time2 = time1;
Time time3 = new Time(9, 30, 0.0);
```

![Diagramă de memorie care arată trei variabile Time: time1 și time2 arată amândouă spre același obiect Time, iar time3 arată spre un alt obiect Time cu valori identice](pictures/time2.svg "Diagrama de memorie a trei variabile Time.")

Operatorul de atribuire copiază referințe, deci `time1` și `time2` se referă la același obiect. Pentru că sunt identice, `time1 == time2` este adevărat. Dar `time1` și `time3` se referă la două obiecte diferite. Pentru că nu sunt identice, `time1 == time3` este fals.

În mod implicit, metoda `equals` face același lucru ca `==`. Pentru obiectele `Time`, probabil că nu asta vrem. De exemplu, `time1` și `time3` reprezintă aceeași oră din zi, deci ar trebui să le considerăm echivalente.

Putem oferi o metodă `equals` care implementează această idee:

```java
public boolean equals(Time that) {
    final double DELTA = 0.001;
    return this.hour == that.hour
        && this.minute == that.minute
        && Math.abs(this.second - that.second) < DELTA;
}
```

`equals` este o metodă de instanță, deci nu are cuvântul cheie `static`. Folosește `this` ca să se refere la obiectul curent și `that` ca să se refere la celălalt. `that` *nu* este un cuvânt cheie, deci am fi putut da acestui parametru alt nume. Dar folosind `that` („acela”, pereche cu `this`, „acesta”), codul se citește frumos.

Putem invoca `equals` așa:

```java
time1.equals(time3);
```

În interiorul metodei `equals`, `this` se referă la același obiect ca `time1`, iar `that` se referă la același obiect ca `time3`. Pentru că variabilele lor de instanță sunt „egale”, rezultatul este `true`.

Pentru că `hour` și `minute` sunt numere întregi, le comparăm cu `==`. Dar `second` este un număr în virgulă mobilă. Din cauza erorilor de rotunjire, nu e bine să compari numere în virgulă mobilă cu `==` (vezi Secțiunea [2.7](variables-and-operators.md#27-rounding-errors)). În schimb, verificăm dacă diferența este mai mică decât un prag, `DELTA`.

Multe obiecte au o noțiune asemănătoare de echivalență, adică două obiecte sunt considerate egale dacă variabilele lor de instanță sunt egale. Dar sunt posibile și alte definiții.

## 11.8 Adunarea timpilor {#118-adding-times}

Să presupunem că mergi la un film care începe la 18:50 (adică la 6:50 seara), iar durata lui este de 2 ore și 16 minute. La ce oră se termină filmul? Vom folosi obiecte `Time` ca să aflăm:

```java
Time startTime = new Time(18, 50, 0.0);
Time runningTime = new Time(2, 16, 0.0);
```

Iată două moduri în care am putea „aduna” obiectele `Time`:

- Scriem o metodă statică ce primește două obiecte `Time` ca parametri.

- Scriem o metodă de instanță care este invocată pe un obiect și îl primește pe celălalt ca parametru.

Ca să arătăm diferența, le vom face pe amândouă. Iată metoda statică:

```java
public static Time add(Time t1, Time t2) {
    Time sum = new Time();
    sum.hour = t1.hour + t2.hour;
    sum.minute = t1.minute + t2.minute;
    sum.second = t1.second + t2.second;
    return sum;
}
```

Și iată cum am invoca-o:

```java
Time endTime = Time.add(startTime, runningTime);
```

Iată cum arată ca metodă de instanță:

```java
public Time add(Time t2) {
    Time sum = new Time();
    sum.hour = this.hour + t2.hour;
    sum.minute = this.minute + t2.minute;
    sum.second = this.second + t2.second;
    return sum;
}
```

Și iată cum am invoca-o:

```java
Time endTime = startTime.add(runningTime);
```

Observă diferențele:

- Metoda statică are cuvântul cheie `static`; metoda de instanță nu îl are.

- Metoda statică are doi parametri, `t1` și `t2`. Metoda de instanță are un parametru explicit, `t2`, și parametrul implicit, `this`.

- Am invocat metoda statică prin clasa `Time`; am invocat metoda de instanță prin obiectul `startTime`.

Asta e tot. Metodele statice și metodele de instanță fac același lucru și poți trece de la una la alta cu doar câteva schimbări.

Totuși, ambele metode au o problemă: nu sunt corecte. Rezultatul oricăreia dintre ele este `20:66`, care nu este o oră validă.

Dacă `second` depășește 59, trebuie să facem transport în coloana minutelor, iar dacă `minute` depășește 59, trebuie să facem transport în `hour`.

Iată o versiune mai bună a metodei de instanță `add`:

```java
public Time add(Time t2) {
    Time sum = new Time();
    sum.hour = this.hour + t2.hour;
    sum.minute = this.minute + t2.minute;
    sum.second = this.second + t2.second;

    if (sum.second >= 60.0) {
        sum.second -= 60.0;
        sum.minute += 1;
    }
    if (sum.minute >= 60) {
        sum.minute -= 60;
        sum.hour += 1;
    }
    if (sum.hour >= 24) {
        sum.hour -= 24;
    }
    return sum;
}
```

Dacă `hour` depășește 23, scădem 24 de ore, dar nu există niciun atribut `days` în care să facem transport.

## 11.9 Vocabular {#119-vocabulary}

**clasă:** În Capitolul [1](computer-programming.md) am definit o clasă ca o colecție de metode înrudite. Acum știi că o clasă este și un șablon pentru un tip nou de obiect.

**instanță:** Un membru al unei clase. Fiecare obiect este o instanță a unei clase.

**a instanția:** A crea o instanță nouă a unei clase în memoria calculatorului.

**variabilă de instanță:** Un atribut al unui obiect; o variabilă non-statică definită la nivelul clasei.

**ascunderea informațiilor:** Practica de a face variabilele de instanță `private` ca să limitezi dependențele dintre clase.

**constructor:** O metodă specială care inițializează variabilele de instanță ale unui obiect proaspăt construit.

**umbrire (shadowing):** Apare când o variabilă locală sau un parametru are același nume ca un atribut.

**client:** O clasă care folosește obiecte definite într-o altă clasă.

**getter:** O metodă care returnează valoarea unei variabile de instanță.

**setter:** O metodă care atribuie o valoare unei variabile de instanță.

**a suprascrie:** A înlocui implementarea implicită a unei metode, cum ar fi `toString`.

**metodă de instanță:** O metodă non-statică ce are acces la `this` și la variabilele de instanță.

**identice:** Referințe la același obiect (în același loc din memorie).

**echivalente:** Obiecte care sunt egale ca valoare, așa cum stabilește metoda `equals`.

## 11.10 Exerciții {#1110-exercises}

Codul pentru acest capitol se află în folderul *ch11* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

**Exercițiul 11.1**. *Implementarea lui `increment` din acest capitol nu este foarte eficientă. O poți rescrie astfel încât să nu folosească nicio buclă?*

Indiciu: *Amintește-ți de operatorul rest. Funcționează și cu numere în virgulă mobilă.*

**Exercițiul 11.2**. *În jocul de societate Scrabble, fiecare piesă conține o literă, care este folosită ca să formezi cuvinte pe rânduri și coloane, și un punctaj, care este folosit ca să stabilești valoarea cuvintelor. Scopul acestui exercițiu este să exersezi partea mecanică a creării unei definiții de clasă noi:*

1. *Scrie o definiție pentru o clasă numită `Tile` care reprezintă piesele de Scrabble. Variabilele de instanță ar trebui să includă un caracter numit `letter` și un număr întreg numit `value`.*

2. *Scrie un constructor care primește parametri numiți `letter` și `value` și inițializează variabilele de instanță.*

3. *Scrie o metodă numită `printTile` care primește un obiect `Tile` ca parametru și afișează variabilele de instanță într-un format ușor de citit.*

4. *Scrie o metodă `main` care creează un obiect `Tile` cu litera `Z` și valoarea `10`, apoi folosește `printTile` ca să afișeze starea obiectului.*

5. *Implementează metodele `toString` și `equals` pentru un `Tile`.*

6. *Creează getteri și setteri pentru fiecare dintre atribute.*

**Exercițiul 11.3**. *Scrie o definiție de clasă pentru `Date`, un tip de obiect care conține trei numere întregi: `year`, `month` și `day`. Această clasă ar trebui să ofere doi constructori. Primul nu ar trebui să primească parametri și ar trebui să inițializeze o dată implicită. Al doilea ar trebui să primească parametri numiți `year`, `month` și `day` și să-i folosească pentru a inițializa variabilele de instanță.*

*Scrie o metodă `main` care creează un obiect `Date` nou numit `birthday`. Obiectul nou ar trebui să conțină data ta de naștere. Poți folosi oricare dintre constructori.*

**Exercițiul 11.4**. *Un „număr rațional” este un număr care poate fi reprezentat ca raportul a două numere întregi. De exemplu, $2/3$ este un număr rațional, iar 7 poate fi gândit ca un număr rațional cu un 1 implicit la numitor.*

*Scopul acestui exercițiu este să scrii o definiție de clasă care include o varietate de metode, printre care constructori, metode statice, metode de instanță, modificatori și metode pure:*

1. *Definește o clasă numită `Rational`. Un obiect `Rational` ar trebui să aibă două variabile de instanță de tip întreg care stochează numărătorul și numitorul.*

2. *Scrie un constructor care nu primește argumente și setează numărătorul la `0` și numitorul la `1`.*

3. *Scrie o metodă de instanță numită `printRational` care afișează un obiect `Rational` într-un format rezonabil.*

4. *Scrie o metodă `main` care creează un obiect nou de tip `Rational`, îi setează variabilele de instanță la valori alese de tine și afișează obiectul.*

5. *Acum ai un program minim care poate fi testat. Testează-l și, dacă e nevoie, depanează-l.*

6. *Scrie o metodă `toString` pentru `Rational` și testeaz-o folosind `println`.*

7. *Scrie un al doilea constructor care primește două argumente și le folosește ca să inițializeze variabilele de instanță.*

8. *Scrie o metodă de instanță numită `negate` care schimbă semnul unui număr rațional. Această metodă ar trebui să fie un modificator, deci ar trebui să fie `void`. Adaugă linii în `main` ca să testezi metoda nouă.*

9. *Scrie o metodă de instanță numită `invert` care interschimbă numărătorul și numitorul. Ar trebui să fie un modificator. Adaugă linii în `main` ca să testezi metoda nouă.*

10. *Scrie o metodă de instanță numită `toDouble` care convertește numărul rațional într-un `double` (număr în virgulă mobilă) și returnează rezultatul. Această metodă este o metodă pură: nu modifică obiectul. Ca de obicei, testează metoda nouă.*

11. *Scrie o metodă de instanță numită `reduce` care simplifică un număr rațional la forma lui cea mai simplă, găsind cel mai mare divizor comun (CMMDC) al numărătorului și numitorului și împărțindu-i pe amândoi la el. Această metodă ar trebui să fie o metodă pură: nu ar trebui să modifice variabilele de instanță ale obiectului pe care este invocată.*

    Indiciu: *Găsirea CMMDC-ului necesită doar câteva linii de cod. Caută pe internet „algoritmul lui Euclid”.*

12. *Scrie o metodă de instanță numită `add` care primește un număr `Rational` ca argument, îl adună la `this` și returnează un obiect `Rational` nou. Există mai multe moduri de a aduna fracții. Poți folosi oricare vrei, dar ar trebui să te asiguri că rezultatul operației este simplificat, astfel încât numărătorul și numitorul să nu aibă niciun divizor comun (în afară de 1).*
