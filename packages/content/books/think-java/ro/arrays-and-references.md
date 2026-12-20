# Array-uri și referințe {#arrays-and-references}

Până acum, singurele variabile pe care le-am folosit au fost pentru valori individuale, precum numere sau stringuri. În acest capitol vei învăța cum să stochezi mai multe valori de același tip folosind o singură variabilă. Această trăsătură a limbajului îți va permite să scrii programe care prelucrează cantități mai mari de date.

De exemplu, Exercițiul [6.5](loops-and-strings.md#613-exercises) ți-a cerut să verifici dacă fiecare literă dintr-un string apare exact de două ori. Un algoritm (pe care sperăm că l-ai descoperit deja) parcurge stringul de 26 de ori, câte o dată pentru fiecare literă mică:

```java
// outer loop: for each lowercase letter
for (char c = 'a'; c <= 'z'; c++) {
    // inner loop: count how many times the letter appears
    for (int i = 0; i < str.length(); i++) {
        ...
    // if the count is not 0 or 2, return false
```

Această abordare cu „bucle imbricate” este ineficientă, mai ales când stringul e lung. De exemplu, *Război și pace* are peste 3 milioane de caractere; ca să prelucreze toată cartea, bucla imbricată ar rula de aproximativ 80 de milioane de ori.

Un alt algoritm ar inițializa 26 de variabile cu zero, ar parcurge stringul *o singură dată* și ar folosi o instrucțiune `if` uriașă ca să actualizeze variabila fiecărei litere. Dar cui îi place să declare 26 de variabile?

Aici intră în scenă array-urile. Putem folosi o singură variabilă ca să stocăm 26 de numere întregi. În loc să folosim o instrucțiune `if` ca să actualizăm fiecare valoare, putem folosi aritmetica ca să actualizăm direct a $n$-a valoare. Vom prezenta acest algoritm la sfârșitul capitolului.

## 7.1 Crearea array-urilor {#71-creating-arrays}

Un **array** este un șir de valori; valorile din array se numesc **elemente**. Poți face un array de `int`-uri, de `double`-uri, de `String`-uri sau de orice alt tip, dar toate valorile dintr-un array trebuie să aibă același tip.

Ca să creezi un array, trebuie să declari o variabilă cu un *tip array* și apoi să creezi array-ul propriu-zis. Tipurile array arată ca alte tipuri Java, doar că sunt urmate de paranteze pătrate (`[]`). De exemplu, liniile următoare declară că `counts` este un „array de întregi”, iar `values` este un „array de double”:

```java
int[] counts;
double[] values;
```

Ca să creezi array-ul propriu-zis, trebuie să folosești operatorul `new`, pe care l-ai văzut prima dată în Secțiunea [3.2](input-and-output.md#32-the-scanner-class). Operatorul `new` **alocă** memorie pentru array și inițializează automat toate elementele lui cu zero:

```java
counts = new int[4];
values = new double[size];
```

Prima atribuire face ca `counts` să se refere la un array de patru numere întregi. A doua face ca `values` să se refere la un array de `double`-uri, dar numărul de elemente depinde de valoarea lui `size` (din momentul în care este creat array-ul).

Bineînțeles, poți să declari variabila și să creezi array-ul și într-o singură linie de cod:

```java
int[] counts = new int[4];
double[] values = new double[size];
```

Poți folosi orice expresie întreagă pentru dimensiunea unui array, cât timp valoarea nu este negativă. Dacă încerci să creezi un array cu `-4` elemente, de exemplu, vei primi o `NegativeArraySizeException`. Un array cu zero elemente este permis, iar asemenea array-uri au și ele utilizări speciale.

Poți inițializa un array cu un șir de elemente despărțite prin virgulă și puse între acolade, așa:

```java
int[] a = {1, 2, 3, 4};
```

## 7.2 Accesarea elementelor {#72-accessing-elements}

Când creezi un array cu operatorul `new`, elementele sunt inițializate cu zero. Figura [7.1](#array) arată o diagramă de memorie a array-ului `counts` de până acum.

![Diagramă de memorie care arată un array de int cu patru elemente inițializate cu zero, cu indecșii 0-3 și o săgeată-referință îndreptată spre array](pictures/array.svg "Diagrama de memorie a unui array de int.")

Săgeata arată că valoarea lui `counts` este o **referință** la array. Ar trebui să te gândești la *array* și la *variabila* care se referă la el ca la două lucruri diferite. Așa cum vei vedea în curând, putem face ca o altă variabilă să se refere la același array și putem schimba valoarea lui `counts` ca să se refere la un alt array.

Numerele îngroșate din căsuțe sunt elementele array-ului. Numerele mai deschise din afara căsuțelor sunt **indecșii** folosiți ca să identifice fiecare poziție din array. La fel ca la stringuri, indexul primului element este 0, nu 1. De aceea, uneori numim primul element „al zero-lea” element.

Operatorul `[]` selectează elemente dintr-un array:

```java
System.out.println("The zeroth element is " + counts[0]);
```

Poți folosi operatorul `[]` oriunde într-o expresie:

```java
counts[0] = 7;
counts[1] = counts[0] * 2;
counts[2]++;
counts[3] -= 60;
```

Figura [7.2](#array2) arată rezultatul acestor instrucțiuni.

![Diagramă de memorie care arată același array după ce instrucțiunile de atribuire au schimbat valorile elementelor de la indecșii 0, 1, 2 și 3](pictures/array2.svg "Diagrama de memorie după câteva instrucțiuni de atribuire.")

Poți folosi orice expresie ca index, cât timp are tipul `int`. Unul dintre cele mai obișnuite moduri de a indexa un array este cu variabila unei bucle. De exemplu:

```java
int i = 0;
while (i < 4) {
    System.out.println(counts[i]);
    i++;
}
```

Această buclă `while` numără de la 0 la 4. Când `i` este 4, condiția nu mai e îndeplinită și bucla se termină. Deci corpul buclei se execută doar când `i` este 0, 1, 2 sau 3. În acest context, numele de variabilă `i` vine de la „index”.

La fiecare trecere prin buclă, folosim `i` ca index în array și afișăm al $i$-lea element. Acest fel de prelucrare a unui array se scrie de obicei ca o buclă `for`:

```java
for (int i = 0; i < 4; i++) {
    System.out.println(counts[i]);
}
```

Pentru array-ul `counts`, singurii indecși valizi sunt 0, 1, 2 și 3. Dacă indexul este negativ sau mai mare decât 3, rezultatul este o `ArrayIndexOutOfBoundsException`.

## 7.3 Afișarea array-urilor {#73-displaying-arrays}

Poți folosi `println` ca să afișezi un array, dar probabil nu face ce ți-ai dori. De exemplu, să zicem că afișezi un array așa:

```java
int[] a = {1, 2, 3, 4};
System.out.println(a);
```

Rezultatul arată cam așa:

```text
[I@bf3f7e0
```

Paranteza pătrată arată că valoarea este un array, `I` vine de la „integer” (întreg), iar restul reprezintă adresa array-ului în memorie.

Dacă vrem să afișăm elementele array-ului, putem face asta singuri:

```java
public static void printArray(int[] a) {
    System.out.print("{" + a[0]);
    for (int i = 1; i < a.length; i++) {
        System.out.print(", " + a[i]);
    }
    System.out.println("}");
}
```

Pentru array-ul de mai devreme, rezultatul lui `printArray` este următorul:

```text
{1, 2, 3, 4}
```

Biblioteca Java conține o clasă, `java.util.Arrays`, care oferă metode pentru lucrul cu array-uri. Una dintre ele, `toString`, returnează o reprezentare sub formă de string a unui array. După ce importăm `Arrays`, putem apela `toString` așa:

```java
System.out.println(Arrays.toString(a));
```

Iar rezultatul este acesta:

```text
[1, 2, 3, 4]
```

Observă că `Arrays.toString` folosește paranteze pătrate în loc de acolade. Dar tot e mai bine decât să-ți scrii propria metodă `printArray`.

## 7.4 Copierea array-urilor {#74-copying-arrays}

Așa cum am explicat în Secțiunea [7.2](#72-accessing-elements), variabilele array conțin *referințe* la array-uri. Când faci o atribuire unei variabile array, ea copiază pur și simplu referința. Dar nu copiază array-ul propriu-zis. De exemplu:

```java
double[] a = new double[3];
double[] b = a;
```

Aceste instrucțiuni creează un array de trei `double`-uri și fac ca două variabile diferite să se refere la el, așa cum se vede în Figura [7.3](#array3).

![Diagramă de memorie care arată două variabile, a și b, îndreptate amândouă spre același array, un exemplu de aliasing în care modificările făcute printr-o variabilă se văd și prin cealaltă](pictures/array3.svg "Diagrama de memorie a două variabile care se referă la același array.")

Orice modificare făcută prin una dintre variabile se va vedea și prin cealaltă. De exemplu, dacă setăm `a[0] = 17.0` și apoi afișăm `b[0]`, rezultatul este `17.0`. Pentru că `a` și `b` sunt nume diferite pentru același lucru, ele se numesc uneori **aliasuri**.

Dacă vrei chiar să copiezi array-ul, nu doar referința, trebuie să creezi un array nou și să copiezi elementele dintr-unul în celălalt, așa:

```java
double[] b = new double[3];
for (int i = 0; i < 3; i++) {
    b[i] = a[i];
}
```

`java.util.Arrays` oferă o metodă numită `copyOf` care face această treabă în locul tău. Așa că poți înlocui codul de mai sus cu o singură linie:

```java
double[] b = Arrays.copyOf(a, 3);
```

Al doilea parametru este numărul de elemente pe care vrei să le copiezi, deci `copyOf` poate fi folosită și ca să copiezi o parte dintr-un array. Figura [7.4](#array4) arată starea variabilelor array după apelul lui `Arrays.copyOf`.

![Diagramă de memorie care arată două variabile, a și b, îndreptate spre array-uri separate după folosirea lui Arrays.copyOf, un exemplu de copii independente ale unui array](pictures/array4.svg "Diagrama de memorie a două variabile care se referă la array-uri diferite.")

Exemplele de până acum merg doar dacă array-ul are trei elemente. E mai bine să generalizăm codul ca să meargă cu array-uri de orice dimensiune. Putem face asta înlocuind numărul magic, `3`, cu `a.length`:

```java
double[] b = new double[a.length];
for (int i = 0; i < a.length; i++) {
    b[i] = a[i];
}
```

Toate array-urile au o constantă predefinită, `length`, care stochează numărul de elemente. Spre deosebire de `String.length()`, care este o metodă, `a.length` este o constantă. Expresia `a.length` poate arăta ca un apel de metodă, dar nu are paranteze și nici argumente.

Ultima dată când se execută bucla, `i` este `a.length - 1`, adică indexul ultimului element. Când `i` este egal cu `a.length`, condiția nu mai e îndeplinită și corpul nu se mai execută, ceea ce e un lucru bun, pentru că o încercare de a accesa `a[a.length]` ar arunca o excepție.

Bineînțeles, putem înlocui de tot bucla folosind `Arrays.copyOf` și `a.length` ca al doilea argument. Linia următoare produce același rezultat care se vede în Figura [7.4](#array4):

```java
double[] b = Arrays.copyOf(a, a.length);
```

Clasa `Arrays` oferă multe alte metode utile, precum `Arrays.compare`, `Arrays.equals`, `Arrays.fill` și `Arrays.sort`. Fă-ți un moment și citește documentația, căutând pe web `java.util.Arrays`.

## 7.5 Parcurgerea array-urilor {#75-traversing-arrays}

Multe calcule pot fi implementate parcurgând elementele unui array și făcând o operație pe fiecare element. Trecerea prin elementele unui array se numește **parcurgere**:

```java
int[] a = {1, 2, 3, 4, 5};
for (int i = 0; i < a.length; i++) {
    a[i] *= a[i];
}
```

Acest exemplu parcurge un array și ridică la pătrat fiecare element. La sfârșitul buclei, array-ul are valorile `{1, 4, 9, 16, 25}`.

Un alt tipar obișnuit este **căutarea**, care înseamnă să parcurgi un array și să „cauți” un anumit element. De exemplu, metoda următoare primește un array și o valoare și returnează indexul la care apare valoarea:

```java
public static int search(double[] array, double target) {
    for (int i = 0; i < array.length; i++) {
        if (array[i] == target) {
            return i;
        }
    }
    return -1;  // not found
}
```

Dacă găsim în array valoarea căutată, îi returnăm imediat indexul. Dacă bucla se termină fără să găsească valoarea căutată, metoda returnează `-1`, o valoare specială aleasă ca să arate o căutare nereușită. (Acest cod face, în esență, ce face metoda `String.indexOf`.)

Codul următor caută într-un array valoarea `1.23`, care este al treilea element. Pentru că indecșii unui array încep de la 0, rezultatul este `2`:

```java
double[] array = {3.14, -55.0, 1.23, -0.8};
int index = search(array, 1.23);
System.out.println(index);
```

O altă parcurgere obișnuită este o operație de **reducere**, care „reduce” un array de valori la o singură valoare. Printre exemple se numără suma sau produsul elementelor, minimul și maximul. Metoda următoare primește un array și returnează suma elementelor lui:

```java
public static double sum(double[] array) {
    double total = 0.0;
    for (int i = 0; i < array.length; i++) {
        total += array[i];
    }
    return total;
}
```

Înainte de buclă, inițializăm `total` cu `0`. La fiecare trecere prin buclă, actualizăm `total` adunând un element din array. La sfârșitul buclei, `total` conține suma elementelor. O variabilă folosită așa se numește uneori **acumulator**, pentru că „acumulează” totalul parțial.

## 7.6 Numere aleatoare {#76-random-numbers}

Majoritatea programelor de calculator fac același lucru de fiecare dată când rulează; programele de felul acesta se numesc **deterministe**. De obicei, determinismul e un lucru bun, pentru că ne așteptăm ca același calcul să dea același rezultat. Dar pentru unele aplicații vrem ca un calculator să fie imprevizibil. Jocurile sunt un exemplu evident, dar mai sunt multe altele, cum ar fi simulările științifice.

Se dovedește că e greu să faci un program **nedeterminist**, pentru că este imposibil ca un calculator să genereze numere cu adevărat aleatoare. Dar există algoritmi care generează șiruri imprevizibile, numite numere **pseudoaleatoare**. Pentru majoritatea aplicațiilor, ele sunt la fel de bune ca numerele aleatoare.

Dacă ai făcut Exercițiul [3.4](input-and-output.md#312-exercises), ai văzut deja `java.util.Random`, care generează numere pseudoaleatoare. Metoda `nextInt` primește un argument întreg, `n`, și returnează un număr întreg aleator între `0` și `n - 1` (inclusiv).

Dacă generezi un șir lung de numere aleatoare, fiecare valoare ar trebui să apară, cel puțin aproximativ, de același număr de ori. Un mod de a testa acest comportament al lui `nextInt` este să generezi un număr mare de valori, să le stochezi într-un array și să numeri de câte ori apare fiecare valoare.

Metoda următoare creează un array de `int` și îl umple cu numere aleatoare între 0 și 99. Argumentul stabilește dimensiunea dorită a array-ului, iar valoarea returnată este o referință la array-ul nou:

```java
public static int[] randomArray(int size) {
    Random random = new Random();
    int[] a = new int[size];
    for (int i = 0; i < a.length; i++) {
        a[i] = random.nextInt(100);
    }
    return a;
}
```

Metoda `main` următoare generează un array și îl afișează folosind metoda `printArray` din Secțiunea [7.3](#73-displaying-arrays). Am fi putut folosi `Arrays.toString`, dar nouă ne place să vedem acolade în loc de paranteze pătrate:

```java
public static void main(String[] args) {
    int[] array = randomArray(8);
    printArray(array);
}
```

De fiecare dată când rulezi programul, ar trebui să obții alte valori. Rezultatul va arăta cam așa:

```text
{15, 62, 46, 74, 67, 52, 51, 10}
```

## 7.7 Construirea unei histograme {#77-building-a-histogram}

Dacă aceste valori ar fi notele de la un examen (și în cazul ăsta ar fi niște note destul de proaste), profesorul le-ar putea prezenta clasei sub forma unei **histograme**. În statistică, o histogramă este un set de contoare care țin evidența numărului de apariții ale fiecărei valori.

Pentru notele de la examen, am putea avea 10 contoare care să țină evidența câți elevi au luat între 90 și 99, între 80 și 89 etc. Ca să facem asta, putem parcurge array-ul și număra elementele care se încadrează într-un anumit interval.

Metoda următoare primește un array și doi întregi. Ea returnează numărul de elemente care se încadrează în intervalul de la `low` la `high - 1`:

```java
public static int inRange(int[] a, int low, int high) {
    int count = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i] >= low && a[i] < high) {
            count++;
        }
    }
    return count;
}
```

Tiparul acesta ar trebui să-ți fie cunoscut: este încă o operație de reducere. Observă că `low` este inclus în interval (`>=`), dar `high` este exclus (`<`). Așa ne asigurăm că nu numărăm nicio notă de două ori.

Acum putem număra notele din fiecare interval de note. Adăugăm codul următor în metoda noastră `main`:

```java
int[] scores = randomArray(30);
int a = inRange(scores, 90, 100);
int b = inRange(scores, 80, 90);
int c = inRange(scores, 70, 80);
int d = inRange(scores, 60, 70);
int f = inRange(scores, 0, 60);
```

Codul acesta se repetă, dar e acceptabil cât timp numărul de intervale e mic. Să presupunem că am vrea să ținem evidența de câte ori apare fiecare notă în parte. Atunci ar trebui să scriem 100 de linii de cod:

```java
int count0 = inRange(scores, 0, 1);
int count1 = inRange(scores, 1, 2);
int count2 = inRange(scores, 2, 3);
...
int count99 = inRange(scores, 99, 100);
```

Avem nevoie de un mod de a stoca 100 de contoare, de preferat astfel încât să le putem accesa printr-un index. Stai puțin. Exact asta face un array.

Fragmentul următor creează un array de 100 de contoare, câte unul pentru fiecare notă posibilă. Parcurge notele și folosește `inRange` ca să numere de câte ori apare fiecare notă. Apoi stochează rezultatele în array-ul `counts`:

```java
int[] counts = new int[100];
for (int i = 0; i < counts.length; i++) {
    counts[i] = inRange(scores, i, i + 1);
}
```

Observă că folosim variabila buclei `i` de trei ori: ca index în array-ul `counts` și în ultimele două argumente ale lui `inRange`.

Codul merge, dar nu este atât de eficient cât ar putea fi. De fiecare dată când bucla apelează `inRange`, aceasta parcurge tot array-ul. Ar fi mai bine să trecem o singură dată prin array-ul `scores`.

Pentru fiecare notă, știm deja în ce interval se încadrează: chiar nota însăși. Putem folosi valoarea aceea ca să incrementăm contorul corespunzător. Codul acesta parcurge array-ul de note *o singură dată* ca să genereze histograma:

```java
int[] counts = new int[100];
for (int i = 0; i < scores.length; i++) {
    int index = scores[i];
    counts[index]++;
}
```

La fiecare trecere prin buclă, codul selectează un element din `scores` și îl folosește ca index ca să incrementeze elementul corespunzător din `counts`. Pentru că acest cod parcurge array-ul de note o singură dată, este mult mai eficient.

## 7.8 Bucla for îmbunătățită {#78-the-enhanced-for-loop}

Pentru că parcurgerea array-urilor este atât de des întâlnită, Java oferă o sintaxă alternativă care face codul mai compact. Gândește-te la o buclă `for` care afișează elementele unui array pe linii separate:

```java
for (int i = 0; i < values.length; i++) {
    int value = values[i];
    System.out.println(value);
}
```

Am putea rescrie bucla așa:

```java
for (int value : values) {
    System.out.println(value);
}
```

Această instrucțiune se numește **buclă for îmbunătățită**, cunoscută și ca bucla „for each” (pentru fiecare). Poți citi codul așa: „pentru fiecare `value` din `values`”. Prin convenție, se folosesc substantive la plural pentru variabilele array și substantive la singular pentru variabilele care țin un element.

Observă cum singura linie `for (int value : values)` înlocuiește primele două linii ale buclei `for` obișnuite. Ea ascunde detaliile trecerii prin fiecare index al array-ului și se concentrează în schimb pe valorile propriu-zise.

Folosind bucla `for` îmbunătățită și renunțând la variabila temporară, putem scrie mai concis codul pentru histogramă din secțiunea anterioară:

```java
int[] counts = new int[100];
for (int score : scores) {
    counts[score]++;
}
```

Buclele `for` îmbunătățite fac deseori codul mai ușor de citit, mai ales când acumulezi valori. Dar nu sunt de folos atunci când ai nevoie de index, ca în operațiile de căutare:

```java
for (double d : array) {
    if (d == target) {
        // array contains d, but we don't know where
    }
}
```

## 7.9 Numărarea caracterelor {#79-counting-characters}

Ne întoarcem acum la exemplul de la începutul capitolului și prezentăm o soluție a Exercițiului [6.5](loops-and-strings.md#613-exercises) folosind array-uri. Iată din nou problema:

> Despre un cuvânt se spune că este un „dublon” (doubloon) dacă fiecare literă care apare în cuvânt apare exact de două ori. Scrie o metodă numită `isDoubloon` care primește un string și verifică dacă este un dublon. Ca să nu ții cont de literele mari și mici, apelează metoda `toLowerCase` înainte de verificare.

Pornind de la abordarea din Secțiunea [7.7](#77-building-a-histogram), vom crea un array de 26 de întregi ca să numărăm de câte ori apare fiecare literă. Transformăm stringul în litere mici, ca să putem trata `'A'` și `'a'` (de exemplu) ca pe aceeași literă.

```java
int[] counts = new int[26];
String lower = s.toLowerCase();
```

Putem folosi o buclă `for` ca să trecem prin fiecare caracter din string. Ca să actualizăm array-ul `counts`, trebuie să calculăm indexul care corespunde fiecărui caracter. Din fericire, Java îți permite să faci operații aritmetice cu caractere:

```java
for (int i = 0; i < lower.length(); i++) {
    char letter = lower.charAt(i);
    int index = letter - 'a';
    counts[index]++;
}
```

Dacă `letter` este `'a'`, valoarea lui `index` este `0`; dacă `letter` este `'b'`, valoarea lui `index` este `1` și așa mai departe.

Apoi folosim `index` ca să incrementăm elementul corespunzător din `counts`. La sfârșitul buclei, `counts` conține o histogramă a literelor din stringul `lower`.

Putem simplifica acest cod cu o buclă `for` îmbunătățită, dar ea nu merge cu stringuri; trebuie să transformăm `lower` într-un array de caractere, așa:

```java
for (char letter : lower.toCharArray()) {
    int index = letter - 'a';
    counts[index]++;
}
```

După ce avem numărătorile, putem folosi o a doua buclă `for` ca să verificăm dacă fiecare literă apare de zero sau de două ori:

```java
for (int count : counts) {
    if (count != 0 && count != 2) {
        return false;  // not a doubloon
    }
}
return true;  // is a doubloon
```

Dacă găsim o numărătoare care nu este nici 0, nici 2, știm că acel cuvânt nu este un dublon și putem returna imediat. Dacă ajungem până la capătul buclei `for`, știm că toate numărătorile sunt 0 sau 2, ceea ce înseamnă că acel cuvânt este un dublon.

Punând laolaltă fragmentele de cod și adăugând câteva comentarii și cazuri de test, iată programul întreg:

```java
public class Doubloon {

    public static boolean isDoubloon(String s) {
        // count the number of times each letter appears
        int[] counts = new int[26];
        String lower = s.toLowerCase();
        for (char letter : lower.toCharArray()) {
            int index = letter - 'a';
            counts[index]++;
        }
        // determine whether the given word is a doubloon
        for (int count : counts) {
            if (count != 0 && count != 2) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isDoubloon("Mama"));  // true
        System.out.println(isDoubloon("Lama"));  // false
    }
}
```

Acest exemplu folosește metode, instrucțiuni `if`, bucle `for`, operatori aritmetici și logici, numere întregi, caractere, stringuri, valori booleene și array-uri. Sperăm că îți vei lua o clipă ca să apreciezi cât de multe ai învățat!

## 7.10 Vocabular {#710-vocabulary}

**array:** O colecție de valori în care toate valorile au același tip și fiecare valoare este identificată printr-un index.

**element:** Una dintre valorile dintr-un array. Operatorul `[]` selectează elemente.

**index:** O variabilă sau o valoare întreagă folosită ca să arate un element dintr-un array.

**a aloca:** A rezerva memorie pentru un array sau pentru un alt obiect. În Java, operatorul `new` alocă memorie.

**referință:** O valoare care arată o locație de stocare. Într-o diagramă de memorie, o referință apare ca o săgeată.

**alias:** O variabilă care se referă la același obiect ca o altă variabilă.

**parcurgere:** Trecerea prin elementele unui array (sau ale unei alte colecții).

**căutare:** Un tipar de parcurgere folosit ca să găsești un anumit element dintr-un array.

**reducere:** Un tipar de parcurgere care combină elementele unui array într-o singură valoare.

**acumulator:** O variabilă folosită ca să acumuleze rezultate în timpul unei parcurgeri.

**determinist:** Un program care face același lucru de fiecare dată când este rulat.

**nedeterminist:** Un program care se comportă mereu diferit, chiar și atunci când este rulat de mai multe ori cu aceleași date de intrare.

**pseudoaleator:** Un șir de numere care par aleatoare, dar care sunt de fapt rezultatul unui calcul determinist.

**histogramă:** Un array de întregi în care fiecare întreg numără valorile care se încadrează într-un anumit interval.

**buclă for îmbunătățită:** O sintaxă alternativă pentru parcurgerea elementelor unui array (sau ale unei alte colecții).

## 7.11 Exerciții {#711-exercises}

Codul pentru acest capitol se află în folderul *ch07* din *ThinkJavaCode2*. Vezi [Folosirea exemplelor de cod](preface.md#using-the-code-examples) pentru instrucțiuni despre cum să descarci repository-ul. Înainte să începi exercițiile, îți recomandăm să compilezi și să rulezi exemplele.

Dacă nu ai făcut-o deja, aruncă o privire la Anexa [21](debugging.md), unde am adunat câteva dintre sfaturile noastre preferate de depanare. Ea se referă la trăsături ale limbajului pe care nu le-am prezentat încă, dar e bine să știi ce ai la dispoziție atunci când ai nevoie.

**Exercițiul 7.1**. *Scopul acestui exercițiu este să exersezi citirea codului și recunoașterea tiparelor de parcurgere din acest capitol. Metodele următoare sunt greu de citit, pentru că, în loc să folosească nume care au sens pentru variabile și metode, folosesc nume de fructe.*

*Pentru fiecare metodă, scrie o propoziție care descrie ce face metoda, fără să intri în detaliile despre cum funcționează. Iar pentru fiecare variabilă, identifică rolul pe care îl are.*

```java
public static int banana(int[] a) {
    int kiwi = 1;
    int i = 0;
    while (i < a.length) {
        kiwi = kiwi * a[i];
        i++;
    }
    return kiwi;
}
```

```java
public static int grapefruit(int[] a, int grape) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == grape) {
            return i;
        }
    }
    return -1;
}
```

```java
public static int pineapple(int[] a, int apple) {
    int pear = 0;
    for (int pine: a) {
        if (pine == apple) {
            pear++;
        }
    }
    return pear;
}
```

**Exercițiul 7.2**. *Care este rezultatul afișat de programul următor? Descrie în câteva cuvinte ce face `mus`. Desenează o diagramă de stivă chiar înainte ca `mus` să returneze.*

```java
public static int[] make(int n) {
    int[] a = new int[n];
    for (int i = 0; i < n; i++) {
        a[i] = i + 1;
    }
    return a;
}
```

```java
public static void dub(int[] jub) {
    for (int i = 0; i < jub.length; i++) {
        jub[i] *= 2;
    }
}
```

```java
public static int mus(int[] zoo) {
    int fus = 0;
    for (int i = 0; i < zoo.length; i++) {
        fus += zoo[i];
    }
    return fus;
}
```

```java
public static void main(String[] args) {
    int[] bob = make(5);
    dub(bob);
    System.out.println(mus(bob));
}
```

**Exercițiul 7.3**. *Scrie o metodă numită `indexOfMax` care primește un array de întregi și returnează indexul celui mai mare element. Poți scrie această metodă folosind o buclă `for` îmbunătățită? De ce da sau de ce nu?*

**Exercițiul 7.4**. *Ciurul lui Eratostene este „un algoritm simplu și vechi pentru găsirea tuturor numerelor prime până la o limită dată” (<https://en.wikipedia.org/wiki/Sieve_of_Eratosthenes>).*

*Scrie o metodă numită `sieve` care primește un parametru întreg, `n`, și returnează un array de `boolean` care arată, pentru fiecare număr de la `0` la `n - 1`, dacă numărul este prim.*

**Exercițiul 7.5**. *Scrie o metodă numită `areFactors` care primește un întreg `n` și un array de întregi și returnează `true` dacă numerele din array sunt toate divizori ai lui `n` (adică `n` se împarte exact la fiecare dintre ele).*

**Exercițiul 7.6**. *Scrie o metodă numită `arePrimeFactors` care primește un întreg `n` și un array de întregi și care returnează `true` dacă numerele din array sunt toate prime* și *produsul lor este `n`.*

**Exercițiul 7.7**. *Scrie o metodă numită `letterHist` care primește ca parametru un string și returnează o histogramă a literelor din string. Elementul al zero-lea al histogramei ar trebui să conțină numărul de litere a din string (mari și mici); al 25-lea element ar trebui să conțină numărul de litere z. Soluția ta ar trebui să parcurgă stringul o singură dată.*

**Exercițiul 7.8**. *Două cuvinte sunt anagrame dacă au aceleași litere și același număr din fiecare literă. De exemplu, în engleză, „stop” este o anagramă a lui „pots”, „allen downey” este o anagramă a lui „well annoyed”, iar „christopher mayfield” este o anagramă a lui „hi prof the camel is dry”. Scrie o metodă care primește două stringuri și verifică dacă sunt anagrame unul al celuilalt.*
