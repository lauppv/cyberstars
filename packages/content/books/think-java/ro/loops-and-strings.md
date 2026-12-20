# Bucle și stringuri {#loops-and-strings}

Calculatoarele sunt folosite des ca să automatizeze sarcini repetitive, cum ar fi căutarea unui text în documente. Repetarea sarcinilor fără greșeli este ceva ce calculatoarele fac bine, iar oamenii fac prost.

În acest capitol vei învăța cum să folosești buclele `while` și `for` ca să adaugi repetiție în codul tău. Vom arunca și o primă privire asupra metodelor clasei `String` și vom rezolva câteva probleme interesante.

## 6.1 Instrucțiunea while {#61-the-while-statement}

Cu o instrucțiune `while`, putem repeta același cod de mai multe ori:

```java
int n = 3;
while (n > 0) {
    System.out.println(n);
    n = n - 1;
}
System.out.println("Blastoff!");
```

Citit în cuvinte, codul sună așa: „Pornește cu `n` egal cu 3. Cât timp `n` este mai mare decât 0, afișează valoarea lui `n` și scade valoarea lui `n` cu 1. Când ajungi la 0, afișează Blastoff!”

Ieșirea arată așa:

```text
3
2
1
Blastoff!
```

Fluxul de execuție al unei instrucțiuni `while` este următorul:

1. Evaluează condiția din paranteze, care dă `true` sau `false`.

2. Dacă condiția este `false`, sari peste instrucțiunile din acolade care urmează.

3. Dacă condiția este `true`, execută instrucțiunile și întoarce-te la pasul 1.

Acest fel de flux se numește **buclă**, pentru că ultimul pas „se întoarce în buclă” la primul. Figura [6.1](#while) arată această idee printr-o schemă logică.

![Schemă logică ce arată fluxul de execuție al unei bucle while, cu verificarea condiției, execuția corpului buclei și întoarcerea la verificarea condiției](pictures/while.svg "Fluxul de execuție al unei bucle while.")

**Corpul** buclei ar trebui să schimbe valoarea uneia sau mai multor variabile, astfel încât, până la urmă, condiția să devină `false` și bucla să se termine. Altfel, bucla se va repeta la nesfârșit, iar asta se numește **buclă infinită**:

```java
int n = 3;
while (n > 0) {
    System.out.println(n);
    // n never changes
}
```

Acest exemplu va afișa numărul `3` la nesfârșit, sau cel puțin până când oprești programul. O sursă nesfârșită de amuzament pentru informaticieni este observația că instrucțiunile de pe sticlele de șampon, „Spumează, clătește, repetă”, sunt o buclă infinită.

În primul exemplu, putem demonstra că bucla se termină când `n` este pozitiv. Dar, în general, nu e atât de ușor de spus dacă o buclă se termină. De exemplu, bucla aceasta continuă până când `n` este 1 (ceea ce face condiția `false`):

```java
int n = 3;
while (n != 1) {
    System.out.println(n);
    if (n % 2 == 0) {         // n is even
        n = n / 2;
    } else {                  // n is odd
        n = 3 * n + 1;
    }
}
```

La fiecare trecere prin buclă, programul afișează valoarea lui `n` și apoi verifică dacă este par sau impar. Dacă este par, valoarea lui `n` se împarte la 2. Dacă este impar, valoarea se înlocuiește cu $3n+1$. De exemplu, dacă valoarea de pornire este 3, șirul rezultat este 3, 10, 5, 16, 8, 4, 2. (Codul de mai sus nu va afișa 1, pentru că bucla while se termină când n == 1.)

Pentru că `n` uneori crește și alteori scade, nu există o demonstrație evidentă că `n` va ajunge vreodată la 1 și că programul se va termina vreodată. Pentru unele valori ale lui `n`, cum ar fi puterile lui doi, putem demonstra că se termină. Exemplul anterior se încheie cu un astfel de șir, care începe când `n` este 16 (adică $2^4$).

Întrebarea grea este dacă acest program se termină pentru *toate* valorile lui `n`. Până acum, nimeni n-a reușit nici să demonstreze asta, *nici* să o infirme! Pentru mai multe informații, vezi <https://en.wikipedia.org/wiki/Collatz_conjecture>.

## 6.2 Incrementare și decrementare {#62-increment-and-decrement}

Iată un alt exemplu de buclă `while`; aceasta afișează numerele de la 1 la 5:

```java
int i = 1;
while (i <= 5) {
    System.out.println(i);
    i++;  // add 1 to i
}
```

Atribuiri precum `i = i + 1` nu apar des în bucle, pentru că Java are un mod mai scurt de a aduna și de a scădea unu. Mai exact, `++` este operatorul de **incrementare**; are același efect ca `i = i + 1`. Iar `--` este operatorul de **decrementare**; are același efect ca `i = i - 1`.

Dacă vrei să incrementezi sau să decrementezi o variabilă cu o altă valoare decât `1`, poți folosi `+=` și `-=`. De exemplu, `i += 2` îl incrementează pe `i` cu `2`:

```java
int i = 2;
while (i <= 8) {
    System.out.print(i + ", ");
    i += 2;  // add 2 to i
}
System.out.println("Who do we appreciate?");
```

Iar ieșirea este următoarea:

```text
2, 4, 6, 8, Who do we appreciate?
```

## 6.3 Instrucțiunea for {#63-the-for-statement}

Buclele pe care le-am scris până acum au trei părți în comun. Încep prin a inițializa o variabilă, au o condiție care depinde de acea variabilă și fac ceva în interiorul buclei ca să actualizeze acea variabilă.

Rularea aceluiași cod de mai multe ori se numește **iterație**. Este atât de des întâlnită încât există o altă instrucțiune, bucla `for`, care o exprimă mai pe scurt. De exemplu, putem rescrie bucla 2-4-6-8 așa:

```java
for (int i = 2; i <= 8; i += 2) {
    System.out.print(i + ", ");
}
System.out.println("Who do we appreciate?");
```

Buclele `for` au trei componente în paranteze, despărțite prin punct și virgulă: inițializarea, condiția și actualizarea:

1. *Inițializarea* rulează o singură dată, chiar la începutul buclei. Este echivalentă cu linia dinaintea instrucțiunii `while`.

2. *Condiția* este verificată la fiecare trecere prin buclă. Dacă este `false`, bucla se termină. Altfel, corpul buclei este executat (din nou).

3. La sfârșitul fiecărei iterații rulează *actualizarea*, iar noi ne întoarcem la pasul 2.

Bucla `for` este deseori mai ușor de citit, pentru că pune toate instrucțiunile legate de buclă în capul buclei. Așa te poți concentra pe instrucțiunile din corpul buclei. Figura [6.2](#for) ilustrează buclele `for` printr-o schemă logică.

![Schemă logică ce arată fluxul de execuție al unei bucle for, cu inițializarea, verificarea condiției, execuția corpului buclei și pașii de incrementare/decrementare](pictures/for.svg "Fluxul de execuție al unei bucle for.")

Mai există o diferență între buclele `for` și buclele `while`: dacă declari o variabilă în inițializare, ea există doar *în interiorul* buclei `for`. De exemplu:

```java
for (int n = 3; n > 0; n--) {
    System.out.println(n);
}
System.out.println("n is now " + n);  // compiler error
```

Ultima linie încearcă să afișeze `n` (fără alt motiv decât demonstrația), dar nu va merge. Dacă ai nevoie să folosești o variabilă a buclei în afara buclei, trebuie să o declari *în afara* buclei, așa:

```java
int n;
for (n = 3; n > 0; n--) {
    System.out.println(n);
}
System.out.println("n is now " + n);
```

Observă că instrucțiunea `for` nu spune `int n = 3`. În schimb, ea doar inițializează variabila `n`, care există deja.

## 6.4 Bucle imbricate {#64-nested-loops}

La fel ca instrucțiunile condiționale, buclele pot fi imbricate una în alta. Buclele imbricate îți permit să iterezi peste două variabile. De exemplu, putem genera o „tablă a înmulțirii” așa:

```java
for (int x = 1; x <= 10; x++) {
    for (int y = 1; y <= 10; y++) {
        System.out.printf("%4d", x * y);
    }
    System.out.println();
}
```

Variabile precum `x` și `y` se numesc **variabile ale buclei**, pentru că ele controlează execuția unei bucle. În acest exemplu, prima buclă (`for x`) se numește „bucla exterioară”, iar a doua buclă (`for y`) se numește „bucla interioară”.

Fiecare buclă își repetă instrucțiunile de 10 ori. Bucla exterioară iterează de la 1 la 10 o singură dată, dar bucla interioară iterează de la 1 la 10 la fiecare dintre acele 10 ori. Drept urmare, metoda `printf` este apelată de 100 de ori.

Specificatorul de format `%4d` afișează valoarea lui `x * y` completată cu spații, astfel încât să aibă patru caractere lățime. Așa, ieșirea se aliniază pe verticală, oricâte cifre ar avea numerele:

```text
1   2   3   4   5   6   7   8   9  10
   2   4   6   8  10  12  14  16  18  20
   3   6   9  12  15  18  21  24  27  30
   4   8  12  16  20  24  28  32  36  40
   5  10  15  20  25  30  35  40  45  50
   6  12  18  24  30  36  42  48  54  60
   7  14  21  28  35  42  49  56  63  70
   8  16  24  32  40  48  56  64  72  80
   9  18  27  36  45  54  63  72  81  90
  10  20  30  40  50  60  70  80  90 100
```

E important să înțelegi că ieșirea este afișată rând cu rând. Bucla interioară afișează un singur rând de ieșire, urmat de o linie nouă. Bucla exterioară iterează peste rândurile înseși. Un alt fel de a citi buclele imbricate, ca cele din acest exemplu, este: „Pentru fiecare rând `x` și pentru fiecare coloană `y`, ...”

## 6.5 Caractere {#65-characters}

Unele dintre cele mai interesante probleme din informatică presupun căutarea și prelucrarea textului. În următoarele câteva secțiuni, vom discuta cum să aplicăm buclele pe stringuri. Deși exemplele sunt scurte, tehnicile funcționează la fel, fie că ai un cuvânt, fie că ai un milion de cuvinte.

Stringurile au o metodă numită `charAt`. Ea returnează un `char`, un tip de date care stochează un singur caracter (spre deosebire de stringuri, care sunt șiruri de caractere):

```java
String fruit = "banana";
char letter = fruit.charAt(0);
```

Argumentul `0` înseamnă că vrem caracterul de la **indexul** 0. Indecșii unui string merg de la 0 la $n-1$, unde $n$ este lungimea stringului. Așa că lui `letter` i se atribuie caracterul `'b'`:

| b | a | n | a | n | a |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | 1 | 2 | 3 | 4 | 5 |

Caracterele funcționează ca celelalte tipuri de date pe care le-ai văzut. Le poți compara folosind operatori relaționali:

```java
if (letter == 'A') {
    System.out.println("It's an A!");
}
```

Literalii de tip caracter, precum `'A'`, apar între ghilimele simple. Spre deosebire de literalii de tip string, care apar între ghilimele duble, literalii de tip caracter pot conține un singur caracter. Secvențele escape, precum `'\t'`, sunt valide, pentru că reprezintă un singur caracter.

Operatorii de incrementare și de decrementare funcționează și cu caractere. Așa că bucla aceasta afișează literele alfabetului:

```java
System.out.print("Roman alphabet: ");
for (char c = 'A'; c <= 'Z'; c++) {
    System.out.print(c);
}
System.out.println();
```

Ieșirea arată așa:

```text
ABCDEFGHIJKLMNOPQRSTUVWXYZ
```

Java folosește **Unicode** ca să reprezinte caracterele, așa că stringurile pot stoca text în alte alfabete, precum cel chirilic și cel grecesc, și în limbi care nu folosesc un alfabet, precum chineza. Poți citi mai multe despre el pe site-ul Unicode (<https://unicode.org/>).

În Unicode, fiecare caracter este reprezentat de un „punct de cod” (code point), la care te poți gândi ca la un număr întreg. Punctele de cod ale literelor grecești mari merg de la 913 la 937, așa că putem afișa alfabetul grecesc așa:

```java
System.out.print("Greek alphabet: ");
for (int i = 913; i <= 937; i++) {
    System.out.print((char) i);
}
System.out.println();
```

Acest exemplu folosește o conversie de tip (cast) ca să transforme fiecare întreg (din interval) în caracterul corespunzător. Încearcă să rulezi codul și vezi ce se întâmplă.

## 6.6 Ce buclă să folosești {#66-which-loop-to-use}

Buclele `for` și `while` pot face aceleași lucruri; orice buclă `for` poate fi rescrisă ca buclă `while` și invers. De exemplu, am fi putut afișa literele alfabetului folosind o buclă `while`:

```java
System.out.print("Roman alphabet: ");
char c = 'A';
while (c <= 'Z') {
    System.out.print(c);
    c++;
}
System.out.println();
```

Poate te întrebi când să o folosești pe una și când pe cealaltă. Depinde dacă știi de câte ori se va repeta bucla.

O buclă `for` este „definită”, adică știm, la începutul buclei, de câte ori se va repeta. În exemplul cu alfabetul, știm că va rula de 26 de ori. În acest caz, e mai bine să folosești o buclă `for`, care pune tot codul de control al buclei pe o singură linie.

O buclă `while` este „nedefinită”, adică nu știm de câte ori se va repeta. De exemplu, când validezi datele introduse de utilizator, ca în Secțiunea [5.9](conditionals-and-logic.md#59-validating-input), e imposibil de știut de câte ori va introduce utilizatorul o valoare greșită. În acest caz, o buclă `while` este mai potrivită:

```java
System.out.print("Enter a number: ");
while (!in.hasNextDouble()) {
    String word = in.next();
    System.err.println(word + " is not a number");
    System.out.print("Enter a number: ");
}
double number = in.nextDouble();
```

Apelurile metodelor din `Scanner` sunt mai ușor de citit când nu sunt toate pe aceeași linie de cod.

## 6.7 Iterarea prin stringuri {#67-string-iteration}

Stringurile au o metodă numită `length`, care returnează numărul de caractere din string. Bucla următoare iterează prin caracterele din `fruit` și le afișează, câte unul pe fiecare linie:

```java
for (int i = 0; i < fruit.length(); i++) {
    char letter = fruit.charAt(i);
    System.out.println(letter);
}
```

Pentru că `length` este o metodă, trebuie să o apelezi cu paranteze (nu are argumente). Când `i` devine egal cu lungimea stringului, condiția devine `false` și bucla se termină.

Ca să găsești ultima literă a unui string, ai putea fi tentat să faci ceva de genul următor:

```java
int length = fruit.length();
char last = fruit.charAt(length);      // wrong!
```

Acest cod se compilează și rulează, dar apelul metodei `charAt` aruncă o `StringIndexOutOfBoundsException`. Problema este că în `"banana"` nu există o a șasea literă. Pentru că am început să numărăm de la 0, cele șase litere au indecșii de la 0 la 5. Ca să obții ultimul caracter, trebuie să scazi 1 din `length`:

```java
int length = fruit.length();
char last = fruit.charAt(length - 1);  // correct
```

Mulți algoritmi pe stringuri presupun citirea unui string și construirea altuia. De exemplu, ca să inversăm un string, putem concatena câte un caracter pe rând:

```java
public static String reverse(String s) {
    String r = "";
    for (int i = s.length() - 1; i >= 0; i--) {
        r += s.charAt(i);
    }
    return r;
}
```

Valoarea inițială a lui `r` este `""`, adică un **string gol**. Bucla iterează prin indecșii lui `s` în ordine inversă. La fiecare trecere prin buclă, operatorul `+=` adaugă următorul caracter la `r`. Când bucla se termină, `r` conține caracterele din `s` în ordine inversă. Așa că rezultatul lui `reverse("banana")` este `"ananab"`.

## 6.8 Metoda indexOf {#68-the-indexof-method}

Ca să cauți un anumit caracter într-un string, ai putea scrie o buclă `for` și ai putea folosi `charAt`, ca în secțiunea anterioară. Însă clasa `String` are deja o metodă care face exact asta:

```java
String fruit = "banana";
int index = fruit.indexOf('a');     // returns 1
```

Acest exemplu găsește indexul lui `'a'` în string. Dar litera apare de trei ori, așa că nu e evident ce ar putea face `indexOf`. Conform documentației, returnează indexul *primei* apariții.

Ca să găsești aparițiile următoare, poți folosi o altă versiune a lui `indexOf`, care primește un al doilea argument ce arată de unde din string să înceapă căutarea:

```java
int index = fruit.indexOf('a', 2);  // returns 3
```

Ca să-ți imaginezi cum funcționează `indexOf` și alte metode din `String`, te ajută să desenezi o imagine ca Figura [6.3](#banana). Codul de mai sus pornește de la indexul 2 (primul `'n'`) și găsește următorul `'a'`, care se află la indexul 3.

![Diagramă de memorie ce arată stringul "banana" cu indecșii caracterelor de la 0 la 5, ilustrând cum ajung metodele pe stringuri la fiecare caracter](pictures/banana.svg "Diagramă de memorie pentru un String de șase caractere.")

Dacă se întâmplă ca acel caracter să apară chiar la indexul de pornire, indexul de pornire este răspunsul. Așa că `fruit.indexOf('a', 5)` returnează `5`. Dacă acel caracter nu apare în string, `indexOf` returnează `-1`. Pentru că indecșii nu pot fi negativi, această valoare arată că acel caracter nu a fost găsit.

Poți folosi `indexOf` și ca să cauți un string întreg, nu doar un singur caracter. De exemplu, expresia `fruit.indexOf("nan")` returnează `2`.

## 6.9 Substringuri {#69-substrings}

Pe lângă căutarea în stringuri, deseori avem nevoie să extragem părți din stringuri. Metoda `substring` returnează un string nou care copiază litere dintr-un string existent, dată fiind o pereche de indecși:

- `fruit.substring(0, 3)` returnează `"ban"`

- `fruit.substring(2, 5)` returnează `"nan"`

- `fruit.substring(6, 6)` returnează `""`

Observă că acel caracter arătat de al doilea index *nu* este inclus. Definirea lui `substring` în acest fel simplifică unele operații obișnuite. De exemplu, ca să alegi un substring de lungime `len`, care începe la indexul `i`, ai putea scrie `fruit.substring(i, i + len)`.

La fel ca majoritatea metodelor pe stringuri, `substring` este **supraîncărcată**. Adică există alte versiuni ale lui `substring` care au parametri diferiți. Dacă este apelată cu un singur argument, returnează literele de la acel index până la sfârșit:

- `fruit.substring(0)` returnează `"banana"`

- `fruit.substring(2)` returnează `"nana"`

- `fruit.substring(6)` returnează `""`

Primul exemplu returnează o copie a întregului string. Al doilea exemplu returnează toate caracterele, în afară de primele două. Așa cum arată ultimul exemplu, `substring` returnează stringul gol dacă argumentul este lungimea stringului.

Am putea folosi și `fruit.substring(2, fruit.length())` ca să obținem rezultatul `"nana"`. Dar apelul lui `substring` cu un singur argument este mai comod când vrei sfârșitul stringului.

## 6.10 Compararea stringurilor {#610-string-comparison}

Când compari stringuri, ai putea fi tentat să folosești operatorii `==` și `!=`. Dar asta nu va merge aproape niciodată. Codul următor se compilează și rulează, dar afișează mereu `Goodbye!`, indiferent ce tastează utilizatorul.

```java
System.out.print("Play again? ");
String answer = in.nextLine();
if (answer == "yes") {                 // wrong!
    System.out.println("Let's go!");
} else {
    System.out.println("Goodbye!");
}
```

Problema este că operatorul `==` verifică dacă cei doi operanzi se referă la *același obiect*. Chiar dacă răspunsul este `"yes"`, el se va referi la un alt obiect din memorie decât stringul literal `"yes"` din cod. Vei afla mai multe despre obiecte și referințe în capitolul următor.

Modul corect de a compara stringuri este cu metoda `equals`, așa:

```java
if (answer.equals("yes")) {
    System.out.println("Let's go!");
}
```

Acest exemplu apelează `equals` pe `answer` și îi dă `"yes"` ca argument. Metoda `equals` returnează `true` dacă stringurile conțin aceleași caractere; altfel, returnează `false`.

Dacă două stringuri diferă, putem folosi `compareTo` ca să vedem care vine primul în ordine alfabetică:

```java
String name1 = "Alan Turing";
String name2 = "Ada Lovelace";
int diff = name1.compareTo(name2);
if (diff < 0) {
    System.out.println("name1 comes before name2.");
} else if (diff > 0) {
    System.out.println("name2 comes before name1.");
} else {
    System.out.println("The names are the same.");
}
```

Valoarea returnată de `compareTo` este diferența dintre primele caractere din stringuri care nu sunt la fel. În codul de mai sus, `compareTo` returnează `8` pozitiv, pentru că a doua literă din `"Ada"` vine înaintea celei de-a doua litere din `"Alan"` cu opt litere.

Dacă primul string (cel pe care este apelată metoda) vine mai devreme în alfabet, diferența este negativă. Dacă vine mai târziu în alfabet, diferența este pozitivă. Dacă stringurile sunt egale, diferența lor este zero.

Atât `equals`, cât și `compareTo` țin cont de literele mari și mici. În Unicode, literele mari vin înaintea literelor mici. Așa că `"Ada"` vine înainte de `"ada"`.

## 6.11 Formatarea stringurilor {#611-string-formatting}

În Secțiunea [3.5](input-and-output.md#35-formatting-output), am învățat cum să folosim `System.out.printf` ca să afișăm o ieșire formatată. Uneori, programele trebuie să creeze stringuri formatate într-un anumit fel, dar fără să le afișeze imediat (sau vreodată). De exemplu, metoda următoare returnează un string cu ora în formatul de 12 ore:

```java
public static String timeString(int hour, int minute) {
    String ampm;
    if (hour < 12) {
        ampm = "AM";
        if (hour == 0) {
            hour = 12;  // midnight
        }
    } else {
        ampm = "PM";
        hour = hour - 12;
    }
    return String.format("%02d:%02d %s", hour, minute, ampm);
}
```

`String.format` primește aceleași argumente ca `System.out.printf`: un specificator de format urmat de un șir de valori. Diferența principală este că `System.out.printf` *afișează* rezultatul pe ecran. `String.format` creează un string nou, dar nu afișează nimic.

În acest exemplu, specificatorul de format `%02d` înseamnă „întreg de două cifre, completat cu zerouri”, așa că `timeString(19, 5)` returnează stringul `"07:05 PM"`. Ca exercițiu, încearcă să scrii două bucle `for` imbricate (în `main`) care apelează `timeString` și afișează toate orele posibile dintr-o perioadă de 24 de ore.

Nu uita să răsfoiești documentația clasei `String`. Dacă știi ce alte metode există, eviți să reinventezi roata. Cel mai ușor mod de a găsi documentația claselor Java este să cauți pe web „Java” și numele clasei.

## 6.12 Vocabular {#612-vocabulary}

**buclă:** O instrucțiune care execută în mod repetat un șir de instrucțiuni.

**corpul buclei:** Instrucțiunile din interiorul buclei.

**buclă infinită:** O buclă a cărei condiție este mereu adevărată.

**a incrementa:** A mări valoarea unei variabile.

**a decrementa:** A micșora valoarea unei variabile.

**iterație:** Executarea în mod repetat a unui șir de instrucțiuni.

**variabila buclei:** O variabilă care este inițializată, testată și actualizată ca să controleze o buclă.

**index:** O variabilă sau o valoare întreagă folosită ca să arate un caracter dintr-un string.

**Unicode:** Un standard internațional pentru reprezentarea caracterelor din majoritatea limbilor lumii.

**string gol:** Stringul `""`, care nu conține niciun caracter și are lungimea zero.

**supraîncărcat:** Două sau mai multe metode cu același nume, dar cu parametri diferiți.

## 6.13 Exerciții {#613-exercises}

Codul pentru acest capitol se află în folderul *ch06* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

Dacă nu ai citit încă Anexa [18.6](tools.md#186-tracing-with-a-debugger), acum ar putea fi un moment bun. Ea descrie debuggerul din DrJava, o unealtă utilă pentru a vedea fluxul de execuție prin bucle.

**Exercițiul 6.1**. *Gândește-te la metodele următoare (`main` și `loop`):*

1. *Desenează un tabel care arată valoarea variabilelor `i` și `n` în timpul execuției lui `loop`. Tabelul ar trebui să aibă câte o coloană pentru fiecare variabilă și câte o linie pentru fiecare iterație.*

2. *Care este ieșirea acestui program?*

3. *Poți demonstra că această buclă se termină pentru orice valoare pozitivă a lui `n`?*

```java
public static void main(String[] args) {
    loop(10);
}

public static void loop(int n) {
    int i = n;
    while (i > 1) {
        System.out.println(i);
        if (i % 2 == 0) {
            i = i / 2;
        } else {
            i = i + 1;
        }
    }
}
```

**Exercițiul 6.2**. *Să zicem că primești un număr, $a$, și vrei să afli rădăcina lui pătrată. Un mod de a face asta este să pornești de la o estimare aproximativă a răspunsului, $x_0$, și apoi să îmbunătățești estimarea folosind această formulă:*

$$
x_1 =(x_0 + a/x_0) / 2
$$

*De exemplu, dacă vrem să aflăm rădăcina pătrată a lui 9 și pornim cu $x_0 = 6$, atunci $x_1 = (6 + 9/6) / 2 = 3.75$, care este mai aproape. Putem repeta procedeul, folosind $x_1$ ca să calculăm $x_2$, și așa mai departe. În acest caz, $x_2 = 3.075$ și $x_3 = 3.00091$. Așa că repetiția converge repede spre răspunsul corect.*

*Scrie o metodă numită `squareRoot` care primește un `double` și returnează o aproximare a rădăcinii pătrate a parametrului, folosind această tehnică. Nu ar trebui să folosești `Math.sqrt`.*

*Ca primă estimare, ar trebui să folosești $a/2$. Metoda ta ar trebui să itereze până când obține două estimări consecutive care diferă cu mai puțin de 0.0001. Poți folosi `Math.abs` ca să calculezi valoarea absolută a diferenței.*

**Exercițiul 6.3**. *Un mod de a evalua $\exp(-x^2)$ este să folosești dezvoltarea în serie infinită:*

$$
\exp(-x^2) = 1 - x^2 + x^4/2 - x^6/6 + \ldots
$$

*Termenul numărul $i$ din această serie este $(-1)^i x^{2i} / i!$. Scrie o metodă numită `gauss` care primește `x` și `n` ca argumente și returnează suma primilor `n` termeni ai seriei. Nu ar trebui să folosești `factorial` sau `pow`.*

**Exercițiul 6.4**. *Despre un cuvânt se spune că este „abecedarian” dacă literele din cuvânt apar în ordine alfabetică. De exemplu, următoarele sunt toate cuvinte abecedariene englezești de șase litere:*

> *abdest, acknow, acorsy, adempt, adipsy, agnosy, befist, behint, beknow, bijoux, biopsy, cestuy, chintz, deflux, dehors, dehort, deinos, diluvy, dimpsy*

*Scrie o metodă numită `isAbecedarian` care primește un `String` și returnează un `boolean` care arată dacă acel cuvânt este abecedarian.*

**Exercițiul 6.5**.

*Despre un cuvânt se spune că este un „dublon” (doubloon) dacă fiecare literă care apare în cuvânt apare exact de două ori. Iată câteva exemple de dubloni găsiți în dicționar:*

> *Abba, Anna, appall, appearer, appeases, arraigning, beriberi, bilabial, boob, Caucasus, coco, Dada, deed, Emmett, Hannah, horseshoer, intestines, Isis, mama, Mimi, murmur, noon, Otto, papa, peep, reappear, redder, sees, Shanghaiings, Toto*

*Scrie o metodă numită `isDoubloon` care primește un string și verifică dacă este un dublon. Ca să nu ții cont de literele mari și mici, apelează metoda `toLowerCase` înainte de verificare.*

**Exercițiul 6.6**. *În Scrabble[^1] fiecare jucător are un set de piese cu litere pe ele. Scopul jocului este să folosești acele litere ca să formezi cuvinte. Sistemul de punctaj este complicat, dar cuvintele mai lungi valorează de obicei mai mult decât cele mai scurte.*

*Imaginează-ți că primești setul tău de piese sub forma unui string, cum ar fi `"quijibo"`, și primești un alt string de testat, cum ar fi `"jib"`.*

*Scrie o metodă numită `canSpell` care primește două stringuri și verifică dacă setul de piese poate forma cuvântul. S-ar putea să ai mai multe piese cu aceeași literă, dar poți folosi fiecare piesă o singură dată.*

[^1]: *Scrabble este o marcă înregistrată deținută în SUA și Canada de Hasbro Inc., iar în restul lumii de J. W. Spear & Sons Limited din Maidenhead, Berkshire, Anglia, o filială a Mattel Inc.*
