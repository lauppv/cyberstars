# 5 Căutare și sortare {#5-searching-and-sorting}

## 5.1 Obiective {#51-objectives}

- Să poți explica și implementa căutarea secvențială și căutarea binară.
- Să poți explica și implementa Selection Sort, Bubble Sort, Merge Sort, Quicksort, Insertion Sort și Shell Sort.
- Să înțelegi ideea de hashing ca tehnică de căutare.
- Să înțelegi tipul abstract de date Map.
- Să implementezi tipul abstract de date Map folosind hashing.

## 5.2 Căutare {#52-searching}

Ne vom îndrepta acum atenția spre câteva dintre cele mai obișnuite probleme care apar în informatică, cele de căutare și de sortare. În această secțiune vom studia căutarea. Ne vom întoarce la sortare mai târziu în capitol. Căutarea este procesul algoritmic prin care găsim un anumit element într-o colecție de elemente. De obicei, o căutare returnează fie `True`, fie `False` când este întrebată dacă un element este prezent. Uneori, o căutare poate fi modificată ca să returneze locul unde a fost găsit elementul. Pentru scopurile noastre de aici, ne vom ocupa doar de întrebarea apartenenței.

În Python există un mod foarte simplu de a întreba dacă un element se află într-o listă de elemente. Folosim operatorul `in`.

```text
>>> 15 in [3, 5, 2, 4, 1]
False
>>> 3 in [3, 5, 2, 4, 1]
True
>>>
```

Deși este ușor de scris, în spate trebuie să ruleze un proces care să răspundă la întrebare. Se pare că există multe moduri diferite de a căuta elementul. Ce ne interesează aici este cum funcționează acești algoritmi și cum se compară unii cu alții.

## 5.3 Căutarea secvențială {#53-the-sequential-search}

Când elementele de date sunt păstrate într-o colecție, cum ar fi o listă, spunem că au o relație liniară sau secvențială. Fiecare element de date este păstrat într-o poziție relativă la celelalte. În listele din Python, aceste poziții relative sunt valorile indicilor elementelor. Pentru că aceste valori ale indicilor sunt ordonate, le putem vizita pe rând. Acest proces dă naștere primei noastre tehnici de căutare, **căutarea secvențială**.

[Figura 5.3.1](#seqsearch) arată că, dacă pornim de la primul element din listă și trecem de la un element la altul, urmăm ordinea secvențială de bază până când fie găsim ce căutăm, fie rămânem fără elemente, ceea ce ar însemna că elementul căutat nu era prezent.

![Figura 1: Căutarea secvențială într-o listă de numere întregi](pictures/searching-and-sorting/seqsearch.png "Figura 5.3.1. Figura 1: Căutarea secvențială într-o listă de numere întregi")

Implementarea în Python a acestui algoritm este arătată în [Listing 5.3.2](#53-the-sequential-search). Funcția are nevoie de două lucruri (lista și elementul pe care îl căutăm) și returnează o valoare booleană care spune dacă elementul este prezent.

```python title="Listing 5.3.2."
def sequential_search(a_list, item):
    pos = 0

    while pos < len(a_list):
        if a_list[pos] == item:
            return True
        pos = pos + 1

    return False


test_list = [1, 2, 32, 8, 17, 19, 42, 13, 0]
print(sequential_search(test_list, 3))
print(sequential_search(test_list, 13))
```

### 5.3.1 Analiza căutării secvențiale {#531-analysis-of-sequential-search}

Ca să analizăm algoritmii de căutare, trebuie să alegem o unitate de bază de calcul. Amintește-ți că aceasta este de obicei pasul comun care trebuie repetat ca să rezolvăm problema. La căutare are sens să numărăm comparațiile făcute. Fiecare comparație poate să descopere sau nu elementul pe care îl căutăm. În plus, mai facem aici o presupunere. Lista de elemente nu este ordonată în niciun fel. Elementele au fost puse în listă la întâmplare. Cu alte cuvinte, probabilitatea ca elementul căutat să fie într-o anumită poziție este exact aceeași pentru fiecare poziție din listă.

Dacă elementul nu este în listă, singurul mod de a afla asta este să-l comparăm cu fiecare element prezent. Dacă sunt $n$ elemente, căutarea secvențială are nevoie de $n$ comparații ca să descopere că elementul nu este acolo. În cazul în care elementul este în listă, analiza nu mai e atât de simplă. Există de fapt trei scenarii diferite care pot apărea. În cazul cel mai bun, vom găsi elementul chiar în primul loc în care ne uităm, la începutul listei. Vom avea nevoie de o singură comparație. În cazul cel mai rău, nu vom descoperi elementul decât la ultima comparație, a *n*-a comparație.

Dar cazul mediu? În medie, vom găsi elementul cam la jumătatea listei; adică vom face comparații cu $\frac{n}{2}$ elemente. Amintește-ți însă că, pe măsură ce $n$ crește, coeficienții, oricare ar fi ei, devin neînsemnați în aproximarea noastră, deci complexitatea căutării secvențiale este $O(n)$. [Tabelul 5.3.3](#531-analysis-of-sequential-search) rezumă aceste rezultate.

**Tabelul 5.3.3.** Tabelul 1: Comparațiile folosite într-o căutare secvențială într-o listă neordonată

| **Caz** | **Cazul cel mai bun** | **Cazul cel mai rău** | **Cazul mediu** |
| --- | --- | --- | --- |
| elementul este prezent | $1$ | $n$ | $\frac{n}{2}$ |
| elementul nu este prezent | $n$ | $n$ | $n$ |

Am presupus mai devreme că elementele din colecția noastră au fost puse la întâmplare, astfel încât nu există o ordine relativă între ele. Ce s-ar întâmpla cu căutarea secvențială dacă elementele ar fi ordonate într-un fel? Am putea câștiga ceva eficiență în tehnica noastră de căutare?

Presupune că lista de elemente a fost construită astfel încât elementele să fie în ordine crescătoare, de la mic la mare. Dacă elementul căutat este prezent în listă, șansa ca el să fie în oricare dintre cele $n$ poziții este aceeași ca înainte. Vom avea în continuare același număr de comparații ca să găsim elementul. Totuși, dacă elementul nu este prezent, avem un mic avantaj. [Figura 5.3.4](#seqsearch2) arată acest proces în timp ce algoritmul caută elementul 50. Observă că elementele sunt comparate în continuare pe rând până la 54. În acest punct însă știm ceva în plus. Nu doar că 54 nu este elementul căutat, dar nici niciun alt element de după 54 nu poate fi, pentru că lista este sortată. În acest caz, algoritmul nu trebuie să se uite în continuare prin toate elementele ca să raporteze că elementul nu a fost găsit. Se poate opri imediat. [Listing 5.3.5](#531-analysis-of-sequential-search) arată această variantă a funcției de căutare secvențială.

![Figura 2: Căutarea secvențială într-o listă ordonată de numere întregi](pictures/searching-and-sorting/seqsearch2.png "Figura 5.3.4. Figura 2: Căutarea secvențială într-o listă ordonată de numere întregi")

```python title="Listing 5.3.5."
def ordered_sequential_search(a_list, item):
    pos = 0

    while pos < len(a_list):
        if a_list[pos] == item:
            return True
        if a_list[pos] > item:
            return False
        pos = pos + 1

    return False


test_list = [0, 1, 2, 8, 13, 17, 19, 32, 42]
print(ordered_sequential_search(test_list, 3))
print(ordered_sequential_search(test_list, 13))
```

[Tabelul 5.3.6](#531-analysis-of-sequential-search) rezumă aceste rezultate. Observă că, în cazul cel mai bun, am putea descoperi că elementul nu este în listă uitându-ne la un singur element. În medie, vom ști după ce ne uităm la doar $\frac {n}{2}$ elemente. Totuși, această tehnică este tot $O(n)$. Pe scurt, ordonarea listei îmbunătățește căutarea secvențială doar în cazul în care nu găsim elementul.

**Tabelul 5.3.6.** Tabelul 2: Comparațiile folosite în căutarea secvențială într-o listă ordonată

|  |  |  |  |
| --- | --- | --- | --- |
| elementul este prezent | $1$ | $n$ | $\frac{n}{2}$ |
| elementul nu este prezent | $1$ | $n$ | $\frac{n}{2}$ |

#### Verifică-te {#self-check}

**1.** Q-3: Presupune că faci o căutare secvențială în lista \[15, 18, 2, 19, 18, 0, 8, 14, 19, 14\]. Câte comparații ar trebui să faci ca să găsești cheia 18?

- A. 5
- B. 10
- C. 4
- D. 2

> [!NOTE] Răspuns
> Răspunsul corect: D.
>
> - A. Cu cinci comparații ai ajunge la al doilea 18 din listă.
> - B. Nu trebuie să cauți în toată lista, ci doar până găsești cheia pe care o cauți.
> - C. Nu, amintește-ți că într-o căutare secvențială pornești de la început și verifici fiecare cheie până găsești ce cauți sau până termini lista.
> - D. În acest caz au fost necesare doar 2 comparații ca să găsești cheia.

**2.** Q-4: Presupune că faci o căutare secvențială în lista ordonată \[3, 5, 6, 8, 11, 12, 14, 15, 17, 18\]. Câte comparații ar trebui să faci ca să găsești cheia 13?

- A. 10
- B. 5
- C. 7
- D. 6

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Nu trebuie să cauți în toată lista; pentru că este ordonată, poți să te oprești când ai comparat cu o valoare mai mare decât cheia.
> - B. Pentru că 11 este mai mic decât valoarea cheii, 13, trebuie să cauți în continuare.
> - C. Pentru că 14 este mai mare decât valoarea cheii, 13, te poți opri.
> - D. Pentru că 12 este mai mic decât valoarea cheii, 13, trebuie să mergi mai departe.

## 5.4 Căutarea binară {#54-the-binary-search}

Putem profita și mai mult de lista ordonată dacă suntem isteți cu comparațiile. În căutarea secvențială, când comparăm cu primul element, mai rămân cel mult $n-1$ elemente prin care să ne uităm, dacă primul element nu este cel căutat. În loc să caute în listă pe rând, o **căutare binară** va începe prin a examina elementul din mijloc. Dacă acel element este cel căutat, am terminat. Dacă nu este elementul corect, putem folosi faptul că lista este ordonată ca să eliminăm jumătate din elementele rămase. Dacă elementul căutat este mai mare decât elementul din mijloc, știm că întreaga primă jumătate (cea din stânga) a listei, împreună cu elementul din mijloc, poate fi scoasă din discuție. Elementul, dacă este în listă, trebuie să fie în a doua jumătate (cea din dreapta).

Putem apoi repeta procesul cu jumătatea din stânga. Pornește de la elementul din mijloc și compară-l cu ce căutăm. Din nou, fie îl găsim, fie împărțim lista în două, eliminând astfel încă o parte mare din spațiul în care am putea căuta. [Figura 5.4.1](#binsearch) arată cum poate acest algoritm să găsească rapid valoarea 54. Funcția completă este arătată în [Listing 5.4.2](#54-the-binary-search).

![Figura 3: Căutarea binară într-o listă ordonată de numere întregi](pictures/searching-and-sorting/binsearch.png "Figura 5.4.1. Figura 3: Căutarea binară într-o listă ordonată de numere întregi")

```python title="Listing 5.4.2."
def binary_search(a_list, item):
    first = 0
    last = len(a_list) - 1

    while first <= last:
        midpoint = (first + last) // 2
        if a_list[midpoint] == item:
            return True
        elif item < a_list[midpoint]:
            last = midpoint - 1
        else:
            first = midpoint + 1

    return False


test_list = [0, 1, 2, 8, 13, 17, 19, 32, 42]

print(binary_search(test_list, 3))
print(binary_search(test_list, 13))
```

Înainte să trecem la analiză, trebuie să observăm că acest algoritm este un exemplu foarte bun de strategie divide et impera. *Divide et impera* înseamnă că împărțim problema în bucăți mai mici, rezolvăm bucățile mai mici într-un fel și apoi reasamblăm întreaga problemă ca să obținem rezultatul. Când facem o căutare binară într-o listă, verificăm mai întâi elementul din mijloc. Dacă elementul căutat este mai mic decât elementul din mijloc, putem pur și simplu să facem o căutare binară în jumătatea din stânga a listei originale. La fel, dacă elementul este mai mare, putem face o căutare binară în jumătatea din dreapta. Oricum ar fi, acesta este un apel recursiv al funcției de căutare binară, căreia îi dăm o listă mai mică. [Listing 5.4.3](#54-the-binary-search) arată această versiune recursivă.

```python title="Listing 5.4.3."
def binary_search_rec(a_list, item):
    if len(a_list) == 0:
        return False
    midpoint = len(a_list) // 2
    if a_list[midpoint] == item:
        return True
    elif item < a_list[midpoint]:
        return binary_search_rec(a_list[:midpoint], item)
    else:
        return binary_search_rec(a_list[midpoint + 1 :], item)


test_list = [0, 1, 2, 8, 13, 17, 19, 32, 42]

print(binary_search_rec(test_list, 3))
print(binary_search_rec(test_list, 13))
```

### 5.4.1 Analiza căutării binare {#541-analysis-of-binary-search}

Ca să analizăm algoritmul de căutare binară, trebuie să ne amintim că fiecare comparație scoate din discuție cam jumătate din elementele rămase. Care este numărul maxim de comparații de care va avea nevoie acest algoritm ca să verifice toată lista? Dacă pornim cu $n$ elemente, după prima comparație vor rămâne cam $\frac{n}{2}$ elemente. După a doua comparație vor fi cam $\frac{n}{4}$. Apoi $\frac{n}{8}$, $\frac{n}{16}$ și așa mai departe. De câte ori putem împărți lista? [Tabelul 5.4.4](#541-analysis-of-binary-search) ne ajută să vedem răspunsul.

**Tabelul 5.4.4.** Tabelul 3: Analiza sub formă de tabel pentru o căutare binară

| **Comparații** | **Numărul aproximativ de elemente rămase** |
| --- | --- |
| 1 | $\frac {n}{2}$ |
| 2 | $\frac {n}{4}$ |
| 3 | $\frac {n}{8}$ |
| … |  |
| $i$ | $\frac {n}{2^i}$ |

Când împărțim lista de destule ori, ajungem la o listă care are un singur element. Fie acela este elementul căutat, fie nu este. Oricum ar fi, am terminat. Numărul de comparații necesare ca să ajungem în acest punct este $i$, unde $\frac {n}{2^i} =1$. Rezolvând pentru $i$, obținem $i=\log{n}$. Numărul maxim de comparații este logaritmic în raport cu numărul de elemente din listă. Prin urmare, căutarea binară este $O(\log{n})$.

Mai trebuie discutată o problemă de analiză. În soluția recursivă arătată mai sus, apelul recursiv

`binary_search_rec(a_list[:midpoint], item)`

folosește operatorul de slice ca să creeze jumătatea din stânga a listei, care este apoi dată următorului apel (la fel și pentru jumătatea din dreapta). Analiza pe care am făcut-o mai sus a presupus că un slice durează un timp constant. Știm însă că în Python este de fapt $O(k)$. Asta înseamnă că o căutare binară care folosește slice-uri nu va rula în timp strict logaritmic. Din fericire, asta se poate rezolva dând funcției lista împreună cu indicii de început și de sfârșit. Indicii pot fi calculați așa cum am făcut în [Listing 5.4.2](#54-the-binary-search). Lăsăm această implementare ca exercițiu.

Chiar dacă o căutare binară este în general mai bună decât o căutare secvențială, e important de observat că, pentru valori mici ale lui $n$, costul suplimentar al sortării probabil nu merită. De fapt, ar trebui să ne gândim mereu dacă merită să ne asumăm munca în plus a sortării ca să câștigăm la căutare. Dacă putem sorta o dată și apoi căuta de multe ori, costul sortării nu mai contează atât de mult. Totuși, pentru liste mari, chiar și o singură sortare poate fi atât de costisitoare încât cea mai bună alegere ar putea fi pur și simplu o căutare secvențială de la început.

#### Verifică-te {#self-check-1}

**1.** Q-3: Presupune că ai următoarea listă sortată \[3, 5, 6, 8, 11, 12, 14, 15, 17, 18\] și că folosești algoritmul recursiv de căutare binară. Care grup de numere arată corect șirul de comparații folosite ca să găsești cheia 8.

- A. 11, 5, 6, 8
- B. 12, 6, 11, 8
- C. 3, 5, 6, 8
- D. 18, 12, 6, 8

> [!NOTE] Răspuns
> Răspunsul corect: B.
>
> - A. Se pare că ai făcut o greșeală off-by-one (ai greșit cu unu). Amintește-ți că prima poziție are indexul 0.
> - B. Căutarea binară pornește de la mijloc și înjumătățește lista de fiecare dată.
> - C. Căutarea binară nu pornește de la început ca să caute pe rând, ci pornește de la mijloc și înjumătățește lista după fiecare comparație.
> - D. Se pare că pornești de la capăt și înjumătățești lista de fiecare dată.

**2.** Q-4: Presupune că ai următoarea listă sortată \[3, 5, 6, 8, 11, 12, 14, 15, 17, 18\] și că folosești algoritmul recursiv de căutare binară. Care grup de numere arată corect șirul de comparații folosite ca să cauți cheia 16?

- A. 11, 14, 17
- B. 18, 17, 15
- C. 14, 17, 15
- D. 12, 17, 15

> [!NOTE] Răspuns
> Răspunsul corect: D.
>
> - A. Se pare că ai făcut o greșeală off-by-one (ai greșit cu unu). Amintește-ți că prima poziție are indexul 0.
> - B. Amintește-ți că o căutare binară pornește de la mijloc și înjumătățește lista.
> - C. Se pare că ai greșit cu unu; ai grijă să calculezi mijlocul cu aritmetică pe numere întregi.
> - D. Căutarea binară pornește de la mijloc și înjumătățește lista de fiecare dată. Se termină când lista e goală.

## 5.5 Hashing {#55-hashing}

În secțiunile anterioare am reușit să ne îmbunătățim algoritmii de căutare profitând de informațiile despre locul în care sunt păstrate elementele în colecție unele față de altele. De exemplu, știind că o listă este ordonată, am putut căuta în timp logaritmic folosind o căutare binară. În această secțiune vom încerca să mergem cu un pas mai departe, construind o structură de date în care putem căuta în timp $O(1)$. Acest concept se numește **hashing**.

Ca să facem asta, va trebui să știm și mai multe despre locul în care s-ar putea afla elementele când mergem să le căutăm în colecție. Dacă fiecare element este acolo unde ar trebui să fie, căutarea poate folosi o singură comparație ca să descopere dacă un element este prezent. Vom vedea însă că de obicei nu este așa.

Un **tabel hash** este o colecție de elemente păstrate astfel încât să le putem găsi ușor mai târziu. Fiecare poziție din tabelul hash, numită adesea **slot**, poate ține un element și este denumită printr-o valoare întreagă care pornește de la 0. De exemplu, vom avea un slot numit 0, un slot numit 1, un slot numit 2 și așa mai departe. La început, tabelul hash nu conține niciun element, deci fiecare slot este gol. Putem implementa un tabel hash folosind o listă în care fiecare element este inițializat cu valoarea specială `None` din Python. [Figura 5.5.1](#hashtable) arată un tabel hash de dimensiune $m = 11$. Cu alte cuvinte, în tabel sunt $m$ sloturi, numite de la 0 la 10.

![Figura 4: Tabel hash cu 11 sloturi goale](pictures/searching-and-sorting/hashtable.png "Figura 5.5.1. Figura 4: Tabel hash cu 11 sloturi goale")

Legătura dintre un element și slotul din tabelul hash în care trebuie să stea acel element se numește **funcție hash**. Funcția hash primește orice element din colecție și returnează un număr întreg din intervalul numelor de sloturi, între 0 și $m - 1$. Presupune că avem mulțimea de elemente întregi 54, 26, 93, 17, 77 și 31. Prima noastră funcție hash, numită uneori *metoda restului*, ia pur și simplu un element și îl împarte la dimensiunea tabelului, returnând restul ca valoare hash ($h(item)=item \% 11$). [Tabelul 5.5.2](#55-hashing) dă toate valorile hash pentru elementele din exemplul nostru. Observă că această metodă a restului (modulo) va fi prezentă de obicei, într-o formă sau alta, în toate funcțiile hash, pentru că rezultatul trebuie să fie în intervalul numelor de sloturi.

**Tabelul 5.5.2.** Tabelul 4: Funcție hash simplă care folosește resturi

| **Element** | **Valoare hash** |
| --- | --- |
| 54 | 10 |
| 26 | 4 |
| 93 | 5 |
| 17 | 6 |
| 77 | 0 |
| 31 | 9 |

După ce valorile hash au fost calculate, putem pune fiecare element în tabelul hash, în poziția stabilită, cum se vede în [Figura 5.5.3](#hashtable2). Observă că acum 6 din cele 11 sloturi sunt ocupate. Acest raport se numește **factor de încărcare** și se notează de obicei cu $\lambda = \frac {number\_of\_items}{table\_size}$. Pentru acest exemplu, $\lambda = \frac {6}{11}$.

![Figura 5: Tabel hash cu șase elemente](pictures/searching-and-sorting/hashtable2.png "Figura 5.5.3. Figura 5: Tabel hash cu șase elemente")

Acum, când vrem să căutăm un element, folosim pur și simplu funcția hash ca să calculăm numele slotului pentru element și apoi ne uităm în tabelul hash să vedem dacă este prezent. Această operație de căutare este $O(1)$, pentru că e nevoie de un timp constant ca să calculăm valoarea hash și apoi să accesăm tabelul hash în acea poziție. Dacă totul este acolo unde ar trebui să fie, am găsit un algoritm de căutare în timp constant.

Probabil vezi deja că această tehnică va funcționa doar dacă fiecare element ajunge într-o poziție unică din tabelul hash. De exemplu, dacă elementul 44 ar fi fost următorul element din colecția noastră, ar fi avut valoarea hash 0 ($44\ \%\ 11 = 0$). Pentru că și 77 avea valoarea hash 0, am avea o problemă. Conform funcției hash, două sau mai multe elemente ar trebui să stea în același slot. Asta se numește **coliziune** (i se mai spune și *conflict*). Evident, coliziunile creează o problemă pentru tehnica de hashing. Le vom discuta în detaliu mai târziu.

### 5.5.1 Funcții hash {#551-hash-functions}

Pentru o colecție de elemente dată, o funcție hash care pune fiecare element într-un slot unic se numește **funcție hash perfectă**. Dacă știm elementele și colecția nu se va schimba niciodată, putem construi o funcție hash perfectă. Din păcate, pentru o colecție oarecare de elemente, nu există un mod sistematic de a construi o funcție hash perfectă. Din fericire, nu avem nevoie ca funcția hash să fie perfectă ca să câștigăm totuși în performanță.

Un mod de a avea mereu o funcție hash perfectă este să mărim tabelul hash astfel încât să încapă fiecare valoare posibilă din intervalul elementelor. Asta garantează că fiecare element va avea un slot unic. Deși este practic pentru un număr mic de elemente, nu este fezabil când numărul de elemente posibile este mare. De exemplu, dacă elementele ar fi numere de Social Security (asigurare socială) din nouă cifre, această metodă ar avea nevoie de aproape un miliard de sloturi. Dacă vrem să păstrăm date doar pentru o clasă de 25 de studenți, vom risipi o cantitate enormă de memorie.

Scopul nostru este să creăm o funcție hash care să reducă la minimum numărul de coliziuni, să fie ușor de calculat și să distribuie uniform elementele în tabelul hash. În acest scop, există câteva moduri obișnuite de a extinde metoda simplă a restului. Vom discuta aici câteva dintre ele.

**Metoda împăturirii** (folding) pentru construirea funcțiilor hash începe prin a împărți elementul în bucăți de dimensiuni egale (ultima bucată poate să nu aibă aceeași dimensiune). Aceste bucăți sunt apoi adunate ca să dea valoarea hash rezultată. De exemplu, dacă elementul nostru ar fi numărul de telefon 436-555-4601, am lua cifrele și le-am împărți în grupuri de câte 2 (43, 65, 55, 46, 01). După adunare, $43 + 65 + 55 + 46 + 01$, obținem 210. Dacă presupunem că tabelul nostru hash are 11 sloturi, trebuie să facem pasul în plus de a împărți la 11 și a păstra restul. În acest caz, $210\ \%\ 11$ este 1, deci numărul de telefon 436-555-4601 ajunge prin hashing în slotul 1. Unele metode de împăturire merg cu un pas mai departe și inversează, înainte de adunare, fiecare a doua bucată. Pentru exemplul de mai sus, obținem $43 + 56 + 55 + 64 + 01 = 219$, care dă $219\ \%\ 11 = 10$.

O altă tehnică numerică pentru construirea unei funcții hash se numește **metoda mijlocului pătratului** (mid-square). Mai întâi ridicăm elementul la pătrat, apoi extragem o parte din cifrele rezultate. De exemplu, dacă elementul ar fi 44, am calcula mai întâi $44 ^{2} = 1936$. Extrăgând cele două cifre din mijloc, 93, și făcând pasul cu restul, obținem 5 ($93\ \%\ 11$). [Tabelul 5.5.4](#551-hash-functions) arată elementele atât cu metoda restului, cât și cu metoda mijlocului pătratului. Ar trebui să verifici că înțelegi cum au fost calculate aceste valori.

**Tabelul 5.5.4.** Tabelul 5: Comparația dintre metoda restului și metoda mijlocului pătratului

| **Element** | **Restul** | **Mijlocul pătratului** |
| --- | --- | --- |
| 54 | 10 | 3 |
| 26 | 4 | 7 |
| 93 | 5 | 9 |
| 17 | 6 | 8 |
| 77 | 0 | 4 |
| 31 | 9 | 6 |

Putem crea funcții hash și pentru elemente formate din caractere, cum sunt string-urile. De exemplu, cuvântul *cat* poate fi privit ca un șir de valori ordinale.

```text
>>> ord("c")
99
>>> ord("a")
97
>>> ord("t")
116
```

Putem apoi să luăm aceste trei valori ordinale, să le adunăm și să folosim metoda restului ca să obținem o valoare hash (vezi [Figura 5.5.5](#stringhash)). [Listing 5.5.6](#551-hash-functions) arată o funcție numită `hash_str`, care primește un string și o dimensiune de tabel și returnează valoarea hash din intervalul de la 0 la `table_size`-1.

![Figura 6: Hashing-ul unui string folosind valori ordinale](pictures/searching-and-sorting/stringhash.png "Figura 5.5.5. Figura 6: Hashing-ul unui string folosind valori ordinale")

```text title="Listing 5.5.6."
def hash_str(a_string, table_size):
    return sum([ord(c) for c in a_string]) % table_size
```

E interesant de observat că, folosind această funcție hash, anagramele vor primi mereu aceeași valoare hash. Ca să remediem asta, am putea folosi poziția caracterului ca pondere. [Figura 5.5.7](#stringhash2) arată un mod posibil de a folosi valoarea poziției ca factor de ponderare. Modificarea funcției `hash_str` rămâne ca exercițiu.

![Figura 7: Hashing-ul unui string folosind valori ordinale cu ponderare](pictures/searching-and-sorting/stringhash2.png "Figura 5.5.7. Figura 7: Hashing-ul unui string folosind valori ordinale cu ponderare")

Poate te gândești la încă multe alte moduri de a calcula valori hash pentru elementele unei colecții. Important de reținut este că funcția hash trebuie să fie eficientă, ca să nu devină partea dominantă a procesului de păstrare și de căutare. Dacă funcția hash este prea complexă, ajunge să fie mai multă muncă să calculăm numele slotului decât să facem pur și simplu o căutare secvențială sau binară de bază, cum am descris mai devreme. Asta ar anula repede rostul hashing-ului.

### 5.5.2 Rezolvarea coliziunilor {#552-collision-resolution}

Ne întoarcem acum la problema coliziunilor. Când două elemente ajung prin hashing în același slot, trebuie să avem o metodă sistematică de a pune al doilea element în tabelul hash. Acest proces se numește **rezolvarea coliziunilor**. Cum am spus mai devreme, dacă funcția hash este perfectă, coliziunile nu vor apărea niciodată. Totuși, pentru că de multe ori asta nu e posibil, rezolvarea coliziunilor devine o parte foarte importantă a hashing-ului.

O metodă de rezolvare a coliziunilor se uită în tabelul hash și încearcă să găsească un alt slot liber în care să țină elementul care a provocat coliziunea. Un mod simplu de a face asta este să pornim din poziția valorii hash originale și apoi să trecem pe rând prin sloturi până dăm de primul slot gol. Observă că s-ar putea să trebuiască să ne întoarcem la primul slot (circular) ca să acoperim întregul tabel hash. Acest proces de rezolvare a coliziunilor se numește **adresare deschisă**, pentru că încearcă să găsească următorul slot sau următoarea adresă liberă din tabelul hash. Vizitând sistematic fiecare slot, unul câte unul, aplicăm o tehnică de adresare deschisă numită **sondare liniară** (linear probing).

[Figura 5.5.8](#linearprobing1) arată o mulțime extinsă de elemente întregi cu funcția hash bazată pe metoda simplă a restului (54, 26, 93, 17, 77, 31, 44, 55, 20). [Tabelul 5.5.2](#55-hashing) de mai sus arată valorile hash pentru cele șase elemente originale, iar [Figura 5.5.3](#hashtable2) arată conținutul unui tabel hash cu acele șase elemente. Să vedem ce se întâmplă când încercăm să punem în tabel cele trei elemente în plus. Când încercăm să punem 44 în slotul 0, apare o coliziune. Cu sondarea liniară, ne uităm pe rând, slot cu slot, până găsim o poziție liberă. În acest caz, găsim slotul 1.

Din nou, 55 ar trebui să meargă în slotul 0, dar trebuie pus în slotul 2, pentru că aceasta este următoarea poziție liberă. Ultima valoare, 20, ajunge prin hashing în slotul 9. Pentru că slotul 9 este ocupat, începem sondarea liniară. Vizităm sloturile 10, 0, 1 și 2 și găsim în sfârșit un slot gol în poziția 3.

![Figura 8: Rezolvarea coliziunilor cu sondare liniară](pictures/searching-and-sorting/linearprobing1.png "Figura 5.5.8. Figura 8: Rezolvarea coliziunilor cu sondare liniară")

După ce am construit un tabel hash folosind adresarea deschisă și sondarea liniară, este esențial să folosim aceleași metode ca să căutăm elemente. Presupune că vrem să căutăm elementul 93. Când calculăm valoarea hash, obținem 5. Uitându-ne în slotul 5 îl găsim pe 93 și putem returna `True`. Ce se întâmplă dacă îl căutăm pe 20? Acum valoarea hash este 9, iar în slotul 9 se află acum 31. Nu putem returna pur și simplu `False`, pentru că știm că s-ar putea să fi avut loc coliziuni. Suntem acum obligați să facem o căutare secvențială, pornind din poziția 10, și să ne uităm până când fie găsim elementul 20, fie găsim un slot gol.

Un dezavantaj al sondării liniare este tendința de **grupare** (clustering): elementele se adună în grupuri în tabel. Asta înseamnă că, dacă apar multe coliziuni la aceeași valoare hash, o serie de sloturi din jur vor fi ocupate prin rezolvarea cu sondare liniară. Asta va avea un efect asupra altor elemente care sunt inserate, cum am văzut când am încercat să adăugăm elementul 20 mai sus. A trebuit să sărim peste un grup de valori care ajunseseră prin hashing la 0 ca să găsim în sfârșit o poziție liberă. Acest grup este arătat în [Figura 5.5.9](#clustering).

![Figura 9: Un grup de elemente pentru slotul 0](pictures/searching-and-sorting/clustering.png "Figura 5.5.9. Figura 9: Un grup de elemente pentru slotul 0")

Un mod de a trata gruparea este să extindem tehnica sondării liniare astfel încât, în loc să căutăm pe rând următorul slot liber, să sărim peste sloturi, distribuind astfel mai uniform elementele care au provocat coliziuni. Asta poate reduce gruparea care apare. [Figura 5.5.10](#linearprobing2) arată elementele când rezolvarea coliziunilor se face cu ce vom numi o sondare „plus 3”. Asta înseamnă că, odată ce apare o coliziune, ne vom uita la fiecare al treilea slot până găsim unul gol.

![Figura 10: Rezolvarea coliziunilor folosind o sondare plus 3](pictures/searching-and-sorting/linearprobing2.png "Figura 5.5.10. Figura 10: Rezolvarea coliziunilor folosind o sondare plus 3")

Numele general al acestui proces de căutare a unui alt slot după o coliziune este **rehashing**. Cu sondarea liniară simplă, funcția de rehash este $new\_hash = rehash(old\_hash)$, unde $rehash(pos) = (pos + 1) \% size$. Rehash-ul „plus 3” poate fi definit ca $rehash(pos) = (pos + 3) \% size$. În general, $rehash(pos) = (pos + skip) \% size$. E important de observat că mărimea saltului trebuie să fie astfel încât toate sloturile din tabel să fie vizitate până la urmă. Altfel, o parte din tabel va rămâne nefolosită. Ca să ne asigurăm de asta, se recomandă adesea ca dimensiunea tabelului să fie un număr prim. Acesta este motivul pentru care am folosit 11 în exemplele noastre.

O variantă a ideii de sondare liniară se numește **sondare pătratică**. În loc să folosim o valoare constantă a saltului, folosim o funcție de rehash care mărește valoarea hash cu 1, 3, 5, 7, 9 și așa mai departe. Asta înseamnă că, dacă prima valoare hash este $h$, valorile următoare sunt $h + 1$, $h + 4$, $h + 9$, $h + 16$ și așa mai departe. În general, al $i$-lea salt va fi $i ^ {2}$, iar $rehash(pos) = (h + i ^ {2}) \% size$. Cu alte cuvinte, sondarea pătratică folosește un salt format din pătrate perfecte succesive. [Figura 5.5.11](#quadratic) arată valorile din exemplul nostru după ce sunt puse folosind această tehnică.

![Figura 11: Rezolvarea coliziunilor cu sondare pătratică](pictures/searching-and-sorting/quadratic.png "Figura 5.5.11. Figura 11: Rezolvarea coliziunilor cu sondare pătratică")

O metodă alternativă pentru tratarea problemei coliziunilor este să permitem fiecărui slot să țină o referință spre o colecție (sau un lanț) de elemente. **Înlănțuirea** (chaining) permite ca mai multe elemente să existe în aceeași poziție din tabelul hash. Când apar coliziuni, elementul este pus tot în slotul potrivit din tabelul hash. Pe măsură ce tot mai multe elemente ajung prin hashing în aceeași poziție, crește dificultatea de a căuta elementul în colecție. [Figura 5.5.12](#chaining) arată elementele pe măsură ce sunt adăugate într-un tabel hash care folosește înlănțuirea ca să rezolve coliziunile.

![Figura 12: Rezolvarea coliziunilor cu înlănțuire](pictures/searching-and-sorting/chaining.png "Figura 5.5.12. Figura 12: Rezolvarea coliziunilor cu înlănțuire")

Când vrem să căutăm un element, folosim funcția hash ca să generăm slotul în care ar trebui să se afle. Pentru că, la înlănțuire, fiecare slot ține o colecție, folosim o tehnică de căutare ca să decidem dacă elementul este prezent. Avantajul este că, în medie, probabil vor fi mult mai puține elemente în fiecare slot, deci căutarea este poate mai eficientă. Ne vom uita la analiza hashing-ului la sfârșitul acestei secțiuni.

#### Verifică-te {#self-check-2}

**1.** Q-1: Într-un tabel hash de dimensiune 13, în ce poziții de index ar ajunge următoarele două chei? 27, 130

- A. 1, 10
- B. 13, 0
- C. 1, 0
- D. 2, 3

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Ai grijă să folosești modulo, nu împărțirea întreagă
> - B. Nu împărți la doi, folosește operatorul modulo.
> - C. 27 % 13 == 1 și 130 % 13 == 0
> - D. Folosește operatorul modulo

**2.** Q-2: Presupune că primești următoarea mulțime de chei de inserat într-un tabel hash care ține exact 11 valori: 113 , 117 , 97 , 100 , 114 , 108 , 116 , 105 , 99 Care dintre următoarele arată cel mai bine conținutul tabelului hash după ce toate cheile au fost inserate folosind sondarea liniară?

- A. 100, \_\_, \_\_, 113, 114, 105, 116, 117, 97, 108, 99
- B. 99, 100, \_\_, 113, 114, \_\_, 116, 117, 105, 97, 108
- C. 100, 113, 117, 97, 14, 108, 116, 105, 99, \_\_, \_\_
- D. 117, 114, 108, 116, 105, 99, \_\_, \_\_, 97, 100, 113

> [!NOTE] Răspuns
> Răspunsul corect: B.
>
> - A. Se pare că ai calculat modulo 2. Trebuie să folosești dimensiunea tabelului hash ca valoare pentru modulo.
> - B. Calculul modulo 11 și sondarea liniară dau aceste valori
> - C. Se pare că ai calculat modulo 10; folosește dimensiunea tabelului.
> - D. Ai grijă să folosești modulo, nu împărțirea întreagă.

### 5.5.3 Implementarea tipului abstract de date Map {#553-implementing-the-map-abstract-data-type}

Una dintre cele mai utile colecții din Python este dicționarul. Amintește-ți că un dicționar este un tip de date asociativ în care poți păstra perechi cheie-date. Cheia este folosită ca să căutăm valoarea de date asociată. Ne referim des la această idee ca la un **map**.

Tipul abstract de date Map este definit astfel. Structura este o colecție neordonată de asocieri între o cheie și o valoare de date. Cheile dintr-un map sunt toate unice, astfel încât există o relație unu-la-unu între o cheie și o valoare. Operațiile sunt date mai jos.

- `Map()` creează un map nou, gol.
- `put(key, val)` adaugă în map o pereche cheie–valoare nouă. Dacă cheia este deja în map, înlocuiește valoarea veche cu valoarea nouă.
- `get(key)` primește o cheie și returnează valoarea corespunzătoare păstrată în map sau `None` altfel.
- `del` șterge perechea cheie–valoare din map folosind o instrucțiune de forma `del map[key]`.
- `size()` returnează numărul de perechi cheie–valoare păstrate în map.
- `in` returnează `True` pentru o instrucțiune de forma `key in map` dacă cheia dată este în map și `False` altfel.

Unul dintre marile avantaje ale unui dicționar este faptul că, având o cheie, putem căuta foarte repede valoarea de date asociată. Ca să oferim această căutare rapidă, avem nevoie de o implementare care să permită o căutare eficientă. Am putea folosi o listă cu căutare secvențială sau binară, dar ar fi și mai bine să folosim un tabel hash, așa cum l-am descris mai sus, pentru că o căutare într-un tabel hash se poate apropia de performanța $O(1)$.

În [Listing 5.5.13](#553-implementing-the-map-abstract-data-type) folosim două liste ca să creăm o clasă `HashTable` care implementează tipul abstract de date Map. O listă, numită `slots`, va ține cheile, iar o listă paralelă, numită `data`, va ține valorile de date. Când căutăm o cheie, poziția corespunzătoare din lista de date va ține valoarea de date asociată. Vom trata lista de chei ca pe un tabel hash, folosind ideile prezentate mai devreme. Observă că dimensiunea inițială a tabelului hash a fost aleasă 11. Deși alegerea este arbitrară, e important ca dimensiunea să fie un număr prim, astfel încât algoritmul de rezolvare a coliziunilor să fie cât mai eficient.

```text title="Listing 5.5.13."
class HashTable:
    def __init__(self):
        self.size = 11
        self.slots = [None] * self.size
        self.data = [None] * self.size
```

Cum se vede în [Listing 5.5.14](#553-implementing-the-map-abstract-data-type), `hash_function` implementează metoda simplă a restului. Tehnica de rezolvare a coliziunilor este sondarea liniară cu o valoare de rehash „plus 1”. Funcția `put` (vezi [Listing 5.5.14](#553-implementing-the-map-abstract-data-type)) presupune că până la urmă va exista un slot gol, dacă cheia nu este deja prezentă în `self.slots`. Ea calculează valoarea hash originală și, dacă acel slot nu este gol, apelează în buclă funcția `rehash` până apare un slot gol. Dacă un slot ocupat conține deja cheia, valoarea de date veche este înlocuită cu valoarea de date nouă.

```text title="Listing 5.5.14."
def put(self, key, data):
    hash_value = self.hash_function(key, len(self.slots))

    if self.slots[hash_value] is None:
        self.slots[hash_value] = key
        self.data[hash_value] = data
    else:
        if self.slots[hash_value] == key:
            self.data[hash_value] = data  # replace
        else:
            next_slot = self.rehash(hash_value, len(self.slots))
            while (
                self.slots[next_slot] is not None
                and self.slots[next_slot] != key
            ):
                next_slot = self.rehash(next_slot, len(self.slots))

            if self.slots[next_slot] is None:
                self.slots[next_slot] = key
                self.data[next_slot] = data
            else:
                self.data[next_slot] = data

def hash_function(self, key, size):
    return key % size

def rehash(self, old_hash, size):
    return (old_hash + 1) % size
```

Funcția `get` (vezi [Listing 5.5.15](#553-implementing-the-map-abstract-data-type)) începe prin a calcula valoarea hash inițială. Dacă valoarea nu este în slotul inițial, se folosește `rehash` ca să găsim următoarea poziție posibilă. Observă că linia 14 garantează că se termină căutarea, verificând că nu ne-am întors la slotul inițial. Dacă se întâmplă asta, am epuizat toate sloturile posibile și elementul nu poate fi prezent.

Ultimele metode ale clasei `HashTable` oferă funcționalitate de dicționar în plus. Supraîncărcăm metodele `__getitem__` și `__setitem__` ca să permitem accesul cu `[]`. Asta înseamnă că, după ce a fost creat un `HashTable`, va fi disponibil binecunoscutul operator de indexare. Lăsăm celelalte metode ca exerciții.

```python title="Listing 5.5.15."
def get(self, key):
    start_slot = self.hash_function(key, len(self.slots))

    position = start_slot
    while self.slots[position] is not None:
        if self.slots[position] == key:
            return self.data[position]
        else:
            position = self.rehash(position, len(self.slots))
            if position == start_slot:
                return None

def __getitem__(self, key):
    return self.get(key)

def __setitem__(self, key, data):
    self.put(key, data)
```

Următoarea sesiune arată clasa `HashTable` în acțiune. Mai întâi vom crea un tabel hash și vom păstra în el câteva elemente cu chei întregi și valori de date de tip string.

```python
>>> h = HashTable()
>>> h[54] = "cat"
>>> h[26] = "dog"
>>> h[93] = "lion"
>>> h[17] = "tiger"
>>> h[77] = "bird"
>>> h[31] = "cow"
>>> h[44] = "goat"
>>> h[55] = "pig"
>>> h[20] = "chicken"
>>> h.slots
[77, 44, 55, 20, 26, 93, 17, None, None, 31, 54]
>>> h.data
['bird', 'goat', 'pig', 'chicken', 'dog', 'lion',
       'tiger', None, None, 'cow', 'cat']
```

Apoi vom accesa și vom modifica câteva elemente din tabelul hash. Observă că valoarea pentru cheia 20 este înlocuită.

```python
>>> h[20]
'chicken'
>>> h[17]
'tiger'
>>> h[20] = "duck"
>>> h[20]
'duck'
>>> h.data
['bird', 'goat', 'pig', 'duck', 'dog', 'lion',
       'tiger', None, None, 'cow', 'cat']
>> print(h[99])
None
```

Exemplul complet de tabel hash se găsește în ActiveCode 1.

```python
class HashTable:
    def __init__(self):
        self.size = 11
        self.slots = [None] * self.size
        self.data = [None] * self.size

    def put(self, key, data):
        hash_value = self.hash_function(key, len(self.slots))

        if self.slots[hash_value] is None:
            self.slots[hash_value] = key
            self.data[hash_value] = data
        else:
            if self.slots[hash_value] == key:
                self.data[hash_value] = data  # replace
            else:
                next_slot = self.rehash(hash_value, len(self.slots))
                while (
                    self.slots[next_slot] is not None
                    and self.slots[next_slot] != key
                ):
                    next_slot = self.rehash(next_slot, len(self.slots))

                if self.slots[next_slot] is None:
                    self.slots[next_slot] = key
                    self.data[next_slot] = data
                else:
                    self.data[next_slot] = data

    def hash_function(self, key, size):
        return key % size

    def rehash(self, old_hash, size):
        return (old_hash + 1) % size

    def get(self, key):
        start_slot = self.hash_function(key, len(self.slots))

        position = start_slot
        while self.slots[position] is not None:
            if self.slots[position] == key:
                return self.data[position]
            else:
                position = self.rehash(position, len(self.slots))
                if position == start_slot:
                    return None

    def __getitem__(self, key):
        return self.get(key)

    def __setitem__(self, key, data):
        self.put(key, data)

h = HashTable()
h[54] = "cat"
h[26] = "dog"
h[93] = "lion"
h[17] = "tiger"
h[77] = "bird"
h[31] = "cow"
h[44] = "goat"
h[55] = "pig"
h[20] = "chicken"
print(h.slots)
print(h.data)
print(h[20])
print(h[17])
h[20] = "duck"
print(h[20])
print(h[99])
```

### 5.5.4 Analiza hashing-ului {#554-analysis-of-hashing}

Am spus mai devreme că, în cazul cel mai bun, hashing-ul ne-ar oferi o tehnică de căutare în timp constant, $O(1)$. Totuși, din cauza coliziunilor, numărul de comparații de obicei nu este atât de simplu. Chiar dacă o analiză completă a hashing-ului depășește scopul acestei cărți, putem enunța câteva rezultate cunoscute care aproximează numărul de comparații necesare ca să căutăm un element.

Cea mai importantă informație de care avem nevoie ca să analizăm folosirea unui tabel hash este factorul de încărcare, $\lambda$. Ca idee, dacă $\lambda$ este mic, șansa coliziunilor este mai mică, adică elementele sunt mai probabil în sloturile în care trebuie să stea. Dacă $\lambda$ este mare, adică tabelul se umple, apar tot mai multe coliziuni. Asta înseamnă că rezolvarea coliziunilor este mai dificilă și cere mai multe comparații ca să găsim un slot gol. La înlănțuire, mai multe coliziuni înseamnă mai multe elemente în fiecare lanț.

Ca și înainte, vom avea un rezultat atât pentru o căutare reușită, cât și pentru una nereușită. Pentru o căutare reușită folosind adresarea deschisă cu sondare liniară, numărul mediu de comparații este aproximativ $\frac{1}{2}\left(1+\frac{1}{1-\lambda}\right)$, iar o căutare nereușită dă $\frac{1}{2}\left(1+\left(\frac{1}{1-\lambda}\right)^2\right)$ Dacă folosim înlănțuirea, numărul mediu de comparații este $1 + \frac {\lambda}{2}$ pentru cazul reușit și pur și simplu $\lambda$ comparații dacă o căutare este nereușită.

## 5.6 Sortare {#56-sorting}

Sortarea este procesul prin care punem elementele unei colecții într-o anumită ordine. De exemplu, o listă de cuvinte poate fi sortată alfabetic sau după lungime. O listă de orașe poate fi sortată după populație, după suprafață sau după codul poștal. Am văzut deja câțiva algoritmi care au putut profita de faptul că aveau o listă sortată (amintește-ți ultimul exemplu cu anagrame și căutarea binară).

Există foarte, foarte mulți algoritmi de sortare care au fost dezvoltați și analizați. Asta arată că sortarea este un domeniu de studiu important în informatică. Sortarea unui număr mare de elemente poate consuma o cantitate considerabilă de resurse de calcul. Ca și la căutare, eficiența unui algoritm de sortare depinde de numărul de elemente prelucrate. Pentru colecții mici, o metodă de sortare complexă poate aduce mai multă bătaie de cap decât merită. Costul suplimentar poate fi prea mare. Pe de altă parte, pentru colecții mai mari, vrem să profităm de cât mai multe îmbunătățiri. În această secțiune vom discuta mai multe tehnici de sortare și le vom compara după timpul lor de execuție.

Înainte să intrăm în algoritmi anume, ar trebui să ne gândim la operațiile care pot fi folosite ca să analizăm un proces de sortare. Mai întâi, va fi nevoie să comparăm două valori ca să vedem care este mai mică (sau mai mare). Ca să sortăm o colecție, va fi nevoie de un mod sistematic de a compara valorile ca să vedem dacă nu sunt în ordine. Numărul total de comparații va fi cel mai obișnuit mod de a măsura o procedură de sortare. Apoi, când valorile nu sunt în poziția corectă unele față de altele, s-ar putea să fie nevoie să le interschimbăm. Această interschimbare este o operație costisitoare, iar numărul total de interschimbări va fi și el important ca să evaluăm eficiența generală a algoritmului.

## 5.7 Bubble Sort {#57-the-bubble-sort}

**Bubble Sort** face mai multe treceri printr-o listă. Compară elementele vecine și le interschimbă pe cele care nu sunt în ordine. Fiecare trecere prin listă pune următoarea cea mai mare valoare la locul ei. În esență, fiecare element urcă precum o bulă (bubble) până în locul în care trebuie să stea.

[Figura 5.7.1](#bubblepass) arată prima trecere a sortării Bubble Sort. Elementele hașurate sunt comparate ca să vedem dacă nu sunt în ordine. Dacă în listă sunt $n$ elemente, atunci la prima trecere trebuie comparate $n-1$ perechi de elemente. E important de observat că, odată ce cea mai mare valoare din listă face parte dintr-o pereche, ea va fi mutată mereu mai departe până se termină trecerea.

![Figura 1: Bubble Sort: prima trecere](pictures/searching-and-sorting/bubblepass.png "Figura 5.7.1. Figura 1: Bubble Sort: prima trecere")

La începutul celei de-a doua treceri, cea mai mare valoare este deja la locul ei. Mai rămân de sortat $n-1$ elemente, adică vor fi $n-2$ perechi. Pentru că fiecare trecere pune la locul ei următoarea cea mai mare valoare, numărul total de treceri necesare va fi $n-1$. După ce se termină cele $n-1$ treceri, cel mai mic element trebuie să fie în poziția corectă, fără să mai fie nevoie de altă prelucrare. [Listing 5.7.3](#57-the-bubble-sort) arată funcția completă `bubble_sort`. Ea primește lista ca parametru și o modifică interschimbând elementele după nevoie.

Operația de interschimbare, numită uneori *swap*, este puțin diferită în Python față de cele mai multe alte limbaje de programare. De obicei, interschimbarea a două elemente dintr-o listă cere o variabilă temporară (o locație de memorie în plus). Un fragment de cod ca

```text
temp = a_list[i]
a_list[i] = a_list[j]
a_list[j] = temp
```

va interschimba elementele de pe pozițiile $i$ și $j$ din listă. Fără locul de păstrare temporar, una dintre valori ar fi suprascrisă.

În Python putem face o atribuire simultană. Instrucțiunea `a, b = b, a` face ca două instrucțiuni de atribuire să fie executate în același timp (vezi [Figura 5.7.2](#swap)). Folosind atribuirea simultană, operația de interschimbare poate fi făcută într-o singură instrucțiune.

Liniile 5–7 din [Listing 5.7.3](#57-the-bubble-sort) interschimbă elementele de pe pozițiile $i$ și $(i+1)$ folosind procedura în trei pași descrisă mai devreme. Observă că am fi putut folosi și atribuirea simultană ca să interschimbăm elementele.

![Figura 2: Interschimbarea a două valori în Python](pictures/searching-and-sorting/swap.png "Figura 5.7.2. Figura 2: Interschimbarea a două valori în Python")

Următorul exemplu activecode arată funcția completă `bubble_sort` lucrând pe lista arătată mai sus.

```python title="Listing 5.7.3."
def bubble_sort(a_list):
    for i in range(len(a_list) - 1, 0, -1):
        for j in range(i):
            if a_list[j] > a_list[j + 1]:
                temp = a_list[j]
                a_list[j] = a_list[j + 1]
                a_list[j + 1] = temp


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
bubble_sort(a_list)
print(a_list)
```

Următoarea animație arată `bubble_sort` în acțiune.

Ca să analizăm sortarea Bubble Sort, trebuie să observăm că, indiferent de cum sunt aranjate elementele în lista inițială, se vor face $n - 1$ treceri ca să sortăm o listă de dimensiune $n$. [Tabelul 5.7.4](#57-the-bubble-sort) arată numărul de comparații pentru fiecare trecere. Numărul total de comparații este suma primelor $n - 1$ numere întregi. Amintește-ți că suma primelor $n$ numere întregi este $\frac{1}{2}n^{2} + \frac{1}{2}n$. Suma primelor $n - 1$ numere întregi este $\frac{1}{2}n^{2} + \frac{1}{2}n - n$, adică $\frac{1}{2}n^{2} - \frac{1}{2}n$. Asta înseamnă tot $O(n^{2})$ comparații. În cazul cel mai bun, dacă lista este deja ordonată, nu se va face nicio interschimbare. Totuși, în cazul cel mai rău, fiecare comparație va duce la o interschimbare. În medie, interschimbăm în jumătate din cazuri.

**Tabelul 5.7.4.** Tabelul 1: Comparațiile pentru fiecare trecere din Bubble Sort

| **Trecerea** | **Comparații** |
| --- | --- |
| 1 | $n-1$ |
| 2 | $n-2$ |
| 3 | $n-3$ |
| … | … |
| $n-1$ | $1$ |

Bubble Sort este considerată adesea cea mai ineficientă metodă de sortare, pentru că trebuie să interschimbe elemente înainte să se știe locul lor final. Aceste interschimbări „irosite” sunt foarte costisitoare. Totuși, pentru că Bubble Sort face treceri prin toată partea nesortată a listei, poate face ceva ce cei mai mulți algoritmi de sortare nu pot. Mai exact, dacă la o trecere nu are loc nicio interschimbare, atunci știm că lista trebuie să fie sortată. Bubble Sort poate fi modificată ca să se oprească mai devreme dacă descoperă că lista a devenit sortată. Asta înseamnă că, pentru listele care au nevoie de doar câteva treceri, Bubble Sort poate avea un avantaj, pentru că va recunoaște lista sortată și se va opri. [Listing 5.7.5](#57-the-bubble-sort) arată această modificare, numită adesea **short bubble**.

```python title="Listing 5.7.5."
def bubble_sort_short(a_list):
    for i in range(len(a_list) - 1, 0, -1):
        exchanges = False
        for j in range(i):
            if a_list[j] > a_list[j + 1]:
                exchanges = True
                a_list[j], a_list[j + 1] = a_list[j + 1], a_list[j]
        if not exchanges:
            break


a_list = [20, 30, 40, 90, 50, 60, 70, 80, 100, 110]
bubble_sort_short(a_list)
print(a_list)
```

### Verifică-te {#self-check-3}

**1.** Q-4: Presupune că ai de sortat următoarea listă de numere:\
\[19, 1, 9, 7, 3, 10, 13, 15, 8, 12\] care listă reprezintă lista parțial sortată după trei treceri complete ale sortării Bubble Sort?

- A. \[1, 9, 19, 7, 3, 10, 13, 15, 8, 12\]
- B. \[1, 3, 7, 9, 10, 8, 12, 13, 15, 19\]
- C. \[1, 7, 3, 9, 10, 13, 8, 12, 15, 19\]
- D. \[1, 9, 19, 7, 3, 10, 13, 15, 8, 12\]

> [!NOTE] Răspuns
> Răspunsul corect: B.
>
> - A. Acest răspuns reprezintă trei interschimbări. O trecere înseamnă că interschimbi în continuare până la capătul listei.
> - B. Foarte bine
> - C. Bubble Sort interschimbă numere în continuare până la poziția de index passnum. Dar amintește-ți că passnum pornește de la lungimea listei - 1.
> - D. Ai făcut o sortare Insertion Sort, nu Bubble Sort.

## 5.8 Selection Sort {#58-the-selection-sort}

**Selection Sort** îmbunătățește Bubble Sort făcând o singură interschimbare la fiecare trecere prin listă. Ca să facă asta, Selection Sort caută cea mai mare valoare în timpul unei treceri și, după ce termină trecerea, o pune la locul ei. Ca la Bubble Sort, după prima trecere, cel mai mare element este la locul corect. După a doua trecere, următorul cel mai mare este la locul lui. Procesul continuă și are nevoie de $n - 1$ treceri ca să sorteze $n$ elemente, pentru că ultimul element trebuie să fie la locul lui după a $(n - 1)$-a trecere.

[Figura 5.8.1](#selectionsortnew) arată întregul proces de sortare pentru Selection Sort. La fiecare trecere, cel mai mare element rămas este selectat și apoi pus la locul lui. Prima trecere îl pune pe 93, a doua trecere îl pune pe 77, a treia pe 55 și așa mai departe. Funcția este arătată în [Listing 5.8.2](#58-the-selection-sort).

![Figura 3: Selection Sort: procesul complet](pictures/searching-and-sorting/selectionsortnew.png "Figura 5.8.1. Figura 3: Selection Sort: procesul complet")

```python title="Listing 5.8.2."
def selection_sort(a_list):
    for i in range(len(a_list)):
        mx_idx = 0
        for j in range(len(a_list) - i):
            if a_list[j] > a_list[mx_idx]:
                mx_idx = j
        if mx_idx != len(a_list) - i - 1:
            new_end = len(a_list) - i - 1
            a_list[mx_idx], a_list[new_end] = a_list[new_end], a_list[mx_idx]

a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
selection_sort(a_list)
print(a_list)
```

Poți vedea că Selection Sort face același număr de comparații ca Bubble Sort și deci este și ea $O(n^{2})$. Totuși, datorită numărului mai mic de interschimbări, Selection Sort rulează de obicei mai repede în studiile de benchmark. De fapt, pentru lista noastră, Bubble Sort face 20 de interschimbări, în timp ce Selection Sort face doar 8.

### Verifică-te {#self-check-4}

**1.** Q-3: Presupune că ai de sortat următoarea listă de numere: \[11, 7, 12, 14, 19, 1, 6, 18, 8, 20\] care listă reprezintă lista parțial sortată după trei treceri complete ale sortării Selection Sort?

- A. \[7, 11, 12, 1, 6, 14, 8, 18, 19, 20\]
- B. \[7, 11, 12, 14, 19, 1, 6, 18, 8, 20\]
- C. \[11, 7, 12, 14, 1, 6, 8, 18, 19, 20\]
- D. \[11, 7, 12, 14, 8, 1, 6, 18, 19, 20\]

> [!NOTE] Răspuns
> Răspunsul corect: D.
>
> - A. Selection Sort seamănă cu Bubble Sort (pe care se pare că ai făcut-o), dar folosește mai puține interschimbări
> - B. Asta arată ca o sortare Insertion Sort.
> - C. Aceasta seamănă cu răspunsul corect, dar în loc să fie interschimbate, numerele au fost deplasate spre stânga ca să facă loc numerelor corecte.
> - D. Selection Sort îmbunătățește Bubble Sort făcând mai puține interschimbări.

## 5.9 Insertion Sort {#59-the-insertion-sort}

**Insertion Sort**, deși tot $O(n^{2})$, funcționează puțin diferit. Ea păstrează mereu o sublistă sortată în pozițiile de la începutul listei. Fiecare element nou este apoi inserat înapoi în sublista de dinainte, astfel încât sublista sortată să crească cu un element. [Figura 5.9.1](#insertionsort) arată procesul sortării Insertion Sort. Elementele hașurate reprezintă sublistele ordonate pe măsură ce algoritmul face fiecare trecere.

![Figura 4: Insertion Sort: procesul complet](pictures/searching-and-sorting/insertionsort.png "Figura 5.9.1. Figura 4: Insertion Sort: procesul complet")

Pornim de la presupunerea că o listă cu un element (poziția $0$) este deja sortată. La fiecare trecere, câte una pentru fiecare element de la 1 la $n-1$, elementul curent este comparat cu cele din sublista deja sortată. În timp ce ne uităm înapoi în sublista deja sortată, deplasăm spre dreapta elementele care sunt mai mari. Când ajungem la un element mai mic sau la capătul sublistei, elementul curent poate fi inserat.

[Figura 5.9.2](#insertionpass) arată în detaliu a cincea trecere. În acest punct al algoritmului avem o sublistă sortată de cinci elemente: 17, 26, 54, 77 și 93. Vrem să-l inserăm pe 31 înapoi printre elementele deja sortate. Prima comparație, cu 93, face ca 93 să fie deplasat spre dreapta. Sunt deplasate și 77 și 54. Când dăm de elementul 26, procesul de deplasare se oprește și 31 este pus în poziția liberă. Acum avem o sublistă sortată de șase elemente.

![Figura 5: Insertion Sort: a cincea trecere a sortării](pictures/searching-and-sorting/insertionpass.png "Figura 5.9.2. Figura 5: Insertion Sort: a cincea trecere a sortării")

Implementarea lui `insertion_sort` ([Listing 5.9.3](#59-the-insertion-sort)) arată că sunt din nou $n-1$ treceri ca să sortăm $n$ elemente. Iterația pornește din poziția 1 și merge până în poziția $n-1$, pentru că acestea sunt elementele care trebuie inserate înapoi în sublistele sortate. Linia 8 face operația de deplasare, care mută o valoare cu o poziție mai sus în listă, făcând loc în spatele ei pentru inserare. Amintește-ți că aceasta nu este o interschimbare completă, cum se făcea în algoritmii anteriori.

Numărul maxim de comparații pentru o sortare Insertion Sort este suma primelor $n-1$ numere întregi. Din nou, asta este $O(n^{2})$. Totuși, în cazul cel mai bun, la fiecare trecere trebuie făcută o singură comparație. Acesta ar fi cazul unei liste deja sortate.

E importantă și o observație despre deplasare față de interschimbare. În general, o operație de deplasare cere cam o treime din munca de prelucrare a unei interschimbări, pentru că se face o singură atribuire. În studiile de benchmark, Insertion Sort va arăta o performanță foarte bună.

```python title="Listing 5.9.3."
def insertion_sort(a_list):
    for i in range(1, len(a_list)):
        cur_val = a_list[i]
        cur_pos = i

        while cur_pos > 0 and a_list[cur_pos - 1] > cur_val:
            a_list[cur_pos] = a_list[cur_pos - 1]
            cur_pos = cur_pos - 1
        a_list[cur_pos] = cur_val


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
insertion_sort(a_list)
print(a_list)
```

### Verifică-te {#self-check-5}

**1.** Q-3: Presupune că ai de sortat următoarea listă de numere:

\[15, 5, 4, 18, 12, 19, 14, 10, 8, 20\] care listă reprezintă lista parțial sortată după trei treceri complete ale sortării Insertion Sort?

- A. \[4, 5, 12, 15, 14, 10, 8, 18, 19, 20\]
- B. \[15, 5, 4, 10, 12, 8, 14, 18, 19, 20\]
- C. \[4, 5, 15, 18, 12, 19, 14, 10, 8, 20\]
- D. \[15, 5, 4, 18, 12, 19, 14, 8, 10, 20\]

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Aceasta este o sortare Bubble Sort.
> - B. Acesta este rezultatul sortării Selection Sort.
> - C. Insertion Sort lucrează la începutul listei. Fiecare trecere produce o listă sortată mai lungă.
> - D. Insertion Sort lucrează la începutul listei, nu la capăt.

## 5.10 Shell Sort {#510-the-shell-sort}

**Shell Sort**, numită uneori *sortarea cu increment descrescător*, îmbunătățește Insertion Sort împărțind lista originală în mai multe subliste mai mici, fiecare dintre ele sortată cu Insertion Sort. Modul unic în care sunt alese aceste subliste este cheia sortării Shell Sort. În loc să împartă lista în subliste de elemente alăturate, Shell Sort folosește un increment $i$, numit uneori **gap**, ca să creeze o sublistă alegând toate elementele aflate la distanță de $i$ elemente unele de altele.

Asta se vede în [Figura 5.10.1](#shellsorta). Această listă are nouă elemente. Dacă folosim un increment de trei, sunt trei subliste, fiecare dintre ele putând fi sortată cu Insertion Sort. După ce terminăm aceste sortări, obținem lista arătată în [Figura 5.10.2](#shellsortb). Deși lista arătată în [Figura 5.10.2](#shellsortb) nu este complet sortată, s-a întâmplat ceva foarte interesant. Sortând sublistele, am mutat elementele mai aproape de locul în care trebuie să stea de fapt.

![Figura 6: Shell Sort cu incrementul trei](pictures/searching-and-sorting/shellsortA.png "Figura 5.10.1. Figura 6: Shell Sort cu incrementul trei")

![Figura 7: Shell Sort după sortarea fiecărei subliste](pictures/searching-and-sorting/shellsortB.png "Figura 5.10.2. Figura 7: Shell Sort după sortarea fiecărei subliste")

[Figura 5.10.3](#shellsortc) arată o ultimă sortare Insertion Sort folosind un increment de unu (cu alte cuvinte, o sortare Insertion Sort obișnuită). Observă că, făcând mai întâi sortările pe subliste, am redus acum numărul total de deplasări necesare ca să aducem lista în ordinea finală. În acest caz, mai avem nevoie de doar patru deplasări ca să terminăm procesul.

![Figura 8: Shell Sort: o ultimă sortare Insertion Sort cu incrementul 1](pictures/searching-and-sorting/shellsortC.png "Figura 5.10.3. Figura 8: Shell Sort: o ultimă sortare Insertion Sort cu incrementul 1")

![Figura 9: Sublistele inițiale pentru Shell Sort](pictures/searching-and-sorting/shellsortD.png "Figura 5.10.4. Figura 9: Sublistele inițiale pentru Shell Sort")

Am spus mai devreme că modul în care sunt alese incrementele este trăsătura unică a sortării Shell Sort. Funcția arătată în [Listing 5.10.5](#510-the-shell-sort) folosește un alt set de incremente. În acest caz, pornim cu $\frac {n}{2}$ subliste. La trecerea următoare sunt sortate $\frac {n}{4}$ subliste. Până la urmă, o singură listă este sortată cu Insertion Sort de bază. [Figura 5.10.4](#shellsortd) arată primele subliste pentru exemplul nostru folosind acest increment.

Următorul apel al funcției `shell_sort` arată listele parțial sortate după fiecare increment, ultima sortare fiind o sortare Insertion Sort cu incrementul unu.

```python title="Listing 5.10.5."
def shell_sort(a_list):
    sublist_count = len(a_list) // 2
    while sublist_count > 0:
        for pos_start in range(sublist_count):
            gap_insertion_sort(a_list, pos_start, sublist_count)
        print("After increments of size", sublist_count, "the list is", a_list)
        sublist_count = sublist_count // 2


def gap_insertion_sort(a_list, start, gap):
    for i in range(start + gap, len(a_list), gap):
        cur_val = a_list[i]
        cur_pos = i
        while cur_pos >= gap and a_list[cur_pos - gap] > cur_val:
            a_list[cur_pos] = a_list[cur_pos - gap]
            cur_pos = cur_pos - gap
        a_list[cur_pos] = cur_val


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
shell_sort(a_list)
print(a_list)
```

La prima vedere ai putea crede că Shell Sort nu poate fi mai bună decât Insertion Sort, pentru că face o sortare Insertion Sort completă ca ultim pas. Se pare însă că această ultimă sortare Insertion Sort nu are nevoie de foarte multe comparații (sau deplasări), pentru că lista a fost presortată de sortările Insertion Sort anterioare, cu increment, așa cum am descris mai sus. Cu alte cuvinte, fiecare trecere produce o listă „mai sortată” decât cea dinainte. Asta face ultima trecere foarte eficientă.

Deși o analiză generală a sortării Shell Sort depășește cu mult scopul acestei cărți, putem spune că tinde să fie undeva între $O(n)$ și $O(n^{2})$, pe baza comportamentului descris mai sus. Pentru incrementele arătate în [Listing 5.10.5](#510-the-shell-sort), performanța este $O(n^{2})$. Schimbând incrementul, de exemplu folosind $2^{k}-1$ (1, 3, 7, 15, 31 și așa mai departe), Shell Sort poate ajunge la $O(n^{\frac {3}{2}})$.

### Verifică-te {#self-check-6}

**1.** Q-3: Având următoarea listă de numere: \[5, 16, 20, 12, 3, 8, 9, 17, 19, 7\] Care răspuns arată conținutul listei după ce s-au terminat toate interschimbările pentru un gap de 3?

- A. \[5, 3, 8, 7, 16, 19, 9, 17, 20, 12\]
- B. \[3, 7, 5, 8, 9, 12, 19, 16, 20, 17\]
- C. \[3, 5, 7, 8, 9, 12, 16, 17, 19, 20\]
- D. \[5, 16, 20, 3, 8, 12, 9, 17, 20, 7\]

> [!NOTE] Răspuns
> Răspunsul corect: A.
>
> - A. Fiecare grup de numere aflate în poziții de index la distanță de 3 unele de altele este sortat corect.
> - B. Această soluție este pentru un gap de doi.
> - C. Această listă este complet sortată, ai mers prea departe.
> - D. Un gap de trei înseamnă că sunt sortate grupurile formate din fiecare al treilea număr, de exemplu 0, 3, 6, 9 și 1, 4, 7 și 2, 5, 8, nu grupuri de câte 3.

## 5.11 Merge Sort {#511-the-merge-sort}

Ne îndreptăm acum atenția spre folosirea unei strategii divide et impera ca mod de a îmbunătăți performanța algoritmilor de sortare. Primul algoritm pe care îl vom studia este **Merge Sort**. Merge Sort este un algoritm recursiv care împarte în mod repetat o listă în două. Dacă lista este goală sau are un singur element, este sortată prin definiție (cazul de bază). Dacă lista are mai mult de un element, împărțim lista și apelăm recursiv Merge Sort pe ambele jumătăți. După ce cele două jumătăți sunt sortate, se face operația fundamentală, numită **interclasare** (merge). Interclasarea este procesul prin care luăm două liste sortate mai mici și le combinăm într-o singură listă nouă, sortată. [Figura 5.11.1](#mergesorta) arată binecunoscuta noastră listă de exemplu în timp ce este împărțită de `merge_sort`. [Figura 5.11.2](#mergesortb) arată listele simple, acum sortate, în timp ce sunt interclasate la loc.

![Figura 10: Împărțirea listei în Merge Sort](pictures/searching-and-sorting/mergesortA.png "Figura 5.11.1. Figura 10: Împărțirea listei în Merge Sort")

![Figura 11: Listele în timp ce sunt interclasate](pictures/searching-and-sorting/mergesortB.png "Figura 5.11.2. Figura 11: Listele în timp ce sunt interclasate")

Funcția `merge_sort` arătată în [Listing 5.11.3](#511-the-merge-sort) începe prin a pune întrebarea cazului de bază. Dacă lungimea listei este mai mică sau egală cu unu, atunci avem deja o listă sortată și nu mai e nevoie de altă prelucrare. Dacă, pe de altă parte, lungimea este mai mare decât unu, folosim operația `slice` din Python ca să extragem jumătățile din stânga și din dreapta. E important de observat că lista s-ar putea să nu aibă un număr par de elemente. Asta nu contează, pentru că lungimile vor diferi cu cel mult unu.

```python title="Listing 5.11.3."
def merge_sort(a_list):
    print("Splitting", a_list)
    if len(a_list) > 1:
        mid = len(a_list) // 2
        left_half = a_list[:mid]
        right_half = a_list[mid:]

        merge_sort(left_half)
        merge_sort(right_half)

        i, j, k = 0, 0, 0
        while i < len(left_half) and j < len(right_half):
            if left_half[i] <= right_half[j]:
                a_list[k] = left_half[i]
                i = i + 1
            else:
                a_list[k] = right_half[j]
                j = j + 1
            k = k + 1

        while i < len(left_half):
            a_list[k] = left_half[i]
            i = i + 1
            k = k + 1

        while j < len(right_half):
            a_list[k] = right_half[j]
            j = j + 1
            k = k + 1
    print("Merging", a_list)


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
merge_sort(a_list)
print(a_list)
```

După ce funcția `merge_sort` este apelată pe jumătatea din stânga și pe jumătatea din dreapta (liniile 8–9), se presupune că ele sunt sortate. Restul funcției (liniile 11–29) se ocupă de interclasarea celor două liste sortate mai mici într-o listă sortată mai mare. Observă că operația de interclasare pune elementele înapoi în lista originală (`a_list`) unul câte unul, luând în mod repetat cel mai mic element din listele sortate. Observă că condiția din linia 13 (`left_half[i] <= right_half[j]`) asigură că algoritmul este stabil. Un **algoritm stabil** păstrează ordinea elementelor duplicate dintr-o listă și este preferat în cele mai multe cazuri.

Funcției `merge_sort` i-am adăugat o instrucțiune `print` (linia 2) ca să arate conținutul listei sortate la începutul fiecărui apel. Mai există o instrucțiune `print` (linia 30) care arată procesul de interclasare. Transcrierea arată rezultatul execuției funcției pe lista noastră de exemplu. Observă că lista cu 44, 55 și 20 nu se va împărți în mod egal. Prima împărțire dă `[44]`, iar a doua dă `[55, 20]`. Se vede ușor cum procesul de împărțire produce până la urmă o listă care poate fi interclasată imediat cu alte liste sortate.

Ca să analizăm funcția `merge_sort`, trebuie să luăm în considerare cele două procese distincte din care este formată implementarea ei. Mai întâi, lista este împărțită în jumătăți. Am calculat deja (la căutarea binară) că putem împărți o listă în două de $\log{n}$ ori, unde $n$ este lungimea listei. Al doilea proces este interclasarea. Fiecare element din listă va fi până la urmă prelucrat și pus în lista sortată. Deci operația de interclasare care produce o listă de dimensiune $n$ are nevoie de $n$ operații. Rezultatul acestei analize este că avem $\log{n}$ împărțiri, fiecare costând $n$, pentru un total de $n\log{n}$ operații. Merge Sort este un algoritm $O(n\log{n})$.

Amintește-ți că operatorul de slice este $O(k)$, unde $k$ este dimensiunea slice-ului. Ca să garantăm că `merge_sort` va fi $O(n\log n)$, va trebui să renunțăm la operatorul de slice. Din nou, asta este posibil dacă dăm pur și simplu, împreună cu lista, indicii de început și de sfârșit când facem apelul recursiv. Lăsăm asta ca exercițiu.

E important de observat că funcția `merge_sort` are nevoie de spațiu în plus ca să țină cele două jumătăți pe măsură ce sunt extrase cu operațiile de slice. Acest spațiu în plus poate fi un factor critic dacă lista este mare și poate face această sortare problematică atunci când lucrăm cu seturi mari de date.

### Verifică-te {#self-check-7}

**1.** Q-3: Având următoarea listă de numere:\
\[21, 1, 26, 45, 29, 28, 2, 9, 16, 49, 39, 27, 43, 34, 46, 40\]\
care răspuns arată lista de sortat după 3 apeluri recursive ale lui mergesort?

- A. \[16, 49, 39, 27, 43, 34, 46, 40\]
- B. \[21,1\]
- C. \[21, 1, 26, 45\]
- D. \[21\]

> [!NOTE] Răspuns
> Răspunsul corect: B.
>
> - A. Aceasta este a doua jumătate a listei.
> - B. Da, mergesort va continua să se miște recursiv spre începutul listei până dă de un caz de bază.
> - C. Amintește-ți că mergesort nu lucrează pe jumătatea din dreapta a listei până când jumătatea din stânga nu este complet sortată.
> - D. Aceasta este lista după 4 apeluri recursive

**2.** Q-4: Având următoarea listă de numere:\
\[21, 1, 26, 45, 29, 28, 2, 9, 16, 49, 39, 27, 43, 34, 46, 40\]\
care răspuns arată primele două liste care vor fi interclasate?

- A. \[21, 1\] și \[26, 45\]
- B. \[\[1, 2, 9, 21, 26, 28, 29, 45\] și \[16, 27, 34, 39, 40, 43, 46, 49\]
- C. \[21\] și \[1\]
- D. \[9\] și \[16\]

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Primele două liste interclasate vor fi liste din cazul de bază; încă nu am ajuns la un caz de bază.
> - B. Acestea vor fi ultimele două liste interclasate
> - C. Listele \[21\] și \[1\] sunt primele două cazuri de bază la care ajunge mergesort și, prin urmare, vor fi primele două liste interclasate.
> - D. Deși 9 și 16 sunt unul lângă altul, ele sunt în jumătăți diferite ale listei, începând cu prima împărțire.

## 5.12 Quicksort {#512-the-quicksort}

**Quicksort** folosește divide et impera ca să obțină aceleași avantaje ca Merge Sort, fără să folosească spațiu de stocare în plus. În schimb însă, se poate întâmpla ca lista să nu fie împărțită în două jumătăți. Când se întâmplă asta, vom vedea că performanța scade.

Quicksort alege mai întâi o valoare, numită **valoare pivot**. Deși există multe moduri diferite de a alege valoarea pivot, noi vom folosi pur și simplu primul element din listă. Rolul valorii pivot este să ajute la împărțirea listei. Poziția reală în care trebuie să stea valoarea pivot în lista sortată finală, numită de obicei **punct de împărțire**, va fi folosită ca să împartă lista pentru apelurile următoare ale lui Quicksort.

[Figura 5.12.1](#firstsplit) arată că 54 va fi prima noastră valoare pivot. Pentru că ne-am uitat deja de câteva ori la acest exemplu, știm că 54 va ajunge până la urmă în poziția în care se află acum 31. Urmează procesul de **partiționare**. El va găsi punctul de împărțire și, în același timp, va muta celelalte elemente în partea potrivită a listei, după cum sunt mai mici sau mai mari decât valoarea pivot.

![Figura 12: Prima valoare pivot pentru Quicksort](pictures/searching-and-sorting/firstsplit.png "Figura 5.12.1. Figura 12: Prima valoare pivot pentru Quicksort")

Partiționarea începe prin a pune doi marcatori de poziție (să-i numim `left_mark` și `right_mark`) la începutul și la sfârșitul elementelor rămase din listă (pozițiile 1 și 8 din [Figura 5.12.2](#partitiona)). Scopul procesului de partiționare este să mute elementele care sunt în partea greșită față de valoarea pivot, apropiindu-se în același timp de punctul de împărțire. [Figura 5.12.2](#partitiona) arată acest proces în timp ce căutăm poziția lui 54.

![Figura 13: Găsirea punctului de împărțire pentru 54](pictures/searching-and-sorting/partitionA.png "Figura 5.12.2. Figura 13: Găsirea punctului de împărțire pentru 54")

Începem prin a-l mări pe `left_mark` până găsim o valoare mai mare decât valoarea pivot. Apoi îl micșorăm pe `right_mark` până găsim o valoare mai mică decât valoarea pivot. În acest punct am descoperit două elemente care nu sunt la locul lor față de punctul de împărțire final. În exemplul nostru, asta se întâmplă la 93 și 20. Acum putem interschimba aceste două elemente și apoi putem repeta procesul.

În punctul în care `right_mark` devine mai mic decât `left_mark`, ne oprim. Poziția lui `right_mark` este acum punctul de împărțire. Valoarea pivot poate fi interschimbată cu conținutul punctului de împărțire și acum valoarea pivot este la locul ei ([Figura 5.12.3](#partitionb)). În plus, toate elementele din stânga punctului de împărțire sunt mai mici decât valoarea pivot, iar toate elementele din dreapta punctului de împărțire sunt mai mari decât valoarea pivot. Lista poate fi acum împărțită în punctul de împărțire, iar Quicksort poate fi apelat recursiv pe cele două jumătăți.

![Figura 14: Terminarea procesului de partiționare pentru găsirea punctului de împărțire pentru 54](pictures/searching-and-sorting/partitionB.png "Figura 5.12.3. Figura 14: Terminarea procesului de partiționare pentru găsirea punctului de împărțire pentru 54")

Funcția `quick_sort` arătată în [Listing 5.12.4](#512-the-quicksort) apelează o funcție recursivă, `quick_sort_helper`. `quick_sort_helper` începe cu același caz de bază ca Merge Sort. Dacă lungimea listei este mai mică sau egală cu unu, lista este deja sortată. Dacă este mai mare, atunci poate fi partiționată și sortată recursiv. Funcția `partition` implementează procesul descris mai devreme.

```python title="Listing 5.12.4."
def quick_sort(a_list):
    quick_sort_helper(a_list, 0, len(a_list) - 1)


def quick_sort_helper(a_list, first, last):
    if first < last:
        split = partition(a_list, first, last)
        quick_sort_helper(a_list, first, split - 1)
        quick_sort_helper(a_list, split + 1, last)


def partition(a_list, first, last):
    pivot_val = a_list[first]
    left_mark = first + 1
    right_mark = last
    done = False

    while not done:
        while left_mark <= right_mark and a_list[left_mark] <= pivot_val:
            left_mark = left_mark + 1
        while left_mark <= right_mark and a_list[right_mark] >= pivot_val:
            right_mark = right_mark - 1
        if right_mark < left_mark:
            done = True
        else:
            a_list[left_mark], a_list[right_mark] = (
                a_list[right_mark],
                a_list[left_mark],
            )
    a_list[first], a_list[right_mark] = a_list[right_mark], a_list[first]

    return right_mark


a_list = [54, 26, 93, 17, 77, 31, 44, 55, 20]
quick_sort(a_list)
print(a_list)
```

Ca să analizăm funcția `quick_sort`, observă că, pentru o listă de lungime $n$, dacă partiționarea are loc mereu la mijlocul listei, vor fi din nou $\log{n}$ împărțiri. Ca să găsim punctul de împărțire, fiecare dintre cele $n$ elemente trebuie comparat cu valoarea pivot. Rezultatul este $n\log{n}$. În plus, nu e nevoie de memorie în plus, ca la procesul Merge Sort.

Din păcate, în cazul cel mai rău, punctele de împărțire s-ar putea să nu fie la mijloc și pot fi foarte deplasate spre stânga sau spre dreapta, lăsând o împărțire foarte inegală. În acest caz, sortarea unei liste de $n$ elemente se împarte în sortarea unei liste de 0 elemente și a unei liste de $n - 1$ elemente. Apoi sortarea unei liste de $n - 1$ se împarte într-o listă de dimensiune 0 și o listă de dimensiune $n - 2$ și așa mai departe. Rezultatul este o sortare $O(n^{2})$, cu tot costul suplimentar pe care îl cere recursivitatea.

Am spus mai devreme că există moduri diferite de a alege valoarea pivot. Mai exact, putem încerca să reducem din riscul unei împărțiri inegale folosind o tehnică numită **mediana din trei**. Ca să alegem valoarea pivot, ne vom uita la primul element, la elementul din mijloc și la ultimul element din listă. În exemplul nostru, acestea sunt 54, 77 și 20. Acum alegem valoarea mediană, în cazul nostru 54, și o folosim ca valoare pivot (desigur, aceasta a fost valoarea pivot pe care am folosit-o de la început). Ideea este că, în cazul în care primul element din listă nu ar trebui să stea spre mijlocul listei, mediana din trei va alege o valoare de „mijloc” mai bună. Asta va fi utilă mai ales când lista originală este deja oarecum sortată. Lăsăm ca exercițiu implementarea acestui mod de alegere a valorii pivot.

### Verifică-te {#self-check-8}

**1.** Q-3: Având următoarea listă de numere \[14, 17, 13, 15, 19, 10, 3, 16, 9, 12\], care răspuns arată conținutul listei după a doua partiționare conform algoritmului Quicksort?

- A. \[9, 3, 10, 13, 12\]
- B. \[9, 3, 10, 13, 12, 14\]
- C. \[9, 3, 10, 13, 12, 14, 17, 16, 15, 19\]
- D. \[9, 3, 10, 13, 12, 14, 19, 16, 15, 17\]

> [!NOTE] Răspuns
> Răspunsul corect: D.
>
> - A. E important să-ți amintești că Quicksort lucrează pe toată lista și o sortează pe loc.
> - B. Amintește-ți că Quicksort lucrează pe toată lista și o sortează pe loc.
> - C. Prima partiționare lucrează pe toată lista, iar a doua partiționare lucrează pe partiția din stânga, nu pe cea din dreapta.
> - D. Prima partiționare lucrează pe toată lista, iar a doua partiționare lucrează pe partiția din stânga.

**2.** Q-4: Având următoarea listă de numere \[1, 20, 11, 5, 2, 9, 16, 14, 13, 19\], care ar fi prima valoare pivot folosind metoda medianei din 3?

- A. 1
- B. 9
- C. 16
- D. 19

> [!NOTE] Răspuns
> Răspunsul corect: B.
>
> - A. Cele trei numere folosite la alegerea pivotului sunt 1, 9, 19. 1 nu este mediana și ar fi o alegere foarte proastă pentru pivot, pentru că este cel mai mic număr din listă.
> - B. Bravo.
> - C. Deși 16 ar fi mediana lui 1, 16, 19, mijlocul este la len(list) // 2.
> - D. Cele trei numere folosite la alegerea pivotului sunt 1, 9, 19. 9 este mediana. 19 ar fi o alegere proastă, pentru că este aproape cel mai mare.

**3.** Q-5: Care dintre următorii algoritmi de sortare sunt garantat O(n log n) chiar și în cazul cel mai rău?

- A. Shell Sort
- B. Quick Sort
- C. Merge Sort
- D. Insertion Sort

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Shell Sort este cam \`\`n^1.5\`\`
> - B. Quicksort poate fi O(n log n), dar dacă pivoții nu sunt bine aleși și lista este așezată tocmai prost, poate fi O(n^2).
> - C. Merge Sort este singurul garantat O(n log n) chiar și în cazul cel mai rău. Prețul este că Merge Sort folosește mai multă memorie.
> - D. Insertion Sort este \`\`O(n^2)\`\`

## 5.13 Rezumat {#513-summary}

- O căutare secvențială este $O(n)$ atât pentru listele ordonate, cât și pentru cele neordonate.
- O căutare binară într-o listă ordonată este $O(\log{n})$ în cazul cel mai rău.
- Tabelele hash pot oferi căutare în timp constant.
- Bubble Sort, Selection Sort și Insertion Sort sunt algoritmi $O(n^{2})$.
- Shell Sort îmbunătățește Insertion Sort sortând subliste formate cu un increment. Se situează între $O(n)$ și $O(n^{2})$.
- Merge Sort este $O(n \log{n})$, dar are nevoie de spațiu în plus pentru procesul de interclasare.
- Quicksort este $O(n \log{n})$, dar poate ajunge la $O(n^{2})$ dacă punctele de împărțire nu sunt aproape de mijlocul listei. Nu are nevoie de spațiu în plus.

## 5.14 Termeni cheie {#514-key-terms}

**Tabelul 5.14.1.**

|  |  |  |
| --- | --- | --- |
| căutare binară | Insertion Sort | valoare pivot |
| Bubble Sort | sondare liniară | sondare pătratică |
| înlănțuire | factor de încărcare | Quicksort |
| grupare | map | rehashing |
| coliziune | mediana din trei | Selection Sort |
| rezolvarea coliziunilor | interclasare | căutare secvențială |
| metoda împăturirii | Merge Sort | Shell Sort |
| gap | metoda mijlocului pătratului | short bubble |
| funcție hash | adresare deschisă | slot |
| tabel hash | partiționare | punct de împărțire |
| hashing | funcție hash perfectă | algoritm stabil |
