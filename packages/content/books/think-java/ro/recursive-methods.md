# Metode recursive {#recursive-methods}

Până acum, am folosit buclele `while` și `for` de fiecare dată când a trebuit să repetăm ceva. Metodele care folosesc iterația se numesc **iterative**. Ele sunt simple, dar uneori există soluții mai elegante.

În acest capitol, explorăm unul dintre cele mai magice lucruri pe care le poate face o metodă: să se invoce pe *ea însăși* ca să rezolve o versiune mai mică a *aceleiași* probleme. O metodă care se invocă pe ea însăși se numește **recursivă**.

## 8.1 Metode void recursive {#81-recursive-void-methods}

Să luăm următorul exemplu:

```java
public static void countdown(int n) {
    if (n == 0) {
        System.out.println("Blastoff!");
    } else {
        System.out.println(n);
        countdown(n - 1);
    }
}
```

Numele metodei este `countdown`; ea primește un singur număr întreg ca parametru. Dacă parametrul este 0, afișează cuvântul `Blastoff!`. Altfel, afișează numărul și apoi se invocă pe ea însăși, transmițând `n - 1` ca argument.

Ce se întâmplă dacă invocăm `countdown(3)` din `main`?

> Execuția lui `countdown` începe cu `n == 3` și, cum `n` nu este 0, afișează valoarea 3, apoi se invocă pe ea însăși...
>
> > Execuția lui `countdown` începe cu `n == 2` și, cum `n` nu este 0, afișează valoarea 2, apoi se invocă pe ea însăși...
> >
> > > Execuția lui `countdown` începe cu `n == 1` și, cum `n` nu este 0, afișează valoarea 1, apoi se invocă pe ea însăși...
> > >
> > > > Execuția lui `countdown` începe cu `n == 0` și, cum `n` este 0, afișează cuvântul `Blastoff!` și apoi se întoarce.
> > >
> > > Metoda `countdown` care a primit `n == 1` se întoarce.
> >
> > Metoda `countdown` care a primit `n == 2` se întoarce.
>
> Metoda `countdown` care a primit `n == 3` se întoarce.

Și apoi ai revenit în `main`. Deci ieșirea completă arată așa:

```text
3
2
1
Blastoff!
```

Ca al doilea exemplu, vom rescrie metodele `newLine` și `threeLine` din Secțiunea [4.1](methods-and-testing.md#41-defining-new-methods). Iată-le din nou:

```java
public static void newLine() {
    System.out.println();
}

public static void threeLine() {
    newLine();
    newLine();
    newLine();
}
```

Deși aceste metode funcționează, nu ne-ar ajuta dacă am vrea să afișăm două linii noi, sau poate 100. O variantă mai generală ar fi următoarea:

```java
public static void nLines(int n) {
    if (n > 0) {
        System.out.println();
        nLines(n - 1);
    }
}
```

Această metodă primește un număr întreg, `n`, ca parametru și afișează `n` linii noi. Structura seamănă cu cea a lui `countdown`. Cât timp $n$ este mai mare decât 0, afișează o linie nouă și apoi se invocă pe ea însăși ca să afișeze încă $(n-1)$ linii noi. Numărul total de linii noi este $1 + (n - 1)$, adică exact ce voiam: $n$.

## 8.2 Diagrame de stivă recursive {#82-recursive-stack-diagrams}

În Secțiunea [4.5](methods-and-testing.md#45-stack-diagrams), am folosit o diagramă de stivă ca să reprezentăm starea unui program în timpul invocării unei metode. Același fel de diagramă poate face mai ușor de înțeles o metodă recursivă.

Ține minte că, de fiecare dată când o metodă este apelată, Java creează un cadru nou care conține parametrii și variabilele metodei. Figura [8.1](#stack2) este o diagramă de stivă pentru `countdown`, apelată cu `n == 3`.

![Diagramă de stivă care arată stiva de apeluri pentru metoda countdown, cu patru cadre, fiecare conținând parametrul n cu valorile 3, 2, 1 și 0, ultima fiind cazul de bază](pictures/stack2.svg "Diagramă de stivă pentru programul countdown.")

Prin convenție, cadrul pentru `main` este sus, iar stiva celorlalte cadre crește în jos. Așa putem desena diagrame de stivă pe hârtie fără să ghicim cât de mult vor crește. Cadrul pentru `main` este gol, pentru că `main` nu are variabile. (Are parametrul `args`, dar, cum nu îl folosim, l-am lăsat afară din diagramă.)

Există patru cadre pentru `countdown`, fiecare cu altă valoare pentru parametrul `n`. Ultimul cadru, cu `n == 0`, se numește **cazul de bază**. El nu face un apel recursiv, deci sub el nu mai există alte cadre.

Dacă o metodă recursivă nu are caz de bază, sau dacă nu se ajunge niciodată la cazul de bază, stiva ar crește la nesfârșit, cel puțin în teorie. În practică, dimensiunea stivei este limitată. Dacă depășești limita, primești un `StackOverflowError`.

De exemplu, iată o metodă recursivă fără caz de bază:

```java
public static void forever(String s) {
    System.out.println(s);
    forever(s);
}
```

Această metodă afișează stringul primit până când stiva se umple (stack overflow), moment în care aruncă o eroare. Încearcă exemplul acesta pe calculatorul tău. S-ar putea să te surprindă cât de lung e mesajul de eroare!

## 8.3 Metode care returnează o valoare {#83-value-returning-methods}

Ca să-ți faci o idee despre ce poți face cu uneltele pe care le-ai învățat, hai să ne uităm la metode care calculează funcții matematice definite recursiv.

O definiție recursivă seamănă cu o definiție „circulară”, în sensul că definiția se referă la lucrul care este definit. Desigur, o definiție cu adevărat circulară nu e prea folositoare:

> **recursiv:**\
> Un adjectiv folosit pentru a descrie o metodă care este recursivă.

Dacă ai vedea definiția asta în dicționar, probabil te-ai enerva. Pe de altă parte, dacă cauți „recursion” pe Google, îți afișează „Did you mean: recursion” (Ai vrut să spui: recursion), ca glumă între cunoscători. Oamenii cad în capcana acestui link tot timpul.

Multe funcții matematice sunt definite recursiv, pentru că de multe ori acesta e modul cel mai simplu. De exemplu, **factorialul** unui număr întreg $n$, care se scrie $n!$, este definit așa:

$$
\begin{aligned}
&&  0! = 1 \\
&&  n! = n \cdot(n-1)!
\end{aligned}
$$

Nu confunda simbolul matematic $!$, care înseamnă *factorial*, cu operatorul Java `!`, care înseamnă *not* (nu). Această definiție spune că `factorial(0)` este `1`, iar `factorial(n)` este `n * factorial(n - 1)`.

Deci `factorial(3)` este `3 * factorial(2)`; `factorial(2)` este `2 * factorial(1)`; `factorial(1)` este `1 * factorial(0)`; iar `factorial(0)` este `1`. Punând totul laolaltă, obținem `3 * 2 * 1 * 1`, adică 6.

Dacă poți formula o definiție recursivă pentru ceva, poți scrie ușor o metodă Java care să o calculeze. Primul pas este să decizi care sunt parametrii și tipul returnat. Cum `factorial` este definită pentru numere întregi, metoda primește un `int` ca parametru și returnează un `int`:

```java
public static int factorial(int n) {
    return 0;  // stub
}
```

Apoi ne gândim la cazul de bază. Dacă argumentul este 0, returnăm 1:

```java
public static int factorial(int n) {
    if (n == 0) {
        return 1;
    }
    return 0;  // stub
}
```

Altfel, și aceasta este partea interesantă, trebuie să facem un apel recursiv ca să aflăm factorialul lui $n-1$, apoi să-l înmulțim cu $n$:

```java
public static int factorial(int n) {
    if (n == 0) {
        return 1;
    }
    int recurse = factorial(n - 1);
    int result = n * recurse;
    return result;
}
```

Ca să ilustrăm ce se întâmplă, vom folosi variabilele temporare `recurse` și `result`. La fiecare apel al metodei, `recurse` stochează factorialul lui $n - 1$, iar `result` stochează factorialul lui $n$.

Fluxul de execuție al acestui program seamănă cu cel al lui `countdown` din Secțiunea [8.1](#81-recursive-void-methods). Dacă invocăm `factorial` cu valoarea `3`:

> Cum 3 nu este 0, sărim peste prima ramură și calculăm factorialul lui $n-1$...
>
> > Cum 2 nu este 0, sărim peste prima ramură și calculăm factorialul lui $n-1$...
> >
> > > Cum 1 nu este 0, sărim peste prima ramură și calculăm factorialul lui $n-1$...
> > >
> > > > Cum 0 *este* 0, luăm prima ramură și returnăm imediat valoarea 1.
> > >
> > > Valoarea returnată (1) este înmulțită cu `n`, care este 1, iar rezultatul este returnat.
> >
> > Valoarea returnată (1) este înmulțită cu `n`, care este 2, iar rezultatul este returnat.
>
> Valoarea returnată (2) este înmulțită cu `n`, care este 3, iar rezultatul, 6, este returnat celui care a invocat `factorial(3)`.

Figura [8.2](#stack3) arată cum arată diagrama de stivă pentru această succesiune de invocări de metode. Valorile returnate apar transmise în sus pe stivă. Observă că `recurse` și `result` nu există în ultimul cadru, pentru că, atunci când `n == 0`, codul care le declară nu se execută.

![Diagramă de stivă care arată stiva de apeluri pentru metoda factorial, cu cadre care arată parametrul n și valorile returnate transmise în sus pe stivă](pictures/stack3.svg "Diagramă de stivă pentru metoda factorial.")

## 8.4 Saltul de încredere {#84-the-leap-of-faith}

Să urmărești fluxul de execuție este un mod de a citi programe, dar poate deveni repede copleșitor. Un alt mod de a înțelege recursivitatea este **saltul de încredere**: când ajungi la invocarea unei metode, în loc să urmărești fluxul de execuție, *presupui* că metoda funcționează corect și returnează valoarea potrivită.

De fapt, practici deja acest salt de încredere când folosești metode din biblioteca Java. Când invoci `Math.cos` sau `System.out.println`, nu te gândești la implementările acestor metode. Pur și simplu presupui că funcționează cum trebuie.

Același lucru e valabil și pentru alte metode. De exemplu, să luăm metoda din Secțiunea [5.8](conditionals-and-logic.md#58-boolean-methods) care stabilește dacă un număr întreg are o singură cifră:

```java
public static boolean isSingleDigit(int x) {
    return x > -10 && x < 10;
}
```

Odată ce te-ai convins că această metodă este corectă, examinând și testând codul, poți pur și simplu să folosești metoda fără să te mai uiți vreodată la implementare.

Metodele recursive nu sunt diferite. Când ajungi la un apel recursiv, nu te gândi la fluxul de execuție. În schimb, *presupune* că apelul recursiv produce rezultatul dorit.

De exemplu: „Presupunând că pot afla factorialul lui $n-1$, pot calcula factorialul lui $n$?” Da, poți, înmulțind cu $n$. Iată o implementare a lui `factorial` fără variabilele temporare:

```java
public static int factorial(int n) {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}
```

Observă cât de mult seamănă această versiune cu definiția matematică originală:

$$
\begin{aligned}
&&  0! = 1 \\
&&  n! = n \cdot(n-1)!
\end{aligned}
$$

Desigur, e ciudat să presupui că metoda funcționează corect când nici n-ai terminat de scris-o. Dar tocmai de aceea se numește salt de încredere!

O altă funcție matematică des întâlnită, definită recursiv, este șirul lui Fibonacci, care are următoarea definiție:

$$
\begin{aligned}
&& fibonacci(1) = 1 \\
&& fibonacci(2) = 1 \\
&& fibonacci(n) = fibonacci(n-1) + fibonacci(n-2)
\end{aligned}
$$

Observă că fiecare număr Fibonacci este suma celor două numere Fibonacci de dinaintea lui. Tradusă în Java, această funcție arată așa:

```java
public static int fibonacci(int n) {
    if (n == 1 || n == 2) {
        return 1;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}
```

Dacă încerci să urmărești fluxul de execuție aici, chiar și pentru valori mici ale lui `n`, o să-ți explodeze capul. Dar dacă facem un salt de încredere și presupunem că cele două invocări recursive funcționează corect, atunci e clar, uitându-ne la definiție, că implementarea noastră este corectă.

## 8.5 Numărarea în sus, recursiv {#85-counting-up-recursively}

Exemplul `countdown` din Secțiunea [8.1](#81-recursive-void-methods) are trei părți: (1) verifică cazul de bază, (2) afișează ceva și (3) face un apel recursiv. Ce crezi că se întâmplă dacă inversezi pașii 2 și 3, făcând apelul recursiv *înainte* de afișare?

```java
public static void countup(int n) {
    if (n == 0) {
        System.out.println("Blastoff!");
    } else {
        countup(n - 1);
        System.out.println(n);
    }
}
```

Diagrama de stivă este aceeași ca înainte, iar metoda este tot apelată de $n$ ori. Dar acum `System.out.println` se execută chiar înainte ca fiecare apel recursiv să se întoarcă. Drept urmare, numără *în sus* în loc de în jos:

```text
Blastoff!
1
2
3
```

Ține minte asta pentru exemplul următor, care afișează numere în binar.

## 8.6 Sistemul de numerație binar {#86-binary-number-system}

Probabil știi că un calculator poate stoca doar 1 și 0. Asta pentru că procesoarele și memoria sunt alcătuite din miliarde de întrerupătoare minuscule, care pot fi pornite sau oprite.

Valoarea 1 înseamnă că un întrerupător este pornit; valoarea 0 înseamnă că este oprit. Toate tipurile de date, fie că e vorba de numere întregi, numere în virgulă mobilă, text, audio, video sau altceva, sunt reprezentate prin 1 și 0.

Din fericire, putem reprezenta orice număr întreg ca număr **binar**. Tabelul [8.1](#86-binary-number-system) arată primele opt numere în binar și în zecimal.

*Primele opt numere binare.*

| Binar | Zecimal |
| :---: | :---: |
| 0 | 0 |
| 1 | 1 |
| 10 | 2 |
| 11 | 3 |
| 100 | 4 |
| 101 | 5 |
| 110 | 6 |
| 111 | 7 |

În zecimal există 10 cifre, iar scrierea numerelor se bazează pe puterile lui 10. De exemplu, numărul 456 are 4 pe poziția lui 100, 5 pe poziția lui 10 și 6 pe poziția lui 1. Deci valoarea este 400 + 50 + 6:

| 4 | 5 | 6 |
| :---: | :---: | :---: |
| $10^2$ | $10^1$ | $10^0$ |

În binar există două cifre, iar scrierea numerelor se bazează pe puterile lui doi. De exemplu, numărul 10111 are 1 pe poziția lui 16, 0 pe poziția lui 8, 1 pe poziția lui 4, 1 pe poziția lui 2 și 1 pe poziția lui 1. Deci valoarea este 16 + 0 + 4 + 2 + 1, adică 23 în zecimal.

| 1 | 0 | 1 | 1 | 1 |
| :---: | :---: | :---: | :---: | :---: |
| $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |

Ca să obținem cifrele unui număr zecimal, putem folosi împărțiri repetate. De exemplu, dacă împărțim 456 la 10, obținem 45 rest 6. Restul este cifra cea mai din dreapta a lui 456.

Dacă împărțim din nou rezultatul, obținem 4 rest 5. Restul este a doua cifră din dreapta a lui 456. Iar dacă mai împărțim o dată, obținem 0 rest 4. Restul este a treia cifră din dreapta a lui 456, iar rezultatul, 0, ne spune că am terminat.

Putem face același lucru în binar dacă împărțim la 2. Când împarți la 2, restul este cifra cea mai din dreapta, fie 0, fie 1. Dacă împarți din nou rezultatul, obții a doua cifră din dreapta. Dacă tot continui și notezi resturile, vei avea numărul tău în binar:

```text
23 / 2 is 11 remainder 1
11 / 2 is  5 remainder 1
 5 / 2 is  2 remainder 1
 2 / 2 is  1 remainder 0
 1 / 2 is  0 remainder 1
```

Citind aceste resturi de jos în sus, 23 în binar este 10111.

## 8.7 Metodă recursivă pentru binar {#87-recursive-binary-method}

Acum, ca să afișăm un număr în binar, putem combina algoritmul din secțiunea anterioară cu tiparul „numărării în sus” din Secțiunea [8.5](#85-counting-up-recursively).

Iată o metodă recursivă care afișează în binar orice număr întreg pozitiv:

```java
public static void displayBinary(int value) {
    if (value > 0) {
        displayBinary(value / 2);
        System.out.print(value % 2);
    }
}
```

Dacă `value` este `0`, `displayBinary` nu face nimic (acesta e cazul de bază). Dacă argumentul este pozitiv, metoda îl împarte la 2 și apelează `displayBinary` recursiv. Când apelul recursiv se întoarce, metoda afișează o cifră a rezultatului și se întoarce (din nou). Figura [8.3](#stack4) ilustrează acest proces.

![Diagramă de stivă care arată stiva de apeluri pentru metoda displayBinary, ilustrând cum sunt prelucrate cifrele binare și afișate în ordine inversă](pictures/stack4.svg "Diagramă de stivă pentru metoda displayBinary.")

Cifra cea mai din stânga este aproape de baza stivei, deci este afișată prima. Cifra cea mai din dreapta, aproape de vârful stivei, este afișată ultima. După ce invocăm `displayBinary`, folosim `println` ca să încheiem ieșirea:

```java
displayBinary(23);      // output is 10111
System.out.println();
```

## 8.8 Probleme CodingBat {#88-codingbat-problems}

În ultimele câteva capitole, ai văzut metode, condiții, bucle, stringuri, array-uri și recursivitate. O resursă excelentă pentru a exersa toate aceste concepte este <https://codingbat.com/>.

*CodingBat* este un site gratuit cu probleme de programare, creat de Nick Parlante, lector de informatică la Universitatea Stanford. Pe măsură ce lucrezi la aceste probleme, CodingBat îți salvează progresul (dacă îți creezi un cont).

Ca să încheiem acest capitol, luăm în considerare două probleme din secțiunea Recursion-1 a site-ului CodingBat. Una dintre ele lucrează cu stringuri, iar cealaltă cu array-uri. Amândouă au aceeași idee recursivă: verifici cazul de bază, te uiți la indexul curent și rezolvi recursiv restul.

Prima problemă este disponibilă la <https://codingbat.com/prob/p118230>:

> **Recursion-1  noX**
>
> Dat fiind un string, calculează recursiv un string nou din care au fost eliminate toate caracterele `'x'`.
>
> noX("xaxb") $\rightarrow$ "ab"\
> noX("abc") $\rightarrow$ "abc"\
> noX("xx") $\rightarrow$ ""

Când rezolvi probleme recursive, te ajută să te gândești mai întâi la cazul de bază. Cazul de bază este cea mai ușoară versiune a problemei; pentru `noX`, acesta este stringul gol. Dacă argumentul este un string gol, nu există niciun `x` de eliminat:

```java
if (str.length() == 0) {
    return "";
}
```

Urmează partea mai grea. Ca să rezolvi o problemă recursiv, trebuie să te gândești la o instanță mai simplă a aceleiași probleme. Pentru `noX`, aceasta înseamnă să elimini toate `x`-urile dintr-un string mai scurt.

Așa că hai să împărțim stringul în două părți, prima literă și restul:

```java
char first = str.charAt(0);
String rest = str.substring(1);
```

Acum putem face un apel recursiv ca să eliminăm `x`-urile din `rest`:

```java
String recurse = noX(rest);
```

Dacă `first` se întâmplă să fie un `x`, am terminat; trebuie doar să returnăm `recurse`. Altfel, trebuie să concatenăm `first` și `recurse`. Iată instrucțiunea `if` de care avem nevoie:

```java
if (first == 'x') {
    return recurse;
} else {
    return first + recurse;
}
```

Poți rula această soluție pe CodingBat lipind aceste bucăți de cod în definiția de metodă pe care ți-o dă site-ul.

A doua problemă este disponibilă la <https://codingbat.com/prob/p135988>:

> **Recursion-1  array11**
>
> Dat fiind un array de numere întregi (ints), calculează recursiv de câte ori apare valoarea 11 în array.
>
> array11(\[1, 2, 11\], 0) $\rightarrow$ 1\
> array11(\[11, 11\], 0) $\rightarrow$ 2\
> array11(\[1, 2, 3, 4\], 0) $\rightarrow$ 0

Această problemă folosește convenția de a transmite indexul ca argument. Așa că avem cazul de bază atunci când am ajuns la sfârșitul array-ului. În acel moment, știm că nu mai există niciun `11`:

```java
if (index >= nums.length) {
    return 0;
}
```

Apoi ne uităm la numărul curent (pe baza indexului primit) și verificăm dacă este un `11`. După aceea, putem verifica recursiv restul array-ului. La fel ca la problema `noX`, ne uităm la un singur număr întreg la fiecare apel al metodei:

```java
int recurse = array11(nums, index + 1);
if (nums[index] == 11) {
    return recurse + 1;
} else {
    return recurse;
}
```

Din nou, poți rula aceste soluții pe CodingBat lipind bucățile de cod în definiția metodei.

Ca să vezi cum funcționează de fapt aceste soluții, s-ar putea să te ajute să le parcurgi pas cu pas cu un debugger (vezi Anexa [18.6](tools.md#186-tracing-with-a-debugger)) sau cu Java Tutor (<https://thinkjava.org/javatutor>). Apoi încearcă să rezolvi singur alte probleme CodingBat.

Să înveți să gândești recursiv este o parte importantă din a învăța să gândești ca un informatician. Mulți algoritmi pot fi scriși concis cu metode recursive care fac calcule la coborâre, la urcare sau în ambele sensuri.

## 8.9 Vocabular {#89-vocabulary}

**iterativ:** O metodă sau un algoritm care repetă pași folosind una sau mai multe bucle.

**recursiv:** O metodă sau un algoritm care se invocă pe sine o dată sau de mai multe ori, cu argumente diferite.

**caz de bază:** O condiție care face ca o metodă recursivă să *nu* mai facă un alt apel recursiv.

**factorial:** Produsul tuturor numerelor întregi până la un număr întreg dat, inclusiv acesta.

**salt de încredere:** Un mod de a citi programe recursive presupunând că apelul recursiv funcționează, în loc să urmărești fluxul de execuție.

**binar:** Un sistem care folosește doar cifrele 0 și 1 pentru a reprezenta numere. Cunoscut și ca „baza 2”.

## 8.10 Exerciții {#810-exercises}

Codul pentru acest capitol se află în folderul *ch08* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

Dacă nu ai citit deja Anexa [18.7](tools.md#187-testing-with-junit), acum ar fi un moment bun. Ea descrie JUnit, un framework standard pentru scrierea codului de test.

**Exercițiul 8.1**. *Scopul acestui exercițiu este să iei o problemă și să o împarți în probleme mai mici, apoi să rezolvi problemele mai mici scriind metode simple. Ia prima strofă a cântecului „99 Bottles of Beer”:*

> *99 de sticle de bere pe perete,\
> 99 de sticle de bere,\
> iei una jos, o dai mai departe,\
> 98 de sticle de bere pe perete.*

*Strofele următoare sunt identice, doar că numărul de sticle scade cu unu la fiecare strofă, până la ultima strofă:*

> *Nicio sticlă de bere pe perete,\
> nicio sticlă de bere,\
> n-ai ce lua jos, n-ai ce da mai departe,\
> că nu mai e nicio sticlă de bere pe perete!*

*Și apoi cântecul se termină (în sfârșit).*

*Scrie un program care afișează toate versurile din „99 Bottles of Beer”. Programul tău ar trebui să conțină o metodă recursivă care face partea grea, dar s-ar putea să vrei să scrii și alte metode ca să separi alte părți ale programului. Pe măsură ce îți dezvolți codul, testează-l cu un număr mic de strofe, de exemplu `3`.*

**Exercițiul 8.2**. *Scrie o metodă recursivă numită `oddSum` care primește un număr întreg pozitiv impar `n` și returnează suma numerelor întregi impare de la 1 la `n`. Începe cu un caz de bază și folosește variabile temporare ca să-ți depanezi soluția. S-ar putea să te ajute să afișezi valoarea lui `n` de fiecare dată când `oddSum` este invocată.*

**Exercițiul 8.3**. *În acest exercițiu, vei folosi o diagramă de stivă ca să înțelegi execuția următoarei metode recursive:*

```java
public static void main(String[] args) {
    System.out.println(prod(1, 4));
}

public static int prod(int m, int n) {
    if (m == n) {
        return n;
    } else {
        int recurse = prod(m, n - 1);
        int result = n * recurse;
        return result;
    }
}
```

1. *Desenează o diagramă de stivă care arată starea programului chiar înainte să se termine ultima invocare a lui `prod`.*

2. *Care este ieșirea acestui program? (Încearcă să răspunzi mai întâi pe hârtie; apoi rulează codul ca să-ți verifici răspunsul.)*

3. *Explică în câteva cuvinte ce face `prod` (fără să intri în detaliile despre cum funcționează).*

4. *Rescrie `prod` fără variabilele temporare `recurse` și `result`.* Indiciu: *Ai nevoie de o singură linie pentru ramura `else`.*

**Exercițiul 8.4**. *Scopul acestui exercițiu este să traduci o definiție recursivă într-o metodă Java. Funcția Ackermann este definită pentru numere întregi nenegative astfel:*

$$
\begin{aligned}
A(m, n) = \begin{cases}
              n+1 & \mbox{if } m = 0 \\
        A(m-1, 1) & \mbox{if } m > 0 \mbox{ and } n = 0 \\
A(m-1, A(m, n-1)) & \mbox{if } m > 0 \mbox{ and } n > 0
\end{cases}
\end{aligned}
$$

*Scrie o metodă recursivă numită `ack` care primește doi parametri de tip `int` și care calculează și returnează valoarea funcției Ackermann.*

*Testează-ți implementarea funcției Ackermann invocând-o din `main` și afișând valoarea returnată. Atenție, valoarea returnată devine foarte mare foarte repede. Ar trebui să o încerci doar pentru valori mici ale lui $m$ și $n$ (nu mai mari de 3).*

**Exercițiul 8.5**.

*Scrie o metodă recursivă numită `power` care primește un double `x` și un număr întreg `n` și returnează $x^n$.*

Indiciu: *O definiție recursivă a acestei operații este $x^n = x \cdot x^{n-1}$. Și ține minte că orice număr ridicat la puterea zero este 1.*

*Provocare opțională: poți face această metodă mai eficientă, atunci când `n` este par, folosind $x^n = \left( x^{n/2} \right)^2$.*

**Exercițiul 8.6**. *Multe dintre tiparele pe care le-ai văzut pentru parcurgerea array-urilor pot fi scrise și recursiv. Nu e un lucru obișnuit, dar e un exercițiu util.*

1. *Scrie o metodă numită `maxInRange` care primește un array de numere întregi și doi indecși, `lowIndex` și `highIndex`, și găsește valoarea maximă din array, dar luând în considerare doar elementele dintre `lowIndex` și `highIndex`, inclusiv pe amândouă.*

   *Această metodă ar trebui să fie recursivă. Dacă lungimea intervalului este 1 (adică dacă `lowIndex == highIndex`), știm imediat că singurul element din interval trebuie să fie maximul. Deci acesta este cazul de bază.*

   *Dacă în interval există mai mult de un element, putem împărți array-ul în două bucăți, găsi maximul din fiecare bucată și apoi găsi maximul dintre maxime.*

2. *Metodele precum `maxInRange` pot fi incomode de folosit. Ca să găsim cel mai mare element dintr-un array, trebuie să dăm intervalul pentru întregul array:*

   ```java
   double max = maxInRange(a, 0, a.length - 1);
   ```

   *Scrie o metodă numită `max` care primește un array și folosește `maxInRange` ca să găsească și să returneze cel mai mare element.*

**Exercițiul 8.7**. *Creează un program numit* Recurse.java *și scrie în el următoarele metode:*

```java
/**
 * Returns the first character of the given String.
 */
public static char first(String s) {
    return s.charAt(0);
}
```

```java
/**
 * Returns all but the first letter of the given String.
 */
public static String rest(String s) {
    return s.substring(1);
}
```

```java
/**
 * Returns all but the first and last letter of the String.
 */
public static String middle(String s) {
    return s.substring(1, s.length() - 1);
}
```

```java
/**
 * Returns the length of the given String.
 */
public static int length(String s) {
    return s.length();
}
```

1. *Scrie niște cod în `main` care testează fiecare dintre aceste metode. Asigură-te că funcționează și că înțelegi ce fac.*

2. *Folosind aceste metode, și fără să folosești alte metode ale lui `String`, scrie o metodă numită `printString` care primește un string ca parametru și afișează literele stringului, câte una pe fiecare linie. Ar trebui să fie o metodă `void`.*

3. *Folosind din nou doar aceste metode, scrie o metodă numită `printBackward` care face același lucru ca `printString`, dar afișează stringul de la coadă la cap (tot câte un caracter pe linie).*

4. *Acum scrie o metodă numită `reverseString` care primește un string ca parametru și returnează un string nou ca valoare returnată. Stringul nou ar trebui să conțină aceleași litere ca parametrul, dar în ordine inversă:*

   ```java
   String backwards = reverseString("coffee");
   System.out.println(backwards);
   ```

   *Ieșirea acestui cod de exemplu ar trebui să fie următoarea:*

   ```text
   eeffoc
   ```

5. *Un palindrom este un cuvânt care se citește la fel și de la stânga la dreapta, și de la dreapta la stânga, precum „otto” și „palindromeemordnilap”. Iată un mod de a testa dacă un string este palindrom:*

   > *O singură literă este palindrom, un cuvânt de două litere este palindrom dacă literele sunt la fel, iar orice alt cuvânt este palindrom dacă prima literă este aceeași cu ultima și mijlocul este palindrom.*

   *Scrie o metodă recursivă numită `isPalindrome` care primește un `String` și returnează un `boolean` care arată dacă acel cuvânt este palindrom.*
