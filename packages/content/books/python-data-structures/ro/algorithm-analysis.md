# 2 Analiza algoritmilor {#2-algorithm-analysis}

## 2.1 Obiective {#21-objectives}

- Să înțelegi de ce este importantă analiza algoritmilor.
- Să poți folosi notația Big O ca să descrii timpul de execuție.
- Să înțelegi timpul de execuție Big O al operațiilor obișnuite pe listele și dicționarele din Python.
- Să înțelegi cum influențează implementarea datelor din Python analiza algoritmilor.
- Să înțelegi cum să faci benchmark pentru programe Python simple.

## 2.2 Ce este analiza algoritmilor? {#22-what-is-algorithm-analysis}

Studenții începători la informatică își compară foarte des programele între ei. Poate ai observat și tu că programele de calculator seamănă adesea foarte mult, mai ales cele simple. Apare des o întrebare interesantă. Când două programe rezolvă aceeași problemă, dar arată diferit, este unul mai bun decât celălalt?

Ca să răspundem la această întrebare, trebuie să ne amintim că există o diferență importantă între un program și algoritmul pe care îl reprezintă programul. Cum am spus în Capitolul 1, un algoritm este o listă generală de instrucțiuni, pas cu pas, pentru rezolvarea unei probleme. Este o metodă de a rezolva orice instanță a problemei, astfel încât, pentru o anumită intrare, algoritmul produce rezultatul dorit. Un program, pe de altă parte, este un algoritm care a fost codificat într-un limbaj de programare. Pot exista multe programe pentru același algoritm, în funcție de programator și de limbajul de programare folosit.

Ca să explorăm mai departe această diferență, uită-te la funcția din [Listing 2.2.1](#22-what-is-algorithm-analysis). Funcția rezolvă o problemă cunoscută: calculează suma primelor *n* numere întregi. Algoritmul folosește ideea unei variabile acumulator, inițializată cu 0. Soluția trece apoi prin cele *n* numere întregi și îl adaugă pe fiecare la acumulator.

```python title="Listing 2.2.1."
def sum_of_n(n):
    the_sum = 0
    for i in range(1, n + 1):
        the_sum = the_sum + i

    return the_sum


print(sum_of_n(10))
```

Acum uită-te la funcția din [Listing 2.2.2](#22-what-is-algorithm-analysis). La prima vedere poate părea ciudată, dar dacă te uiți mai atent vezi că funcția face, în esență, același lucru ca cea dinainte. Motivul pentru care nu e evident este codul scris prost. Nu am folosit nume bune de identificatori, care să ajute la citire, și am folosit o instrucțiune de atribuire în plus, care nu era chiar necesară la pasul de acumulare.

```python title="Listing 2.2.2."
def foo(tom):
    fred = 0
    for bill in range(1, tom + 1):
        barney = bill
        fred = fred + barney

    return fred


print(foo(10))
```

Întrebarea pe care am pus-o mai devreme era dacă o funcție este mai bună decât alta. Răspunsul depinde de criteriile tale. Funcția `sum_of_n` este cu siguranță mai bună decât funcția `foo` dacă te interesează cât de ușor se citește. De fapt, probabil ai văzut multe exemple de acest fel la cursul introductiv de programare, pentru că unul dintre scopurile lui este să te ajute să scrii programe ușor de citit și ușor de înțeles. În acest curs însă ne interesează și să caracterizăm algoritmul în sine. (Sperăm, desigur, că vei continua să te străduiești să scrii cod lizibil și ușor de înțeles.)

Analiza algoritmilor se ocupă cu compararea algoritmilor după cantitatea de resurse de calcul pe care o folosește fiecare. Vrem să putem lua doi algoritmi și să spunem că unul este mai bun decât celălalt pentru că își folosește mai eficient resursele sau poate pur și simplu pentru că folosește mai puține. Din această perspectivă, cele două funcții de mai sus par foarte asemănătoare. Amândouă folosesc, în esență, același algoritm ca să rezolve problema însumării.

În acest punct e important să ne gândim mai mult la ce înțelegem de fapt prin resurse de calcul. Există două moduri diferite de a privi lucrurile. Unul este să ne uităm la cât spațiu, adică memorie, îi trebuie unui algoritm ca să rezolve problema. Spațiul necesar unei soluții este de obicei dictat de instanța problemei înseși. Din când în când însă există algoritmi cu cerințe de spațiu foarte specifice, iar în acele cazuri vom avea mare grijă să explicăm variațiile.

Ca alternativă la cerințele de spațiu, putem analiza și compara algoritmii după cât timp le trebuie ca să se execute. Această măsură se numește uneori *timpul de execuție* (*execution time* sau *running time*) al algoritmului. Un mod în care putem măsura timpul de execuție al funcției `sum_of_n` este să facem o **analiză de tip benchmark**. Asta înseamnă că vom urmări timpul real de care are nevoie programul ca să calculeze rezultatul. În Python putem face benchmark pentru o funcție notând momentul de început și momentul de sfârșit pe sistemul pe care îl folosim. În modulul `time` există o funcție numită `time` care returnează ora curentă a ceasului sistemului, în secunde, de la un anumit punct de pornire ales arbitrar. Apelând această funcție de două ori, la început și la sfârșit, și calculând apoi diferența, putem obține numărul exact de secunde (în cele mai multe cazuri, fracțiuni de secundă) cât a durat execuția.

```python title="Listing 2.2.3."
import time


def sum_of_n_2(n):
    start = time.time()

    the_sum = 0
    for i in range(1, n + 1):
        the_sum = the_sum + i

    end = time.time()

    return the_sum, end - start
```

[Listing 2.2.3](#22-what-is-algorithm-analysis) arată funcția originală `sum_of_n`, cu apelurile de cronometrare puse înainte și după însumare. Funcția returnează un tuplu format din rezultat și timpul (în secunde) necesar calculului. Dacă apelăm funcția de cinci ori, de fiecare dată calculând suma primelor 10.000 de numere întregi, obținem următoarele:

```text
>>> for i in range(5):
...     print("Sum is %d required %10.7f seconds" % sum_of_n_2(10000))
...
Sum is 50005000 required  0.0018950 seconds
Sum is 50005000 required  0.0018620 seconds
Sum is 50005000 required  0.0019171 seconds
Sum is 50005000 required  0.0019162 seconds
Sum is 50005000 required  0.0019360 seconds
>>>
```

Descoperim că timpul este destul de constant și că execuția acelui cod durează în medie cam 0,0019 secunde. Ce se întâmplă dacă rulăm funcția adunând primele 100.000 de numere întregi?

```text
>>> for i in range(5):
...     print("Sum is %d required %10.7f seconds" % sum_of_n_2(100000))
...
Sum is 5000050000 required  0.0199420 seconds
Sum is 5000050000 required  0.0180972 seconds
Sum is 5000050000 required  0.0194821 seconds
Sum is 5000050000 required  0.0178988 seconds
Sum is 5000050000 required  0.0188949 seconds
>>>
```

Din nou, timpul necesar pentru fiecare rulare, deși mai lung, este foarte constant, în medie de aproximativ 10 ori mai multe secunde. Pentru `n` egal cu 1.000.000 obținem:

```text
>>> for i in range(5):
...     print("Sum is %d required %10.7f seconds" % sum_of_n_2(1000000))
...
Sum is 500000500000 required  0.1948988 seconds
Sum is 500000500000 required  0.1850290 seconds
Sum is 500000500000 required  0.1809771 seconds
Sum is 500000500000 required  0.1729250 seconds
Sum is 500000500000 required  0.1646299 seconds
>>>
```

În acest caz, media iese din nou cam de 10 ori cât la experimentul anterior.

Acum uită-te la [Listing 2.2.4](#22-what-is-algorithm-analysis), care arată un alt mod de a rezolva problema însumării. Această funcție, `sum_of_n_3`, profită de o formulă închisă, $\sum_{i=1}^{n} i = \frac {(n)(n+1)}{2}$, ca să calculeze suma primelor `n` numere întregi fără să itereze.

```python title="Listing 2.2.4."
def sum_of_n_3(n):
    return (n * (n + 1)) / 2


print(sum_of_n_3(10))
```

Dacă facem aceeași măsurătoare de tip benchmark pentru `sum_of_n_3`, folosind cinci valori diferite pentru `n` (10.000, 100.000, 1.000.000, 10.000.000 și 100.000.000), obținem următoarele rezultate:

```text
Sum is 50005000 required 0.00000095 seconds
Sum is 5000050000 required 0.00000191 seconds
Sum is 500000500000 required 0.00000095 seconds
Sum is 50000005000000 required 0.00000095 seconds
Sum is 5000000050000000 required 0.00000119 seconds
```

Sunt două lucruri importante de observat la această ieșire. Mai întâi, timpii înregistrați mai sus sunt mai scurți decât în oricare dintre exemplele anterioare. Apoi, sunt foarte constanți, oricare ar fi valoarea lui `n`. Se pare că pe `sum_of_n_3` aproape că nu o influențează câte numere întregi adunăm.

Dar ce ne spune de fapt acest benchmark? Intuitiv, vedem că soluțiile iterative par să facă mai multă muncă, pentru că unii pași ai programului se repetă. Probabil de aceea durează mai mult. De asemenea, timpul necesar soluției iterative pare să crească pe măsură ce mărim valoarea lui `n`. Totuși, dacă am rula aceeași funcție pe alt calculator sau am folosi alt limbaj de programare, probabil am obține alte rezultate. Execuția lui `sum_of_n_3` ar putea dura și mai mult dacă calculatorul ar fi mai vechi.

Avem nevoie de un mod mai bun de a caracteriza acești algoritmi în privința timpului de execuție. Tehnica de benchmark calculează timpul real de execuție. Nu ne oferă de fapt o măsură utilă, pentru că depinde de o anumită mașină, de program, de ora din zi, de compilator și de limbajul de programare. Ne-am dori în schimb o caracterizare care să nu depindă de programul sau de calculatorul folosit. O astfel de măsură ar fi utilă ca să judecăm doar algoritmul și ar putea fi folosită ca să comparăm algoritmi între implementări diferite.

## 2.3 Notația Big O {#23-big-o-notation}

Când încercăm să caracterizăm eficiența unui algoritm în privința timpului de execuție, independent de un anumit program sau calculator, e important să cuantificăm numărul de operații sau de pași de care va avea nevoie algoritmul. Dacă fiecare dintre acești pași este considerat o unitate de bază de calcul, atunci timpul de execuție al unui algoritm poate fi exprimat ca numărul de pași necesari pentru a rezolva problema. Alegerea unei unități de bază de calcul potrivite poate fi o problemă complicată și depinde de felul în care este implementat algoritmul.

O unitate de bază de calcul bună pentru compararea algoritmilor de însumare de mai devreme ar putea fi numărul de instrucțiuni de atribuire executate pentru a calcula suma. În funcția `sum_of_n`, numărul de instrucțiuni de atribuire este 1 ($the\_sum = 0$) plus valoarea lui *n* (de câte ori executăm $the\_sum = the\_sum + i$). Putem nota asta printr-o funcție, să-i spunem $T$, unde $T(n) = 1 + n$. Parametrul *n* este numit adesea „dimensiunea problemei”, iar formula se poate citi „$T(n)$ este timpul necesar pentru a rezolva o problemă de dimensiune $n$, adică $1 + n$ pași.”

În funcțiile de însumare de mai sus, are sens să folosim numărul de termeni ai sumei ca dimensiune a problemei. Putem spune atunci că suma primelor 100.000 de numere întregi este o instanță mai mare a problemei însumării decât suma primelor 1.000. Din acest motiv, pare rezonabil ca timpul necesar pentru cazul mai mare să fie mai mare decât pentru cazul mai mic. Scopul nostru este atunci să arătăm cum se schimbă timpul de execuție al algoritmului în funcție de dimensiunea problemei.

Informaticienii preferă să ducă această tehnică de analiză cu un pas mai departe. Se dovedește că numărul exact de operații nu e atât de important cât găsirea părții dominante a funcției $T(n)$. Cu alte cuvinte, pe măsură ce problema crește, o parte a funcției $T(n)$ tinde să le copleșească pe celelalte. Acest termen dominant este, până la urmă, cel folosit la comparație. Funcția de **ordin de mărime** descrie partea lui $T(n)$ care crește cel mai repede pe măsură ce crește valoarea lui *n*. Ordinul de mărime se numește adesea **notația Big O** (de la *ordin*, în engleză *order*) și se scrie $O(f(n))$. Ea oferă o aproximare utilă a numărului real de pași ai calculului. Funcția $f(n)$ oferă o reprezentare simplă a părții dominante a funcției $T(n)$ inițiale.

În exemplul de mai sus, $T(n) = 1 + n$. Pe măsură ce *n* crește, constanta 1 contează tot mai puțin pentru rezultatul final. Dacă vrem o aproximare pentru $T(n)$, putem renunța la 1 și spune pur și simplu că timpul de execuție este $O(n)$. E important de observat că 1 contează cu siguranță pentru $T(n)$. Totuși, când *n* devine mare, aproximarea noastră va fi la fel de precisă și fără el.

Ca alt exemplu, să presupunem că pentru un anumit algoritm numărul exact de pași este $T(n)=5n^{2} + 27n + 1005$. Când *n* este mic, să zicem 1 sau 2, constanta 1005 pare partea dominantă a funcției. Însă, pe măsură ce *n* crește, termenul $n^{2}$ devine cel mai important. De fapt, când *n* e foarte mare, ceilalți doi termeni devin nesemnificativi în stabilirea rezultatului final. Din nou, ca să aproximăm $T(n)$ când *n* crește, putem ignora ceilalți termeni și ne putem concentra pe $5n^{2}$. În plus, coeficientul $5$ devine și el nesemnificativ când *n* crește. Am spune atunci că funcția $T(n)$ are ordinul de mărime $f(n) = n^{2}$, sau pur și simplu că este $O(n^{2})$.

Deși nu vedem asta în exemplul cu însumarea, uneori performanța unui algoritm depinde de valorile exacte ale datelor, nu doar de dimensiunea problemei. Pentru astfel de algoritmi trebuie să le caracterizăm performanța în termeni de performanță în **cazul cel mai bun**, în **cazul cel mai rău** sau în **cazul mediu**. Performanța în cazul cel mai rău se referă la un anumit set de date pe care algoritmul se descurcă deosebit de prost, în timp ce pe un alt set de date același algoritm ar putea avea o performanță extraordinar de bună (cazul cel mai bun). Totuși, în cele mai multe cazuri algoritmul se descurcă undeva între aceste două extreme (performanța în cazul mediu). E important ca un informatician să înțeleagă aceste diferențe, ca să nu fie indus în eroare de un caz anume.

O serie de funcții de ordin de mărime foarte des întâlnite vor apărea iar și iar pe măsură ce studiezi algoritmi. Ele sunt arătate în [Tabelul 2.3.1](#23-big-o-notation). Ca să decidem care dintre aceste funcții este partea dominantă a unei funcții $T(n)$, trebuie să vedem cum se compară între ele când *n* crește.

**Tabelul 2.3.1.** Tabelul 1: Funcții des întâlnite pentru Big O

| **f(n)** | **Nume** |
| --- | --- |
| $1$ | **Constantă** |
| $\log n$ | **Logaritmică** |
| $n$ | **Liniară** |
| $n\log n$ | **Liniar-logaritmică** |
| $n^{2}$ | **Pătratică** |
| $n^{3}$ | **Cubică** |
| $2^{n}$ | **Exponențială** |

[Figura 2.3.2](#newplot) arată graficele funcțiilor des întâlnite din [Tabelul 2.3.1](#23-big-o-notation). Observă că, atunci când *n* este mic, relația dintre funcții nu este foarte clară. E greu de spus care este dominantă. Însă, pe măsură ce *n* crește, apare o relație clară și e ușor de văzut cum se compară între ele.

![Figura 1: Graficul funcțiilor Big O des întâlnite](pictures/algorithm-analysis/newplot.png "Figura 2.3.2. Figura 1: Graficul funcțiilor Big O des întâlnite")

Ca ultim exemplu, să presupunem că avem fragmentul de cod Python din [Listing 2.3.3](#23-big-o-notation). Deși programul nu face de fapt nimic, e instructiv să vedem cum putem lua cod real și să-i analizăm performanța.

```text title="Listing 2.3.3."
a = 5
b = 6
c = 10
for i in range(n):
    for j in range(n):
        x = i * i
        y = j * j
        z = i * j
for k in range(n):
    w = a * k + 45
    v = b * b
d = 33
```

Numărul de operații de atribuire este suma a patru termeni. Primul termen este constanta 3, care reprezintă cele trei instrucțiuni de atribuire de la începutul fragmentului. Al doilea termen este $3n^{2}$, pentru că sunt trei instrucțiuni executate de $n^{2}$ ori din cauza iterației imbricate. Al treilea termen este $2n$, două instrucțiuni repetate de *n* ori. În fine, al patrulea termen este constanta 1, care reprezintă instrucțiunea de atribuire de la final. Asta ne dă $T(n) = 3 + 3n^{2} + 2n + 1 = 3n^{2} + 2n + 4$. Uitându-ne la exponenți, vedem ușor că termenul $n^{2}$ va fi dominant și, prin urmare, acest fragment de cod este $O(n^{2})$. Observă că toți ceilalți termeni, precum și coeficientul termenului dominant, pot fi ignorați pe măsură ce *n* crește.

![Figura 2: Comparația lui T(n) cu funcțiile Big O des întâlnite](pictures/algorithm-analysis/newplot2.png "Figura 2.3.4. Figura 2: Comparația lui T(n) cu funcțiile Big O des întâlnite")

[Figura 2.3.4](#newplot2) arată câteva dintre funcțiile Big O des întâlnite, comparate cu funcția $T(n)$ discutată mai sus. Observă că la început $T(n)$ este mai mare decât funcția cubică. Însă, pe măsură ce n crește, funcția cubică o depășește repede pe $T(n)$. E ușor de văzut că $T(n)$ urmează apoi funcția pătratică, pe măsură ce $n$ continuă să crească.

### Verifică-te {#self-check}

Scrie două funcții Python care găsesc cel mai mic număr dintr-o listă. Prima funcție trebuie să compare fiecare număr cu toate celelalte numere din listă. $O(n^2)$. A doua funcție trebuie să fie liniară, $O(n)$.

[Video pe YouTube](https://www.youtube.com/watch?v=p0COF_m6H1c)

## 2.4 Un exemplu: detectarea anagramelor {#24-an-anagram-detection-example}

O problemă bună pentru a arăta algoritmi cu ordine de mărime diferite este problema clasică a detectării anagramelor în string-uri. Un string este o *anagramă* a altuia dacă al doilea este doar o rearanjare a primului. De exemplu, `heart` și `earth` sunt anagrame. Și string-urile `python` și `typhon` sunt anagrame. Ca să fie simplu, vom presupune că cele două string-uri au aceeași lungime și că sunt formate din simboluri din mulțimea celor 26 de litere mici ale alfabetului. Scopul nostru este să scriem o funcție booleană care primește două string-uri și returnează dacă sunt anagrame.

### 2.4.1 Soluția 1: detectarea anagramelor prin bifare {#241-solution-1-anagram-detection-checking-off}

Prima noastră soluție pentru problema anagramelor va verifica lungimile string-urilor și apoi va verifica dacă fiecare caracter din primul string apare într-adevăr în al doilea. Dacă putem bifa fiecare caracter, atunci cele două string-uri trebuie să fie anagrame. **Bifarea** unui caracter se va face înlocuindu-l cu valoarea specială `None` din Python. Totuși, pentru că string-urile din Python sunt imutabile, primul pas va fi să transformăm al doilea string într-o listă. Fiecare caracter din primul string poate fi căutat printre caracterele din listă și, dacă e găsit, bifat prin înlocuire. [Listing 2.4.1](#241-solution-1-anagram-detection-checking-off) arată această funcție.

```python title="Listing 2.4.1."
def anagram_solution_1(s1, s2):
    still_ok = True
    if len(s1) != len(s2):
        still_ok = False

    a_list = list(s2)
    pos_1 = 0

    while pos_1 < len(s1) and still_ok:
        pos_2 = 0
        found = False
        while pos_2 < len(a_list) and not found:
            if s1[pos_1] == a_list[pos_2]:
                found = True
            else:
                pos_2 = pos_2 + 1
        if found:
            a_list[pos_2] = None
        else:
            still_ok = False
        pos_1 = pos_1 + 1

    return still_ok


print(anagram_solution_1("apple", "pleap"))  # expected: True
print(anagram_solution_1("abcd", "dcba"))  # expected: True
print(anagram_solution_1("abcd", "dcda"))  # expected: False
```

Ca să analizăm acest algoritm, trebuie să observăm că fiecare dintre cele *n* caractere din `s1` va duce la o trecere prin până la *n* caractere din lista făcută din `s2`. Fiecare dintre cele *n* poziții din listă va fi vizitată o dată pentru a se potrivi cu un caracter din `s1`. Numărul de vizite devine atunci suma numerelor întregi de la 1 la *n*. Am spus mai devreme că aceasta se poate scrie ca

$$
\begin{aligned}
\sum_{i=1}^{n} i &= \frac {n(n+1)}{2} \\
&= \frac {1}{2}n^{2} + \frac {1}{2}n
\end{aligned}
$$

Pe măsură ce $n$ crește, termenul $n^{2}$ va domina termenul $n$, iar $\frac {1}{2}$ poate fi ignorat. Prin urmare, această soluție este $O(n^{2})$.

### 2.4.2 Detectarea anagramelor, soluția 2: sortează și compară {#242-anagram-detection-solution-2-sort-and-compare}

O altă soluție pentru problema anagramelor folosește faptul că, deși `s1` și `s2` sunt diferite, ele sunt anagrame doar dacă sunt formate exact din aceleași caractere. Așa că, dacă începem prin a sorta fiecare string alfabetic, de la a la z, vom obține același string dacă cele două string-uri inițiale sunt anagrame. [Listing 2.4.2](#242-anagram-detection-solution-2-sort-and-compare) arată această soluție. Din nou, în Python putem folosi metoda `sort` a listelor, transformând pur și simplu fiecare string într-o listă la început.

```python title="Listing 2.4.2."
def anagram_solution_2(s1, s2):
    a_list_1 = list(s1)
    a_list_2 = list(s2)

    a_list_1.sort()
    a_list_2.sort()

    pos = 0
    matches = True

    while pos < len(s1) and matches:
        if a_list_1[pos] == a_list_2[pos]:
            pos = pos + 1
        else:
            matches = False

    return matches


print(anagram_solution_2("apple", "pleap"))  # expected: True
print(anagram_solution_2("abcd", "dcba"))  # expected: True
print(anagram_solution_2("abcd", "dcda"))  # expected: False
```

La prima vedere ai putea fi tentat să crezi că acest algoritm este $O(n)$, pentru că există o singură iterație simplă care compară cele *n* caractere după sortare. Însă cele două apeluri ale metodei `sort` din Python au și ele un cost. Cum vom vedea în Capitolul 5, sortarea este de obicei fie $O(n^{2})$, fie $O(n\log n)$, așa că operațiile de sortare domină iterația. Până la urmă, acest algoritm va avea același ordin de mărime ca sortarea.

### 2.4.3 Detectarea anagramelor, soluția 3: forța brută {#243-anagram-detection-solution-3-brute-force}

O tehnică de **forță brută** pentru rezolvarea unei probleme încearcă de obicei să epuizeze toate posibilitățile. Pentru problema detectării anagramelor, putem genera pur și simplu o listă cu toate string-urile posibile formate din caracterele lui `s1` și apoi să vedem dacă `s2` apare printre ele. Această abordare are însă o problemă. Când generăm toate string-urile posibile din `s1`, avem *n* caractere posibile pe prima poziție, $n - 1$ caractere posibile pe a doua, $n - 2$ pe a treia și așa mai departe. Numărul total de string-uri candidate este $n \cdot (n - 1) \cdot (n - 2) \cdot ... \cdot 3 \cdot 2 \cdot 1$, adică $n!$. Deși unele string-uri se pot repeta, programul nu are cum să știe asta dinainte, așa că va genera totuși $n!$ string-uri diferite.

Se dovedește că $n!$ crește chiar mai repede decât $2^{n}$ pe măsură ce *n* crește. De fapt, dacă `s1` ar avea 20 de caractere, ar exista $20! = 2,432,902,008,176,640,000$ string-uri candidate posibile. Dacă am procesa o posibilitate pe secundă, tot ne-ar lua 77.146.816.596 de ani să parcurgem întreaga listă. Probabil că nu va fi o soluție bună.

### 2.4.4 Detectarea anagramelor, soluția 4: numără și compară {#244-anagram-detection-solution-4-count-and-compare}

Ultima noastră soluție pentru problema anagramelor folosește faptul că oricare două anagrame vor avea același număr de litere a, același număr de litere b, același număr de litere c și așa mai departe. Ca să decidem dacă două string-uri sunt anagrame, vom număra mai întâi de câte ori apare fiecare caracter. Pentru că există 26 de caractere posibile, putem folosi o listă de 26 de contoare, câte unul pentru fiecare caracter posibil. De fiecare dată când vedem un anumit caracter, vom crește contorul de pe acea poziție. La final, dacă cele două liste de contoare sunt identice, string-urile trebuie să fie anagrame. [Listing 2.4.3](#244-anagram-detection-solution-4-count-and-compare) arată această soluție.

```python title="Listing 2.4.3."
def anagram_solution_4(s1, s2):
    c1 = [0] * 26
    c2 = [0] * 26

    for i in range(len(s1)):
        pos = ord(s1[i]) - ord("a")
        c1[pos] = c1[pos] + 1

    for i in range(len(s2)):
        pos = ord(s2[i]) - ord("a")
        c2[pos] = c2[pos] + 1

    j = 0
    still_ok = True
    while j < 26 and still_ok:
        if c1[j] == c2[j]:
            j = j + 1
        else:
            still_ok = False

    return still_ok


print(anagram_solution_4("apple", "pleap"))  # expected: True
print(anagram_solution_4("abcd", "dcba"))  # expected: True
print(anagram_solution_4("abcd", "dcda"))  # expected: False
```

Din nou, soluția are mai multe iterații. Însă, spre deosebire de prima soluție, niciuna nu este imbricată. Primele două iterații, folosite pentru a număra caracterele, depind amândouă de *n*. A treia iterație, care compară cele două liste de contoare, are mereu 26 de pași, pentru că există 26 de caractere posibile în string-uri. Adunând totul, obținem $T(n)=2n+26$ pași. Adică $O(n)$. Am găsit un algoritm cu ordin de mărime liniar pentru rezolvarea acestei probleme.

Înainte să lăsăm acest exemplu, trebuie să spunem ceva despre cerințele de spațiu. Deși ultima soluție a putut rula în timp liniar, a reușit asta doar folosind memorie în plus pentru a ține cele două liste de contoare ale caracterelor. Cu alte cuvinte, acest algoritm a sacrificat spațiu ca să câștige timp.

Asta se întâmplă des. De multe ori va trebui să alegi între timp și spațiu. În acest caz, spațiul în plus nu este semnificativ. Însă, dacă alfabetul folosit ar avea milioane de caractere, ar fi mai multe motive de îngrijorare. Ca informatician, când ai de ales între algoritmi, va fi treaba ta să stabilești cea mai bună folosire a resurselor de calcul pentru o anumită problemă.

#### Verifică-te {#self-check-1}

**1.** Q-4: Pentru fragmentul de cod de mai jos, care este timpul lui de execuție Big O?

```python
test = 0
for i in range(n):
   for j in range(n):
      test = test + i * j
```

- A. O(n)
- B. O(n^2)
- C. O(log n)
- D. O(n^3)

> [!NOTE] Răspuns
> Răspunsul corect: B.
>
> - A. Într-un exemplu ca acesta trebuie să numeri buclele imbricate, mai ales buclele care depind de aceeași variabilă, în acest caz n.
> - B. O buclă imbricată o singură dată, ca aceasta, este O(n^2)
> - C. log n apare de obicei când problema este micșorată la fiecare iterație
> - D. Într-un exemplu ca acesta trebuie să numeri buclele imbricate, mai ales buclele care depind de aceeași variabilă, în acest caz n.

**2.** Q-5: Pentru fragmentul de cod de mai jos, care este timpul lui de execuție Big O?

```python
test = 0
for i in range(n):
   test = test + 1

for j in range(n):
   test = test - 1
```

- A. O(n)
- B. O(n^2)
- C. O(log n)
- D. O(n^3)

> [!NOTE] Răspuns
> Răspunsul corect: A.
>
> - A. Chiar dacă sunt două bucle, ele nu sunt imbricate. Te-ai putea gândi la asta ca la O(2n), dar putem ignora constanta 2.
> - B. Atenție, când numeri buclele trebuie să te asiguri că sunt imbricate.
> - C. log n apare de obicei când problema este micșorată la fiecare iterație
> - D. Atenție, când numeri buclele trebuie să te asiguri că sunt imbricate.

**3.** Q-6: Pentru fragmentul de cod de mai jos, care este timpul lui de execuție Big O?

```python
i = n
while i > 0:
   k = 2 + 2
   i = i // 2
```

- A. O(n)
- B. O(n^2)
- C. O(log n)
- D. O(n^3)

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Uită-te atent la variabila buclei, i. Observă că valoarea lui i se înjumătățește la fiecare trecere prin buclă. Acesta e un indiciu puternic că performanța este mai bună decât O(n)
> - B. Verifică din nou: este aceasta o buclă imbricată?
> - C. Valoarea lui i se înjumătățește la fiecare trecere prin buclă, așa că va fi nevoie doar de log n iterații.
> - D. Verifică din nou: este aceasta o buclă imbricată?

## 2.5 Performanța structurilor de date din Python {#25-performance-of-python-data-structures}

Acum că ai o idee generală despre notația Big O și despre diferențele dintre diversele funcții, scopul nostru în această secțiune este să-ți spunem care este performanța Big O a operațiilor pe listele și dicționarele din Python. Îți vom arăta apoi câteva experimente de cronometrare care ilustrează costurile și beneficiile anumitor operații pe fiecare structură de date. E important să înțelegi eficiența acestor structuri de date din Python, pentru că ele sunt piesele de bază pe care le vom folosi când vom implementa alte structuri de date în restul cărții. În această secțiune nu vom explica de ce performanța este cea care este. În capitolele următoare vei vedea câteva implementări posibile atât pentru liste, cât și pentru dicționare, și cum depinde performanța de implementare.

## 2.6 Liste {#26-lists}

Creatorii limbajului Python au avut multe de ales când au implementat structura de date listă. Fiecare dintre aceste alegeri putea influența cât de repede se execută operațiile pe liste. Ca să facă alegerile potrivite, s-au uitat la felul în care oamenii folosesc cel mai des structura de date listă și și-au optimizat implementarea listei astfel încât operațiile cele mai obișnuite să fie foarte rapide. Bineînțeles, au încercat să facă rapide și operațiile mai puțin obișnuite, dar, când trebuia făcut un compromis, performanța unei operații mai rare era adesea sacrificată în favoarea operației mai des folosite.

Două operații obișnuite sunt accesarea prin index și atribuirea la o poziție dată prin index. Amândouă durează la fel de mult, oricât de mare ar deveni lista. Când o operație ca aceasta nu depinde de dimensiunea listei, ea este $O(1)$.

O altă sarcină de programare foarte des întâlnită este să mărești o listă. Există două moduri de a crea o listă mai lungă. Poți folosi metoda `append` sau operatorul de concatenare. Metoda `append` este $O(1)$. Însă operatorul de concatenare este $O(k)$, unde $k$ este dimensiunea listei care se concatenează. E important să știi asta, pentru că te poate ajuta să-ți faci programele mai eficiente alegând unealta potrivită pentru treaba respectivă.

Să ne uităm la patru moduri diferite în care putem genera o listă de `n` numere, începând cu 0. Mai întâi vom încerca o buclă `for` și vom crea lista prin concatenare, apoi vom folosi `append` în loc de concatenare. Apoi vom încerca să creăm lista folosind list comprehension și, în final, poate cel mai evident mod, folosind funcția range, pusă într-un apel al constructorului listei. [Listing 2.6.1](#26-lists) arată codul care face lista în patru moduri diferite.

```text title="Listing 2.6.1."
def test1():
    l = []
    for i in range(1000):
        l = l + [i]


def test2():
    l = []
    for i in range(1000):
        l.append(i)


def test3():
    l = [i for i in range(1000)]


def test4():
    l = list(range(1000))
```

Ca să măsurăm cât durează execuția fiecăreia dintre funcții, vom folosi modulul `timeit` din Python. Modulul `timeit` le permite programatorilor Python să facă măsurători de timp comparabile pe platforme diferite, rulând funcțiile într-un mediu constant și folosind mecanisme de cronometrare cât mai asemănătoare între sistemele de operare.

Ca să folosești `timeit`, creezi un obiect `Timer` ai cărui parametri sunt două instrucțiuni Python. Primul parametru este instrucțiunea Python pe care vrei să o cronometrezi; al doilea parametru este o instrucțiune care va rula o singură dată ca să pregătească testul. Modulul `timeit` va măsura apoi cât durează să execute instrucțiunea de un anumit număr de ori. Implicit, `timeit` va încerca să ruleze instrucțiunea de un milion de ori. Când termină, returnează timpul ca valoare cu virgulă mobilă, reprezentând numărul total de secunde. Însă, pentru că execută instrucțiunea de un milion de ori, poți citi rezultatul ca numărul de microsecunde necesare pentru o singură execuție a testului. Îi poți da lui `timeit` și un parametru cu nume, numit `number`, prin care poți spune de câte ori se execută instrucțiunea testată. Sesiunea următoare arată cât durează să rulăm fiecare dintre funcțiile de test de o mie de ori.

```text
from timeit import Timer


t1 = Timer("test1()", "from __main__ import test1")
print(f"concatenation: {t1.timeit(number=1000):15.2f} milliseconds")
t2 = Timer("test2()", "from __main__ import test2")
print(f"appending: {t2.timeit(number=1000):19.2f} milliseconds")
t3 = Timer("test3()", "from __main__ import test3")
print(f"list comprehension: {t3.timeit(number=1000):10.2f} milliseconds")
t4 = Timer("test4()", "from __main__ import test4")
print(f"list range: {t4.timeit(number=1000):18.2f} milliseconds")

concatenation:           6.54 milliseconds
appending:               0.31 milliseconds
list comprehension:      0.15 milliseconds
list range:              0.07 milliseconds
```

În experimentul de mai sus, instrucțiunea pe care o cronometrăm este apelul funcției `test1()`, `test2()` și așa mai departe. Instrucțiunea de pregătire ți se poate părea foarte ciudată, așa că hai să o privim mai în detaliu. Probabil cunoști foarte bine instrucțiunea `from...import`, dar de obicei ea e folosită la începutul unui fișier cu un program Python. În acest caz, instrucțiunea `from __main__ import test1` importă funcția `test1` din spațiul de nume `__main__` în spațiul de nume pe care `timeit` îl pregătește pentru experimentul de cronometrare. Modulul `timeit` face asta pentru că vrea să ruleze testele de cronometrare într-un mediu curat, fără variabile rătăcite pe care le-ai fi creat și care ar putea afecta într-un mod neprevăzut performanța funcției tale.

Din experimentul de mai sus e clar că operația `append`, cu 0,31 milisecunde, este mult mai rapidă decât concatenarea, cu 6,54 milisecunde. Arătăm și timpii pentru alte două metode de a crea o listă: constructorul listei cu un apel al lui `range` și un list comprehension. E interesant de observat că list comprehension este de două ori mai rapid decât o buclă `for` cu o operație `append`.

O ultimă observație despre acest mic experiment: toți timpii pe care îi vezi mai sus includ și un mic cost în plus pentru apelul propriu-zis al funcției de test, dar putem presupune că acest cost al apelului este identic în toate cele patru cazuri, așa că tot obținem o comparație relevantă a operațiilor. Așadar n-ar fi corect să spunem că operația de concatenare durează 6,54 milisecunde, ci mai degrabă că funcția de test pentru concatenare durează 6,54 milisecunde. Ca exercițiu, ai putea măsura cât durează apelul unei funcții goale și să scazi acest timp din numerele de mai sus.

Acum că am văzut cum se poate măsura concret performanța, te poți uita la [Tabelul 2.6.2](#26-lists) ca să vezi eficiența Big O a tuturor operațiilor de bază pe liste. După ce te gândești atent la [Tabelul 2.6.2](#26-lists), poate te întrebi de ce există doi timpi diferiți pentru `pop`. Când `pop` este apelat pentru capătul listei, durează $O(1)$, dar când `pop` este apelat pentru primul element din listă (sau oriunde la mijloc), este $O(n)$. Motivul ține de felul în care Python alege să implementeze listele. Când un element este scos de la începutul listei, toate celelalte elemente din listă sunt mutate cu o poziție mai aproape de început. Asta ți se poate părea o prostie acum, dar, dacă te uiți la [Tabelul 2.6.2](#26-lists), vei vedea că această implementare permite și ca operația de indexare să fie $O(1)$. Este un compromis pe care creatorii lui Python l-au considerat bun.

**Tabelul 2.6.2.** Tabelul 2: Eficiența Big O a operațiilor pe listele din Python

| Operația | Eficiența Big O |
| --- | --- |
| `index []` | O(1) |
| `index assignment` | O(1) |
| `append` | O(1) |
| `pop()` | O(1) |
| `pop(i)` | O(n) |
| `insert(i, item)` | O(n) |
| `del operator` | O(n) |
| `iteration` | O(n) |
| `contains (in)` | O(n) |
| `get slice [x:y]` | O(k) |
| `del slice` | O(n) |
| `set slice` | O(n+k) |
| `reverse` | O(n) |
| `concatenate` | O(k) |
| `sort` | O(n log n) |
| `multiply` | O(nk) |

Ca să arătăm această diferență de performanță, hai să facem încă un experiment folosind modulul `timeit`. Scopul nostru este să putem verifica performanța operației `pop` pe o listă de dimensiune cunoscută, o dată când programul scoate elemente de la capătul listei și încă o dată când le scoate de la începutul listei. Vom vrea să măsurăm acest timp și pentru liste de dimensiuni diferite. Ne așteptăm să vedem că timpul necesar pentru a scoate un element de la capătul listei rămâne constant chiar și când lista crește, în timp ce timpul pentru a scoate un element de la începutul listei continuă să crească odată cu lista.

[Listing 2.6.3](#26-lists) arată o primă încercare de a măsura diferența dintre cele două feluri de a folosi `pop`. Cum se vede din acest prim exemplu, scoaterea de la capăt durează 0,00014 milisecunde, în timp ce scoaterea de la început durează 2,09779 milisecunde. Pentru o listă de două milioane de elemente, asta înseamnă de 15.000 de ori mai mult.

Sunt câteva lucruri de observat la [Listing 2.6.3](#26-lists). Primul este instrucțiunea `from __main__ import x`. Deși nu am definit o funcție, vrem să putem folosi obiectul listă x în testul nostru. Această abordare ne permite să cronometrăm doar instrucțiunea `pop` și să obținem cea mai precisă măsurare a timpului pentru acea singură operație. Pentru că cronometrul repetă de o mie de ori, e important de spus și că lista scade cu un element la fiecare trecere prin buclă. Dar, pentru că lista inițială are două milioane de elemente, reducem dimensiunea totală doar cu $0.05\%$.

```text title="Listing 2.6.3."
pop_zero = Timer("x.pop(0)", "from __main__ import x")
pop_end = Timer("x.pop()", "from __main__ import x")

x = list(range(2000000))
print(f"pop(0): {pop_zero.timeit(number=1000):10.5f} milliseconds")

x = list(range(2000000))
print(f"pop(): {pop_end.timeit(number=1000):11.5f} milliseconds")

pop(0):    2.09779 milliseconds
pop():     0.00014 milliseconds
```

Deși primul nostru test arată că `pop(0)` este într-adevăr mai lent decât `pop()`, nu confirmă afirmația că `pop(0)` este $O(n)$, iar `pop()` este $O(1)$. Ca să confirmăm afirmația, trebuie să ne uităm la performanța ambelor apeluri pe o serie de dimensiuni ale listei. [Listing 2.6.4](#26-lists) implementează acest test.

```text title="Listing 2.6.4."
pop_zero = Timer("x.pop(0)", "from __main__ import x")
pop_end = Timer("x.pop()", "from __main__ import x")
print(f"{'n':10s}{'pop(0)':>15s}{'pop()':>15s}")
for i in range(1_000_000, 100_000_001, 1_000_000):
    x = list(range(i))
    pop_zero_t = pop_zero.timeit(number=1000)
    x = list(range(i))
    pop_end_t = pop_end.timeit(number=1000)
    print(f"{i:<10d}{pop_zero_t:>15.5f}{pop_end_t:>15.5f}")
```

[Figura 2.6.5](#poptime) arată rezultatele experimentului nostru. Vezi că, pe măsură ce lista devine tot mai lungă, crește și timpul necesar pentru `pop(0)`, în timp ce timpul pentru `pop` rămâne aproape constant. Exact asta ne-am aștepta să vedem pentru un algoritm $O(n)$ și unul $O(1)$.

![Figura 3: Comparația performanței lui pop și pop(0)](pictures/algorithm-analysis/poptime.png "Figura 2.6.5. Figura 3: Comparația performanței lui pop și pop(0)")

Printre sursele de eroare din micul nostru experiment se numără faptul că, în timp ce măsurăm, pe calculator rulează și alte procese, care ne pot încetini codul, așa că, deși încercăm să reducem cât mai mult alte activități ale calculatorului, timpul va varia inevitabil puțin. De aceea bucla rulează testul de o mie de ori: ca să strângă statistic suficiente informații încât măsurătoarea să fie de încredere.

## 2.7 Dicționare {#27-dictionaries}

A doua mare structură de date din Python este dicționarul. Cum probabil îți amintești, dicționarele diferă de liste prin faptul că poți accesa elementele unui dicționar după o cheie, nu după o poziție. Mai târziu în această carte vei vedea că există multe moduri de a implementa un dicționar. Cel mai important lucru de observat acum este că operațiile `get item` și `set item` pe un dicționar sunt $O(1)$. O altă operație importantă pe dicționare este operația `contains`. Și verificarea dacă o cheie se află sau nu în dicționar este $O(1)$. Eficiența tuturor operațiilor pe dicționare este rezumată în [Tabelul 2.7.1](#27-dictionaries). O observație importantă despre performanța dicționarelor este că eficiențele din tabel sunt pentru performanța medie. În câteva cazuri rare, operațiile `contains`, `get item` și `set item` pot degenera într-o performanță $O(n)$, dar vom intra în detalii în Capitolul 8, când vom vorbi despre diferitele moduri în care poate fi implementat un dicționar.

**Tabelul 2.7.1.** Tabelul 3: Eficiența Big O a operațiilor pe dicționarele din Python

| Operația | Eficiența Big O |
| --- | --- |
| `copy` | O(n) |
| `get item` | O(1) |
| `set item` | O(1) |
| `delete item` | O(1) |
| `contains (in)` | O(1) |
| `iteration` | O(n) |

În ultimul nostru experiment de performanță vom compara performanța operației contains pe liste și pe dicționare. Pe parcurs vom confirma că operatorul contains pentru liste este $O(n)$, iar operatorul contains pentru dicționare este $O(1)$. Experimentul cu care le vom compara este simplu: vom face o listă cu o serie de numere, apoi vom alege numere la întâmplare și vom verifica dacă numerele sunt în listă. Dacă tabelele noastre de performanță sunt corecte, cu cât lista e mai mare, cu atât ar trebui să dureze mai mult să stabilim dacă un anumit număr se află în listă.

Vom repeta același experiment pentru un dicționar care are numere drept chei. În acest experiment ar trebui să vedem că stabilirea faptului că un număr se află sau nu în dicționar nu doar că e mult mai rapidă, dar și că timpul de verificare rămâne constant chiar și când dicționarul crește.

[Listing 2.7.2](#27-dictionaries) implementează această comparație. Observă că facem exact aceeași operație, `number in container`. Diferența este că la linia 8 `x` este o listă, iar la linia 10 `x` este un dicționar.

```python title="Listing 2.7.2."
import timeit
import random

print(f"{'n':10s}{'list':>10s}{'dict':>10s}")
for i in range(10_000, 1_000_001, 20_000):
    t = timeit.Timer(f"random.randrange({i}) in x",
    "from __main__ import random, x")
    x = list(range(i))
    lst_time = t.timeit(number=1000)
    x = {j: None for j in range(i)}
    dict_time = t.timeit(number=1000)
    print(f"{i:<10,}{lst_time:>10.3f}{dict_time:>10.3f}")
```

[Figura 2.7.3](#listvdict) rezumă rezultatele rulării codului din [Listing 2.7.2](#27-dictionaries). Vezi că dicționarul este mereu mai rapid. Pentru cea mai mică listă, de 10.000 de elemente, un dicționar este de 89,4 ori mai rapid decât o listă. Pentru cea mai mare listă, de 990.000 de elemente, dicționarul este de 11.603 ori mai rapid! Mai vezi și că timpul necesar operatorului `contains` pe listă crește liniar cu dimensiunea listei. Asta confirmă afirmația că operatorul `contains` pe o listă este $O(n)$. Se vede și că timpul operatorului `contains` pe un dicționar este constant chiar și când dicționarul crește. De fapt, pentru un dicționar de dimensiune 10.000, operația `contains` a durat 0,004 milisecunde, iar pentru un dicționar de dimensiune 990.000 a durat tot 0,004 milisecunde.

![Figura 4: Comparația operatorului in pentru listele și dicționarele din Python](pictures/algorithm-analysis/listvdict.png "Figura 2.7.3. Figura 4: Comparația operatorului in pentru listele și dicționarele din Python")

Pentru că Python este un limbaj care evoluează, în culise au loc mereu schimbări. Cele mai noi informații despre performanța structurilor de date din Python se găsesc pe site-ul Python. La momentul scrierii, wiki-ul Python are o pagină bună despre **complexitatea în timp**, care se găsește la [Time Complexity Wiki](http://wiki.python.org/moin/TimeComplexity).

### Verifică-te {#self-check-2}

**1.** Q-1: Care dintre operațiile pe liste de mai jos nu este O(1)?

- A. a\_list.pop(0)
- B. a\_list.pop()
- C. a\_list.append()
- D. a\_list\[10\]
- E. toate cele de mai sus sunt O(1)

> [!NOTE] Răspuns
> Răspunsul corect: A.
>
> - A. Când scoți primul element dintr-o listă, toate celelalte elemente ale listei trebuie mutate în față.
> - B. Scoaterea unui element de la capătul listei este o operație constantă.
> - C. Adăugarea la capătul listei este o operație constantă
> - D. Accesarea unei liste prin index este o operație constantă
> - E. Există o operație care cere mutarea tuturor celorlalte elemente ale listei.

**2.** Q-2: Care dintre operațiile pe dicționare de mai jos este O(1)?

- A. "x" in a\_dict
- B. del a\_dict\["x"\]
- C. a\_dict\["x"\] == 10
- D. a\_dict\["x"\] = a\_dict\["x"\] + 1
- E. toate cele de mai sus sunt O(1)

> [!NOTE] Răspuns
> Răspunsul corect: E.
>
> - A. in este o operație constantă pentru un dicționar, pentru că nu trebuie să iterezi, dar există un răspuns mai bun.
> - B. ștergerea unui element dintr-un dicționar este o operație constantă, dar există un răspuns mai bun.
> - C. Atribuirea la o cheie a dicționarului este constantă, dar există un răspuns mai bun.
> - D. Reatribuirea la o cheie a dicționarului este constantă, dar există un răspuns mai bun.
> - E. Singurele operații pe dicționare care nu sunt O(1) sunt cele care cer iterare.

[Video pe YouTube](https://www.youtube.com/watch?v=zKq8iVEX6gU)

## 2.8 Rezumat {#28-summary}

- Analiza algoritmilor este un mod de a măsura un algoritm care nu depinde de implementare.
- Notația Big O permite clasificarea algoritmilor după procesul lor dominant în raport cu dimensiunea problemei.

## 2.9 Termeni cheie {#29-key-terms}

**Tabelul 2.9.1.**

|  |  |  |
| --- | --- | --- |
| cazul mediu | constant | logaritmic |
| analiză de tip benchmark | cubic | ordin de mărime |
| notația Big O | exponențial | pătratic |
| forță brută | liniar | complexitatea în timp |
| bifare | liniar-logaritmic | cazul cel mai rău |
