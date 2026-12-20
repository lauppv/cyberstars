# 8 Subiecte avansate {#8-advanced-topics}

## 8.1 Obiective {#81-objectives}

- Să explorezi mai departe și să extinzi o serie de idei prezentate mai devreme.
- Să poți implementa o listă înlănțuită.
- Să înțelegi algoritmul RSA pentru criptarea cu cheie publică, folosind câteva funcții matematice recursive.
- Să înțelegi comportamentul așteptat al unui skip list, ca implementare alternativă pentru dicționare.
- Să înțelegi octree-urile și folosirea lor în procesarea imaginilor.
- Să înțelegi căutarea unui string într-un text ca pe o problemă de grafuri.

## 8.2 Încă o privire asupra listelor din Python {#82-python-lists-revisited}

În [Capitolul 2](algorithm-analysis.md) am introdus câteva limite de performanță Big-O pentru tipul de date listă din Python. Însă nu aveam încă cunoștințele necesare ca să înțelegem cum își implementează Python tipul de date listă. În [Capitolul 3](basic-data-structures.md) ai învățat să implementezi o listă înlănțuită folosind tiparul cu noduri și referințe. Totuși, implementarea cu noduri și referințe tot nu se ridica la performanța listei din Python. În această secțiune ne vom uita la principiile din spatele implementării listei din Python. E important să înțelegi că această implementare nu va fi aceeași cu cea din Python, pentru că lista reală din Python este implementată în limbajul de programare C. Ideea acestei secțiuni este să folosim Python ca să arătăm ideile cheie, nu să înlocuim implementarea din C.

Cheia implementării listei în Python este folosirea unui tip de date numit *array*, des întâlnit în C, C++, Java și multe alte limbaje de programare. Array-ul este foarte simplu și poate stoca un singur fel de date. De exemplu, poți avea un array de numere întregi sau un array de numere cu virgulă mobilă, dar nu le poți amesteca pe cele două în același array. Array-ul suportă doar două operații: accesarea prin index și atribuirea la un index al array-ului.

Cel mai bine e să te gândești la un array ca la un bloc continuu de octeți din memoria calculatorului. Acest bloc este împărțit în bucăți de $n$ octeți, unde $n$ depinde de tipul de date stocat în array. [Figura 8.2.1](#array) ilustrează ideea unui array dimensionat ca să țină șase valori cu virgulă mobilă.

![Un array de numere cu virgulă mobilă](pictures/advanced-topics/array.png "Figura 8.2.1. Un array de numere cu virgulă mobilă")

În Python, fiecare număr cu virgulă mobilă folosește 16 1 octeți de memorie. Așa că array-ul din [Figura 8.2.1](#array) folosește în total 96 2 octeți. Adresa de bază este locul din memorie unde începe array-ul. Ai mai văzut adrese în Python, pentru diverse obiecte pe care le-ai definit. De exemplu: `<__main__.Foo object at 0x5eca30>` arată că obiectul `Foo` este stocat la adresa de memorie `0x5eca30`. Adresa este foarte importantă, pentru că un array implementează operatorul de indexare cu un calcul foarte simplu:

```text
item_address = base_address + index * size_of_object
```

De exemplu, să presupunem că array-ul nostru începe la locația `0x000040`, adică 64 în zecimal. Ca să calculăm locația obiectului de pe poziția 4 din array, facem pur și simplu calculul: $64 + 4 \cdot 8 = 96$. E clar că un astfel de calcul este $O(1)$. Bineînțeles, asta vine cu niște riscuri. Mai întâi, pentru că dimensiunea unui array este fixă, nu poți adăuga la nesfârșit lucruri la capătul array-ului fără consecințe serioase. Apoi, în unele limbaje, ca C, limitele array-ului nici măcar nu sunt verificate, așa că, deși array-ul tău are doar șase elemente, atribuirea unei valori la indexul 7 nu va produce o eroare la rulare. Cum îți poți imagina, asta poate cauza probleme mari, greu de depistat. În sistemul de operare Linux, accesarea unei valori aflate în afara limitelor unui array produce adesea mesajul de eroare destul de puțin lămuritor „segmentation violation”.

Strategia generală pe care o folosește Python ca să implementeze o listă înlănțuită cu ajutorul unui array este următoarea:

- Python folosește un array care ține referințe (numite *pointeri* în C) la alte obiecte.
- Python folosește o strategie numită *supraalocare* (*over-allocation*), ca să aloce un array cu loc pentru mai multe obiecte decât e nevoie la început.
- Când array-ul inițial se umple în sfârșit, se supraalocă un array nou, mai mare, iar conținutul array-ului vechi este copiat în cel nou.

Consecințele acestei strategii sunt destul de uimitoare. Hai să vedem întâi care sunt, înainte să ne apucăm de implementare sau să demonstrăm ceva.

- Accesarea unui element de pe o anumită poziție este $O(1)$.
- Adăugarea la listă este în medie $O(1)$, dar $O(n)$ în cazul cel mai rău.
- Scoaterea de la capătul listei este $O(1)$.
- Ștergerea unui element din listă este $O(n)$.
- Inserarea unui element pe o poziție oarecare este $O(n)$.

Hai să vedem cum funcționează strategia descrisă mai sus pentru o implementare foarte simplă. Pentru început vom implementa doar constructorul, o metodă `__resize` și metoda `append`. Vom numi această clasă `ArrayList`. În constructor va trebui să inițializăm două variabile de instanță. Prima va ține evidența dimensiunii array-ului curent; o vom numi `max_size`. A doua variabilă de instanță va ține evidența capătului curent al listei; pe aceasta o vom numi `last_index`. Pentru că Python nu are un tip de date array, vom folosi o listă ca să simulăm un array. [Listing 8.2.2](#82-python-lists-revisited) conține codul primelor trei metode ale clasei `ArrayList`. Observă că metoda constructor inițializează cele două variabile de instanță descrise mai sus și apoi creează un array cu zero elemente, numit `my_array`. Constructorul creează și o variabilă de instanță numită `size_exponent`. Vom înțelege în curând cum este folosită această variabilă.

```python title="Listing 8.2.2."
class ArrayList:
  def __init__(self):
      self.size_exponent = 0
      self.max_size = 0
      self.last_index = 0
      self.my_array = []

  def append(self, val):
      if self.last_index > self.max_size - 1:
          self.__resize()
      self.my_array[self.last_index] = val
      self.last_index += 1

  def __resize(self):
      new_size = 2 ** self.size_exponent
      print("new_size = ", new_size)
      new_array = [0] * new_size
      for i in range(self.max_size):
          new_array[i] = self.my_array[i]

      self.max_size = new_size
      self.my_array = new_array
      self.size_exponent += 1
```

Apoi vom implementa metoda `append`. Primul lucru pe care îl face `append` este să verifice condiția în care `last_index` este mai mare decât numărul de poziții de index disponibile în array (linia ). Dacă așa stau lucrurile, se apelează `__resize`. Observă că folosim convenția cu dublu underscore ca să facem metoda `resize` privată. După ce array-ul este redimensionat, noua valoare este adăugată în listă la `last_index`, iar `last_index` crește cu unu.

Metoda `resize` calculează o dimensiune nouă pentru array folosind $2 ^ {size\_exponent}$. Există multe metode care ar putea fi folosite pentru redimensionarea array-ului. Unele implementări dublează de fiecare dată dimensiunea array-ului, cum facem noi aici, unele folosesc un multiplicator de 1,5, iar altele folosesc puteri ale lui doi. Python folosește un multiplicator de 1,125 plus o constantă. Dezvoltatorii Python au gândit această strategie ca pe un compromis bun pentru calculatoare cu viteze diferite ale procesorului și ale memoriei. Strategia din Python duce la un șir de dimensiuni ale array-ului de $0, 4, 8, 16, 24, 32, 40, 52, 64, 76\ldots$ . Dublarea dimensiunii array-ului duce la ceva mai mult spațiu irosit la un moment dat, dar este mult mai ușor de analizat. După ce s-a alocat un array nou, valorile din lista veche trebuie copiate în array-ul nou; asta se face în bucla care începe la linia În fine, valorile `max_size` și `last_index` trebuie actualizate, `size_exponent` trebuie incrementat, iar `new_array` este salvat ca `self.my_array`. Într-un limbaj ca C, vechiul bloc de memorie la care se referea `self.my_array` ar fi returnat explicit sistemului ca să fie refolosit. Însă amintește-ți că, în Python, obiectele la care nu se mai referă nimic sunt curățate automat de algoritmul de garbage collection.

Înainte să mergem mai departe, hai să analizăm de ce această strategie ne dă o performanță medie $O(1)$ pentru `append`. Cheia este să observi că, de cele mai multe ori, costul adăugării unui element, $c_i$, este 1. Singurul moment în care operația este mai costisitoare este atunci când `last_index` este o putere a lui 2. Când `last_index` este o putere a lui 2, costul adăugării unui element este $O(last\_index)$. Putem rezuma costul inserării elementului $i_{th}$ astfel:

$$
c_i =
\begin{cases}
\text{ if } i \text{ is a power of 2} \\
\text{ otherwise}
\end{cases}
$$

Pentru că costul mare al copierii a `last_index` elemente apare relativ rar, împrăștiem costul, adică îl *amortizăm*, peste toate adăugările. Când facem asta, costul unei inserări oarecare iese în medie $O(1)$. De exemplu, să luăm cazul în care ai adăugat deja patru elemente. Fiecare dintre aceste patru adăugări te costă doar o operație, ca să stochezi elementul în array-ul care fusese deja alocat pentru patru elemente. Când se adaugă al cincilea element, se alocă un array nou de dimensiune 8 și se copiază cele patru elemente vechi. Dar acum ai loc în array pentru încă patru adăugări ieftine. Matematic, putem arăta asta astfel:

$$
\begin{aligned}
cost_{total} &= n + \sum_{j=0}^{\log_2{n}}{2^j}  \\
&= n + 2n \\
&= 3n \\
\end{aligned}
$$

Suma din ecuația anterioară poate nu ți se pare evidentă, așa că hai să ne gândim puțin mai mult la ea. Suma merge de la zero la $\log_2{n}$. Limita de sus a sumei ne spune de câte ori trebuie să dublăm dimensiunea array-ului. Termenul $2^j$ ține cont de copierile pe care trebuie să le facem când array-ul este dublat. Pentru că costul total pentru adăugarea a n elemente este $3n$, costul pentru un singur element este $3n/n = 3$. Pentru că acest cost este o constantă, spunem că este $O(1)$. Acest tip de analiză se numește **analiză amortizată** și este foarte util în analiza algoritmilor mai avansați.

Acum să trecem la operatorii de indexare. [Listing 8.2.3](#82-python-lists-revisited) arată implementarea noastră în Python pentru accesarea prin index și atribuirea la o poziție din array. Amintește-ți că am discutat mai sus că calculul necesar pentru a găsi locația din memorie a elementului $i_{th}$ dintr-un array este o expresie aritmetică simplă, $O(1)$. Chiar și limbaje ca C ascund acest calcul în spatele unui operator de indexare frumos, așa că în acest caz C și Python arată foarte asemănător. De fapt, în Python e foarte greu să obții locația reală din memorie a unui obiect ca să o folosești într-un astfel de calcul, așa că ne vom baza pur și simplu pe operatorul de indexare al listei. Ca să te convingi, poți oricând să iei codul sursă al lui Python și să te uiți în fișierul `listobject.c`.

```python title="Listing 8.2.3."
def __getitem__(self, idx):
    if idx < self.last_index:
        return self.my_array[idx]
    raise LookupError("index out of bounds")

def __setitem__(self, idx, val):
    if idx < self.last_index:
        self.my_array[idx] = val
    raise LookupError("index out of bounds")
```

În fine, hai să ne uităm la una dintre operațiile pe liste mai costisitoare, inserarea. Când inserăm un element într-un `ArrayList`, va trebui mai întâi să mutăm tot ce se află în listă la punctul de inserare și după el cu o poziție de index înainte, ca să facem loc elementului pe care îl inserăm. Procesul este ilustrat în [Figura 8.2.4](#insertarray).

![Inserarea lui 27.1 la indexul 2 într-un ArrayList](pictures/advanced-topics/insertArray.png "Figura 8.2.4. Inserarea lui 27.1 la indexul 2 într-un ArrayList")

Cheia unei implementări corecte a lui `insert` este să-ți dai seama că, atunci când muți valori în array, nu vrei să suprascrii date importante. Felul în care faci asta este să lucrezi de la capătul listei înapoi spre punctul de inserare, copiind datele înainte. Implementarea noastră pentru `insert` este arătată în codul de mai jos. Observă cum este construit `range` la linia astfel încât să copiem mai întâi datele existente în partea nefolosită a array-ului, iar apoi valorile următoare să fie copiate peste valorile vechi care au fost deja mutate. Dacă bucla ar fi început de la punctul de inserare și ar fi copiat acea valoare pe următoarea poziție de index din array, valoarea veche s-ar fi pierdut pentru totdeauna.

```text
def insert(self, idx, val):
    if self.last_index > self.max_size - 1:
        self.__resize()
    for i in range(self.last_index, idx - 1, -1):
        self.my_array[i + 1] = self.my_array[i]
    self.last_index += 1
    self.my_array[idx] = val
```

Performanța inserării este $O(n)$, pentru că în cazul cel mai rău vrem să inserăm ceva la indexul 0 și trebuie să mutăm întregul array cu o poziție înainte. În medie va trebui să mutăm doar jumătate din array, dar asta este tot $O(n)$. Poate vrei să te întorci la [Capitolul 3](basic-data-structures.md) ca să-ți amintești cum se fac toate aceste operații pe liste folosind noduri și referințe. Niciuna dintre implementări nu e bună sau greșită; pur și simplu au garanții de performanță diferite, care pot fi mai bune sau mai rele în funcție de tipul de aplicație pe care o scrii. În special, intenționezi să adaugi elemente mai ales la începutul listei sau aplicația ta adaugă elemente la capătul listei? Vei șterge elemente din listă sau doar vei adăuga elemente noi?

Mai sunt câteva operații interesante pe care nu le-am implementat încă pentru `ArrayList`, printre care: `pop`, `del`, `index` și posibilitatea de a itera prin `ArrayList`. Îți lăsăm aceste îmbunătățiri ale lui `ArrayList` ca exercițiu.

## 8.3 Încă o privire asupra recursivității {#83-recursion-revisited}

Una dintre cele mai obișnuite folosiri ale calculului numeric astăzi este în domeniul criptografiei. De fiecare dată când îți verifici contul bancar, intri pe un site securizat ca să cumperi ceva sau te autentifici pe calculator, folosești criptografie. În sens general, *criptografia* se ocupă cu criptarea și decriptarea informațiilor pe care nu vrei să le vadă alți oameni. În această secțiune ne vom uita la câteva funcții folosite în programarea criptografică de zi cu zi. În practică pot exista moduri mai rapide de a implementa aceste funcții, dar fiecare dintre ele are o implementare recursivă interesantă.

Algoritmii din această secțiune folosesc operatorul modulo din Python (%). Amintește-ți că $a \% b$ este ce rămâne după ce $a$ este împărțit la $b$, de exemplu $10 \% 7 = 3$. Când calculăm rezultatul oricărei expresii matematice modulo 10, singurele rezultate posibile sunt 0–9.

Una dintre cele mai vechi forme de criptografie folosea doar aritmetică modulară simplă. Ia, de exemplu, string-ul `"uryybjbeyq"`. Poți ghici ce mesaj este criptat? Listing \[lst\_enc\] îți arată funcția care a produs mesajul. Uită-te la cod și vezi dacă îți dai seama.

```text
def encrypt(m):
    s = "abcdefghijklmnopqrstuvwxyz"
    n = ""
    for i in m:
        j = (s.find(i) + 13) % 26
        n = n + s[j]
    return n
```

Funcția `encrypt` ilustrează o formă de criptare cunoscută drept cifrul lui Cezar. Mai este numită și ROT13, un nume ceva mai descriptiv. `encrypt` ia pur și simplu fiecare literă din mesaj și adună 13 la poziția ei în alfabet. Dacă poziția trece de capătul alfabetului, o ia de la început. Această trecere de la capăt la început se face ușor cu operatorul modulo. În plus, pentru că alfabetul are 26 de litere, această funcție este simetrică. Simetria ne permite să folosim funcția ca să criptăm și să decriptăm același mesaj. Dacă dai string-ul `"uryybjbeyg"` funcției `encrypt`, ea returnează `"helloworld"`.

Sunt posibile și rotații cu alte valori decât 13; însă ele nu sunt simetrice în ce privește criptarea și decriptarea. Asimetria ne-ar obliga să scriem un algoritm separat de decriptare, care scade valoarea rotației. În acest caz, am putea generaliza atât funcția `encrypt`, cât și funcția `decrypt`, ca să primească valoarea rotației ca parametru. În termeni criptografici, parametrul rotației se numește *cheie* și ar fi numărul de poziții cu care se face rotația. Având mesajul și cheia, algoritmii de criptare și decriptare își pot face treaba. Listing \[lst\_dec\_key\] arată algoritmul de decriptare care primește valoarea rotației ca parametru. Ca exercițiu, ar trebui să poți modifica Listing \[lst\_enc\] ca să accepte un parametru care specifică o cheie.

```text
def decrypt(m, k):
    s = "abcdefghijklmnopqrstuvwxyz"
    n = ""
    for i in m:
        j = (s.find(i) + 26 - k) % 26
        n = n + s[j]
    return n
```

Chiar dacă ții numărul `k` secret față de toată lumea în afară de persoana căreia îi trimiți mesajul, această formă simplă de criptare nu va opri pe nimeni prea mult timp să-ți fure secretele. În restul acestei secțiuni vom construi, pas cu pas, o formă de criptare mult mai sigură, algoritmul de **criptare cu cheie publică** RSA.

### 8.3.1 Teoreme de aritmetică modulară {#831-modular-arithmetic-theorems}

Dacă două numere, $a$ și $b$, dau același rest la împărțirea la $n$, spunem că $a$ și $b$ sunt „congruente modulo $n$”. Pe scurt, scriem $a \equiv~b~\pmod{n}$. Algoritmii din această secțiune folosesc trei teoreme importante:

1. Dacă $a \equiv b \pmod{n}$, atunci $\forall c, a + c \equiv b + c \pmod{n}$.
2. Dacă $a \equiv b \pmod{n}$, atunci $\forall c, ac \equiv bc \pmod{n}$.
3. Dacă $a \equiv b \pmod{n}$, atunci $\forall p, p > 0, a^p \equiv b^p \pmod{n}$.

### 8.3.2 Exponențierea modulară {#832-modular-exponentiation}

Să presupunem că vrem să aflăm ultima cifră a lui $3^{1,254,906}$. Nu numai că este o problemă de calcul mare, dar, folosind numerele întregi cu precizie arbitrară din Python, numărul are 598.743 de cifre! Tot ce vrem să știm este valoarea cifrei din dreapta. Sunt de fapt două probleme aici. Mai întâi, cum calculăm $x^n$ eficient? Apoi, cum putem calcula $x^n \pmod{p}$ fără să calculăm întâi toate cele 598.743 de cifre și abia apoi să ne uităm la ultima?

Răspunsul la a doua întrebare este simplu, dată fiind a treia teoremă de mai sus.

1. Inițializează rezultatul cu 1.
2. Repetă de $n$ ori:

   1. Înmulțește rezultatul cu $x$.
   2. Aplică operația modulo rezultatului.

Abordarea de mai sus face calculul mai simplu, pentru că ținem rezultatul mic, în loc să-l urmărim cu precizia lui completă. Însă ne putem descurca și mai bine cu o abordare recursivă.

$$
x^n =
\begin{cases}
(x \cdot x)^{ n/2 } & \text{if :math:`n` is even} \\
(x \cdot x^{n-1}) = x \cdot (x \cdot x)^{\lfloor n/2 \rfloor} & \text{if :math:`n` is odd}
\end{cases}
$$

Amintește-ți că, pentru un număr cu virgulă mobilă $n$, operația floor (partea întreagă), $\lfloor n \rfloor$, dă cel mai mare număr întreg mai mic decât $n$. Operatorul de împărțire întreagă din Python returnează partea întreagă a rezultatului împărțirii, așa că nu trebuie să facem nimic special în cod ca să obținem rezultatele pe care le vrem. Ecuația de mai sus ne dă o definiție recursivă foarte frumoasă pentru calculul lui $x^n$. Tot ce ne mai trebuie este un caz de bază. Amintește-ți că, pentru orice număr $x$, $x^0 = 1$. Pentru că micșorăm exponentul la fiecare apel recursiv, verificarea condiției $n = 0$ este un caz de bază bun.

```text
def modexp(x, n, p):
    if n == 0:
        return 1
    t = (x * x) % p
    tmp = modexp(t, n // 2, p)
    if n % 2 != 0:
        tmp = (tmp * x) % p
    return tmp
```

Observă că, în ecuația de mai sus, atât cazul par, cât și cel impar conțin factorul $(x \cdot x)^{\lfloor n/2 \rfloor}$, așa că îl calculăm necondiționat și îl păstrăm în variabila `tmp`. Mai observă că, pentru că lucrăm modulo `p`, aplicăm în continuare operatorul modulo la fiecare pas al calculului. Soluția din Listing \[lst\_pow\] ține rezultatul mic și folosește mult mai puține înmulțiri decât o abordare pur iterativă.

### 8.3.3 Cel mai mare divizor comun și inverse multiplicative {#833-the-greatest-common-divisor-and-multiplicative-inverses}

Un *invers multiplicativ* al unui număr întreg pozitiv $x$ modulo $m$ este orice număr $a$ pentru care $ax \equiv 1 \pmod{m}$. De exemplu, fie $x = 3$, $m = 7$ și $a = 5$; $3 \times 5 = 15$ și $15\ \%\ 7 = 1$, deci 5 este un invers multiplicativ al lui 3 modulo 7.

Ideea de invers multiplicativ în lumea aritmeticii modulare poate părea foarte derutantă la început. Cum l-am ales pe 5 în exemplul anterior? Este 5 singurul invers multiplicativ al lui 3 modulo 7? Au toate numerele $a$ un invers multiplicativ pentru orice $m$ dat?

Hai să ne uităm la un exemplu care poate lămuri prima întrebare: cum l-am ales pe 5 ca invers multiplicativ al lui 3 modulo 7? Uită-te la următoarea sesiune Python:

```text
>>> for i in range(1, 40):
...    if (3 * i) % 7 == 1:
...        print i
...
5
12
19
26
33
```

Acest mic experiment ne spune că există multe inverse multiplicative (modulo 7) pentru $x=3$ și $m = 7$, și anume $5, 12, 19, 26, 33$ și așa mai departe. Observi ceva interesant la acest șir? Fiecare număr din șir este cu doi mai mic decât un multiplu al lui șapte.

Au toate perechile de numere $x$ și $m$ un invers multiplicativ? Hai să ne uităm la alt exemplu. Să luăm $x=4$ și $m=8$. Dacă punem 4 și 8 în bucla din exemplul anterior, nu obținem nimic afișat. Dacă scoatem condiția și afișăm rezultatele lui $(4 \cdot i)\ \%\ 8$, obținem șirul $(0, 4, 0, 4, 0, 4\dots$). Aici avem un caz în care restul alternează iar și iar între 0 și 4. E clar că rezultatul nu va fi niciodată 1. Cum putem ști asta dinainte?

Răspunsul este că un număr $x$ are un invers multiplicativ modulo $m$ dacă și numai dacă $m$ și $x$ sunt prime între ele. Două numere sunt prime între ele dacă $gcd(m,x) = 1$. Amintește-ți că cel mai mare divizor comun (CMMDC, în engleză GCD) este cel mai mare număr întreg care divide ambele numere. Următoarea întrebare este: cum putem calcula cel mai mare divizor comun al unei perechi de numere?

Date fiind două numere $a$ și $b$, putem găsi CMMDC-ul scăzând în mod repetat $b$ din $a$ până când $a < b$. Când $a < b$, schimbăm rolurile lui $a$ și $b$. La un moment dat $a - b$ devine 0, așa că mai schimbăm o dată $a$ și $b$ între ele. În acel punct avem $gcd(a, 0) = a$. Acest algoritm a fost descris pentru prima dată acum mai bine de 2.000 de ani și se numește algoritmul lui Euclid.

Din punctul de vedere al proiectării algoritmilor recursivi, algoritmul lui Euclid este foarte direct. Cazul de bază este atunci când $b = 0$. Există două posibilități pentru un apel recursiv: când $a < b$, schimbăm $a$ și $b$ între ele și facem un apel recursiv. Altfel, putem face un apel recursiv dând $a - b$ în locul lui $a$. Algoritmul lui Euclid este arătat în Listing \[lst\_gcd1\].

```text
def gcd(a, b):
    if b == 0:
        return a
    elif a < b:
        return gcd(b, a)
    return gcd(a - b, b)
```

Deși algoritmul lui Euclid este destul de ușor de înțeles și de programat, nu este atât de eficient pe cât ne-am dori, mai ales dacă $a >> b$. Din nou, aritmetica modulară ne sare în ajutor. Observă că rezultatul ultimei scăderi (când $a - b < b$) este de fapt același lucru cu restul împărțirii lui $a$ la $b$. Ținând cont de asta, putem renunța la toate scăderile și putem combina schimbarea lui $a$ cu $b$ într-un singur apel recursiv. Un algoritm revizuit este arătat în Listing \[lst\_gcd2\].

```text
def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)
```

Acum că avem un mod de a ști dacă două numere $x$ și $m$ vor avea un invers multiplicativ, următoarea noastră sarcină este să scriem un algoritm eficient care calculează inversul. Să presupunem că, pentru orice pereche de numere $x$ și $y$, am putea calcula atât $gcd(x,y)$, cât și o pereche de numere întregi $a$ și $b$ pentru care $d = gcd(x, y) = ax + by$. De exemplu, $1 = gcd(3, 7) = -2 \times 3 + 1 \times 7$, deci aici $a = -2$ și $b = 1$ sunt valori posibile pentru $a$ și $b$. În loc de niște numere oarecare $x$ și $y$, hai să folosim $m$ și $x$ din exemplele anterioare. Acum avem $1 = gcd(m, x) = am + bx$. Din discuția de la începutul acestei secțiuni știm că $bx = 1 \mod{m}$, deci $b$ este un invers multiplicativ al lui $x$ modulo $m$.

Am redus problema calculării inverselor la problema găsirii numerelor întregi $a$ și $b$ care satisfac ecuația $d = gcd(x, y) = ax + by$. Pentru că am început această problemă cu algoritmul CMMDC, o putem termina tot cu o extensie a acestui algoritm. Vom lua două numere $x >= y$ și vom returna un tuplu $(d, a, b)$ pentru care $d = gcd(x, y)$ și $d = ax + by$. Extensia algoritmului lui Euclid este arătată în Listing \[lst\_gcd3\].

```text
def ext_gcd(x, y):
    if y == 0:
        return (x, 1, 0)
    else:
        (d, a, b) = ext_gcd(y, x % y)
        return (d, b, a - (x // y) * b)
```

Observă că, atunci când ajungem la cazul de bază $y = 0$, returnăm $d = x$, exact ca în algoritmul original al lui Euclid. Însă returnăm încă două valori, $a =1$ și $b = 0$. Împreună, aceste trei valori satisfac ecuația $d = ax + by$. Dacă $y > 0$, calculăm recursiv valorile $(d, a, b)$ pentru care $d = gcd(y, x \mod{y})$ și $d = ay + b(x \mod{y})$. Ca în algoritmul original, $d = gcd(x, y)$. Dar ce facem cu celelalte două valori, $a$ și $b$? Știm că $a$ și $b$ trebuie să fie numere întregi, așa că să le numim $A$ și $B$. Mai mult, știm că $d = Ax + By$. Ca să aflăm cât trebuie să fie $A$ și $B$, hai să rearanjăm ecuația astfel:

$$
\begin{aligned}
d = & ay + b(x \mod{y}) \\
= & ay + b(x - \lfloor x / y \rfloor y) \\
= & bx + (a - \lfloor x / y \rfloor b)y\end{aligned}
$$

Observă înlocuirea făcută pe a doua linie, $x \mod{y} = x - \lfloor x / y \rfloor$. Ea este corectă, pentru că așa am calcula în mod normal restul lui x / y ($x \mod{y}$). Uitându-ne la ecuația rearanjată, vedem că $A = b$ și $B = a - \lfloor x / y \rfloor b$. Observă că exact asta face linia ! Ca să verifici, observă că la fiecare pas de returnare din algoritm valorile returnate satisfac ecuația $d = ax + by$. Ca să înțelegem cum funcționează algoritmul nostru extins pentru CMMDC, hai să pornim de la un exemplu: fie $x = 25$ și $y = 9$. Figura 1 ilustrează apelurile și valorile returnate ale funcției recursive.

![Arborele de apeluri pentru algoritmul CMMDC extins](pictures/advanced-topics/gcd-call.png "Figura 8.3.1. Arborele de apeluri pentru algoritmul CMMDC extins")

### 8.3.4 Algoritmul RSA {#834-rsa-algorithm}

Acum avem toate uneltele de care avem nevoie ca să scriem algoritmul de criptare RSA. **Algoritmul RSA** este poate cel mai ușor de înțeles dintre toți algoritmii de criptare cu cheie publică. Criptografia cu cheie publică a fost inventată de Whitfield Diffie și Martin Hellman și, independent, de Ralph Merkle. Contribuția majoră a criptografiei cu cheie publică a fost ideea că cheile pot veni în perechi: o cheie de criptare care transformă mesajul în clar (plaintext) în text cifrat (ciphertext) și o cheie de decriptare care transformă textul cifrat înapoi în text în clar. Cheile funcționează doar într-un sens, astfel încât un mesaj criptat cu cheia privată poate fi decriptat doar cu cheia publică și invers.

RSA își trage securitatea din dificultatea factorizării numerelor mari. Cheile publică și privată sunt obținute dintr-o pereche de numere prime mari (de 100–200 de cifre). Pentru că numerele întregi lungi sunt native în Python, acesta este un algoritm amuzant și ușor de implementat.

Ca să generezi cele două chei, alege două numere prime mari, $p$ și $q$. Apoi calculează produsul

$$
n = p \times q
$$

Pasul următor este să alegi la întâmplare cheia de criptare $e$, astfel încât $e$ și $(p - 1) \times (q - 1)$ să fie prime între ele; adică

$$
gcd(e, (p - 1) \times (q-1)) = 1
$$

În fine, cheia de decriptare $d$ este pur și simplu inversul multiplicativ al lui $e$ modulo $(p - 1) \times (q - 1)$. Pentru asta putem folosi versiunea noastră extinsă a algoritmului lui Euclid.

Numerele $e$ și $n$, luate împreună, sunt cheia publică. Numărul $d$ este cheia privată. După ce am calculat $n, e$ și $d$, numerele prime inițiale $p$ și $q$ nu mai sunt necesare. Totuși, ele nu trebuie dezvăluite.

Ca să criptăm un mesaj, folosim pur și simplu ecuația $c = m^e \pmod{n}$. Ca să decriptăm mesajul, folosim $m = c^d \pmod{n}$.

Se vede ușor că asta funcționează dacă îți amintești că $d$ este inversul multiplicativ al lui $e \pmod{n}$.

$$
\begin{aligned}
c^d & = (m^e)^d  \pmod{n} \\
& = m^{ed}   \pmod{n} \\
& = m^1  \pmod{n} \\
& = m \pmod{n} \end{aligned}
$$

Înainte să transformăm toate aceste ecuații în cod Python, trebuie să discutăm alte câteva detalii. Mai întâi, cum luăm un mesaj text ca „hello world” și îl transformăm într-un număr? Cel mai simplu mod este să folosim valorile ASCII asociate fiecărui caracter și să lipim toate numerele unul după altul. Însă, pentru că versiunile zecimale ale valorilor ASCII au nevoie de un număr diferit de cifre ca să fie reprezentate, vom folosi numerele hexazecimale, despre care știm sigur că două cifre hexazecimale reprezintă un singur octet, adică un caracter.

**Tabelul 8.3.2.**

|  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| h | e | l | l | o |  | w | o | r | l | d |
| 104 | 101 | 108 | 108 | 111 | 32 | 119 | 111 | 114 | 108 | 100 |
| 68 | 65 | 6c | 6c | 6f | 20 | 77 | 6f | 72 | 6c | 64 |

Punând toate cifrele hexazecimale laolaltă, am putea converti acel număr hexazecimal mare într-un număr întreg zecimal:

$$
m =
126207244316550804821666916
$$

Python se descurcă foarte bine cu acest număr mare. Însă există două motive pentru care programele reale care folosesc criptarea RSA împart mesajul în bucăți mai mici și criptează fiecare bucată. Primul motiv este performanța. Chiar și un mesaj email relativ scurt, să zicem 1k de text, va genera un număr cu 2.000 până la 3.000 de cifre! Dacă îl ridicăm la puterea $d$, care are 10 cifre, vorbim chiar despre un număr foarte lung.

Al doilea motiv pentru împărțirea mesajului în bucăți este restricția $m \le n$. Trebuie să fim siguri că mesajul are o reprezentare unică modulo $n$. Cu date binare, alege cea mai mare putere a lui doi care este mai mică decât $n$. De exemplu, să alegem pentru $p$ și $q$ valorile 5563 și 8191. Deci $n = 5563 \times 8191 = 45,566,533$. Ca să ținem valoarea întreagă a bucăților noastre mai mică decât $m$, vom împărți cuvântul în bucăți care folosesc mai puțini octeți decât sunt necesari ca să-l reprezentăm pe $n$. Asta se află ușor în Python cu metoda `bit_length` a numerelor întregi. Știind numărul de biți necesari ca să reprezentăm un număr, putem împărți la opt ca să aflăm numărul de octeți. Pentru că fiecare caracter din mesaj poate fi reprezentat pe un singur octet, această împărțire ne spune câți octeți putem pune în fiecare bucată. Convenabil, asta ne permite să împărțim pur și simplu mesajul în bucăți de $n$ caractere și să convertim reprezentarea hexazecimală a fiecărei bucăți într-un număr întreg. Pentru acest exemplu, îl putem reprezenta pe $45,566,533$ pe 26 de biți. Împărțirea întreagă la opt ne spune că trebuie să împărțim mesajul în bucăți de câte trei caractere.

Caracterele „h”, „e” și „l” au valorile hexazecimale $68$, $65$ și, respectiv, $6c$. Lipindu-le, obținem $68656c$, iar convertind asta în zecimal obținem $6841708$.

**Tabelul 8.3.3.**

|  |  |  |  |
| --- | --- | --- | --- |
| :math:\` m\_1 = 6841708\` | :math:\` m\_2 = 7106336\` | :math:\` m\_3 = 7827314\` | :math :m\_4 = 27748 |

Observă că împărțirea mesajului în bucăți poate fi foarte delicată, mai ales când rezultatul aplicării transformării RSA unei bucăți este un număr cu mai puțin de șapte cifre. În acest caz trebuie să avem grijă să adăugăm un zero în față rezultatului când lipim bucățile la loc. Poți vedea cum s-ar putea întâmpla asta la $m_1$ și $m_4$ de mai sus.

Acum să alegem o valoare pentru $e$. Putem alege valori la întâmplare și să folosim algoritmul CMMDC ca să le verificăm față de $(p - 1) \times (q - 1) = 45552780$. Amintește-ți că căutăm un $e$ care este prim cu 45.552.780. Numărul 1.471 va merge foarte bine pentru acest exemplu.

$$
\begin{aligned}
d & = ext\_gcd(45552780, 1471) \\
& = -11705609  \\
& = 45552780-11705609  \\
& = 33847171\end{aligned}
$$

Hai să folosim aceste informații ca să criptăm prima bucată a mesajului:

$$
c = 6841708^{1471} \pmod{45566533} = 16310024
$$

Ca să ne verificăm munca, hai să decriptăm $c$, ca să ne asigurăm că obținem înapoi valoarea inițială:

$$
m = 16310024^{33847171} \pmod{45566533} = 6841708
$$

Restul bucăților mesajului pot fi criptate cu aceeași procedură și trimise toate împreună ca mesaj criptat.

În fine, hai să ne uităm la trei funcții Python.

- `gen_keys` creează o cheie publică și una privată, date fiind $p$ și $q$.
- `encrypt` primește un mesaj, cheia publică și $n$ și returnează o versiune criptată a mesajului.
- `decrypt` primește mesajul criptat, cheia privată și $n$ și returnează mesajul inițial.

```text
def gen_keys(p, q):
    n = p * q
    m = (p - 1) * (q - 1)
    e = int(random.random() * n)
    while gcd(m, e) != 1:
        e = int(random.random() * n)
    d, a, b = ext_gcd(m, e)
    if b < 0:
        d = m + b
    else:
        d = b
    return (e, d, n)

def encrypt(msg, e, n):
    chunk_size = n.bit_length() // 8
    all_chunks = str_to_chunks(msg, chunk_size)
    return [
        modexp(msg_chunk, e, n)
        for msg_chunk in all_chunks
    ]

def decrypt(cipher_chunks, d, n):
    chunk_size = n.bit_length() // 8
    plain_chunks = [
        modexp(cipher_chunk, d, n)
        for cipher_chunk in cipher_chunks
    ]
    return chunks_to_str(plain_chunks, chunk_size)
```

Iată o sesiune care folosește aceste funcții ca să creeze cheia publică și cea privată, să cripteze și să decripteze, așa cum am făcut în exemplul de mai sus.

```text
>>> msg = "Python"
>>> e, d, n = gen_keys(5563, 8191)
>>> print(e, d, n)
2646697 33043453 45566533
>>> c = encrypt(msg, e, n)
>>> print(c)
[22810070, 18852325, 34390906, 22805081]
>>> m = decrypt(c, d, n)
>>> print(m)
Python
>>>
```

Ultimul lucru la care ne uităm sunt cele două funcții ajutătoare care împart string-ul în bucăți și lipesc bucățile la loc într-un string (Listing \[lst\_chunk\]). Aceste funcții folosesc obiectele `bytearray` din Python, care ne permit să păstrăm orice string ca șir de octeți. Asta ne face foarte ușor să convertim un string într-un șir de cifre hexazecimale și ne permite să convertim un șir de cifre hexazecimale înapoi într-un string.

```text
def str_to_chunks(msg, chunk_size):
    msg_bytes = bytes(msg, "utf-8")
    hex_str = "".join([f"{b:02x}" for b in msg_bytes])
    num_chunks = len(hex_str) // chunk_size
    chunk_list = []
    for i in range(
        0, num_chunks * chunk_size + 1, chunk_size
    ):
        chunk_list.append(hex_str[i : i + chunk_size])
    chunk_list = [
        eval("0x" + x) for x in chunk_list if x
    ]
    return chunk_list


def chunks_to_str(chunk_list, chunk_size):
    hex_list = []
    for chunk in chunk_list:
        hex_str = hex(chunk)[2:]
        clen = len(hex_str)
        hex_list.append(
            "0" * ((chunk_size - clen) % 2) + hex_str
        )

    hstring = "".join(hex_list)
    msg_array = bytearray.fromhex(hstring)
    return msg_array.decode("utf-8")
```

În Listing \[lst\_chunk\] vedem procedura prin care transformăm un string într-o listă de bucăți. Un lucru important de observat este că trebuie să ne asigurăm mereu că numărul hexazecimal care corespunde unui caracter are exact două cifre. Asta înseamnă că uneori s-ar putea să trebuiască să adăugăm un zero în față. Putem face asta ușor cu expresia de formatare a string-urilor `f"{b:02x}"`. Această expresie creează un string care are exact două caractere, cu un zero la început dacă e nevoie. După ce am creat un singur string hexazecimal lung din tot mesajul, putem împărți acel string lung în `num_chunks` bucăți de numere hexazecimale. Asta se întâmplă în bucla `for` (care începe la linia 6). În fine, putem transforma fiecare număr hexazecimal într-un număr întreg folosind funcția `eval` și list comprehension-ul.

Transformarea bucăților decriptate înapoi într-un string este la fel de ușoară: creăm un singur string hexazecimal lung și transformăm acel string hexazecimal într-un `bytearray`. `bytearray` are o funcție `decode` încorporată, care transformă `bytearray`-ul într-un string. Singura parte delicată a acestei proceduri este că, după transformare, numărul reprezentat de bucată poate ajunge mult mai mic decât cel inițial. Dacă se întâmplă asta, s-ar putea să trebuiască să adăugăm un zero în față, ca să ne asigurăm că toate bucățile au aceeași lungime când le lipim din nou. Zerourile în plus sunt puse în fața oricărei bucăți folosind operatorul de repetare a string-urilor, în expresia `"0" * ((chunk_size) - clen) % 2)`, unde `chunk_size` reprezintă numărul de cifre care ar trebui să fie în string, iar `clen` reprezintă numărul real.

## 8.4 Încă o privire asupra dicționarelor: skip list {#84-dictionaries-revisited-skip-lists}

Una dintre cele mai versatile colecții disponibile în Python este **dicționarul**. Dicționarele, numite adesea **map-uri**, stochează o colecție de perechi cheie-valoare. Cheia, care trebuie să fie unică, este asociată cu o anumită valoare de date. Dată fiind o cheie, putem cere map-ului valoarea de date asociată. Posibilitatea de a pune o pereche cheie-valoare în map și apoi de a căuta valoarea de date asociată unei chei date sunt operațiile fundamentale pe care trebuie să le ofere orice map.

De exemplu, Figura 1 arată un map care conține perechi cheie-valoare. În acest caz, cheile sunt numere întregi, iar valorile sunt cuvinte scurte, de două caractere. Din punct de vedere logic, perechile nu au în sine nicio ordine sau organizare. Însă, cum arată exemplul, dacă dăm map-ului o cheie (93), se returnează valoarea asociată (be).

![Un exemplu de map](pictures/advanced-topics/mappic.png "Figura 8.4.1. Un exemplu de map")

### 8.4.1 Tipul abstract de date Map {#841-the-map-abstract-data-type}

Tipul abstract de date map este definit de structura și operațiile de mai jos. Structura unui map, cum am descris mai sus, este o colecție de perechi cheie-valoare în care valorile pot fi accesate prin cheia asociată. Operațiile map-ului sunt date mai jos:

- `Map()` creează un map nou, gol. Nu are nevoie de parametri și returnează un map gol.
- `put(key,value)` adaugă o pereche cheie-valoare nouă în map. Are nevoie de cheie și de valoarea asociată și nu returnează nimic. Presupunem că cheia nu este deja în map.
- `get(key)` caută cheia în map și returnează valoarea asociată. Are nevoie de cheie și returnează o valoare.

Trebuie spus că mai există o serie de alte operații posibile pe care le-am putea adăuga tipului abstract de date map. Le vom explora în exerciții.

### 8.4.2 Implementarea unui dicționar în Python {#842-implementing-a-dictionary-in-python}

Am văzut deja câteva moduri interesante de a implementa ideea de map. În Capitolul \[sorting-and-searching\] am folosit tabelul hash ca mijloc de a obține comportamentul unui map. Având un set de chei și o funcție hash, puteam pune cheile într-o colecție care ne permitea să căutăm și să obținem valoarea de date asociată. Analiza noastră a arătat că această tehnică putea da, în principiu, o căutare $O(1)$. Însă performanța scădea din cauza unor aspecte ca dimensiunea tabelului, coliziunile și strategia de rezolvare a coliziunilor.

În Capitolul \[trees\] am folosit un arbore binar de căutare ca mod de a stoca o astfel de colecție. În acest caz, cheile erau puse în arbore astfel încât căutarea să se poată face în $O(\log n)$. Însă asta era adevărat doar dacă arborele era echilibrat; adică subarborii stâng și drept aveau toți dimensiuni asemănătoare. Din păcate, în funcție de ordinea inserării, cheile puteau ajunge să fie înclinate spre dreapta sau spre stânga. În acest caz, căutarea iarăși se degradează.

Problema pe care am vrea să o abordăm aici este să găsim o implementare care are avantajele unei căutări eficiente, fără dezavantajele descrise mai sus. O astfel de posibilitate se numește **skip list**. Figura 2 arată un skip list posibil pentru colecția de perechi cheie-valoare din Figura 1 (motivul pentru care spunem „posibil” va deveni clar mai târziu). Cum vezi, un skip list este în esență o listă înlănțuită bidimensională în care toate legăturile merg înainte (spre dreapta) sau în jos. *Capul* listei se vede în colțul din stânga sus. Observă că acesta este singurul punct de intrare în structura skip list.

![Un exemplu de skip list](pictures/advanced-topics/initskiplist.png "Figura 8.4.2. Un exemplu de skip list")

Înainte să trecem la detaliile lucrului cu un skip list, ne va fi util să explicăm câțiva termeni. Figura 3 arată că cea mai mare parte a structurii skip list este formată dintr-o colecție de noduri de date, fiecare ținând o cheie și o valoare asociată. În plus, fiecare nod de date are două referințe. Figura 4 arată în detaliu un singur nod de date.

![Corpul unui skip list este format din noduri de date](pictures/advanced-topics/vocabskiplist1.png "Figura 8.4.3. Corpul unui skip list este format din noduri de date")

![Un singur nod de date](pictures/advanced-topics/datanode.png "Figura 8.4.4. Un singur nod de date")

Figura 5 arată două coloane verticale diferite. Coloana din stânga este formată dintr-o listă înlănțuită de noduri antet (header). Fiecare nod antet ține două referințe, numite `down` și `next`. Referința `next` indică spre o listă înlănțuită de noduri de date. Referința `down` indică spre următorul nod antet de mai jos. O imagine detaliată a unui nod antet se vede în Figura 6.

![Noduri antet și turnuri](pictures/advanced-topics/vocabskiplist2.png "Figura 8.4.5. Noduri antet și turnuri")

![Fiecare nod antet ține două referințe](pictures/advanced-topics/headernode.png "Figura 8.4.6. Fiecare nod antet ține două referințe")

Coloanele de noduri de date se numesc **turnuri**. Turnurile sunt legate între ele prin referința `down` din nodul de date. Vedem că fiecare turn corespunde unei anumite perechi cheie-valoare și că turnurile pot avea înălțimi diferite. Vom explica mai târziu cum se stabilește înălțimea turnului, când ne vom uita la cum se adaugă date într-un skip list.

În fine, Figura 7 arată o colecție orizontală de noduri. Dacă te uiți atent, vei observa că fiecare nivel este de fapt o listă înlănțuită ordonată de noduri de date, în care ordinea este dată de cheie. Fiecare listă înlănțuită primește un nume, numit de obicei **nivelul** ei. Nivelurile sunt numerotate începând cu 0 la rândul de jos. Nivelul 0 conține întreaga colecție de noduri. Fiecare pereche cheie-valoare trebuie să fie prezentă în lista înlănțuită de pe nivelul 0. Însă, pe măsură ce urcăm la niveluri mai înalte, vedem că numărul de noduri scade. Aceasta este una dintre caracteristicile importante ale unui skip list și va duce la o căutare eficientă. Din nou, se vede că numărul de noduri de pe fiecare nivel depinde direct de înălțimea turnurilor.

![Fiecare grup orizontal de noduri de date este un nivel](pictures/advanced-topics/vocabskiplist3.png "Figura 8.4.7. Fiecare grup orizontal de noduri de date este un nivel")

Clasele pentru cele două tipuri de noduri descrise mai sus pot fi construite ușor, la fel ca pentru listele înlănțuite simple din secțiunea anterioară. Un nod antet este format din două referințe, `next` și `down`, ambele inițializate cu `None` în constructor (vezi Listing \[lst\_headnode\]).

```text
class HeaderNode:
    def __init__(self):
        self._next = None
        self._down = None

    @property
    def next(self):
        return self._next

    @next.setter
    def next(self, value):
        self._next = value

    @property
    def down(self):
        return self._down

    @down.setter
    def down(self, value):
        self._down = value
```

Un nod de date are patru câmpuri: două pentru cheie și valoare și încă două pentru referințele `next` și `down`. Din nou, referințele sunt inițializate cu `None` și împachetate în `properties` pentru lucrul cu datele (vezi Listing \[lst\_datanode\]).

```text
class DataNode:
    def __init__(self, key, value):
        self._key = key
        self._data = value
        self._next = None
        self._down = None

    @property
    def key(self):
        return self._key

    @property
    def data(self):
        return self._data

    @data.setter
    def data(self, value):
        self._data = value

    @property
    def next(self):
        return self._next

    @next.setter
    def next(self, value):
        self._next = value

    @property
    def down(self):
        return self._down

    @down.setter
    def down(self, value):
        self._down = value
```

Constructorul pentru întregul skip list este arătat în Listing \[lst\_constructor\]. Când un skip list este creat, nu există date și deci nici noduri antet. Capul skip list-ului este setat la `None`. Pe măsură ce se adaugă perechi cheie-valoare în structură, capul listei indică spre primul nod antet, care la rândul lui dă acces la o listă înlănțuită de noduri de date, precum și la nivelurile de mai jos.

```text
class SkipList:
    def __init__(self):
        self._head = None
```

#### 8.4.2.1 Căutarea într-un skip list {#8421-searching-a-skip-list}

Operația de căutare într-un skip list va avea nevoie de o cheie. Ea va găsi un nod de date care conține cheia și va returna valoarea corespunzătoare stocată în nod. Figura 8 arată procesul de căutare pe măsură ce înaintează prin skip list, căutând cheia 77. Nodurile marcate cu steluțe sunt cele luate în considerare în timpul căutării.

![Căutarea cheii 77](pictures/advanced-topics/searchskiplist.png "Figura 8.4.8. Căutarea cheii 77")

Când căutăm 77, începem de la capul skip list-ului. Primul nod antet indică spre nodul de date care ține 31. Pentru că 31 este mai mic decât 77, mergem înainte. Acum, pentru că pe acel nivel (nivelul 3) nu există un nod de date după 31, trebuie să coborâm la nivelul 2. De data aceasta, când ne uităm spre dreapta, vedem un nod de date cu cheia 77. Căutarea a reușit și se returnează cuvântul *of*. E important de observat că prima noastră comparație, cu nodul de date 31, ne-a permis să sărim peste 17 și 26. La fel, de la 31 am putut merge direct la 77, ocolind 54.

Listing \[lst\_skiplistsearchcode\] arată implementarea în Python a metodei `search`. Căutarea începe de la capul listei și trece prin noduri până când fie se găsește cheia, fie nu mai sunt noduri de verificat. Ideea de bază este să pornim de la nodul antet al celui mai înalt nivel și să începem să ne uităm spre dreapta. Dacă nu există niciun nod de date, căutarea continuă pe următorul nivel de mai jos (liniile \[check1:lst\_skiplistsearchcode\]–\[down1:lst\_skiplistsearchcode\]). Pe de altă parte, dacă există un nod de date, comparăm cheile. Dacă se potrivesc, am găsit un nod de date cu cheia pe care o căutăm și putem returna valoarea lui (liniile \[check2:lst\_skiplistsearchcode\]–\[found:lst\_skiplistsearchcode\]).

```text
def search(self, key):
    current = self._head
    while current:
        if current.next is None:
            current = current.down
        else:
            if current.next.key == key:
                return current.next.data  # found
            if key < current.next.key:
                current = current.down
            else:
                current = current.next
    return None
```

Pentru că fiecare nivel este o listă înlănțuită ordonată, o cheie care nu se potrivește ne dă informații foarte utile. Dacă cheia pe care o căutăm este mai mică decât cheia din nodul de date (linia \[check3:lst\_skiplistsearchcode\]), știm că niciun alt nod de date de pe acel nivel nu poate conține cheia noastră, pentru că tot ce e la dreapta trebuie să fie mai mare. În acest caz, coborâm un nivel în acel turn (linia \[down2:lst\_skiplistsearchcode\]). Dacă nu există un astfel de nivel (coborâm la `None`), am descoperit că cheia nu este prezentă în skip list. Ieșim din buclă și returnăm `None`. Pe de altă parte, cât timp pe nivelul curent există noduri de date cu chei mai mici decât cheia pe care o căutăm, continuăm să trecem la nodul următor (linia \[next1:lst\_skiplistsearchcode\]).

Odată ce intrăm pe un nivel mai jos, repetăm procesul de verificare a existenței unui nod următor. Fiecare nivel mai jos din skip list poate oferi noduri de date în plus. Dacă cheia este prezentă, va fi descoperită cel târziu pe nivelul 0, pentru că nivelul 0 este lista înlănțuită ordonată completă. Sperăm să o găsim mai repede.

#### 8.4.2.2 Adăugarea perechilor cheie-valoare într-un skip list {#8422-adding-key-value-pairs-to-a-skip-list}

Dacă avem deja un skip list, metoda `search` este destul de ușor de implementat. Sarcina noastră aici este să înțelegem cum a fost construită de la bun început structura skip list și cum se poate ca același set de chei, adăugate în aceeași ordine, să ne dea skip list-uri diferite.

Adăugarea unei perechi cheie-valoare noi într-un skip list este în esență un proces în doi pași. Mai întâi, căutăm în skip list poziția unde ar fi trebuit să fie cheia. Amintește-ți că presupunem că cheia nu este deja prezentă. Figura 9 arată acest proces când vrem să adăugăm cheia 65 (valoarea de date „hi”) în colecție. Am folosit din nou steluțele ca să arătăm drumul căutării pe măsură ce înaintează prin skip list.

![Căutarea cheii 65](pictures/advanced-topics/addskiplist.png "Figura 8.4.9. Căutarea cheii 65")

Când înaintăm cu aceeași strategie de căutare ca în secțiunea anterioară, aflăm că 65 este mai mare decât 31. Pentru că pe nivelul 3 nu mai sunt noduri, coborâm la nivelul 2. Aici îl găsim pe 77, care este mai mare decât 65. Coborâm din nou, de data aceasta la nivelul 1. Acum nodul următor este 54, care este mai mic decât 65. Continuând spre dreapta, dăm de 77, care ne face din nou să coborâm, până când ajungem în final la `None`, la baza turnului.

Al doilea pas al procesului este să creăm un nod de date nou și să-l adăugăm în lista înlănțuită de pe nivelul 0 (Figura 10). Însă, dacă ne oprim aici, cel mai bun lucru pe care îl vom avea vreodată este o singură listă înlănțuită de perechi cheie-valoare. Trebuie să construim și un turn pentru noua intrare, iar aici skip list-ul devine foarte interesant. Cât de înalt trebuie să fie turnul? Înălțimea turnului pentru noua intrare nu va fi stabilită dinainte, ci va fi complet probabilistică. În esență, vom da cu banul ca să decidem dacă adăugăm încă un nivel turnului. De fiecare dată când banul cade cu stema în sus (heads), vom adăuga încă un nivel turnului curent.

![Adăugarea nodului de date și a turnului pentru 65](pictures/advanced-topics/addskiplist2.png "Figura 8.4.10. Adăugarea nodului de date și a turnului pentru 65")

E ușor să folosim un generator de numere aleatoare ca să simulăm aruncarea banului. Putem folosi `randrange` din modulul `random` și să interpretăm 1 ca stemă.

Listing \[lst\_insert\] arată metoda `insert`. Vei observa imediat, la linia 2, că trebuie să verificăm dacă acesta este primul nod adăugat în skip list. Este aceeași întrebare pe care ne-o puneam la listele înlănțuite simple. Dacă adăugăm la capul listei, trebuie create un nod antet nou și un nod de date nou. Iterația de la liniile 7–14 continuă cât timp funcția `randrange` returnează 1 (aruncarea banului dă stema). De fiecare dată când se adaugă un nivel nou turnului, se creează un nod de date nou și un nod antet nou.

În cazul unui skip list care nu e gol (linia 15), trebuie să căutăm poziția de inserare, cum am descris mai sus. Pentru că nu avem cum să știm câte noduri de date vor fi adăugate turnului, trebuie să salvăm punctele de inserare pentru fiecare nivel în care intrăm în timpul căutării. Aceste puncte de inserare vor fi procesate în ordine inversă, așa că o stivă va merge foarte bine ca să ne permită să ne întoarcem prin listele înlănțuite, inserând nodurile de date ale turnului după cum e nevoie. Steluțele din Figura 10 arată punctele de inserare care ar fi puse pe stivă în exemplu. Aceste puncte reprezintă doar locurile în care am coborât în timpul căutării.

Începând cu linia 34, dăm cu banul ca să stabilim numărul de niveluri ale turnului. De data aceasta scoatem din stiva de inserare ca să obținem următorul punct de inserare mai sus, pe măsură ce turnul crește. Abia după ce stiva devine goală va trebui să ne întoarcem la crearea de noduri antet noi. Îți lăsăm ție urmărirea restului detaliilor implementării.

```text
def insert(self, key, value):
    if self._head is None:
        self._head = HeaderNode()
        temp = DataNode(key, value)
        self._head.next = temp
        top = temp
        while randrange(2) == 1:
            newhead = HeaderNode()
            temp = DataNode(key, value)
            temp.down = top
            newhead.next = temp
            newhead.down = self._head
            self._head = newhead
            top = temp
    else:
        tower = Stack()
        current = self._head
        while current:
            if current.next is None:
                tower.push(current)
                current = current.down
            else:
                if current.next.key > key:
                    tower.push(current)
                    current = current.down
                else:
                    current = current.next

        lowest_level = tower.pop()
        temp = DataNode(key, value)
        temp.next = lowest_level.next
        lowest_level.next = temp
        top = temp
        while randrange(2) == 1:
            if tower.is_empty():
                newhead = HeaderNode()
                temp = DataNode(key, value)
                temp.down = top
                newhead.next = temp
                newhead.down = self._head
                self._head = newhead
                top = temp
            else:
                next_level = tower.pop()
                temp = DataNode(key, value)
                temp.down = top
                temp.next = next_level.next
                next_level.next = temp
                top = temp
```

Mai trebuie să facem o ultimă observație despre structura skip list-ului. Am spus mai devreme că există multe skip list-uri posibile pentru un set de chei, chiar dacă sunt inserate în aceeași ordine. Acum vedem de ce. Din cauza naturii aleatoare a aruncării banului, înălțimea turnurilor pentru o anumită cheie se va schimba sigur de fiecare dată când construim skip list-ul.

#### 8.4.2.3 Construirea map-ului {#8423-building-the-map}

Acum că am implementat comportamentul skip list-ului, care ne permite să adăugăm date în listă și să căutăm date prezente, suntem în sfârșit în poziția de a implementa tipul abstract de date map. Cum am discutat mai sus, map-urile trebuie să ofere două operații, `put` și `get`. Listing \[lst\_mapclass\] arată că aceste operații pot fi implementate ușor construind o colecție skip list internă (linia \[init:lst\_mapclass\]) și folosind operațiile `insert` și `search` arătate în cele două secțiuni anterioare.

```text
class Map:
    def __init__(self):
        self.collection = SkipList().

    def put(self, key, value):
        self.collection.insert(key, value)

    def get(self, key):
        return self.collection.search(key)
```

#### 8.4.2.4 Analiza unui skip list {#8424-analysis-of-a-skip-list}

Dacă am fi stocat pur și simplu perechile cheie-valoare într-o listă înlănțuită ordonată, știm că metoda de căutare ar fi fost $O(n)$. Ne putem aștepta la o performanță mai bună de la skip list? Amintește-ți că skip list-ul este o structură de date probabilistică. Asta înseamnă că analiza va depinde de probabilitatea unui eveniment, în acest caz aruncarea unui ban. Deși o analiză riguroasă a acestei structuri depășește scopul acestui text, putem aduce un argument informal puternic.

Să presupunem că construim un skip list pentru $n$ chei. Știm că fiecare turn începe cu înălțimea 1. Pe măsură ce adăugăm noduri de date turnului, presupunând că probabilitatea de a obține stema este $\frac{1}{2}$, putem spune că $\frac{n}{2}$ dintre chei au turnuri de înălțime 2. Când dăm din nou cu banul, $\frac{n}{4}$ dintre chei au un turn de înălțime 3. Asta corespunde probabilității de a obține stema de două ori la rând. Continuând acest raționament, $\frac{n}{8}$ chei au un turn de înălțime 4 și așa mai departe. Asta înseamnă că ne așteptăm ca înălțimea celui mai înalt turn să fie $\log_{2}(n) + 1$. În notația Big-O, am spune că înălțimea skip list-ului este $O(\log (n))$.

Ca să analizăm metoda `search`, amintește-ți că trebuie luate în considerare două parcurgeri când căutăm o anumită cheie. Prima este în jos. Rezultatul anterior sugerează că, în cazul cel mai rău, ne așteptăm să trecem prin $O(\log (n))$ niveluri ca să găsim o cheie. În plus, trebuie să socotim și numărul de legături înainte care trebuie parcurse pe fiecare nivel. Coborâm un nivel când se întâmplă unul dintre două evenimente. Fie găsim un nod de date cu o cheie mai mare decât cheia pe care o căutăm, fie ajungem la capătul unui nivel. Dacă ne uităm acum la un anumit nod de date, probabilitatea ca unul dintre cele două evenimente să se întâmple la următoarea legătură este $\frac{1}{2}$. Asta înseamnă că, după ce ne uităm la două legături, ne așteptăm să coborâm la nivelul următor (ne așteptăm să obținem stema după două aruncări ale banului). În orice caz, numărul de noduri la care trebuie să ne uităm pe un nivel oarecare este constant. Întregul rezultat devine atunci $O(\log (n))$. Pentru că inserarea unui nod nou este dominată de căutarea locului lui, și operația `insert` va avea performanța $O(\log(n))$.

## 8.5 Încă o privire asupra arborilor: cuantizarea imaginilor {#85-trees-revisited-quantizing-images}

După text, imaginile digitale sunt elementul cel mai des întâlnit pe internet. Totuși, internetul s-ar simți mult mai lent dacă fiecare imagine de mărimea unei reclame ar avea nevoie de 196.560 de octeți de memorie. În schimb, imaginea unui banner publicitar are nevoie de doar 14.246, adică doar 7,2% din cât ar putea ocupa. De unde vin aceste numere? Cum se obține o economie atât de fenomenală? Răspunsurile la aceste întrebări sunt subiectul acestei secțiuni.

### 8.5.1 O scurtă recapitulare a imaginilor digitale {#851-a-quick-review-of-digital-images}

O imagine digitală este formată din mii de componente individuale numite **pixeli**. Pixelii sunt aranjați sub forma unui dreptunghi care formează imaginea. Fiecare pixel dintr-o imagine reprezintă o anumită culoare din imagine. Pe un calculator, culoarea fiecărui pixel este determinată de un amestec de trei culori primare: roșu, verde și albastru. Un exemplu simplu de felul în care sunt aranjați pixelii ca să formeze o imagine se vede în Figura 1.

![O imagine simplă](pictures/advanced-topics/8by8image.png "Figura 8.5.1. O imagine simplă formată din pixeli")

În lumea fizică, culorile nu sunt cantități discrete. Culorile din lumea noastră fizică au o varietate infinită. La fel cum calculatoarele trebuie să aproximeze numerele cu virgulă mobilă, ele trebuie să aproximeze și culorile dintr-o imagine. Ochiul uman poate deosebi 200 de niveluri diferite pentru fiecare dintre cele trei culori primare, adică în total aproximativ 8 milioane de culori individuale. În practică, folosim un octet (8 biți) de memorie pentru fiecare componentă de culoare a unui pixel. Opt biți ne dau 256 de niveluri diferite pentru fiecare dintre componentele roșie, verde și albastră, adică în total 16,7 milioane de culori posibile pentru fiecare pixel. Deși numărul uriaș de culori le permite artiștilor și designerilor grafici să creeze imagini minunat de detaliate, partea proastă a tuturor acestor posibilități de culoare este că dimensiunea imaginii crește foarte repede. De exemplu, o singură imagine de la un aparat foto de un megapixel ar ocupa 3 megaocteți de memorie.

În Python am putea reprezenta o imagine folosind o listă de liste de tupluri, unde tuplurile sunt formate din trei numere între 0 și 255, câte unul pentru fiecare dintre componentele roșie, verde și albastră. În alte limbaje, precum C++ și Java, o imagine ar putea fi reprezentată ca un array bidimensional. Reprezentarea ca listă de liste a primelor două rânduri ale imaginii din Figura 1 este arătată mai jos:

```text
im = [[(255,255,255),(255,255,255),(255,255,255),(12,28,255),
      (12,28,255),(255,255,255),(255,255,255),(255,255,255),],
      [(255,255,255),(255,255,255),(12,28,255),(255,255,255),
       (255,255,255),(12,28,255),(255,255,255),(255,255,255)],
 ... ]
```

Culoarea albă este reprezentată de tuplul $(255, 255, 255)$. O culoare albăstruie este reprezentată de tuplul $(12, 28, 255)$. Poți obține valoarea culorii oricărui pixel din imagine folosind pur și simplu indicii listei, de exemplu:

```text
>>> im[3][2]
(255, 18, 39)
```

Ținând minte această reprezentare a unei imagini, îți poți închipui că ar fi ușor să stochezi o imagine într-un fișier doar scriind un tuplu pentru fiecare pixel. Ai putea începe prin a scrie numărul de rânduri și de coloane din imagine, iar apoi câte trei valori întregi pe fiecare linie. În practică, pachetul Python `Pillow` ne oferă câteva clase puternice. Folosind clasa `Image`, putem citi și seta pixeli cu `getpixel((col, row))` și `putpixel((col, row), color)`. Observă că parametrii metodelor pentru imagini sunt în ordinea tradițională $x, y$, dar mulți oameni uită asta și gândesc în ordinea rând, coloană.

### 8.5.2 Cuantizarea unei imagini {#852-quantizing-an-image}

Există multe moduri de a reduce spațiul de stocare de care are nevoie o imagine. Unul dintre cele mai simple este să folosești pur și simplu mai puține culori. Mai puține culori din care să alegi înseamnă mai puțini biți pentru fiecare componentă roșie, verde și albastră, ceea ce înseamnă mai puțină memorie necesară. De fapt, unul dintre cele mai populare formate de imagine folosite pe World Wide Web folosește doar 256 de culori pentru o imagine. Folosirea a 256 de culori reduce spațiul de stocare necesar de la trei octeți pe pixel la un octet pe pixel.

Probabil că acum te întrebi cum poți lua o imagine care poate avea până la 16 milioane de culori și s-o reduci la doar 256? Răspunsul este un proces numit **cuantizare**. Ca să înțelegem procesul de cuantizare, să ne gândim la culori ca la un spațiu tridimensional. Fiecare culoare poate fi reprezentată de un punct din spațiu, unde componenta roșie este axa *x*, componenta verde este axa *y*, iar componenta albastră este axa *z*. Ne putem gândi la spațiul tuturor culorilor posibile ca la un cub de $256 \times 256 \times 256$. Culorile cele mai apropiate de vârful din $(0, 0, 0)$ vor fi negrul și nuanțele închise. Culorile cele mai apropiate de vârful din $(255, 255, 255)$ sunt luminoase și aproape de alb. Culorile cele mai apropiate de $(255, 0, 0)$ sunt roșii și așa mai departe.

Cel mai simplu mod de a ne gândi la cuantizarea unei imagini este să ne închipuim că luăm cubul de $256 \times 256 \times 256$ și îl transformăm într-un cub de $8 \times 8 \times 8$. Dimensiunea totală a cubului rămâne aceeași, dar acum multe culori din cubul vechi sunt reprezentate de o singură culoare în cubul nou. Figura 2 arată un exemplu al cuantizării tocmai descrise.

![Cuantizarea culorilor](pictures/advanced-topics/quantizeCube.png "Figura 8.5.2. Cuantizarea culorilor")

Putem transforma această idee simplă de cuantizare a culorilor în programul Python din Listing \[lst\_simplequant\]. Algoritmul `simple_quant` funcționează prin maparea componentelor de culoare ale fiecărui pixel, reprezentat pe toți cei 256 de biți ai săi, la culoarea din centrul cubului din zona lui. Asta se face ușor folosind împărțirea întreagă din Python. În algoritmul `simple_quant` există șapte valori distincte pe dimensiunea roșie și șase valori distincte pe dimensiunile verde și albastră.

```text
from PIL import Image


def simple_quant(filename):
    im = Image.open(filename)
    w, h = im.size
    for row in range(h):
        for col in range(w):
            r, g, b = im.getpixel((col, row))
            r = r // 36 * 36
            g = g // 42 * 42
            b = b // 42 * 42
            im.putpixel((col, row), (r, g, b))
    im.show()

simple_quant("bubbles.jpg")
```

Figura \[fig\_simplecompare\] arată o comparație înainte și după între imaginea originală și cea cuantizată. Bineînțeles, acestea sunt imagini color care au fost convertite în tonuri de gri pentru publicare. Poți folosi orice imagine color JPEG din colecția ta și poți rula programul ca să vezi diferența reală în toate culorile. Observă câte detalii se pierd în imaginea cuantizată. Iarba și-a pierdut aproape toate detaliile și este uniform verde, iar tonurile pielii au fost reduse la două nuanțe de bej.

### 8.5.3 Un algoritm de cuantizare îmbunătățit, cu octree-uri {#853-an-improved-quantization-algorithm-using-octrees}

Problema metodei simple de cuantizare tocmai descrise este că, în cele mai multe imagini, culorile nu sunt distribuite uniform în tot cubul culorilor. Multe culori s-ar putea să nu apară deloc în imagine, așa că anumite părți ale cubului pot rămâne complet nefolosite. Să aloci imaginii cuantizate o culoare nefolosită este o risipă. Figura 3 arată distribuția culorilor folosite în imaginea de exemplu. Observă cât de puțin din spațiul cubului culorilor este folosit de fapt.

![Graficul culorilor folosite în imagine, ca puncte în cubul culorilor](pictures/advanced-topics/colorcube.png "Figura 8.5.3. Graficul culorilor folosite în imagine, ca puncte în cubul culorilor")

Ca să obținem o imagine cuantizată mai bună, trebuie să găsim un mod mai bun de a alege mulțimea de culori pe care vrem s-o folosim ca să ne reprezentăm imaginea. Există mai mulți algoritmi care împart cubul culorilor în moduri diferite, ca să permită o folosire mai bună a culorilor. În această secțiune ne vom uita la o soluție bazată pe arbori. Soluția cu arbori pe care o vom folosi se bazează pe un **octree**. Un octree este asemănător cu un arbore binar; totuși, fiecare nod dintr-un octree are opt copii. Iată interfața pe care o vom implementa pentru tipul nostru abstract de date octree:

- `Octree()` creează un octree nou, gol.
- `insert(r, g, b)` adaugă un nod nou în octree, folosind ca cheie valorile de culoare roșu, verde și albastru.
- `find(r, g, b)` găsește un nod existent, sau cea mai apropiată aproximare, folosind ca cheie de căutare valorile de culoare roșu, verde și albastru.
- `reduce(n)` reduce dimensiunea octree-ului astfel încât să rămână cel mult $n$ frunze.

Iată cum se folosește un octree ca să împartă cubul culorilor:

- Rădăcina octree-ului reprezintă întregul cub.
- Al doilea nivel al octree-ului reprezintă câte o singură tăietură pe fiecare dimensiune ($x$, $y$ și $z$), care împarte cubul în mod egal în opt bucăți.
- Următorul nivel al arborelui împarte fiecare dintre cele opt subcuburi în încă opt cuburi, adică în total 64 de cuburi. Observă că cubul reprezentat de nodul părinte conține în întregime toate subcuburile reprezentate de copii. Când urmăm orice drum în jos prin arbore, rămânem în limitele părintelui, dar devenim tot mai preciși în privința porțiunii din cub.
- Al optulea nivel al arborelui reprezintă rezoluția completă de 16,7 milioane de culori din cubul nostru al culorilor.

Acum că știi cum putem reprezenta cubul culorilor folosind un octree, s-ar putea să te gândești că octree-ul este doar încă un mod de a împărți cubul culorilor în părți egale. Ai dreptate. Totuși, pentru că octree-ul este ierarhic, putem profita de ierarhie ca să folosim cuburi mai mari pentru a reprezenta porțiunile nefolosite ale cubului culorilor și cuburi mai mici pentru a reprezenta culorile populare. Iată pe scurt cum vom folosi un octree ca să alegem mai bine o submulțime a culorilor dintr-o imagine:

1. Pentru fiecare pixel din imagine:

   1. Caută culoarea acestui pixel în octree. Culoarea va fi o frunză de pe al optulea nivel.
   2. Dacă culoarea nu este găsită, creează o frunză nouă pe al optulea nivel (și poate câteva noduri interne deasupra frunzei).
   3. Dacă culoarea este deja în arbore, incrementează contorul din frunză, ca să ții evidența câți pixeli au această culoare.
2. Repetă până când numărul de frunze este mai mic sau egal cu numărul de culori dorit.

   1. Găsește frunza cea mai adâncă, cu cel mai mic număr de folosiri.
   2. Unește frunza cu toți frații ei, ca să formeze o frunză nouă.
3. Frunzele rămase formează mulțimea de culori pentru această imagine.
4. Ca să mapezi o culoare originală la valoarea ei cuantizată, pur și simplu caută în jos prin arbore până ajungi la o frunză. Returnează valorile de culoare stocate în frunză.

Ideile schițate mai sus sunt scrise ca o funcție Python care citește, cuantizează și afișează o imagine, funcția `build_and_display()` din Listing \[lst\_bad\].

```text
def build_and_display(filename):
    img = Image.open(filename)
    w, h = img.size
    ot = Octree()
    for row in range(h):
        for col in range(w):
            r, g, b = img.getpixel((col, row))
            ot.insert(r, g, b)
    ot.reduce(256)

    for row in range(h):
        for col in range(w):
            r, g, b = img.getpixel((col, row))
            nr, ng, nb = ot.find(r, g, b)
            img.putpixel((col, row), (nr, ng, nb))
    img.show()
```

Funcția `build_and_display` urmează procesul de bază tocmai descris. Mai întâi, buclele de la liniile \[lst\_bad:line\_bldotstrt\]–\[lst\_bad:line\_bldotend\] citesc fiecare pixel și îl adaugă în octree. Apoi, numărul de frunze este redus de metoda `reduce` de la linia \[lst\_bad:line\_callotreduce\]. În fine, imaginea este actualizată căutând o culoare, cu `find`, în octree-ul redus, la linia \[lst\_bad:line\_otfind\].

Folosim biblioteca de imagini Python ca să deschidem un fișier de imagine existent (`Image.open`), să citim un pixel (`getpixel`), să scriem un pixel (`putpixel`) și să afișăm rezultatul pe ecran (`show`). `build_and_display` lucrează cu octree-ul printr-o instanță a clasei `Octree` (Listing \[lst\_octreedef\]).

```text
class octree:
    def __init__(self):
        self.root = None
        self.max_level = 5
        self.num_leaves = 0
        self.all_leaves = []

    def insert(self, r, g, b):
        if not self.root:
            self.root = self.OTNode(outer=self)
        self.root.insert(r, g, b, 0, self)

    def find(self, r, g, b):
        if self.root:
            return self.root.find(r, g, b, 0)

    def reduce(self, max_cubes):
        while len(self.all_leaves) > max_cubes:
            smallest = self.find_min_cube()
            smallest.parent.merge()
            self.all_leaves.append(smallest.parent)
            self.num_leaves = self.num_leaves + 1

    def find_min_cube(self):
        min_count = sys.maxsize
        max_level = 0
        min_cube = None
        for i in self.all_leaves:
            if (
                i.count <= min_count
                and i.level >= max_level
            ):
                min_cube = i
                min_count = i.count
                max_level = i.level
        return min_cube
```

Observă mai întâi că constructorul unui `Octree` inițializează nodul rădăcină cu `None`. Apoi creează trei atribute importante, pe care s-ar putea să trebuiască să le acceseze toate nodurile unui octree. Aceste atribute sunt `max_level`, `num_leaves` și `all_leaves`. Atributul `max_level` limitează adâncimea totală a arborelui. Observă că, în implementarea noastră, am inițializat `max_level` cu cinci. Aceasta este o mică optimizare care ne permite pur și simplu să ignorăm cei doi biți cei mai puțin semnificativi ai informației de culoare. Ea păstrează dimensiunea totală a arborelui mult mai mică și nu strică deloc calitatea imaginii finale. Atributele `num_leaves` și `all_leaves` ne permit să ținem evidența numărului de frunze și ne dau acces direct la frunze, fără să parcurgem arborele până jos. Vom vedea imediat de ce este important acest lucru.

Metodele `insert` și `find` se comportă exact ca verii lor din capitolul \[chap\_tree\]. Fiecare verifică dacă există un nod rădăcină, apoi apelează metoda corespunzătoare din nodul rădăcină. Observă că `insert` și `find` folosesc amândouă componentele roșie, verde și albastră (`(r, g, b)`) ca să identifice un nod din arbore.

Metoda `reduce` este definită la linia \[lst\_octreedef:line\_otreduce\] din Listing \[lst:octreedef\]. Această metodă pur și simplu repetă bucla până când numărul de frunze din lista de frunze este mai mic decât numărul total de culori pe care vrem să le avem în imaginea finală (definit de parametrul `max_cubes`). `reduce` folosește o funcție ajutătoare, `find_min_cube`, ca să găsească nodul din octree cu cel mai mic contor de referințe. Odată găsit nodul cu cel mai mic contor de referințe, acel nod este unit cu toți frații lui într-un singur nod (vezi linia \[lst\_octreedef:line\_otredmerge\]).

Metoda `find_min_cube` este implementată folosind `all_leaves` și un tipar simplu de buclă care caută minimul. Când numărul de frunze este mare, și ar putea fi chiar de 16,7 milioane, această abordare nu este foarte eficientă. Într-unul dintre exerciții ți se cere să modifici clasa `Octree` și să îmbunătățești eficiența lui `find_min_cube`.

Unul dintre lucrurile de menționat despre clasa `Octree` este că folosește o instanță a clasei `OTNode`, care este definită în interiorul clasei `Octree`. O clasă definită în interiorul altei clase se numește *clasă interioară*. Definim `OTNode` în interiorul lui `Octree` pentru că fiecare nod al unui octree trebuie să aibă acces la anumite informații stocate într-o instanță a clasei `Octree`. Un alt motiv pentru care facem din `OTNode` o clasă interioară este că niciun cod din afara clasei `Octree` nu are de ce s-o folosească. Felul în care este implementat un octree este de fapt un detaliu privat, despre care nimeni altcineva nu trebuie să știe. Aceasta este o practică bună de inginerie software, cunoscută ca *ascunderea informației*.

Acum să ne uităm la definiția clasei pentru nodurile unui octree (Listing \[lst\_otnodedef\]). Constructorul clasei `OTNode` are trei parametri opționali: `parent`, `level` și `outer`. Acești parametri le permit metodelor din `Octree` să construiască noduri noi în diverse situații. Ca la arborii binari de căutare, vom ține explicit evidența părintelui unui nod. Nivelul nodului arată pur și simplu adâncimea lui în arbore. Cel mai interesant dintre acești trei parametri este parametrul `outer`, care este o referință la instanța clasei `octree` care a creat acest nod. `outer` va funcționa ca `self`, în sensul că le va permite instanțelor lui `OTNode` să acceseze atributele unei instanțe a lui `Octree`.

Celelalte atribute pe care vrem să le ținem minte pentru fiecare nod dintr-un `octree` sunt contorul de referințe `count` și componentele roșie, verde și albastră ale culorii reprezentate de acest arbore. Așa cum vei observa în funcția `insert`, doar o frunză a arborelui va avea valori pentru `red`, `green`, `blue` și `count`. Mai observă că, pentru că fiecare nod poate avea până la opt copii, inițializăm o listă de opt referințe ca să ținem evidența tuturor. În loc de un copil stâng și unul drept, ca la arborii binari, un octree are copiii 0–7.

```text
class OTNode:
    def __init__(self, parent=None, level=0, outer=None):
        self.red = 0
        self.green = 0
        self.blue = 0
        self.count = 0
        self.parent = parent
        self.level = level
        self.oTree = outer
        self.children = [None] * 8
```

Acum ajungem la părțile cu adevărat interesante ale implementării octree-ului. Codul Python pentru inserarea unui nod nou într-un octree este arătat în Listing \[lst\_otninsert\]. Prima problemă pe care trebuie s-o rezolvăm este cum să ne dăm seama unde să punem un nod nou în arbore. Într-un arbore binar de căutare am folosit regula că un nod nou cu o cheie mai mică decât a părintelui merge în subarborele stâng, iar un nod nou cu o cheie mai mare decât a părintelui merge în subarborele drept. Dar cu opt copii posibili pentru fiecare nod nu este chiar atât de simplu. În plus, când indexăm culori, nu este evident care ar trebui să fie cheia fiecărui nod. Într-un `octree` vom folosi informația din cele trei componente de culoare. Figura 4 arată cum putem folosi valorile de culoare roșu, verde și albastru ca să calculăm un index pentru poziția nodului nou pe fiecare nivel al arborelui. Codul Python corespunzător pentru calculul indexului este la linia \[lst\_otninsert:line\_otci\] din Listing \[lst\_otninsert\].

```text
def insert(self, r, g, b, level, outer):
    if level < self.oTree.max_level:
        idx = self.compute_index(
            r, g, b, level
        )
        if self.children[idx] == None:
            self.children[idx] = outer.OTNode(
                parent=self,
                level=level + 1,
                outer=outer,
            )
        self.children[idx].insert(
            r, g, b, level + 1, outer
        )
    else:
        if self.count == 0:
            self.oTree.num_leaves = (
                self.oTree.num_leaves + 1
            )
            self.oTree.all_leaves.append(self)
        self.red += r
        self.green += g
        self.blue += b
        self.count = self.count + 1

def compute_index(self, r, g, b, l):
    shift = 8 - l
    rc = r >> shift - 2 & 0x4
    gc = g >> shift - 1 & 0x2
    bc = b >> shift & 0x1
    return rc | gc | bc
```

Calculul indexului combină biți din fiecare dintre componentele de culoare roșie, verde și albastră, pornind din vârful arborelui cu biții de ordinul cel mai mare. Figura 4 arată reprezentarea binară a componentelor roșie, verde și albastră pentru 163, 98, 231. La rădăcina arborelui începem cu bitul cel mai semnificativ din fiecare dintre cele trei componente de culoare; în acest caz, cei trei biți sunt 1, 0 și 1. Punând acești biți laolaltă, obținem 101 în binar, adică 5 în zecimal. Poți vedea manipularea binară a numerelor pentru roșu, verde și albastru în metoda `compute_index`, la linia \[lst\_otninsert:line\_otci\] din Listing \[lst\_otninsert\].

S-ar putea ca operatorii folosiți în `compute_index` să nu-ți fie cunoscuți. Operatorul `>>` este operația de deplasare la dreapta. `&` este `and` pe biți, iar `|` este `or` logic. Operațiile `or` pe biți și `and` pe biți funcționează exact ca operațiile logice folosite în condiții, doar că lucrează pe biții individuali ai unui număr. Operația de deplasare mută pur și simplu biții cu $n$ poziții la dreapta, completând cu zerouri în stânga și pierzând biții care ies în dreapta.

Odată ce am calculat indexul potrivit pentru nivelul curent al arborelui, coborâm în subarbore. În exemplul din Figura 4 urmăm legătura de la poziția 5 din array-ul `children`. Dacă nu există niciun nod la poziția 5, creăm unul. Continuăm să coborâm prin arbore până ajungem la `max_level`. La `max_level` ne oprim din căutat și stocăm datele. Observă că nu suprascriem datele din frunză, ci adunăm componentele de culoare la componentele deja existente și incrementăm contorul de referințe. Asta ne permite să calculăm media oricărei culori de sub nodul curent din cubul culorilor. Astfel, o frunză din `octree` poate reprezenta un număr de culori asemănătoare din cubul culorilor.

![Calculul unui index pentru inserarea unui nod într-un octree](pictures/advanced-topics/OctTreeIndex.png "Figura 8.5.4. Calculul unui index pentru inserarea unui nod într-un octree")

Metoda `find`, arătată în Listing \[lst\_otnfind\], folosește aceeași metodă de calcul al indexului ca metoda `insert` ca să parcurgă arborele în căutarea unui nod care se potrivește cu componentele roșie, verde și albastră.

```text
def find(self, r, g, b, level):
    if level < self.oTree.max_level:
        idx = self.compute_index(r, g, b, level)
        if self.children[idx]:
            return self.children[idx].find(
                r, g, b, level + 1
            )
        elif self.count > 0:
            return (
                self.red // self.count,
                self.green // self.count,
                self.blue // self.count,
            )
        else:
            print("No leaf node to represent this color")
    else:
        return (
            self.red // self.count,
            self.green // self.count,
            self.blue // self.count,
        )
```

Metoda `find` are trei condiții de ieșire:

1. Am ajuns la nivelul maxim al arborelui și deci returnăm media informațiilor de culoare stocate în această frunză (vezi liniile 17–21).
2. Am găsit o frunză la o înălțime mai mică decât `max_level` (vezi liniile 9–13). Asta e posibil doar după ce arborele a fost redus. Vezi mai jos.
3. Încercăm să urmăm un drum într-un subarbore care nu există, ceea ce este o eroare.

Ultimul aspect al clasei `OTNode` este metoda `merge`. Ea îi permite unui părinte să-și înglobeze toți copiii și să devină el însuși frunză. Dacă îți amintești structura unui `octree`, unde fiecare cub părinte cuprinde în întregime toate cuburile reprezentate de copii, vei vedea de ce are sens acest lucru. Când unim un grup de frați, de fapt facem o medie ponderată a culorilor reprezentate de fiecare dintre acei frați. Pentru că toți frații sunt relativ aproape unii de alții în spațiul culorilor, media îi reprezintă bine pe toți. Figura 5 ilustrează procesul de unire pentru câteva noduri frați.

![Unirea a patru frunze ale unui ``octree``](pictures/advanced-topics/otMerge.png "Figura 8.5.5. Unirea a patru frunze ale unui octree")

Figura 5 arată componentele roșie, verde și albastră reprezentate de cele patru frunze ale căror valori de culoare de identificare sunt (101, 122, 167), (100, 122, 183), (123, 108, 163) și (126, 113, 166). Așa cum vezi în Listing \[lst\_otnfind\], valorile de identificare se calculează împărțind valorile de culoare la contor. Observă cât de apropiate sunt în spațiul total al culorilor. Frunza care se creează din toate acestea are ID-ul (112, 115, 168). Acesta este aproape de media celor patru, dar înclinat mai mult spre al treilea tuplu de culoare, din cauză că acesta avea un contor de referințe de 12.

```text
def merge(self):
    for child in [c for c in self.children if c]:
        if child.count > 0:
            self.o_tree.all_leaves.remove(child)
            self.o_tree.num_leaves -= 1
        else:
            print("Recursively merging non-leaf...")
            child.merge()
        self.count += child.count
        self.red += child.red
        self.green += child.green
        self.blue += child.blue
    for i in range(8):
        self.children[i] = None
```

Pentru că `octree`-ul folosește doar culorile care chiar sunt prezente în imagine și păstrează cu fidelitate culorile folosite des, imaginea cuantizată finală obținută cu `octree`-ul este de o calitate mult mai bună decât cea obținută cu metoda simplă cu care am început această secțiune. Figura \[fig\_otquantcompare\] arată o comparație între imaginea originală și imaginea cuantizată.

Există multe alte moduri de a comprima imagini, folosind tehnici precum codificarea pe secvențe (run-length encoding), transformata cosinus discretă și codificarea Huffman. Oricare dintre acești algoritmi îți este la îndemână și te încurajăm să-i cauți și să citești despre ei. În plus, imaginile cuantizate pot fi îmbunătățite folosind o tehnică numită **dithering**. Ditheringul este un proces prin care culori diferite sunt puse unele lângă altele, astfel încât ochiul amestecă culorile între ele, formând o imagine mai realistă. Acesta este un truc vechi, folosit de ziare ca să tipărească color folosind doar negru plus trei culori diferite de cerneală. Din nou, poți face singur cercetări despre dithering și poți încerca să-l aplici pe câteva imagini.

## 8.6 Încă o privire asupra grafurilor: căutarea unui tipar {#86-graphs-revisited-pattern-matching}

Chiar și cu interesul tot mai mare pentru grafica pe calculator, prelucrarea informației textuale rămâne un domeniu de studiu important. Ne interesează aici în mod special problema găsirii tiparelor, numite adesea **substring-uri**, care apar în string-uri lungi de caractere. Sarcina este să facem un fel de căutare care poate identifica măcar prima apariție a tiparului. Putem lua în calcul și o extindere a acestei probleme, ca să găsim toate aparițiile de acest fel.

Python are o metodă predefinită pentru substring-uri, numită `find`, care returnează poziția primei apariții a unui tipar într-un string dat. De exemplu,

```text
>>> "ccabababcab".find("ab")
2
>>> "ccabababcab".find("xyz")
-1
>>>
```

arată că substring-ul `"ab"` apare pentru prima dată începând de la poziția de index `2` din string-ul `"ccabababcab"`. `find` returnează și `-1` dacă tiparul nu apare.

### 8.6.1 String-uri biologice {#861-biological-strings}

O parte din cea mai interesantă muncă de dezvoltare a algoritmilor are loc acum în domeniul bioinformaticii; mai exact, în găsirea unor moduri de a gestiona și prelucra cantități mari de date biologice. O mare parte din aceste date are forma materialului genetic codificat, stocat în cromozomii organismelor individuale. Acidul dezoxiribonucleic, cunoscut mai des ca ADN, este o moleculă organică foarte simplă, care oferă planul pentru sinteza proteinelor.

ADN-ul este în esență o secvență lungă formată din patru baze chimice: adenina (A), timina (T), guanina (G) și citozina (C). Aceste patru simboluri sunt numite adesea *alfabetul genetic*, iar noi reprezentăm o bucată de ADN ca un string, sau o secvență, din aceste simboluri ale bazelor. De exemplu, **string-ul ADN** ATCGTAGAGTCAGTAGAGACTADTGGTACGA ar putea codifica o parte foarte mică dintr-o catenă de ADN. Se dovedește că în aceste string-uri lungi, care au poate mii și mii de simboluri ale bazelor, există bucăți mici care oferă informații bogate despre semnificația acestui cod genetic. Vedem deci că metodele de căutare a acestor bucăți sunt o unealtă foarte importantă pentru cercetătorul în bioinformatică.

Problema noastră se reduce atunci la următoarele idei. Fiind dat un string de simboluri din alfabetul de bază A, T, G și C, dezvoltă un algoritm care ne va permite să găsim un anumit tipar în acel string. Vom numi adesea string-ul ADN *text*. Dacă tiparul nu există, am vrea să aflăm și asta. Mai mult, pentru că aceste string-uri sunt de obicei destul de lungi, trebuie să fim siguri că algoritmul este eficient.

### 8.6.2 Comparația simplă {#862-simple-comparison}

Prima noastră abordare este probabil soluția care îți vine imediat în minte pentru problema căutării unui tipar într-un string ADN. Vom încerca pur și simplu toate posibilitățile de potrivire a tiparului cu textul. Figura 1 arată cum va funcționa algoritmul. Vom începe prin a compara tiparul cu textul de la stânga la dreapta, pornind de la primul caracter din amândouă. Dacă există o potrivire, trecem la verificarea celui de-al doilea caracter. Ori de câte ori apare o nepotrivire, pur și simplu glisăm tiparul cu o poziție la dreapta și o luăm de la capăt.

![Un algoritm simplu de căutare a unui tipar](pictures/advanced-topics/simplematch.png "Figura 8.6.1. Un algoritm simplu de căutare a unui tipar")

În acest exemplu am găsit o potrivire la a șasea încercare, începând de la poziția 5. Caracterele hașurate arată potrivirile parțiale care au apărut în timp ce mutam tiparul. Listing \[lst\_simplematcher\] arată implementarea Python a acestei metode. Ea primește ca parametri tiparul și textul. Dacă tiparul se potrivește, returnează poziția caracterului din text unde începe potrivirea. Altfel, returnează `-1` ca să semnaleze că a eșuat căutarea.

```text
def simple_matcher(pattern, text):
   i = j = 0

   while True:
      if text[i] == pattern[j]:
            j = j + 1
      else:
            j = 0
      i = i + 1

      if i == len(text):
            return -1
      if j == len(pattern):
            return i - j
```

Variabilele `i` și `j` servesc drept indici în text și, respectiv, în tipar. Bucla se repetă până când se termină fie textul, fie tiparul.

Linia \[lst\_simplematcher:line\_checkmatch\] verifică dacă se potrivesc caracterul curent din text și caracterul curent din tipar. Dacă se potrivesc, indexul tiparului este incrementat. Dacă nu se potrivesc, readucem tiparul la început (linia \[lst\_simplematcher:line\_patternreset\]). În ambele cazuri trecem la următoarea poziție din text. La fiecare iterație a buclei verificăm dacă mai e text de prelucrat (linia \[lst\_simplematcher:line\_textended\]) și returnăm -1 dacă nu. Linia \[lst\_simplematcher:line\_patternended\] verifică dacă fiecare caracter din tipar a fost prelucrat. Dacă da, s-a găsit o potrivire și returnăm indexul ei de început.

Dacă presupunem că lungimea textului este de $n$ caractere și lungimea tiparului este de $m$ caractere, e ușor de văzut că această abordare are complexitatea $O(nm)$. Pentru fiecare dintre cele $n$ caractere s-ar putea să trebuiască să comparăm cu aproape toate cele $m$ caractere ale tiparului. Asta nu e chiar așa de rău dacă $n$ și $m$ sunt mici. Totuși, dacă luăm în calcul mii (sau poate milioane) de caractere în textul nostru, pe lângă un tipar lung, va fi nevoie să căutăm o abordare mai bună.

### 8.6.3 Cu grafuri: automate finite {#863-using-graphs-finite-state-automata}

Se poate crea un algoritm de căutare a unui tipar în $O(n)$, dacă suntem dispuși să facem o prelucrare prealabilă a tiparului. O abordare este să construim ceea ce se numește un **automat finit determinist**, sau **DFA**, care reprezintă tiparul ca un graf. Fiecare nod al **grafului DFA** este o stare, care ține evidența cât din tipar a fost văzut până acum. Fiecare muchie a grafului reprezintă o tranziție care are loc după prelucrarea unui caracter din text.

Figura 2 arată un DFA pentru tiparul de exemplu din secțiunea anterioară (ACATA). Primul nod (starea 0) se numește *starea de start* (sau *starea inițială*) și arată că nu am văzut până acum niciun caracter din tipar care să se potrivească. Evident, înainte de prelucrarea primului caracter din text, aceasta este situația.

![Un automat finit determinist](pictures/advanced-topics/dfa.png "Figura 8.6.2. Un automat finit determinist")

DFA-ul funcționează foarte simplu. Ținem evidența stării curente, pe care o setăm la 0 când începem. Citim următorul caracter din text. În funcție de caracter, urmăm tranziția potrivită spre următoarea stare, care la rândul ei devine noua stare curentă. Prin definiție, fiecare stare are una și numai una tranziție pentru fiecare caracter din alfabet. Asta înseamnă că, pentru alfabetul nostru ADN, știm că fiecare stare are patru tranziții posibile spre o stare următoare. Observă că în figură am etichetat unele muchii (tranziții) cu mai multe simboluri din alfabet, ca să arătăm mai multe tranziții spre aceeași stare.

Continuăm să urmăm tranziții până când are loc un eveniment de terminare. Dacă intrăm în starea 5, numită *starea finală* (cele două cercuri concentrice arată starea finală în graful DFA), ne putem opri și putem raporta succesul. Graful DFA a descoperit o apariție a tiparului. Ai putea observa că din starea finală nu iese nicio tranziție, ceea ce înseamnă că trebuie să ne oprim în acel punct. Poziția tiparului se poate calcula din poziția caracterului curent și din lungimea tiparului. Pe de altă parte, dacă rămânem fără caractere în text și starea curentă este altundeva în DFA, într-o stare numită *nefinală*, știm că tiparul nu a apărut.

Figura 3 arată pas cu pas cum lucrează DFA-ul de exemplu pe string-ul text ACGACACATA, căutând substring-ul ACATA. Următoarea stare calculată de DFA devine întotdeauna starea curentă la pasul următor. Pentru că există una și numai una stare următoare pentru fiecare combinație de stare curentă și caracter curent, prelucrarea prin graful DFA este ușor de urmărit.

![Urmărirea pas cu pas a algoritmului DFA de căutare a unui tipar](pictures/advanced-topics/steptable.png "Figura 8.6.3. Urmărirea pas cu pas a algoritmului DFA de căutare a unui tipar")

Pentru că fiecare caracter din text este folosit o singură dată ca intrare pentru graful DFA, această abordare are complexitatea $O(n)$. Totuși, trebuie să luăm în calcul pasul de prelucrare prealabilă care construiește DFA-ul. Există mulți algoritmi bine cunoscuți pentru obținerea unui graf DFA dintr-un tipar. Din păcate, toți sunt destul de complecși, mai ales din cauză că fiecare stare (nod) trebuie să aibă câte o tranziție (muchie) pentru fiecare simbol din alfabet. Se pune întrebarea dacă n-ar putea exista un algoritm asemănător de căutare a unui tipar care să folosească o mulțime de muchii mai simplă.

### 8.6.4 Cu grafuri: Knuth-Morris-Pratt {#864-using-graphs-knuth-morris-pratt}

Amintește-ți algoritmul simplu de căutare a unui tipar prezentat mai devreme. Fiecare substring posibil al textului era comparat cu tiparul. În multe cazuri, asta s-a dovedit o pierdere de timp, pentru că punctul real de început al potrivirii era mai departe în string-ul text. O soluție posibilă pentru această ineficiență ar fi să glisăm tiparul cu mai mult de un caracter din text atunci când apare o nepotrivire. Figura 4 arată această strategie, folosind regula că glisăm tiparul până în punctul unde a avut loc nepotrivirea anterioară.

![Algoritmul simplu de căutare a unui tipar, cu deplasări mai lungi](pictures/advanced-topics/simplematch2.png "Figura 8.6.4. Algoritmul simplu de căutare a unui tipar, cu deplasări mai lungi")

La pasul 1 descoperim că primele două poziții se potrivesc. Pentru că nepotrivirea apare la al treilea caracter (caracterul hașurat), glisăm tot tiparul și începem următoarea potrivire în acel punct. La pasul 2 eșuăm imediat, așa că nu avem de ales decât să glisăm la următoarea poziție. Acum primele trei poziții se potrivesc. Totuși, e o problemă. Când apare nepotrivirea, algoritmul nostru spune să glisăm până în acel punct. Din păcate, asta e prea departe și ratăm punctul real de început al tiparului în string-ul text (poziția 5).

Motivul pentru care această soluție a eșuat este că nu am profitat de informațiile despre conținutul tiparului și al textului pe care le văzusem la o încercare anterioară de potrivire. Observă că la pasul 3, ultimele două caractere din string-ul text din momentul nepotrivirii (pozițiile 5 și 6) se potrivesc de fapt cu primele două caractere ale tiparului. Spunem că un prefix de două caractere al tiparului se potrivește cu un sufix de două caractere al string-ului text prelucrat până în acel punct. Aceasta este o informație valoroasă. Dacă am fi ținut evidența cât se suprapun prefixele și sufixele, am fi putut glisa pur și simplu tiparul cu două caractere, ceea ce ne-ar fi pus exact unde trebuie ca să începem pasul 4.

Această observație duce la un algoritm de căutare a unui tipar numit **Knuth-Morris-Pratt** (sau **KMP**), după numele informaticienilor care l-au prezentat primii. Ideea este să construim o reprezentare sub formă de graf care să ne spună cât de mult va trebui să „glisăm” atunci când apare o nepotrivire. **Graful KMP** va fi format, din nou, din stări și tranziții (noduri și muchii). Totuși, spre deosebire de graful DFA din secțiunea anterioară, din fiecare stare vor ieși doar două tranziții.

Figura 5 arată graful KMP complet pentru tiparul de exemplu. Un graf KMP are două stări speciale, starea inițială și starea finală. Starea inițială, marcată „get”, se ocupă de citirea următorului caracter din textul de intrare. Tranziția care urmează, marcată cu un asterisc, este luată întotdeauna. Observă că tranziția de start intră în această stare inițială, ceea ce înseamnă că la început luăm primul caracter din text și trecem imediat în starea următoare (starea 1). Starea finală (starea 6), etichetată de data aceasta cu „F”, înseamnă din nou succes și reprezintă un punct de terminare pentru graf.

![Un exemplu de graf KMP](pictures/advanced-topics/kmp.png "Figura 8.6.5. Un exemplu de graf KMP")

Fiecare nod rămas se ocupă de compararea unui anumit caracter din tipar cu caracterul curent din text. De exemplu, nodul etichetat „C?” întreabă dacă caracterul curent din text este C. Dacă da, se folosește muchia etichetată „Y”. Asta înseamnă „da” (yes), a existat o potrivire. În plus, se citește următorul caracter. În general, ori de câte ori o stare reușește să potrivească caracterul de care se ocupă, se citește următorul caracter din text.

Tranzițiile rămase, cele etichetate „N”, arată că a apărut o nepotrivire. În acest caz, așa cum am explicat mai sus, trebuie să știm cu câte poziții să glisăm tiparul. În esență, vrem să păstrăm caracterul curent din text și pur și simplu să ne întoarcem la un punct anterior din tipar. Ca să calculăm asta, folosim un algoritm simplu care, în esență, compară tiparul cu el însuși, căutând o suprapunere între un prefix și un sufix (vezi Listing \[lst\_mismatchedlinks\]). Dacă se găsește o astfel de suprapunere, lungimea ei ne spune cât de departe înapoi să plasăm legătura de nepotrivire în graful KMP. E important de observat că atunci când se folosește o legătură de nepotrivire nu se prelucrează caractere noi din text.

```text
def mismatched_links(pattern):
    aug_pattern = "0" + pattern
    links = {1: 0}
    for k in range(2, len(aug_pattern)):
        s = links[k - 1]
        while s >= 1:
            if aug_pattern[s] == aug_pattern[k - 1]:
                break
            else:
                s = links[s]
        links[k] = s + 1
    return links
```

Iată tiparul de exemplu în timp ce este prelucrat de metoda `mismatched_links`:

```text
>>> mismatched_links("ACATA")
{1: 0, 2: 1, 3: 1, 4: 2, 5: 1}
>>>
```

Valoarea returnată de metodă este un dicționar care conține perechi cheie-valoare, unde cheia este nodul (starea) curent, iar valoarea este nodul destinație pentru legătura de nepotrivire. Se poate vedea că fiecare stare, de la 1 la 5, corespunzătoare fiecărui caracter din tipar, are o tranziție înapoi spre o stare anterioară din graful KMP.

Așa cum am observat mai devreme, legăturile de nepotrivire se pot calcula glisând tiparul peste el însuși, căutând cel mai lung prefix și sufix care se potrivesc. Metoda începe prin a extinde tiparul, astfel încât indicii caracterelor să se potrivească cu etichetele nodurilor din graful KMP. Pentru că starea inițială este starea 0, am folosit simbolul `'0'` pe post de înlocuitor. Acum caracterele de la 1 la $m$ din tiparul extins corespund direct stărilor de la 1 la $m$ din graf.

Linia \[lst\_mismatchedlinks:line\_initdict\] creează prima intrare din dicționar, care este întotdeauna o tranziție de la nodul 1 înapoi la starea inițială, unde se citește automat un caracter nou din string-ul text. Iterația care urmează verifică pur și simplu bucăți tot mai mari din tipar, căutând suprapuneri între prefix și sufix. Dacă apare o astfel de suprapunere, lungimea ei poate fi folosită pentru a seta următoarea legătură.

Figura 6 arată graful KMP în timp ce este folosit pentru a găsi tiparul de exemplu în string-ul text ACGACACATA. Din nou, observă că caracterul curent se schimbă doar când s-a folosit o legătură de potrivire. În cazul unei nepotriviri, ca la pașii 4 și 5, caracterul curent rămâne același. Abia la pasul 6, când ne-am întors tocmai până la starea 0, luăm următorul caracter și revenim la starea 1.

Pașii 10 și 11 arată cât de importantă este legătura de nepotrivire corectă. La pasul 10, caracterul curent, C, nu se potrivește cu simbolul pe care trebuie să-l potrivească starea 4. Rezultatul este o legătură de nepotrivire. Totuși, pentru că am văzut o potrivire parțială în acel punct, legătura de nepotrivire ne întoarce la starea 2, unde există o potrivire corectă. Asta duce până la urmă la o potrivire reușită a tiparului.

![Urmărirea pas cu pas a algoritmului KMP de căutare a unui tipar](pictures/advanced-topics/steptable2.png "Figura 8.6.6. Urmărirea pas cu pas a algoritmului KMP de căutare a unui tipar")

Ca și în cazul grafului DFA din secțiunea anterioară, căutarea unui tipar cu KMP este $O(n)$, pentru că prelucrăm fiecare caracter din string-ul text. Totuși, graful KMP este mult mai ușor de construit și are nevoie de mult mai puțin spațiu de stocare, pentru că din fiecare nod ies doar două tranziții.

## 8.7 Rezumat {#87-summary}

- Map-urile (dicționarele) sunt structuri de organizare a memoriei asociative.
- Skip list-urile sunt liste înlănțuite care oferă căutări în timp așteptat $O(\log(n))$.
- Un octree oferă un mod eficient de a reduce numărul de culori folosite pentru a reprezenta o imagine.
- Căutarea unui tipar în text este o problemă foarte des întâlnită în multe domenii de aplicație.
- Căutarea simplă a unui tipar este ineficientă.
- Grafurile DFA sunt ușor de folosit, dar complicat de construit.
- Grafurile KMP sunt ușor de folosit și ușor de construit.

## 8.8 Termeni cheie {#88-key-terms}

**Tabelul 8.8.1.**

|  |  |
| --- | --- |
| analiză amortizată | map |
| automat finit determinist (DFA) | octree |
| graf DFA | pixel |
| dicționar | criptare cu cheie publică |
| dithering | cuantizare |
| string ADN | algoritmul RSA |
| graf KMP | skip list |
| Knuth-Morris-Pratt (KMP) | substring |
| nivel | turn |

## 8.9 Exerciții {#89-exercises}

1. De unde își iau numele skip list-urile?
2. Compară noțiunea de arbore binar de căutare perfect echilibrat cu cea de skip list. Poți desena imagini care să descrie aceste noțiuni?
3. Ce ar însemna dacă toate turnurile dintr-un skip list ar avea înălțimea de un nivel?
4. Fiind dată o mulțime de 20 de chei, e posibil ca unul dintre turnuri să aibă înălțimea 20?
5. Rulează programul de cuantizare cu octree pe o imagine aleasă de tine. Încearcă câteva setări diferite pentru adâncimea maximă a arborelui, precum și pentru numărul final de culori.
6. Explică de ce indicii pentru un nod de octree se calculează pornind de la bitul cel mai semnificativ și mergând spre bitul cel mai puțin semnificativ.
7. Desenează nodurile dintr-un octree, până la nivelul 5, după inserarea următoarelor două culori: (174, 145, 229) și (92, 145, 85).
8. Desenează un graf DFA pentru tiparul ATC.
9. Calculează legăturile de nepotrivire pentru tiparul ATC.
10. Creează un graf KMP pentru tiparul ATCCAT.
11. Implementează următoarele metode pentru clasa `ArrayList` și apoi analizează-le performanța.

    - `__delitem__`: Șterge din listă elementul de la indexul dat.
    - `pop`: Implementează metoda pop cu și fără parametru de poziție.
    - `index`: Caută o valoare dată în `ArrayList`. Returnează poziția ei în listă dacă este găsită și -1 dacă elementul nu este prezent.
    - `__iter__`: Fă `ArrayList` iterabil.
12. Modifică metoda `encrypt` a cifrului lui Cezar (Listing \[lst\_enc\]) astfel încât să primească un parametru care specifică cheia de criptare.
13. Lista din Python suportă atât concatenarea, cât și repetarea. Adaugă în `ArrayList` suport pentru operatorii `+` și `*`.
14. Implementează metoda `delete` pentru un skip list. Poți presupune că cheia este prezentă.
15. Implementează pentru un skip list metode care îi vor permite map-ului să facă următoarele operații:

    - `__contains__()` va returna un rezultat boolean care spune dacă o cheie este prezentă în map.
    - `keys()` va returna o listă cu cheile din map.
    - `values()` va returna o listă cu valorile din map.
16. Implementează metodele `__getitem__()` și `__setitem__()` pentru un skip list.
17. Modifică clasa `Octree` ca să îmbunătățești performanța metodei `reduce`, folosind o structură de date mai eficientă pentru a ține evidența frunzelor.
18. Adaugă două metode în clasa `Octree`: una care scrie o imagine cuantizată într-un fișier pe disc și una care citește un fișier în același format pe care l-ai scris.
19. Unele versiuni ale cuantizării cu `Octree` se uită la contorul total al tuturor copiilor unui nod și folosesc această informație ca să decidă ce noduri să reducă. Modifică implementarea lui `Octree` ca să folosească această metodă de alegere a nodurilor pentru reducerea arborelui.
20. Implementează o versiune a algoritmului simplu de căutare a unui tipar care să găsească toate aparițiile tiparului în text.
21. Modifică implementarea grafului din Capitolul \[graphs\] astfel încât să poată fi folosită pentru a reprezenta grafuri KMP. Folosind metoda `mismatched_links`, scrie o metodă care primește un tipar și creează graful KMP complet. Cu graful complet, scrie un program care rulează un text oarecare pe graful KMP și returnează dacă există o potrivire.
