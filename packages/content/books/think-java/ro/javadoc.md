# Javadoc {#javadoc}

Programele Java au trei tipuri de comentarii:

**Comentarii de sfârșit de linie:** Acestea încep cu `//` și conțin de obicei fraze scurte care explică anumite linii de cod.

**Comentarii pe mai multe linii:** Acestea încep cu `/*` și se termină cu `*/`, și sunt folosite de obicei pentru mențiuni de copyright.

**Comentarii de documentație:** Acestea încep cu `/**` și se termină cu `*/`, și descriu ce face fiecare clasă și metodă.

Comentariile de sfârșit de linie și cele pe mai multe linii sunt scrise în primul rând pentru tine. Te ajută să-ți amintești anumite detalii despre codul tău sursă. Comentariile de documentație, în schimb, sunt scrise pentru alții. Ele explică cum să folosești clasele și metodele tale în alte programe.

O trăsătură frumoasă a limbajului Java este posibilitatea de a pune documentația chiar în codul sursă. Așa o poți scrie pe măsură ce lucrezi, iar când lucrurile se schimbă, e mai ușor să păstrezi documentația în acord cu codul.

Poți extrage documentația din codul tău sursă și poți genera pagini HTML bine formatate folosind o unealtă numită **Javadoc**. Această unealtă vine cu JDK-ul și este folosită pe scară largă. De fapt, documentația oficială a bibliotecii Java (<https://thinkjava.org/apidoc>) este generată de Javadoc.

## 19.1 Citirea documentației {#191-reading-documentation}

Ca exemplu, hai să ne uităm la documentația pentru `Scanner`, o clasă pe care am folosit-o prima dată în Secțiunea [3.2](input-and-output.md#32-the-scanner-class). Poți găsi documentația repede căutând pe web „Java Scanner”. Figura [19.1](#scanner) arată o captură de ecran a paginii.

![Documentația pentru Scanner.](pictures/scanner.png "Documentația pentru Scanner.")

Documentația altor clase folosește un format asemănător. Prima linie este pachetul care conține clasa, de exemplu `java.util`. A doua linie este numele clasei. Secțiunea „All Implemented Interfaces” (toate interfețele implementate) enumeră o parte din ce știe să facă un `Scanner`.

Următoarea secțiune a documentației este un text care explică rostul clasei și include exemple despre cum se folosește. Acest text poate fi greu de citit, pentru că poate folosi termeni pe care încă nu i-ai învățat. Dar exemplele sunt deseori foarte utile. Un mod bun de a începe cu o clasă nouă este să lipești exemplele într-un fișier de test și să vezi dacă le poți compila și rula.

Unul dintre exemple arată cum poți folosi un `Scanner` ca să citești date de intrare dintr-un `String` în loc de `System.in`:

```java
String input = "1 fish 2 fish red fish blue fish";
Scanner s = new Scanner(input);
```

După text, exemplele de cod și alte detalii, vei găsi următoarele tabele:

**Constructor Summary:** Feluri de a crea, sau de a construi, un `Scanner`.

**Method Summary:** Lista metodelor pe care le oferă clasa `Scanner`.

**Constructor Detail:** Mai multe informații despre cum să creezi un `Scanner`.

**Method Detail:** Mai multe informații despre fiecare metodă.

De exemplu, iată rezumatul pentru `nextInt`:

```text
public int nextInt()
Scans the next token of the input as an int.
```

Prima linie este **semnătura** metodei, care precizează numele metodei și parametrii ei (niciunul). Tipul pe care îl returnează (`int`) nu face parte din semnătură. Linia următoare este o descriere scurtă a ce face metoda.

Secțiunea „Method Detail” explică mai multe:

```text
public int nextInt()
Scans the next token of the input as an int.

An invocation of this method of the form nextInt() behaves in
exactly the same way as the invocation nextInt(radix), where
radix is the default radix of this scanner.

Returns:
the int scanned from the input

Throws:
InputMismatchException - if the next token does not match
    the Integer regular expression, or is out of range
NoSuchElementException - if input is exhausted
IllegalStateException - if this scanner is closed
```

Secțiunea „Returns” descrie rezultatul când metoda reușește. În schimb, secțiunea „Throws” descrie erorile și excepțiile care pot apărea. Se spune că excepțiile sunt aruncate, așa cum un arbitru aruncă fanionul (throwing a flag) sau cum un copil mic „aruncă” o criză de nervi (throwing a fit).

S-ar putea să-ți ia ceva timp până te obișnuiești să citești documentația și să înveți ce părți poți ignora. Dar merită efortul. Dacă știi ce oferă biblioteca, nu mai reinventezi roata. Iar puțină documentație te poate scuti de multă depanare.

## 19.2 Scrierea documentației {#192-writing-documentation}

Așa cum tu ai de câștigat când citești o documentație bună, ar trebui să „dai mai departe” (pay it forward) scriind o documentație bună.

Javadoc citește fișierele tale sursă și caută comentariile de documentație, numite și „comentarii Javadoc”. Ele încep cu `/**` (două stele) și se termină cu `*/` (o stea). Tot ce e între ele este considerat parte din documentație.

Iată definiția unei clase cu două comentarii Javadoc, unul pentru clasa `Goodbye` și unul pentru metoda `main`:

```java
/**
 * Example program that demonstrates print vs println.
 */
public class Goodbye {

    /**
     * Prints a greeting.
     */
    public static void main(String[] args) {
        System.out.print("Goodbye, ");  // note the space
        System.out.println("cruel world");
    }
}
```

Comentariul clasei explică rostul clasei. Comentariul metodei explică ce face metoda.

Observă că acest exemplu are și un comentariu de sfârșit de linie (`//`). În general, aceste comentarii sunt fraze scurte care ajută la explicarea părților complicate ale unui program. Ele sunt pentru alți programatori care citesc și întrețin codul sursă.

Comentariile Javadoc, în schimb, sunt mai lungi, de obicei propoziții complete. Ele explică ce face fiecare metodă, dar lasă deoparte detaliile despre cum funcționează metoda. Și sunt pentru oamenii care vor folosi metodele fără să se uite la codul sursă.

Comentariile și documentația potrivite sunt esențiale ca să faci codul sursă ușor de citit. Și ține minte că persoana care va citi cel mai probabil codul tău în viitor, și care va aprecia o documentație bună, ești tu.

## 19.3 Tag-uri Javadoc {#193-javadoc-tags}

În general, e o idee bună să documentezi fiecare clasă și metodă, ca alți programatori să înțeleagă ce fac fără să fie nevoiți să citească codul.

Ca să organizeze documentația în secțiuni, Javadoc acceptă **tag-uri** opționale care încep cu simbolul arond (`@`). De exemplu, putem folosi `@author` și `@version` ca să dăm informații despre clasă:

```java
/**
 * Utility class for extracting digits from integers.
 *
 * @author Chris Mayfield
 * @version 1.0
 */
public class DigitUtil {
```

Comentariile de documentație ar trebui să înceapă cu o **descriere** a clasei sau a metodei, urmată de tag-uri. Aceste două secțiuni sunt despărțite de o linie goală (fără să socotim `*`).

Pentru metode, putem folosi `@param` și `@return` ca să dăm informații despre parametri și despre valorile returnate:

```java
/**
 * Tests whether x is a single digit integer.
 *
 * @param x the integer to test
 * @return true if x has one digit, false otherwise
 */
public static boolean isSingleDigit(int x) {
```

Figura [19.2](#javadoc-picture) arată o parte din pagina HTML generată de Javadoc. Observă legătura dintre comentariul Javadoc (din codul sursă) și documentația rezultată (din pagina HTML).

![Documentația HTML pentru isSingleDigit.](pictures/javadoc-picture.svg "Documentația HTML pentru isSingleDigit.")

Când scrii comentariile pentru parametri, nu pune o cratimă (`-`) după tag-ul `@param`. Altfel, vei avea două cratime în documentația HTML rezultată.

Observă și că tag-ul `@return` nu ar trebui să precizeze tipul metodei. Comentarii precum `@return boolean` nu sunt utile, pentru că știi deja tipul returnat din semnătura metodei.

Metodele cu mai mulți parametri ar trebui să aibă câte un tag `@param` separat care să-l descrie pe fiecare. Metodele void nu ar trebui să aibă tag-ul `@return`, pentru că nu returnează o valoare. Fiecare tag ar trebui să fie pe linia lui în codul sursă.

## 19.4 Exemplu de fișier sursă {#194-example-source-file}

Acum hai să ne uităm la un exemplu mai complet. Codul pentru această secțiune este în folderul *appb* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul.

Fișierele sursă profesionale încep deseori cu o mențiune de copyright. Acest text se întinde pe mai multe linii, dar nu face parte din documentație. Așa că folosim un comentariu pe mai multe linii (`/*`) în loc de un comentariu de documentație (`/**`). Fișierul nostru sursă de exemplu, *Convert.java*, include licența MIT (<https://opensource.org/licenses/MIT>):

```java
/*
 * Copyright (c) 2019 Allen Downey and Chris Mayfield
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
```

Instrucțiunile import vin de obicei după textul de copyright. După ele, putem defini clasa propriu-zisă și putem începe să scriem documentația (`/**`):

```java
import java.util.Scanner;

/**
 * Methods for converting to/from the metric system.
 *
 * @author Allen Downey
 * @author Chris Mayfield
 * @version 6.1.5
 */
public class Convert {
```

O greșeală frecventă a începătorilor este să pună instrucțiuni `import` între documentație și linia `public class`. Asta desparte documentația de clasa propriu-zisă. Ca să eviți problema, fă mereu ca finalul comentariului (`*/`) să „atingă” cuvântul `public`.

Această clasă are două constante și trei metode. Constantele se explică singure, așa că nu e nevoie să scriem documentație pentru ele:

```java
public static final double CM_PER_INCH = 2.54;

public static final int IN_PER_FOOT = 12;
```

Metodele, în schimb, ar avea nevoie de ceva explicații. Fiecare comentariu de documentație include o descriere, urmată de o linie goală, urmată de un tag `@param` pentru fiecare parametru, urmat de un tag `@return`:

```java
/**
 * Converts a measurement in centimeters to inches.
 *
 * @param cm length in centimeters
 * @return length in inches
 */
public static double toImperial(double cm) {
    return cm / CM_PER_INCH;
}
```

```java
/**
 * Converts a length in feet and inches to centimeters.
 *
 * @param feet how many feet
 * @param inches how many inches
 * @return length in centimeters
 */
public static double toMetric(int feet, int inches) {
    int total = feet * IN_PER_FOOT + inches;
    return total * CM_PER_INCH;
}
```

Metoda `main` are un comentariu de documentație asemănător, doar că nu are tag-ul `@return`, pentru că metoda este `void`:

```java
/**
 * Tests the conversion methods.
 *
 * @param args command-line arguments
 */
public static void main(String[] args) {
    double cm, result;
    int feet, inches;
    Scanner in = new Scanner(System.in);

    // test the Imperial conversion
    System.out.print("Exactly how many cm? ");
    cm = in.nextDouble();
    result = toImperial(cm);
    System.out.printf("That's %.2f inches\n", result);
    System.out.println();

    // test the Metric conversion
    System.out.print("Now how many feet? ");
    feet = in.nextInt();
    System.out.print("And how many inches? ");
    inches = in.nextInt();
    result = toMetric(feet, inches);
    System.out.printf("That's %.2f cm\n", result);
}
```

Iată două feluri în care poți rula unealta Javadoc pe acest program de exemplu:

- Din linia de comandă, mergi acolo unde se află *Convert.java*. Opțiunea `-d` a lui `javadoc` arată unde să fie generate fișierele HTML:

  ```text
  javadoc -d doc Convert.java
  ```

- Din DrJava, apasă butonul Javadoc din bara de unelte. IDE-ul te va întreba apoi unde să genereze fișierele HTML.

Pentru mai multe exemple despre ce poți face cu comentariile Javadoc, vezi codul sursă al oricărei clase din biblioteca Java (de exemplu, *Scanner.java*). Secțiunea [10.6](mutable-objects.md#106-java-library-source) explică cum să găsești pe calculatorul tău fișierele sursă ale bibliotecii Java.

## 19.5 Vocabular {#195-vocabulary}

**documentație:** Comentarii care descriu cum funcționează, tehnic, o clasă sau o metodă.

**Javadoc:** O unealtă care citește cod sursă Java și generează documentație în format HTML.

**semnătură:** Prima linie a unei metode, care îi definește numele și parametrii.

**tag:** O etichetă care începe cu simbolul arond (`@`) și pe care Javadoc o folosește ca să organizeze documentația în secțiuni.

**descriere:** Prima linie a unui comentariu de documentație, care explică ce face clasa/metoda.
