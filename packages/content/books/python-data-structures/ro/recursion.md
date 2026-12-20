# 4 Recursivitate {#4-recursion}

## 4.1 Obiective {#41-objectives}

Scopurile acestui capitol sunt următoarele:

- Să înțelegi că problemele complexe, care altfel ar putea fi greu de rezolvat, pot avea o soluție recursivă simplă.
- Să înveți cum să formulezi programe în mod recursiv.
- Să înțelegi și să aplici cele trei legi ale recursivității.
- Să înțelegi recursivitatea ca pe o formă de iterație.
- Să implementezi formularea recursivă a unei probleme.
- Să înțelegi cum este implementată recursivitatea de un sistem de calcul.

## 4.2 Ce este recursivitatea? {#42-what-is-recursion}

**Recursivitatea** este o metodă de rezolvare a problemelor care presupune împărțirea unei probleme în subprobleme din ce în ce mai mici, până ajungi la o problemă destul de mică încât să poată fi rezolvată banal. De obicei, recursivitatea înseamnă o funcție care se apelează pe ea însăși. Deși la suprafață poate nu pare mare lucru, recursivitatea ne permite să scriem soluții elegante pentru probleme care altfel ar fi foarte greu de programat.

## 4.3 Calcularea sumei unei liste de numere {#43-calculating-the-sum-of-a-list-of-numbers}

Vom începe cu o problemă simplă pe care deja știi să o rezolvi fără recursivitate. Să presupunem că vrei să calculezi suma unei liste de numere, de exemplu: $[1, 3, 5, 7, 9]$. O funcție iterativă care calculează suma este arătată în [Listing 4.3.1](#43-calculating-the-sum-of-a-list-of-numbers). Funcția folosește o variabilă acumulator (`the_sum`) ca să țină totalul parțial al tuturor numerelor din listă, pornind de la $0$ și adunând fiecare număr din listă.

```python title="Listing 4.3.1."
def list_sum(num_list):
    the_sum = 0
    for i in num_list:
        the_sum = the_sum + i
    return the_sum

print(list_sum([1, 3, 5, 7, 9]))
```

Imaginează-ți pentru un minut că nu ai bucle `while` sau bucle `for`. Cum ai calcula suma unei liste de numere? Dacă ai fi matematician, ai putea începe prin a-ți aminti că adunarea este o funcție definită pentru doi parametri, o pereche de numere. Ca să transformăm problema adunării unei liste în adunarea unor perechi de numere, am putea rescrie lista ca o expresie complet pusă în paranteze. O astfel de expresie arată așa:

$$
((((1 + 3) + 5) + 7) + 9)
$$

Putem pune parantezele și invers,

$$
(1 + (3 + (5 + (7 + 9))))
$$

Observă că perechea de paranteze cea mai din interior, $(7 + 9)$, este o problemă pe care o putem rezolva fără o buclă sau alte construcții speciale. De fapt, putem folosi următorul șir de simplificări ca să calculăm suma finală.

$$
\begin{aligned}
total = \  (1 + (3 + (5 + (7 + 9)))) \\
total = \  (1 + (3 + (5 + 16))) \\
total = \  (1 + (3 + 21)) \\
total = \  (1 + 24) \\
total = \  25
\end{aligned}
$$

Cum putem lua această idee și să o transformăm într-un program Python? Mai întâi, hai să reformulăm problema sumei în termeni de liste Python. Am putea spune că suma listei `num_list` este suma dintre primul element al listei (`num_list[0]`) și suma numerelor din restul listei (`num_list[1:]`). Ca să o spunem sub formă de funcție:

$$
list\_sum(num\_list) = first(num\_list) + list\_sum(rest(num\_list))
$$

În această ecuație, $first(num\_list)$ returnează primul element al listei, iar $rest(num\_list)$ returnează o listă cu tot în afară de primul element. Asta se scrie ușor în Python, cum arată [Listing 4.3.2](#43-calculating-the-sum-of-a-list-of-numbers).

```python title="Listing 4.3.2."
def list_sum(num_list):
    if len(num_list) == 1:
        return num_list[0]
    else:
        return num_list[0] + list_sum(num_list[1:])

print(list_sum([1, 3, 5, 7, 9]))
```

Sunt câteva idei cheie de urmărit în acest cod. Mai întâi, la linia 2 verificăm dacă lista are un singur element. Această verificare este esențială și este calea noastră de ieșire din funcție. Suma unei liste de lungime 1 este banală: este chiar numărul din listă. Apoi, la linia 5 funcția noastră se apelează pe ea însăși! Acesta este motivul pentru care spunem că algoritmul `list_sum` este recursiv. O funcție recursivă este o funcție care se apelează pe ea însăși.

[Figura 4.3.3](#sumlistin) arată șirul de **apeluri recursive** necesare pentru a aduna lista $[1, 3, 5, 7, 9]$. Ar trebui să te gândești la acest șir de apeluri ca la un șir de simplificări. De fiecare dată când facem un apel recursiv, rezolvăm o problemă mai mică, până ajungem în punctul în care problema nu mai poate deveni mai mică.

![Figura](pictures/recursion/sumlistIn.png "Figura 4.3.3.")

Când ajungem în punctul în care problema este cât se poate de simplă, începem să punem cap la cap soluțiile fiecărei probleme mici, până când problema inițială este rezolvată. [Figura 4.3.4](#sumlistout) arată adunările făcute pe măsură ce `list_sum` se întoarce înapoi prin șirul de apeluri. Când `list_sum` se întoarce din problema de la vârf, avem soluția întregii probleme.

![Figura](pictures/recursion/sumlistOut.png "Figura 4.3.4.")

## 4.4 Cele trei legi ale recursivității {#44-the-three-laws-of-recursion}

Ca roboții din povestirile lui Asimov, toți algoritmii recursivi trebuie să respecte trei legi importante:

1. Un algoritm recursiv trebuie să aibă un **caz de bază**.
2. Un algoritm recursiv trebuie să-și schimbe starea și să se apropie de cazul de bază.
3. Un algoritm recursiv trebuie să se apeleze recursiv pe el însuși.

Hai să ne uităm mai în detaliu la fiecare dintre aceste legi și să vedem cum a fost folosită în algoritmul `list_sum`. Mai întâi, un caz de bază este condiția care îi permite algoritmului să se oprească din recursivitate. Un caz de bază este de obicei o problemă destul de mică încât să fie rezolvată direct. În algoritmul `list_sum`, cazul de bază este o listă de lungime 1.

Ca să respectăm a doua lege, trebuie să facem o schimbare de stare care să apropie algoritmul de cazul de bază. O schimbare de stare înseamnă că se modifică niște date pe care le folosește algoritmul. De obicei, datele care reprezintă problema noastră devin într-un fel mai mici. În algoritmul `list_sum`, structura noastră de date principală este o listă, așa că trebuie să ne concentrăm schimbarea de stare pe listă. Pentru că cazul de bază este o listă de lungime 1, un mod firesc de a ne apropia de cazul de bază este să scurtăm lista. Exact asta se întâmplă la linia 5 din [Listing 4.3.2](#43-calculating-the-sum-of-a-list-of-numbers), când apelăm `list_sum` cu o listă mai scurtă.

Ultima lege spune că algoritmul trebuie să se apeleze pe el însuși. Aceasta este chiar definiția recursivității. Recursivitatea este un concept care îi încurcă pe mulți programatori începători. Ca programator începător, ai învățat că funcțiile sunt bune pentru că poți lua o problemă mare și o poți împărți în probleme mai mici. Problemele mai mici pot fi rezolvate scriind câte o funcție pentru fiecare. Când vorbim despre recursivitate, poate părea că ne învârtim în cerc. Avem o problemă de rezolvat cu o funcție, dar acea funcție rezolvă problema apelându-se pe ea însăși! Însă logica nu este deloc circulară; logica recursivității este un mod elegant de a rezolva o problemă împărțind-o în probleme mai mici și mai ușoare.

În restul capitolului ne vom uita la mai multe exemple de recursivitate. În fiecare caz ne vom concentra pe proiectarea unei soluții pentru o problemă folosind cele trei legi ale recursivității.

### Verifică-te {#self-check}

**1.** Q-1: Câte apeluri recursive se fac când se calculează suma listei \[2, 4, 6, 8, 10\]?

- A. 6
- B. 5
- C. 4
- D. 3

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Sunt doar cinci numere în listă, așa că numărul de apeluri recursive nu va fi mai mare decât dimensiunea listei.
> - B. Apelul inițial al lui list\_sum nu este un apel recursiv.
> - C. primul apel recursiv primește lista \[4, 6, 8, 10\], al doilea \[6, 8, 10\] și așa mai departe, până la \[10\].
> - D. Atâtea apeluri n-ar fi de ajuns ca să acopere toate numerele din listă

**2.** Q-2: Să presupunem că vei scrie o funcție recursivă care calculează factorialul unui număr. fact(n) returnează n \* n-1 \* n-2 \* …, unde factorialul lui zero este definit ca 1. Care ar fi cel mai potrivit caz de bază?

- A. n == 0
- B. n == 1
- C. n \>= 0
- D. n \<= 1

> [!NOTE] Răspuns
> Răspunsul corect: D.
>
> - A. Deși asta ar funcționa, există alegeri mai bune și puțin mai eficiente, pentru că fact(1) și fact(0) sunt la fel.
> - B. O alegere bună, dar ce se întâmplă dacă apelezi fact(0)?
> - C. Acest caz de bază ar fi adevărat pentru toate numerele mai mari decât zero, așa că factorialul oricărui număr pozitiv ar fi 1.
> - D. Bine, aceasta este alegerea cea mai eficientă și chiar împiedică programul să se blocheze dacă încerci să calculezi factorialul unui număr negativ.

## 4.5 Conversia unui număr întreg într-un string în orice bază {#45-converting-an-integer-to-a-string-in-any-base}

Să presupunem că vrei să transformi un număr întreg într-un string, într-o bază oarecare între binar și hexazecimal. De exemplu, să transformi numărul întreg 10 în reprezentarea lui ca string în zecimal, `"10"`, sau în reprezentarea lui ca string în binar, `"1010"`. Deși există mulți algoritmi care rezolvă această problemă, inclusiv algoritmul discutat în secțiunea despre stive, formularea recursivă a problemei este foarte elegantă.

Hai să ne uităm la un exemplu concret, folosind baza 10 și numărul 769. Să presupunem că avem un șir de caractere care corespunde primelor 10 cifre, de exemplu `convert_string = "0123456789"`. E ușor să transformi un număr mai mic decât 10 în string-ul corespunzător căutându-l în acest șir. De exemplu, dacă numărul este 9, atunci string-ul este `convert_string[9]`, adică `"9"`. Dacă reușim să descompunem numărul 769 în trei numere de o singură cifră, 7, 6 și 9, atunci transformarea lui într-un string este simplă. Un număr mai mic decât 10 pare un caz de bază bun.

Dacă știm care este cazul de bază, ne dăm seama că algoritmul general va avea trei componente:

1. Reducem numărul inițial la un șir de numere de o singură cifră.
2. Transformăm fiecare număr de o cifră într-un string, căutându-l în șir.
3. Concatenăm string-urile de o cifră ca să formăm rezultatul final.

Pasul următor este să ne dăm seama cum să schimbăm starea și să ne apropiem de cazul de bază. Pentru că lucrăm cu un număr întreg, hai să ne gândim ce operații matematice ar putea micșora un număr. Cei mai probabili candidați sunt împărțirea și scăderea. Deși scăderea ar putea funcționa, nu e clar ce ar trebui să scădem din ce. Împărțirea întreagă cu rest ne dă o direcție clară. Hai să vedem ce se întâmplă dacă împărțim un număr la baza în care vrem să-l transformăm.

Folosind împărțirea întreagă ca să împărțim 769 la 10, obținem 76 cu restul 9. Asta ne dă două rezultate bune. Mai întâi, restul este un număr mai mic decât baza noastră, care poate fi transformat imediat într-un string prin căutare. Apoi, obținem un număr mai mic decât cel inițial, care ne apropie de cazul de bază, un singur număr mai mic decât baza. Acum treaba noastră este să transformăm 76 în reprezentarea lui ca string. Din nou vom folosi împărțirea întreagă plus restul și vom obține 7 și, respectiv, 6. În fine, am redus problema la transformarea lui 7, lucru pe care îl putem face ușor, pentru că respectă condiția cazului de bază, $n < base$, unde $base = 10$. Șirul de operații pe care tocmai l-am făcut este ilustrat în [Figura 4.5.1](#tostr). Observă că numerele pe care vrem să le reținem sunt în căsuțele pentru rest din partea dreaptă a diagramei.

![Figura](pictures/recursion/toStr.png "Figura 4.5.1.")

[Listing 4.5.2](#45-converting-an-integer-to-a-string-in-any-base) arată codul Python care implementează algoritmul descris mai sus pentru orice bază între 2 și 16.

```python title="Listing 4.5.2."
def to_str(n, base):
    convert_string = "0123456789ABCDEF"
    if n < base:
        return convert_string[n]
    else:
        return to_str(n // base, base) + convert_string[n % base]

print(to_str(1453, 16))
```

Observă că la linia 3 verificăm cazul de bază, în care `n` este mai mic decât baza în care transformăm. Când detectăm cazul de bază, ne oprim din recursivitate și returnăm pur și simplu string-ul din șirul `convert_string`. La linia 6 respectăm atât a doua, cât și a treia lege, făcând apelul recursiv și reducând dimensiunea problemei prin împărțire.

Hai să urmărim din nou algoritmul din [Listing 4.5.2](#45-converting-an-integer-to-a-string-in-any-base); de data aceasta vom transforma numărul 10 în reprezentarea lui ca string în baza 2 (`"1010"`).

![Figura](pictures/recursion/toStrBase2.png "Figura 4.5.3.")

[Figura 4.5.3](#tostrbase2) arată că obținem rezultatele pe care le căutăm, dar pare că cifrele sunt în ordinea greșită. Algoritmul funcționează corect pentru că facem mai întâi apelul recursiv, la linia 6, și abia apoi adăugăm reprezentarea ca string a restului. Dacă am inversa returnarea căutării în `convert_string` cu returnarea apelului `to_str`, string-ul rezultat ar fi întors pe dos! Dar, amânând operația de concatenare până după ce apelul recursiv s-a întors, obținem rezultatul în ordinea corectă. Asta ar trebui să-ți amintească de discuția noastră despre stive din capitolul anterior.

### Verifică-te {#self-check-1}

Scrie o funcție care primește un string ca parametru și returnează un string nou, care este inversul celui vechi.

```python
from test import testEqual


def reverse(s):
    return s

testEqual(reverse("hello"), "olleh")
testEqual(reverse("l"), "l")
testEqual(reverse("follow"), "wollof")
testEqual(reverse(""), "")
```

Scrie o funcție care primește un string ca parametru și returnează `True` dacă string-ul este un palindrom și `False` în caz contrar. Amintește-ți că un string este un palindrom dacă se scrie la fel și de la stânga la dreapta, și de la dreapta la stânga. De exemplu: *radar* este un palindrom. Pentru puncte bonus, palindroamele pot fi și propoziții, dar trebuie să scoți spațiile și semnele de punctuație înainte de verificare. De exemplu: *madam i'm adam* este un palindrom. Alte palindroame amuzante (în engleză) sunt:

- kayak
- aibohphobia
- Live not on evil
- Reviled did I live, said I, as evil I did deliver
- Go hang a salami; I'm a lasagna hog.
- Able was I ere I saw Elba
- Kanakanak, a town in Alaska
- Wassamassaw, a town in South Dakota

```python
from test import testEqual


def remove_white(s):
    return s

def is_pal(s):
    return False

testEqual(is_pal(remove_white("x")), True)
testEqual(is_pal(remove_white("radar")), True)
testEqual(is_pal(remove_white("hello")), False)
testEqual(is_pal(removeWremove_whitehite("")), True)
testEqual(is_pal(remove_white("hannah")), True)
testEqual(is_pal(remove_white("madam i'm adam")), True)
```

## 4.6 Cadre de stivă: implementarea recursivității {#46-stack-frames-implementing-recursion}

Să presupunem că, în loc să concatenăm rezultatul apelului recursiv al lui `to_str` cu string-ul din `convert_string`, ne-am modifica algoritmul astfel încât să pună string-urile pe o stivă în loc să facă apelul recursiv. Codul pentru acest algoritm modificat este arătat în [Listing 4.6.1](#46-stack-frames-implementing-recursion).

```python title="Listing 4.6.1."
from pythonds3.basic import Stack


def to_str(n, base):
    r_stack = Stack()
    convert_string = "0123456789ABCDEF"
    while n > 0:
        if n < base:
            r_stack.push(convert_string[n])
        else:
            r_stack.push(convert_string[n % base])
        n = n // base
    res = ""
    while not r_stack.is_empty():
        res = res + str(r_stack.pop())
    return res


print(to_str(1453, 16))
```

De fiecare dată când apelăm `to_str`, punem un caracter pe stivă. Revenind la exemplul anterior, vedem că după al patrulea apel al lui `to_str` stiva ar arăta ca în [Figura 4.6.2](#recstack). Observă că acum putem pur și simplu să scoatem caracterele de pe stivă și să le concatenăm în rezultatul final, `"1010"`.

![Figura](pictures/recursion/recstack.png "Figura 4.6.2.")

Exemplul anterior ne ajută să înțelegem cum implementează Python un apel de funcție recursiv. Când o funcție este apelată în Python, se alocă un **cadru de stivă** (*stack frame*) pentru variabilele locale ale funcției. Când funcția se întoarce, valoarea returnată este lăsată în vârful stivei, ca funcția care a făcut apelul să o poată accesa. [Figura 4.6.3](#callstack) ilustrează stiva de apeluri după instrucțiunea return de la linia 4.

![Figura](pictures/recursion/callstack.png "Figura 4.6.3.")

Observă că apelul `to_str(2 // 2, 2)` definit în Listing 4.4 lasă pe stivă valoarea returnată `"1"`. Această valoare returnată este apoi folosită în locul apelului de funcție (`to_str(1, 2)`) în expresia `"1" + convert_string[2 % 2]`, care va lăsa string-ul `"10"` în vârful stivei. Astfel, stiva de apeluri din Python ține locul stivei pe care am folosit-o explicit în [Listing 4.6.1](#46-stack-frames-implementing-recursion). În exemplul nostru cu suma listei, te poți gândi că valoarea returnată de pe stivă ține locul unei variabile acumulator.

Cadrele de stivă oferă și un domeniu de vizibilitate pentru variabilele folosite de funcție. Chiar dacă apelăm aceeași funcție iar și iar, fiecare apel creează un domeniu de vizibilitate nou pentru variabilele locale ale funcției.

## 4.7 Vizualizarea recursivității {#47-visualizing-recursion}

În secțiunea anterioară ne-am uitat la câteva probleme ușor de rezolvat cu recursivitate; totuși, poate fi în continuare greu să găsești un model mental, un mod de a-ți imagina ce se întâmplă într-o funcție recursivă. Asta poate face recursivitatea greu de înțeles. În această secțiune ne vom uita la câteva exemple în care folosim recursivitatea ca să desenăm niște imagini interesante. Urmărind cum prind formă aceste imagini, vei înțelege mai bine procesul recursiv, iar asta te poate ajuta să-ți consolidezi înțelegerea recursivității.

Unealta pe care o vom folosi pentru ilustrații este modulul de grafică turtle din Python, numit `turtle`. Modulul `turtle` vine standard cu toate versiunile de Python și este foarte ușor de folosit. Metafora este destul de simplă. Poți crea o broască țestoasă, iar ea poate merge înainte, merge înapoi, se poate întoarce la stânga, la dreapta etc. Broasca țestoasă poate avea coada ridicată sau coborâtă. Când coada e coborâtă și broasca se mișcă, ea desenează o linie pe măsură ce merge. Ca să crești valoarea artistică a broaștei, poți schimba grosimea cozii, precum și culoarea cernelii în care e înmuiată coada.

Iată un exemplu simplu care ilustrează câteva noțiuni de bază despre grafica `turtle`. Vom folosi modulul `turtle` ca să desenăm recursiv o spirală. [Listing 4.7.1](#47-visualizing-recursion) arată cum se face. După ce importăm modulul `turtle`, creăm o broască țestoasă. Când este creată, broasca își creează și o fereastră în care să deseneze. Apoi definim funcția `draw_spiral`. Cazul de bază pentru această funcție simplă este când lungimea liniei pe care vrem să o desenăm, dată de parametrul `len`, a scăzut la zero sau mai puțin. Dacă lungimea liniei este mai mare decât zero, îi spunem broaștei să meargă înainte `len` unități și apoi să se întoarcă la dreapta cu 90 de grade. Pasul recursiv este când apelăm din nou `draw_spiral` cu o lungime mai mică. La finalul codului din [Listing 4.7.1](#47-visualizing-recursion) vei observa că apelăm funcția `my_win.exitonclick()`. Aceasta este o metodă mică și utilă a ferestrei, care pune broasca în așteptare până când dai clic în fereastră, după care programul face curățenie și se termină.

```python title="Listing 4.7.1."
import turtle


def draw_spiral(my_turtle, line_len):
    if line_len > 0:
        my_turtle.forward(line_len)
        my_turtle.right(90)
        draw_spiral(my_turtle, line_len - 5)


my_turtle = turtle.Turtle()
my_win = turtle.Screen()
draw_spiral(my_turtle, 100)
my_win.exitonclick()
```

Cam asta e tot ce trebuie să știi despre grafica turtle ca să faci niște desene destul de impresionante. Pentru următorul nostru program ne vom îndrepta spre fractali. Fractalii vin dintr-o ramură a matematicii și au multe în comun cu recursivitatea. Prin definiție, un **fractal** are aceeași formă de bază oricât de mult l-ai mări. Câteva exemple din natură sunt țărmurile continentelor, fulgii de zăpadă, munții și chiar copacii sau arbuștii. Natura fractală a multora dintre aceste fenomene naturale le permite programatorilor să genereze peisaje foarte realiste pentru filmele făcute pe calculator. În următorul nostru exemplu vom genera un copac fractal.

Ca să înțelegi cum va funcționa, e util să te gândești cum am putea descrie un copac folosind vocabularul fractalilor. Amintește-ți că am spus mai sus că un fractal este ceva care arată la fel la orice nivel de mărire. Dacă aplicăm asta la copaci și arbuști, am putea spune că până și o rămurică mică are aceeași formă și aceleași caracteristici ca un copac întreg. Folosind această idee, am putea spune că un copac este un trunchi, cu un copac mai mic care pleacă spre dreapta și un alt copac mai mic care pleacă spre stânga. Dacă te gândești recursiv la această definiție, înseamnă că vom aplica definiția recursivă a copacului ambilor copaci mai mici, celui din stânga și celui din dreapta.

Hai să transformăm această idee în cod Python. [Listing 4.7.2](#47-visualizing-recursion) arată cum putem folosi broasca țestoasă ca să generăm un copac fractal. Hai să ne uităm puțin mai atent la cod. Vei vedea că la liniile 5 și 7 facem un apel recursiv. La linia 5 facem apelul recursiv imediat după ce broasca se întoarce la dreapta cu 20 de grade; acesta este copacul din dreapta, menționat mai sus. Apoi, la linia 7, broasca face încă un apel recursiv, dar de data aceasta după ce se întoarce la stânga cu 40 de grade. Motivul pentru care broasca trebuie să se întoarcă la stânga cu 40 de grade este că trebuie să anuleze întoarcerea inițială de 20 de grade la dreapta și apoi să mai facă o întoarcere de 20 de grade la stânga, ca să deseneze copacul din stânga. Observă și că, de fiecare dată când facem un apel recursiv al lui `tree`, scădem o anumită valoare din parametrul `branch_len`; asta ca să ne asigurăm că arborii recursivi devin tot mai mici. Ar trebui să recunoști și instrucțiunea `if` de la linia 2 ca pe o verificare a cazului de bază, în care `branch_len` devine prea mic.

```python title="Listing 4.7.2."
def tree(branch_len, t):
    if branch_len > 5:
        t.forward(branch_len)
        t.right(20)
        tree(branch_len - 15, t)
        t.left(40)
        tree(branch_len - 15, t)
        t.right(20)
        t.backward(branch_len)
```

Programul complet pentru acest exemplu cu copacul este arătat în [Listing 4.7.3](#47-visualizing-recursion). Înainte să rulezi codul, gândește-te cum te aștepți să prindă formă copacul. Uită-te la apelurile recursive și gândește-te cum se va desfășura copacul. Va fi desenat simetric, cu jumătățile din dreapta și din stânga prinzând formă în același timp? Va fi desenată mai întâi partea dreaptă, apoi cea stângă?

```python title="Listing 4.7.3."
import turtle


def tree(branch_len, t):
    if branch_len > 5:
        t.forward(branch_len)
        t.right(20)
        tree(branch_len - 15, t)
        t.left(40)
        tree(branch_len - 15, t)
        t.right(20)
        t.backward(branch_len)

def main():
    t = turtle.Turtle()
    my_win = turtle.Screen()
    t.left(90)
    t.up()
    t.backward(100)
    t.down()
    t.color("green")
    tree(75, t)
    my_win.exitonclick()

main()
```

Observă că fiecare punct de ramificare din copac corespunde unui apel recursiv și observă cum copacul este desenat spre dreapta până jos, la cea mai scurtă rămurică. Poți vedea asta în [Figura 4.7.4](#tree1). Acum, observă cum programul urcă înapoi pe trunchi până când întreaga parte dreaptă a copacului este desenată. Poți vedea jumătatea dreaptă a copacului în [Figura 4.7.5](#tree2). Apoi este desenată partea stângă a copacului, dar nu mergând cât de departe se poate spre stânga. În schimb, din nou este desenată toată partea dreaptă a copacului din stânga, până ajungem în sfârșit la cea mai mică rămurică din stânga.

![Figura](pictures/recursion/tree1.png "Figura 4.7.4.")

![Figura](pictures/recursion/tree2.png "Figura 4.7.5.")

Acest program simplu cu copacul este doar un punct de plecare pentru tine și vei observa că copacul nu arată deosebit de realist, pentru că natura pur și simplu nu este atât de simetrică precum un program de calculator. Exercițiile de la finalul capitolului îți vor da câteva idei despre cum să explorezi niște variante interesante, ca să faci copacul să arate mai realist.

### Verifică-te {#self-check-2}

Modifică programul recursiv cu copacul folosind una sau toate ideile de mai jos:

- Modifică grosimea ramurilor astfel încât, pe măsură ce `branch_len` scade, linia să devină mai subțire.
- Modifică culoarea ramurilor astfel încât, când `branch_len` devine foarte scurt, ramura să fie colorată ca o frunză.
- Modifică unghiul cu care se întoarce broasca astfel încât, la fiecare punct de ramificare, unghiul să fie ales la întâmplare dintr-un anumit interval. De exemplu, alege unghiul între 15 și 45 de grade. Încearcă diverse variante ca să vezi ce arată bine.
- Modifică `branch_len` recursiv astfel încât, în loc să scazi mereu aceeași valoare, să scazi o valoare aleatoare dintr-un anumit interval.

```python

```

## 4.8 Triunghiul lui Sierpinski {#48-sierpinski-triangle}

Un alt fractal care are proprietatea de autosimilaritate este triunghiul lui Sierpinski. Un exemplu este arătat în [Listing 4.8.1](#48-sierpinski-triangle). Triunghiul lui Sierpinski ilustrează un algoritm recursiv cu trei ramuri. Procedura de desenare de mână a unui triunghi Sierpinski este simplă. Începi cu un singur triunghi mare. Împarți acest triunghi mare în patru triunghiuri noi, unind mijloacele laturilor. Ignorând triunghiul din mijloc pe care tocmai l-ai creat, aplici aceeași procedură fiecăruia dintre cele trei triunghiuri din colțuri. De fiecare dată când creezi un nou set de triunghiuri, aplici recursiv această procedură celor trei triunghiuri mai mici din colțuri. Poți continua să aplici procedura la nesfârșit, dacă ai un creion suficient de ascuțit. Înainte să citești mai departe, poate vrei să încerci să desenezi singur triunghiul lui Sierpinski, cu metoda descrisă.

```python title="Listing 4.8.1."
import turtle


def draw_triangle(points, color, my_turtle):
    my_turtle.fillcolor(color)
    my_turtle.up()
    my_turtle.goto(points[0][0], points[0][1])
    my_turtle.down()
    my_turtle.begin_fill()
    my_turtle.goto(points[1][0], points[1][1])
    my_turtle.goto(points[2][0], points[2][1])
    my_turtle.goto(points[0][0], points[0][1])
    my_turtle.end_fill()


def get_mid(p1, p2):
    return ((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2)


def sierpinski(points, degree, my_turtle):
    colormap = ["blue", "red", "green", "white", "yellow", "violet", "orange"]
    draw_triangle(points, colormap[degree], my_turtle)
    if degree > 0:
        sierpinski(
            [points[0], get_mid(points[0], points[1]), get_mid(points[0], points[2])],
            degree - 1,
            my_turtle,
        )
        sierpinski(
            [points[1], get_mid(points[0], points[1]), get_mid(points[1], points[2])],
            degree - 1,
            my_turtle,
        )
        sierpinski(
            [points[2], get_mid(points[2], points[1]), get_mid(points[0], points[2])],
            degree - 1,
            my_turtle,
        )


def main():
    my_turtle = turtle.Turtle()
    my_win = turtle.Screen()
    my_points = [[-180, -150], [0, 150], [180, -150]]
    sierpinski(my_points, 5, my_turtle)
    my_win.exitonclick()


main()
```

Programul din [Listing 4.8.1](#48-sierpinski-triangle) urmează ideile descrise mai sus. Primul lucru pe care îl face `sierpinski` este să deseneze triunghiul exterior. Apoi urmează trei apeluri recursive, câte unul pentru fiecare dintre noile triunghiuri din colțuri pe care le obținem când unim mijloacele laturilor. Din nou folosim modulul standard `turtle`, care vine cu Python. Poți afla toate detaliile despre metodele disponibile în modulul turtle folosind `help("turtle")` la promptul Python.

Uită-te la cod și gândește-te în ce ordine vor fi desenate triunghiurile. Deși ordinea exactă a colțurilor depinde de felul în care este dat setul inițial, să presupunem că colțurile sunt în ordinea stânga jos, sus, dreapta jos. Din cauza felului în care se apelează funcția `sierpinski` pe ea însăși, `sierpinski` merge până la cel mai mic triunghi permis din colțul din stânga jos și apoi începe să completeze restul triunghiurilor pe drumul înapoi. Apoi completează triunghiurile din colțul de sus, mergând spre cel mai mic triunghi, cel mai de sus. În fine, completează colțul din dreapta jos, mergând spre cel mai mic triunghi din dreapta jos.

Uneori e util să te gândești la un algoritm recursiv ca la o diagramă de apeluri de funcții. [Figura 4.8.2](#stcalltree) arată că apelurile recursive se fac mereu mergând spre stânga. Funcțiile active sunt conturate cu negru, iar apelurile de funcții inactive sunt cu gri. Cu cât mergi mai jos în [Figura 4.8.2](#stcalltree), cu atât triunghiurile sunt mai mici. Funcția termină de desenat câte un nivel o dată; după ce termină partea din stânga jos, trece la partea din mijloc jos și așa mai departe.

![Figura](pictures/recursion/stCallTree.png "Figura 4.8.2.")

Funcția `sierpinski` se bazează mult pe funcția `get_mid`. `get_mid` primește ca argumente două capete ale unui segment și returnează punctul aflat la jumătatea distanței dintre ele. În plus, [Listing 4.8.1](#48-sierpinski-triangle) are o funcție care desenează un triunghi umplut, folosind metodele `begin_fill` și `end_fill` ale broaștei.

## 4.9 Probleme recursive complexe {#49-complex-recursive-problems}

În secțiunile anterioare ne-am uitat la câteva probleme relativ ușor de rezolvat și la câteva probleme interesante din punct de vedere grafic, care ne pot ajuta să ne facem un model mental despre ce se întâmplă într-un algoritm recursiv. În această secțiune și în cele următoare ne vom uita la câteva probleme care sunt foarte greu de rezolvat într-un stil de programare iterativ, dar care se rezolvă foarte elegant și ușor cu recursivitate. Vom încheia cu o problemă înșelătoare, care la prima vedere pare să aibă o soluție recursivă elegantă, dar de fapt nu are.

## 4.10 Turnurile din Hanoi {#410-tower-of-hanoi}

Puzzle-ul Turnurile din Hanoi a fost inventat de matematicianul francez Edouard Lucas în 1883. El s-a inspirat dintr-o legendă despre un templu hindus în care puzzle-ul le era dat tinerilor preoți. La începutul timpurilor, preoții au primit trei tije și o stivă de 64 de discuri de aur, fiecare disc puțin mai mic decât cel de sub el. Sarcina lor era să mute toate cele 64 de discuri de pe una dintre cele trei tije pe alta, cu două restricții importante. Puteau muta un singur disc o dată și nu aveau voie niciodată să pună un disc mai mare peste unul mai mic. Preoții au lucrat foarte eficient, zi și noapte, mutând câte un disc în fiecare secundă. Când își vor termina munca, spunea legenda, templul se va prăbuși în pulbere și lumea va dispărea.

Deși legenda este interesantă, nu trebuie să-ți faci griji că lumea se va sfârși prea curând. Numărul de mutări necesare pentru a muta corect un turn de 64 de discuri este $2^{64}-1 = 18,446,744,073,709,551,615$. Cu o mutare pe secundă, asta înseamnă $584,942,417,355$ de ani! E clar că acest puzzle ascunde mai mult decât pare la prima vedere.

[Listing 4.10.1](#410-tower-of-hanoi) arată un exemplu de configurație a discurilor în mijlocul unei mutări de pe prima tijă pe a treia. Observă că, așa cum cer regulile, discurile de pe fiecare tijă sunt stivuite astfel încât discurile mai mici să fie mereu deasupra celor mai mari. Dacă n-ai mai încercat să rezolvi acest puzzle, ar trebui să încerci acum. Nu ai nevoie de discuri și tije sofisticate. Merge și un teanc de cărți sau de bucăți de hârtie.

```python title="Listing 4.10.1."
def move_tower(height, from_pole, to_pole, with_pole):
    if height < 1:
        return
    move_tower(height - 1, from_pole, with_pole, to_pole)
    move_disk(from_pole, to_pole)
    move_tower(height - 1, with_pole, to_pole, from_pole)
```

Observă că codul din [Listing 4.10.1](#410-tower-of-hanoi) este aproape identic cu descrierea în engleză. Cheia simplității algoritmului este că facem două apeluri recursive diferite, unul la linia 4 și al doilea la linia 6. La linia 4 mutăm toate discurile turnului inițial, în afară de cel de jos, pe o tijă intermediară. Linia următoare mută discul de jos la locul lui final. Apoi, la linia 6, mutăm turnul de pe tija intermediară deasupra celui mai mare disc. Cazul de bază este turnul de înălțime 0; în acest caz nu e nimic de făcut, așa că funcția `move_tower` se întoarce. Lucrul important de reținut despre tratarea cazului de bază în acest fel este că tocmai simpla întoarcere din `move_tower` este cea care permite, în final, apelul funcției `move_disk`.

Funcția `move_disk`, arătată în [Listing 4.10.2](#410-tower-of-hanoi), este foarte simplă. Tot ce face este să afișeze că mută un disc de pe o tijă pe alta. Dacă scrii și rulezi programul `move_tower`, vei vedea că îți dă o soluție foarte eficientă pentru puzzle.

```python title="Listing 4.10.2."
def move_disk(from_pole, to_pole):
    print(f"moving disk from {from_pole} to {to_pole}")
```

Programul din [Listing 4.10.3](#410-tower-of-hanoi) oferă soluția completă pentru trei discuri.

```python title="Listing 4.10.3."
def move_tower(height, from_pole, to_pole, with_pole):
    if height >= 1:
        move_tower(height - 1, from_pole, with_pole, to_pole)
        move_disk(from_pole, to_pole)
        move_tower(height - 1, with_pole, to_pole, from_pole)


def move_disk(from_p, to_p):
    print("moving disk from", from_p, "to", to_p)


move_tower(3, "A", "B", "C")
```

Acum că ai văzut codul atât pentru `move_tower`, cât și pentru `move_disk`, poate te întrebi de ce nu avem o structură de date care să țină explicit evidența discurilor de pe fiecare tijă. Iată un indiciu: dacă ai vrea să ții explicit evidența discurilor, probabil ai folosi trei obiecte `Stack`, câte unul pentru fiecare tijă. Răspunsul este că Python ne oferă implicit stivele de care avem nevoie, prin stiva de apeluri.

## 4.11 Explorarea unui labirint {#411-exploring-a-maze}

În această secțiune ne vom uita la o problemă importantă pentru lumea tot mai largă a roboticii: cum găsești drumul de ieșire dintr-un labirint? Dacă ai un aspirator Roomba pentru camera din cămin (oare nu au toți studenții?), îți vei dori să-l poți reprograma folosind ce ai învățat în această secțiune. Problema pe care vrem să o rezolvăm este să ajutăm broasca noastră țestoasă să găsească ieșirea dintr-un labirint virtual. Problema labirintului are rădăcini adânci, până la mitul grecesc despre Tezeu, care a fost trimis într-un labirint ca să ucidă Minotaurul. Tezeu a folosit un ghem de ață ca să-l ajute să găsească drumul înapoi după ce a terminat cu bestia. În problema noastră vom presupune că broasca țestoasă este lăsată undeva în mijlocul labirintului și trebuie să găsească drumul spre ieșire. Uită-te la [Listing 4.11.1](#411-exploring-a-maze) ca să-ți faci o idee despre unde vrem să ajungem în această secțiune.

```text title="Listing 4.11.1."
++++++++++++++++++++++
+   +   ++ ++     +
+ +   +       +++ + ++
+ + +  ++  ++++   + ++
+++ ++++++    +++ +  +
+          ++  ++    +
+++++ ++++++   +++++ +
+     +   +++++++  + +
+ +++++++      S +   +
+                + +++
++++++++++++++++++ +++
```

Ca să fie și mai interesant, vom folosi modulul `turtle` ca să desenăm și să explorăm labirintul, astfel încât să putem urmări algoritmul în acțiune. Obiectul `Maze` ne va oferi următoarele metode, pe care le vom folosi când scriem algoritmul de căutare:

- `__init__` Citește un fișier de date care reprezintă un labirint, inițializează reprezentarea internă a labirintului și găsește poziția de pornire a broaștei.
- `draw_maze` Desenează labirintul într-o fereastră pe ecran.
- `update_position` Actualizează reprezentarea internă a labirintului și schimbă poziția broaștei în fereastră.
- `is_exit` Verifică dacă poziția curentă este o ieșire din labirint.

Clasa `Maze` supraîncarcă și operatorul de indexare `[]`, astfel încât algoritmul nostru să poată accesa ușor starea oricărui pătrățel.

[Listing 4.11.2](#411-exploring-a-maze) conține constantele globale folosite de metodele clasei `Maze` (Listingurile [Listing 4.11.3](#411-exploring-a-maze)–[Listing 4.11.7](#411-exploring-a-maze)) și de funcția `search_from` ([Listing 4.11.8](#411-exploring-a-maze)).

```python title="Listing 4.11.2."
START = "S"
OBSTACLE = "+"
TRIED = "."
DEAD_END = "-"
PART_OF_PATH = "O"
```

Metoda `__init__` primește ca unic parametru numele unui fișier. Acest fișier este un fișier text care reprezintă un labirint folosind caractere „+” pentru pereți, spații pentru pătrățelele libere și litera „S” pentru poziția de pornire.

```python title="Listing 4.11.3."
class Maze:
    def __init__(self, maze_filename):
        with open(maze_filename, "r") as maze_file:
            self.maze_list = [
                [ch for ch in line.rstrip("\n")]
                for line in maze_file.readlines()
            ]
        self.rows_in_maze = len(self.maze_list)
        self.columns_in_maze = len(self.maze_list[0])
        for row_idx, row in enumerate(self.maze_list):
            if START in row:
                self.start_row = row_idx
                self.start_col = row.index(START)
                break

        self.x_translate = -self.columns_in_maze / 2
        self.y_translate = self.rows_in_maze / 2
        self.t = turtle.Turtle()
        self.t.shape("turtle")
        self.wn = turtle.Screen()
        self.wn.setworldcoordinates(
            -(self.columns_in_maze - 1) / 2 - 0.5,
            -(self.rows_in_maze - 1) / 2 - 0.5,
            (self.columns_in_maze - 1) / 2 + 0.5,
            (self.rows_in_maze - 1) / 2 + 0.5,
        )
```

Reprezentarea internă a labirintului este o listă de liste. Fiecare rând din variabila de instanță `maze_list` este tot o listă. Această listă secundară conține câte un caracter pentru fiecare pătrățel, folosind caracterele descrise mai sus. Pentru fișierul de date din [Listing 4.11.4](#411-exploring-a-maze), reprezentarea internă arată așa:

```python title="Listing 4.11.4."
[  ['+', '+', '+', '+', '+', ..., '+', '+', '+', '+', '+']
   ['+', ' ', ' ', ' ', '+', ..., ' ', '+', ' ', ' ', ' ']
   ['+', ' ', '+', ' ', ' ', ..., ' ', '+', ' ', '+', '+']
   ['+', ' ', '+', ' ', '+', ..., ' ', '+', ' ', '+', '+']
   ['+', '+', '+', ' ', '+', ..., ' ', '+', ' ', ' ', '+']
   ['+', ' ', ' ', ' ', ' ', ..., ' ', ' ', ' ', ' ', '+']
   ['+', '+', '+', '+', '+', ..., '+', '+', '+', ' ', '+']
   ['+', ' ', ' ', ' ', ' ', ..., ' ', ' ', '+', ' ', '+']
   ['+', ' ', '+', '+', '+', ..., '+', ' ', ' ', ' ', '+']
   ['+', ' ', ' ', ' ', ' ', ..., '+', ' ', '+', '+', '+']
   ['+', '+', '+', '+', '+', ..., '+', ' ', '+', '+', '+'] ]
```

Metoda `draw_maze` folosește această reprezentare internă ca să deseneze pe ecran imaginea inițială a labirintului ([Listing 4.11.1](#411-exploring-a-maze)).

```python title="Listing 4.11.5."
def draw_maze(self):
    self.t.speed(10)
    self.wn.tracer(0)
    for y in range(self.rows_in_maze):
        for x in range(self.columns_in_maze):
            if self.maze_list[y][x] == OBSTACLE:
                self.draw_centered_box(
                    x + self.x_translate, -y + self.y_translate, "orange"
                )
    self.t.color("black")
    self.t.fillcolor("blue")
    self.wn.update()
    self.wn.tracer(1)

def draw_centered_box(self, x, y, color):
    self.t.up()
    self.t.goto(x - 0.5, y - 0.5)
    self.t.color(color)
    self.t.fillcolor(color)
    self.t.setheading(90)
    self.t.down()
    self.t.begin_fill()
    for i in range(4):
        self.t.forward(1)
        self.t.right(90)
    self.t.end_fill()
```

Metoda `update_position`, arătată în [Listing 4.11.6](#411-exploring-a-maze), folosește aceeași reprezentare internă ca să vadă dacă broasca a dat de un perete. Ea actualizează și reprezentarea internă cu un „.” sau un „-”, ca să arate că broasca a vizitat un anumit pătrățel sau că pătrățelul face parte dintr-o fundătură. În plus, metoda `update_position` folosește două metode ajutătoare, `move_turtle` și `drop_bread_crumb`, ca să actualizeze imaginea de pe ecran.

```python title="Listing 4.11.6."
def update_position(self, row, col, val=None):
    if val:
        self.maze_list[row][col] = val
    self.move_turtle(col, row)

    if val == PART_OF_PATH:
        color = "green"
    elif val == OBSTACLE:
        color = "red"
    elif val == TRIED:
        color = "black"
    elif val == DEAD_END:
        color = "red"
    else:
        color = None

    if color:
        self.drop_bread_crumb(color)

def move_turtle(self, x, y):
    self.t.up()
    self.t.setheading(self.t.towards(x + self.x_translate, -y + self.y_translate))
    self.t.goto(x + self.x_translate, -y + self.y_translate)

def drop_bread_crumb(self, color):
    self.t.dot(10, color)
```

În fine, metoda `is_exit` folosește poziția curentă a broaștei ca să verifice condiția de ieșire. Condiția de ieșire apare oricând broasca a ajuns la marginea labirintului: fie pe rândul zero, fie pe coloana zero, fie pe coloana din extrema dreaptă, fie pe rândul de jos.

```python title="Listing 4.11.7."
def is_exit(self, row, col):
    return (
        row == 0
        or row == self.rows_in_maze - 1
        or col == 0
        or col == self.columns_in_maze - 1
    )

def __getitem__(self, idx):
    return self.maze_list[idx]
```

Hai să analizăm codul funcției de căutare, pe care o numim `search_from`. Codul este arătat în [Listing 4.11.8](#411-exploring-a-maze). Observă că această funcție primește trei parametri: un obiect `Maze`, rândul de pornire și coloana de pornire. Asta e important pentru că, fiind o funcție recursivă, căutarea pornește logic din nou la fiecare apel recursiv.

```python title="Listing 4.11.8."
def search_from(maze, row, column):
    # Try each of four directions from this point until we find a way out.
    maze.update_position(row, column)
    # Base Case return values:
    #  1. We have run into an obstacle, return false
    if maze[row][column] == OBSTACLE:
        return False
    #  2. We have found an already explored square
    if maze[row][column] in [TRIED, DEAD_END]:
        return False
    # 3. We have found an exit
    if maze.is_exit(row, column):
        maze.update_position(row, column, PART_OF_PATH)
        return True
    maze.update_position(row, column, TRIED)
    # Otherwise, use logical short circuiting to try each direction
    # in turn (if needed)
    found = (
        search_from(maze, row - 1, column)
        or search_from(maze, row + 1, column)
        or search_from(maze, row, column - 1)
        or search_from(maze, row, column + 1)
    )
    if found:
        maze.update_position(row, column, PART_OF_PATH)
    else:
        maze.update_position(row, column, DEAD_END)
    return found
```

Când parcurgi algoritmul, vei vedea că primul lucru pe care îl face codul (linia 3) este să apeleze `update_position`. Asta doar ca să te ajute să vizualizezi algoritmul, ca să poți urmări exact cum explorează broasca labirintul. Apoi algoritmul verifică primele trei dintre cele patru cazuri de bază: A dat broasca de un perete (linia 6)? S-a întors broasca la un pătrățel deja explorat (linia 9)? A găsit broasca o ieșire (linia 12)? Dacă niciuna dintre aceste condiții nu este adevărată, continuăm căutarea recursiv.

Vei observa că, în pasul recursiv, sunt patru apeluri recursive ale lui `search_from`. E greu de prezis câte dintre aceste apeluri recursive vor fi folosite, pentru că sunt toate legate prin `or`. Dacă primul apel al lui `search_from` returnează `True`, atunci niciunul dintre ultimele trei apeluri nu mai e necesar. Poți interpreta asta în sensul că un pas spre `(row - 1, column)` (sau spre nord, dacă vrei să gândești geografic) se află pe drumul care duce afară din labirint. Dacă nu există un drum bun care duce afară din labirint spre nord, se încearcă următorul apel recursiv, de data aceasta spre sud. Dacă sudul nu merge, se încearcă vestul și, în final, estul. Dacă toate cele patru apeluri recursive returnează `False`, am găsit o fundătură. Ar trebui să descarci sau să scrii întregul program și să experimentezi cu el schimbând ordinea acestor apeluri.

Programul complet este arătat în [Listing 4.11.9](#411-exploring-a-maze). Programul folosește fișierul de date `maze2.txt`, arătat mai jos. Observă că este un fișier de exemplu mult mai simplu, pentru că ieșirea este foarte aproape de poziția de pornire a broaștei.

```text title="maze2.txt"
++++++++++++++++++++++
+   +   ++ ++        +
      +     ++++++++++
+ +    ++  ++++ +++ ++
+ +   + + ++    +++  +
+          ++  ++  + +
+++++ + +      ++  + +
+++++ +++  + +  ++   +
+          + + S+ +  +
+++++ +  + + +     + +
++++++++++++++++++++++
```

```python title="Listing 4.11.9."
import turtle
import sys

START = "S"
OBSTACLE = "+"
TRIED = "."
DEAD_END = "-"
PART_OF_PATH = "O"


class Maze:
    def __init__(self, maze_filename):
        with open(maze_filename, "r") as maze_file:
            self.maze_list = [
                [ch for ch in line.rstrip("\n")]
                for line in maze_file.readlines()
            ]
        self.rows_in_maze = len(self.maze_list)
        self.columns_in_maze = len(self.maze_list[0])
        for row_idx, row in enumerate(self.maze_list):
            if START in row:
                self.start_row = row_idx
                self.start_col = row.index(START)
                break

        self.x_translate = -self.columns_in_maze / 2
        self.y_translate = self.rows_in_maze / 2
        self.t = turtle.Turtle()
        self.t.shape("turtle")
        self.wn = turtle.Screen()
        self.wn.setworldcoordinates(
            -(self.columns_in_maze - 1) / 2 - 0.5,
            -(self.rows_in_maze - 1) / 2 - 0.5,
            (self.columns_in_maze - 1) / 2 + 0.5,
            (self.rows_in_maze - 1) / 2 + 0.5,
        )

    def draw_maze(self):
        self.t.speed(10)
        self.wn.tracer(0)
        for y in range(self.rows_in_maze):
            for x in range(self.columns_in_maze):
                if self.maze_list[y][x] == OBSTACLE:
                    self.draw_centered_box(
                        x + self.x_translate, -y + self.y_translate, "orange"
                    )
        self.t.color("black")
        self.t.fillcolor("blue")
        self.wn.update()
        self.wn.tracer(1)

    def draw_centered_box(self, x, y, color):
        self.t.up()
        self.t.goto(x - 0.5, y - 0.5)
        self.t.color(color)
        self.t.fillcolor(color)
        self.t.setheading(90)
        self.t.down()
        self.t.begin_fill()
        for i in range(4):
            self.t.forward(1)
            self.t.right(90)
        self.t.end_fill()

    def move_turtle(self, x, y):
        self.t.up()
        self.t.setheading(self.t.towards(x + self.x_translate, -y + self.y_translate))
        self.t.goto(x + self.x_translate, -y + self.y_translate)

    def drop_bread_crumb(self, color):
        self.t.dot(10, color)

    def update_position(self, row, col, val=None):
        if val:
            self.maze_list[row][col] = val
        self.move_turtle(col, row)

        if val == PART_OF_PATH:
            color = "green"
        elif val == OBSTACLE:
            color = "red"
        elif val == TRIED:
            color = "black"
        elif val == DEAD_END:
            color = "red"
        else:
            color = None

        if color:
            self.drop_bread_crumb(color)

    def is_exit(self, row, col):
        return (
            row == 0
            or row == self.rows_in_maze - 1
            or col == 0
            or col == self.columns_in_maze - 1
        )

    def __getitem__(self, idx):
        return self.maze_list[idx]


def search_from(maze, start_row, start_column):
    # try each of four directions from this point until we find a way out.
    # base Case return values:
    #  1. We have run into an obstacle, return false
    maze.update_position(start_row, start_column)
    if maze[start_row][start_column] == OBSTACLE:
        return False
    #  2. We have found a square that has already been explored
    if (
        maze[start_row][start_column] == TRIED
        or maze[start_row][start_column] == DEAD_END
    ):
        return False
    # 3. We have found an outside edge not occupied by an obstacle
    if maze.is_exit(start_row, start_column):
        maze.update_position(start_row, start_column, PART_OF_PATH)
        return True
    maze.update_position(start_row, start_column, TRIED)
    # Otherwise, use logical short circuiting to try each direction
    # in turn (if needed)
    found = (
        search_from(maze, start_row - 1, start_column)
        or search_from(maze, start_row + 1, start_column)
        or search_from(maze, start_row, start_column - 1)
        or search_from(maze, start_row, start_column + 1)
    )
    if found:
        maze.update_position(start_row, start_column, PART_OF_PATH)
    else:
        maze.update_position(start_row, start_column, DEAD_END)
    return found


my_maze = Maze("maze2.txt")
my_maze.draw_maze()
sys.setExecutionLimit(100000)
my_maze.update_position(my_maze.start_row, my_maze.start_col)

search_from(my_maze, my_maze.start_row, my_maze.start_col)
```

### Verifică-te {#self-check-3}

Modifică programul de căutare în labirint astfel încât apelurile lui `search_from` să fie în altă ordine. Urmărește cum rulează programul. Poți explica de ce comportamentul este diferit? Poți prezice ce drum va urma broasca pentru o anumită schimbare a ordinii?

## 4.12 Programare dinamică {#412-dynamic-programming}

Multe programe din informatică sunt scrise ca să optimizeze o anumită valoare; de exemplu, să găsească cel mai scurt drum între două puncte, să găsească dreapta care se potrivește cel mai bine unui set de puncte sau să găsească cel mai mic set de obiecte care respectă anumite criterii. Informaticienii folosesc multe strategii ca să rezolve aceste probleme. Unul dintre scopurile acestei cărți este să te pună în contact cu mai multe strategii diferite de rezolvare a problemelor. **Programarea dinamică** este o strategie pentru astfel de probleme de optimizare.

Un exemplu clasic de problemă de optimizare este darea restului folosind cât mai puține monede. Să presupunem că ești programator la un producător de automate de vânzare. Firma ta vrea să simplifice lucrurile dând, pentru fiecare tranzacție, restul în cât mai puține monede. Să presupunem că un client bagă o bancnotă de un dolar și cumpără un produs de 37 de cenți. Care este cel mai mic număr de monede cu care poți da restul? Răspunsul este șase monede: două de 25 de cenți, una de 10 cenți și trei de 1 cent. Cum am ajuns la răspunsul de șase monede? Pornim de la cea mai mare monedă din arsenalul nostru (25 de cenți) și folosim cât mai multe dintre acestea, apoi trecem la următoarea valoare mai mică și folosim cât mai multe dintre acestea. Această primă abordare se numește **metodă greedy** (lacomă), pentru că încercăm să rezolvăm din prima o bucată cât mai mare din problemă.

Metoda greedy funcționează bine când folosim monede americane, dar să presupunem că firma ta decide să-și instaleze automatele în Lower Elbonia unde, pe lângă monedele obișnuite de 1, 5, 10 și 25 de cenți, mai au și o monedă de 21 de cenți. În acest caz, metoda greedy nu găsește soluția optimă pentru un rest de 63 de cenți. Cu moneda de 21 de cenți în plus, metoda greedy ar găsi tot o soluție de șase monede. Însă răspunsul optim este trei monede de 21 de cenți.

Hai să ne uităm la o metodă cu care să fim siguri că găsim răspunsul optim la problemă. Pentru că această secțiune este despre recursivitate, poate ai ghicit că vom folosi o soluție recursivă. Să începem prin a identifica cazul de bază. Dacă încercăm să dăm rest pentru o sumă egală cu valoarea uneia dintre monedele noastre, răspunsul este simplu: o monedă.

Dacă suma nu se potrivește, avem mai multe variante. Ce vrem este minimul dintre: o monedă de 1 cent plus numărul de monede necesare ca să dăm rest pentru suma inițială minus un cent, sau o monedă de 5 cenți plus numărul de monede necesare ca să dăm rest pentru suma inițială minus cinci cenți, sau o monedă de 10 cenți plus numărul de monede necesare ca să dăm rest pentru suma inițială minus zece cenți și așa mai departe. Așadar, numărul de monede necesare ca să dăm rest pentru suma inițială poate fi calculat astfel:

$$
num\_coins =
min
\begin{cases}
1 + num\_coins(original\ amount - 1) \\
1 + num\_coins(original\ amount - 5) \\
1 + num\_coins(original\ amount - 10) \\
1 + num\_coins(original\ amount - 25)
\end{cases}
$$

Algoritmul care face ce tocmai am descris este arătat în [Listing 4.12.1](#412-dynamic-programming). La linia 3 verificăm cazul de bază; adică încercăm să dăm rest exact cât valoarea uneia dintre monedele noastre. Dacă nu avem o monedă egală cu restul, facem apeluri recursive pentru fiecare valoare de monedă mai mică decât restul pe care încercăm să-l dăm. Linia 6 arată cum filtrăm lista de monede, păstrându-le pe cele mai mici decât valoarea curentă a restului, folosind un list comprehension. Apelul recursiv reduce și suma totală a restului pe care trebuie să-l dăm cu valoarea monedei alese. Apelul recursiv se face la linia 7. Observă că pe aceeași linie adunăm 1 la numărul de monede, pentru că folosim o monedă. Simplul fapt că adunăm 1 este același lucru ca și cum am fi făcut un apel recursiv în care respectăm imediat condiția cazului de bază.

```python title="Listing 4.12.1."
 def make_change_1(coin_denoms, change):
     if change in coin_denoms:
         return 1
     min_coins = float("inf")
     for i in [c for c in coin_denoms if c <= change]:
         num_coins = 1 + make_change_1(
             coin_denoms, change - i
         )
         min_coins = min(num_coins, min_coins)
     return min_coins


print(make_change_1([1, 5, 10, 25], 63))
```

Problema algoritmului din [Listing 4.12.1](#412-dynamic-programming) este că e extrem de ineficient. De fapt, îi trebuie 67.716.925 de apeluri recursive ca să găsească soluția optimă pentru problema cu 4 monede și 63 de cenți! Ca să înțelegi defectul fatal al abordării noastre, uită-te la [Figura 4.12.2](#calltree), care ilustrează o mică parte din cele 377 de apeluri de funcție necesare pentru a găsi setul optim de monede pentru un rest de 26 de cenți.

Fiecare nod din graf corespunde unui apel al lui `make_change_1`. Eticheta de pe nod arată restul pentru care calculăm numărul de monede. Eticheta de pe săgeată arată moneda pe care tocmai am folosit-o. Urmărind graful, putem vedea combinația de monede care ne-a adus în orice punct din graf. Problema principală este că refacem prea multe calcule. De exemplu, graful arată că algoritmul ar recalcula numărul optim de monede pentru un rest de 15 cenți de cel puțin trei ori. Fiecare dintre aceste calcule pentru numărul optim de monede pentru 15 cenți are nevoie, la rândul lui, de 52 de apeluri de funcție. E clar că pierdem mult timp și efort recalculând rezultate vechi.

![Figura 14: Arborele de apeluri pentru Listing 17](pictures/recursion/callTree.png "Figura 4.12.2. Figura 14: Arborele de apeluri pentru Listing 17")

Cheia pentru a reduce munca pe care o facem este să ne amintim unele dintre rezultatele trecute, ca să evităm să recalculăm rezultate pe care le știm deja. O soluție simplă este să păstrăm într-un tabel rezultatele pentru numărul minim de monede, pe măsură ce le găsim. Apoi, înainte să calculăm un minim nou, verificăm mai întâi în tabel dacă un rezultat este deja cunoscut. Dacă există deja un rezultat în tabel, folosim valoarea din tabel în loc să o recalculăm. [Listing 4.12.3](#412-dynamic-programming) arată un algoritm modificat care include această idee de căutare în tabel.

```python title="Listing 4.12.3."
def make_change_2(coin_value_list, change, known_results):
    min_coins = change
    if change in coin_value_list:
        known_results[change] = 1
        return 1
    elif known_results[change] > 0:
        return known_results[change]
    else:
        for i in [c for c in coin_value_list if c <= change]:
            num_coins = 1 + make_change_2(coin_value_list, change - i, known_results)
            if num_coins < min_coins:
                min_coins = num_coins
            known_results[change] = min_coins
    return min_coins

print(make_change_2([1, 5, 10, 25], 63, [0] * 64))
```

Observă că la linia 6 am adăugat o verificare care vede dacă tabelul conține numărul minim de monede pentru un anumit rest. Dacă nu îl conține, calculăm minimul recursiv și păstrăm minimul calculat în tabel. Cu acest algoritm modificat, numărul de apeluri recursive pe care trebuie să le facem pentru problema cu patru monede și 63 de cenți scade la 221 de apeluri!

Deși algoritmul din [Listing 4.12.3](#412-dynamic-programming) este corect, arată și se simte ca o cârpeală. De asemenea, dacă ne uităm la listele `known_results`, vedem că tabelul are niște goluri. De fapt, ce am făcut nu se numește programare dinamică; mai degrabă am îmbunătățit performanța programului folosind o tehnică numită *memoizare*, sau, mai des, *caching*.

Un algoritm cu adevărat de programare dinamică va aborda problema mai sistematic. Soluția noastră cu programare dinamică va începe cu restul pentru un cent și va urca sistematic până la restul de care avem nevoie. Asta garantează că, la fiecare pas al algoritmului, știm deja numărul minim de monede necesare pentru a da rest pentru orice sumă mai mică.

Hai să vedem cum am completa un tabel cu numărul minim de monede pentru a da un rest de 11 cenți. [Listing 4.12.4](#412-dynamic-programming) ilustrează procesul. Începem cu un cent. Singura soluție posibilă este o monedă (de 1 cent). Rândul următor arată minimul pentru un cent și pentru doi cenți. Din nou, singura soluție este două monede de 1 cent. Al cincilea rând este cel unde lucrurile devin interesante. Acum avem două variante de luat în calcul: cinci monede de 1 cent sau o monedă de 5 cenți. Cum decidem care este mai bună? Ne uităm în tabel și vedem că numărul de monede necesare pentru un rest de patru cenți este patru, plus încă o monedă de 1 cent ca să ajungem la cinci, adică cinci monede. Sau ne putem uita la zero cenți plus încă o monedă de 5 cenți ca să ajungem la cinci cenți, adică o monedă. Pentru că minimul dintre unu și cinci este unu, păstrăm 1 în tabel. Sărim din nou la finalul tabelului și ne gândim la 11 cenți. arată cele trei variante pe care trebuie să le luăm în calcul:

1. O monedă de 1 cent plus numărul minim de monede pentru un rest de $11-1 = 10$ cenți (1)
2. O monedă de 5 cenți plus numărul minim de monede pentru un rest de $11 - 5 = 6$ cenți (2)
3. O monedă de 10 cenți plus numărul minim de monede pentru un rest de $11 - 10 = 1$ cent (1)

Atât varianta 1, cât și varianta 3 ne vor da în total două monede, care este numărul minim de monede pentru 11 cenți.

```python title="Listing 4.12.4."
def make_change_3(coin_value_list, change, min_coins):
   for cents in range(change + 1):
      coin_count = cents
      for j in [c for c in coin_value_list if c <= cents]:
            if min_coins[cents - j] + 1 < coin_count:
               coin_count = min_coins[cents - j] + 1
      min_coins[cents] = coin_count
   return min_coins[change]
```

Observă că `make_change_3` nu este o funcție recursivă, chiar dacă am pornit de la o soluție recursivă a acestei probleme. E important să înțelegi că o soluție recursivă a unei probleme nu va fi neapărat soluția cea mai eficientă. Cea mai mare parte a muncii din această funcție este făcută de bucla care începe la linia 4. În această buclă luăm în calcul folosirea tuturor monedelor posibile pentru a da restul specificat de `cents`. Cum am făcut în exemplul cu 11 cenți de mai sus, reținem valoarea minimă și o păstrăm în lista `min_coins`.

Deși algoritmul nostru de dare a restului se descurcă bine la găsirea numărului minim de monede, nu ne ajută să dăm efectiv restul, pentru că nu ținem evidența monedelor pe care le folosim. Putem extinde ușor `make_change_3` ca să țină evidența monedelor folosite, reținând pur și simplu ultima monedă adăugată pentru fiecare poziție din tabelul `min_coins`. Dacă știm ultima monedă adăugată, putem scădea valoarea monedei ca să găsim o poziție anterioară din tabel, care ne spune ultima monedă adăugată ca să ajungem la acea sumă. Putem continua să ne întoarcem prin tabel până ajungem la început.

[Listing 4.12.5](#412-dynamic-programming) arată `make_change_4`, bazată pe algoritmul `make_change_3`, dar modificată ca să țină evidența monedelor folosite, împreună cu o funcție `print_coins`, care parcurge tabelul înapoi ca să afișeze valoarea fiecărei monede folosite. Asta arată algoritmul în acțiune, rezolvând problema pentru prietenii noștri din Lower Elbonia. Primele două linii din `main` stabilesc suma de convertit și creează lista de monede folosite. Următoarele două linii creează listele de care avem nevoie ca să păstrăm rezultatele. `coins_used` este o listă cu monedele folosite pentru a da restul, iar `coin_count` este numărul minim de monede folosite pentru a da restul pentru suma corespunzătoare poziției din listă.

Observă că monedele pe care le afișăm vin direct din array-ul `coins_used`. La primul apel pornim de la poziția 63 din array și afișăm 21. Apoi calculăm $63 - 21 = 42$ și ne uităm la elementul 42 din listă. Din nou găsim acolo un 21. În fine, elementul 21 din array conține tot 21, ceea ce ne dă cele trei monede de 21 de cenți.

```python title="Listing 4.12.5."
def make_change_4(coin_value_list, change, min_coins, coins_used):
    for cents in range(change + 1):
        coin_count = cents
        new_coin = 1
        for j in [c for c in coin_value_list if c <= cents]:
            if min_coins[cents - j] + 1 < coin_count:
                coin_count = min_coins[cents - j] + 1
                new_coin = j
        min_coins[cents] = coin_count
        coins_used[cents] = new_coin
    return min_coins[change]


def print_coins(coins_used, change):
    coin = change
    while coin > 0:
        this_coin = coins_used[coin]
        print(this_coin, end=" ")
        coin = coin - this_coin
    print()


def main():
    amnt = 63
    clist = [1, 5, 10, 21, 25]
    coins_used = [0] * (amnt + 1)
    coin_count = [0] * (amnt + 1)

    print(
       "Making change for {} requires the following {} coins: ".format(
             amnt, make_change_4(clist, amnt, coin_count, coins_used)
       ),
       end="",
    )
    print_coins(coins_used, amnt)
    print("The used list is as follows:")
    print(coins_used)


main()
```

## 4.13 Rezumat {#413-summary}

În acest capitol ne-am uitat la exemple de mai mulți algoritmi recursivi. Acești algoritmi au fost aleși ca să te pună în contact cu mai multe probleme diferite în care recursivitatea este o tehnică eficientă de rezolvare. Ideile cheie de reținut din acest capitol sunt următoarele:

- Toți algoritmii recursivi trebuie să aibă un caz de bază.
- Un algoritm recursiv trebuie să-și schimbe starea și să se apropie de cazul de bază.
- Un algoritm recursiv trebuie să se apeleze pe el însuși (recursiv).
- În unele cazuri, recursivitatea poate lua locul iterației.
- Algoritmii recursivi se potrivesc adesea foarte natural cu o formulare formală a problemei pe care încerci să o rezolvi.
- Recursivitatea nu este întotdeauna răspunsul. Uneori, o soluție recursivă poate fi mai costisitoare ca timp de calcul decât un alt algoritm.

## 4.14 Termeni cheie {#414-key-terms}

**Tabelul 4.14.1.**

|  |  |  |
| --- | --- | --- |
| caz de bază | metodă greedy | cadru de stivă |
| programare dinamică | recursivitate |  |
| fractal | apel recursiv |  |
