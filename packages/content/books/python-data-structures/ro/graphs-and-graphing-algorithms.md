# 7 Grafuri și algoritmi pe grafuri {#7-graphs-and-graphing-algorithms}

## 7.1 Obiective {#71-objectives}

- Să afli ce este un graf și cum se folosește.
- Să implementezi tipul abstract de date **graf** folosind mai multe reprezentări interne.
- Să vezi cum se pot folosi grafurile pentru a rezolva o mare varietate de probleme.

În acest capitol vom studia grafurile. Grafurile sunt o structură mai generală decât arborii pe care i-am studiat în capitolul anterior; de fapt, te poți gândi la un arbore ca la un fel special de graf. Grafurile pot fi folosite ca să reprezinte multe lucruri interesante despre lumea noastră, printre care rețelele de drumuri, zborurile dintre orașe, felul în care este conectat internetul sau chiar succesiunea de cursuri pe care trebuie să le urmezi ca să termini o specializare în informatică. Vom vedea în acest capitol că, odată ce avem o reprezentare bună pentru o problemă, putem folosi câțiva algoritmi standard pe grafuri ca să rezolvăm ceea ce altfel ar putea părea o problemă foarte grea.

Deși pentru oameni este relativ ușor să se uite la o hartă rutieră și să înțeleagă relațiile dintre diferite locuri, un calculator nu are astfel de cunoștințe. Totuși, ne putem gândi și la o hartă rutieră ca la un graf. Când facem asta, putem pune calculatorul să facă lucruri interesante pentru noi. Dacă ai folosit vreodată unul dintre site-urile de hărți de pe internet, știi că un calculator poate găsi drumul cel mai scurt, cel mai rapid sau cel mai ușor de la un loc la altul.

Ca student la informatică, s-ar putea să te întrebi ce cursuri trebuie să urmezi pentru specializarea ta. Un graf este o modalitate bună de a reprezenta condițiile prealabile și alte dependențe dintre cursuri. [Figura 7.1.1](#cs-prereqs) arată un astfel de graf. El reprezintă cursurile și ordinea în care trebuie urmate ca să termini o specializare în informatică la Luther College.

![Figura 1: Condițiile prealabile pentru o specializare în informatică](pictures/graphs-and-graphing-algorithms/CS-Prereqs.png "Figura 7.1.1. Figura 1: Condițiile prealabile pentru o specializare în informatică")

## 7.2 Vocabular și definiții {#72-vocabulary-and-definitions}

Acum că ne-am uitat la un graf, vom defini mai formal un graf și componentele lui. Pe unii dintre acești termeni îi știm deja din discuția despre arbori.

- **Nod**

  Un **nod** (numit uneori și *vârf*) este o parte fundamentală a unui graf. Poate avea un nume, pe care îl vom numi *cheie*. Un nod poate avea și informații suplimentare. Aceste informații suplimentare le vom numi *valoare* sau *payload*.
- **Muchie**

  O **muchie** (numită și *arc*) este o altă parte fundamentală a unui graf. O muchie leagă două noduri ca să arate că există o relație între ele. Muchiile pot fi cu sens unic sau cu dublu sens. Dacă toate muchiile unui graf sunt cu sens unic, spunem că graful este un **graf orientat**, sau un **digraf**. Graful condițiilor prealabile pentru cursuri, arătat mai sus, este clar un digraf, pentru că trebuie să urmezi unele cursuri înaintea altora.
- **Cost**

  Muchiile pot avea **costuri** ca să arate că trecerea de la un nod la altul are un preț, pe care îl numim **costul muchiei**. De exemplu, într-un graf al drumurilor care leagă un oraș de altul, costul de pe muchie ar putea reprezenta distanța dintre cele două orașe.

Având aceste definiții, putem defini formal un graf. Un graf poate fi reprezentat prin $G$, unde $G =(V,E)$. Pentru graful $G$, $V$ este o mulțime de noduri, iar $E$ este o mulțime de muchii. Fiecare muchie este un tuplu $(v, w)$, unde $v, w \in V$. Putem adăuga o a treia componentă la tuplul muchiei ca să reprezentăm un cost. Un subgraf $s$ este o mulțime de muchii $e$ și noduri $v$ astfel încât $e \subset E$ și $v \subset V$.

[Figura 7.2.1](#digraph) arată un alt exemplu de digraf simplu cu costuri. Formal, putem reprezenta acest graf ca mulțimea de șase noduri:

$$
V = \left\{ v_0, v_1, v_2, v_3, v_4, v_5 \right\}
$$

și mulțimea de nouă muchii:

$$
E = \left\{ \begin{array}{l}(v_0, v_1, 5), (v_1, v_2, 4), (v_2, v_3, 9), \\
(v_3, v_4, 7), (v_4, v_0, 1), (v_0, v_5, 2), \\
(v_5, v_4, 8), (v_3, v_5, 3), (v_5, v_2, 1)
\end{array} \right\}
$$

![Figura 2: Un exemplu simplu de graf orientat](pictures/graphs-and-graphing-algorithms/digraph.png "Figura 7.2.1. Figura 2: Un exemplu simplu de graf orientat")

Graful din exemplul din [Figura 7.2.1](#digraph) ne ajută să ilustrăm alți doi termeni cheie despre grafuri:

- **Drum**

  Un **drum** într-un graf este o succesiune de noduri legate prin muchii. Formal, am defini un drum ca $w_1, w_2, ..., w_n$ astfel încât $(w_i, w_{i+1}) \in E$ pentru orice $1 \le i \le n-1$. Lungimea drumului fără costuri este numărul de muchii din drum, adică $n-1$. Lungimea drumului cu costuri este suma costurilor tuturor muchiilor din drum. De exemplu, în [Figura 7.2.1](#digraph) drumul de la $v_3$ la $v_1$ este succesiunea de noduri $(v_3, v_4, v_0, v_1)$. Muchiile sunt $\left\{(v_3, v_4, 7), (v_4, v_0, 1), (v_0, v_1, 5) \right\}$.
- **Ciclu**

  Un **ciclu** într-un graf orientat este un drum care începe și se termină în același nod. De exemplu, în [Figura 7.2.1](#digraph) drumul $(v_5, v_2, v_3, v_5)$ este un ciclu. Un graf fără cicluri se numește **graf aciclic**. Un graf orientat fără cicluri se numește **graf orientat aciclic**, sau **DAG**. Vom vedea că putem rezolva mai multe probleme importante dacă problema poate fi reprezentată ca un DAG.

## 7.3 Tipul abstract de date graf {#73-the-graph-abstract-data-type}

Tipul abstract de date graf este definit ca o colecție de noduri și muchii. Nodurile pot fi fie legate între ele, fie izolate. Muchiile unesc două noduri și pot avea costuri.

- `Graph()` creează un graf nou, gol.
- `add_vertex(vert)` adaugă în graf o instanță de `Vertex`.
- `add_edge(from_vert, to_vert)` adaugă în graf o muchie orientată nouă care leagă două noduri.
- `add_edge(from_vert, to_vert, weight)` adaugă în graf o muchie orientată nouă, cu cost, care leagă două noduri.
- `get_vertex(vert_key)` găsește în graf nodul numit `vert_key`.
- `get_vertices()` returnează lista tuturor nodurilor din graf.
- `in` returnează `True` pentru o instrucțiune de forma `vertex in graph` dacă nodul dat este în graf, altfel `False`.

Acum că ne-am uitat la definiția TAD-ului graf, există mai multe moduri în care îl putem implementa în Python. Vom vedea că folosirea unor reprezentări diferite pentru implementarea TAD-ului descris mai sus vine cu compromisuri. Există două implementări bine cunoscute ale unui graf: **matricea de adiacență** și **lista de adiacență**. Le vom explica pe amândouă, apoi o vom implementa pe una dintre ele ca o clasă Python.

## 7.4 Matricea de adiacență {#74-an-adjacency-matrix}

Unul dintre cele mai simple moduri de a implementa un graf este să folosim o matrice bidimensională. În această implementare cu matrice, fiecare rând și fiecare coloană reprezintă un nod din graf. Valoarea stocată în celula de la intersecția rândului $v$ cu coloana $w$ arată dacă există o muchie de la nodul $v$ la nodul $w$. Când două noduri sunt legate printr-o muchie, spunem că sunt **adiacente**. [Figura 7.4.1](#adjmat) ilustrează matricea de adiacență pentru graful din [Secțiunea 7.2](#72-vocabulary-and-definitions). Valoarea din fiecare celulă reprezintă costul muchiei de la nodul $v$ la nodul $w$.

![Figura 3: Reprezentarea unui graf cu matrice de adiacență](pictures/graphs-and-graphing-algorithms/adjMat.png "Figura 7.4.1. Figura 3: Reprezentarea unui graf cu matrice de adiacență")

Avantajul matricei de adiacență este că e simplă și, pentru grafuri mici, se vede ușor care noduri sunt legate de care. Totuși, observă că majoritatea celulelor din matrice sunt goale; putem spune că această matrice este *rară*. O matrice nu este un mod foarte eficient de a stoca date rare. De fapt, în Python trebuie să te străduiești în mod special ca să creezi o structură de matrice ca cea din [Figura 7.4.1](#adjmat).

Matricea de adiacență este o implementare bună pentru un graf atunci când numărul de muchii este mare. Dar ce înțelegem prin mare? Câte muchii ar fi nevoie ca să umplem matricea? Pentru că există câte un rând și câte o coloană pentru fiecare nod din graf, numărul de muchii necesar ca să umplem matricea este $|V|^2$. O matrice este plină atunci când fiecare nod este legat de fiecare alt nod. Există puține probleme reale care se apropie de un asemenea grad de conectivitate. Problemele la care ne vom uita în acest capitol implică toate grafuri rare.

## 7.5 Lista de adiacență {#75-an-adjacency-list}

Un mod mai eficient din punct de vedere al spațiului de a implementa un graf rar este să folosim o listă de adiacență. Într-o implementare cu listă de adiacență, păstrăm în obiectul `Graph` o listă principală cu toate nodurile, iar fiecare obiect nod din graf păstrează o listă cu celelalte noduri de care este legat. În implementarea noastră a clasei `Vertex` vom folosi un dicționar în loc de o listă, unde cheile dicționarului sunt nodurile, iar valorile sunt costurile. [Figura 7.5.1](#adjlist) ilustrează reprezentarea cu listă de adiacență pentru graful din [Secțiunea 7.2](#72-vocabulary-and-definitions).

![Figura 4: Reprezentarea unui graf cu listă de adiacență](pictures/graphs-and-graphing-algorithms/adjlist.png "Figura 7.5.1. Figura 4: Reprezentarea unui graf cu listă de adiacență")

Avantajul implementării cu listă de adiacență este că ne permite să reprezentăm compact un graf rar. Lista de adiacență ne permite, de asemenea, să găsim ușor toate legăturile directe ale unui anumit nod.

## 7.6 Implementare {#76-implementation}

Folosind dicționare, lista de adiacență se implementează ușor în Python. În implementarea noastră a tipului abstract de date graf vom crea două clase: `Vertex`, care va reprezenta fiecare nod din graf (vezi [Listing 7.6.1](#76-implementation)), și `Graph`, care ține lista principală de noduri (vezi [Listing 7.6.2](#76-implementation)).

Fiecare `Vertex` folosește un dicționar ca să țină evidența nodurilor de care este legat și a costului fiecărei muchii. Acest dicționar se numește `neighbors`. Codul de mai jos arată clasa `Vertex`. Constructorul inițializează pur și simplu `key`, care va fi de obicei un string, și dicționarul `neighbors`. Metoda `set_neighbor` se folosește ca să adauge o legătură de la acest nod la altul. Metoda `get_neighbors` returnează toate nodurile din lista de adiacență, așa cum sunt reprezentate de variabila de instanță `neighbors`. Metoda `get_neighbor` returnează costul muchiei de la acest nod la nodul primit ca parametru.

```text title="Listing 7.6.1."
class Vertex:
    def __init__(self, key):
        self.key = key
        self.neighbors = {}

    def get_neighbor(self, other):
        return self.neighbors.get(other, None)

    def set_neighbor(self, other, weight=0):
        self.neighbors[other] = weight

    def __repr__(self):
        return f"Vertex({self.key})"

    def __str__(self):
        return (
            str(self.key)
            + " connected to: "
            + str([x.key for x in self.neighbors])
        )

    def get_neighbors(self):
        return self.neighbors.keys()

    def get_key(self):
        return self.key
```

Clasa `Graph`, arătată în codul următor, conține un dicționar care asociază numele nodurilor cu obiectele nod. În [Secțiunea 7.5](#75-an-adjacency-list) acest obiect dicționar este reprezentat de caseta gri hașurată. `Graph` oferă și metode pentru adăugarea nodurilor într-un graf și pentru legarea unui nod de altul. Metoda `get_vertices` returnează numele tuturor nodurilor din graf. În plus, am implementat metoda `__iter__` ca să fie ușor să iterăm peste toate obiectele nod dintr-un anumit graf. Împreună, cele două metode îți permit să iterezi peste nodurile unui graf după nume sau după obiectele însele.

```text title="Listing 7.6.2."
class Graph:
    def __init__(self):
        self.vertices = {}

    def set_vertex(self, key):
        self.vertices[key] = Vertex(key)

    def get_vertex(self, key):
        return self.vertices.get(key, None)

    def __contains__(self, key):
        return key in self.vertices

    def add_edge(self, from_vert, to_vert, weight=0):
        if from_vert not in self.vertices:
            self.set_vertex(from_vert)
        if to_vert not in self.vertices:
            self.set_vertex(to_vert)
        self.vertices[from_vert].set_neighbor(self.vertices[to_vert], weight)

    def get_vertices(self):
        return self.vertices.keys()

    def __iter__(self):
        return iter(self.vertices.values())
```

Folosind clasele `Graph` și `Vertex` tocmai definite, sesiunea Python de mai jos creează graful din [Secțiunea 7.2](#72-vocabulary-and-definitions). Mai întâi creăm șase noduri numerotate de la 0 la 5. Apoi afișăm dicționarul de noduri. Observă că pentru fiecare cheie de la 0 la 5 am creat o instanță de `Vertex`. Apoi adăugăm muchiile care leagă nodurile între ele. La final, o buclă imbricată verifică dacă fiecare muchie din graf este stocată corect. Ar trebui să compari lista de muchii afișată la sfârșitul acestei sesiuni cu [Secțiunea 7.2](#72-vocabulary-and-definitions).

```text
>>> g = Graph()
>>> for i in range(6):
...     g.set_vertex(i)
>>> g.vertices
{0: Vertex(0), 1: Vertex(1), 2: Vertex(2), 3: Vertex(3), 4: Vertex(4), 5: Vertex(5)}
>>> g.add_edge(0, 1, 5)
>>> g.add_edge(0, 5, 2)
>>> g.add_edge(1, 2, 4)
>>> g.add_edge(2, 3, 9)
>>> g.add_edge(3, 4, 7)
>>> g.add_edge(3, 5, 3)
>>> g.add_edge(4, 0, 1)
>>> g.add_edge(5, 4, 8)
>>> g.add_edge(5, 2, 1)
>>> for v in g:
...     for w in v.get_neighbors():
...         print("f({v.get_key()}, {w.get_key()})")
...
(0, 1)
(0, 5)
(1, 2)
(2, 3)
(3, 4)
(3, 5)
(4, 0)
(5, 4)
(5, 2)
```

## 7.7 Problema word ladder {#77-the-word-ladder-problem}

Ca să începem studiul algoritmilor pe grafuri, să ne gândim la următorul joc numit word ladder (scara de cuvinte): transformă cuvântul FOOL în cuvântul SAGE. Într-un joc word ladder trebuie să faci schimbarea treptat, schimbând câte o literă pe rând. La fiecare pas trebuie să transformi un cuvânt în alt cuvânt; nu ai voie să transformi un cuvânt în ceva care nu este cuvânt. Jocul word ladder a fost inventat în 1878 de Lewis Carroll, autorul cărții *Alice în Țara Minunilor*. Succesiunea de cuvinte de mai jos arată o soluție posibilă pentru problema de mai sus.

```text
FOOL
POOL
POLL
POLE
PALE
SALE
SAGE
```

Există multe variante ale jocului word ladder. De exemplu, s-ar putea să primești un anumit număr de pași în care trebuie să faci transformarea sau s-ar putea să trebuiască să folosești un anumit cuvânt. În această secțiune ne interesează să aflăm cel mai mic număr de transformări necesare ca să ajungem de la cuvântul de pornire la cuvântul final.

Nu e surprinzător, din moment ce acest capitol este despre grafuri, că putem rezolva această problemă folosind un algoritm pe grafuri. Iată o schiță a drumului pe care îl vom urma:

- Reprezentăm relațiile dintre cuvinte ca un graf.
- Folosim algoritmul pe grafuri cunoscut sub numele de parcurgere în lățime ca să găsim un drum eficient de la cuvântul de pornire la cuvântul final.

## 7.8 Construirea grafului word ladder {#78-building-the-word-ladder-graph}

Prima noastră problemă este să ne dăm seama cum să transformăm o colecție mare de cuvinte într-un graf. Ne-am dori să avem o muchie de la un cuvânt la altul dacă cele două cuvinte diferă printr-o singură literă. Dacă putem crea un astfel de graf, atunci orice drum de la un cuvânt la altul este o soluție a jocului word ladder. [Figura 7.8.1](#wordgraph) arată un graf mic cu câteva cuvinte care rezolvă problema word ladder de la FOOL la SAGE. Observă că graful este neorientat și că muchiile nu au costuri.

![Figura 1: Un graf word ladder mic](pictures/graphs-and-graphing-algorithms/wordgraph.png "Figura 7.8.1. Figura 1: Un graf word ladder mic")

Am putea folosi mai multe abordări ca să creăm graful de care avem nevoie pentru această problemă. Să pornim de la presupunerea că avem o listă de cuvinte care au toate aceeași lungime. Ca punct de plecare, putem crea un nod în graf pentru fiecare cuvânt din listă. Ca să ne dăm seama cum să legăm cuvintele, am putea compara fiecare cuvânt din listă cu toate celelalte. Când comparăm, ne uităm câte litere sunt diferite. Dacă cele două cuvinte diferă printr-o singură literă, putem crea o muchie între ele în graf. Pentru o mulțime mică de cuvinte această abordare ar merge bine; totuși, să presupunem că avem o listă de 5.110 cuvinte. În mare, compararea fiecărui cuvânt cu toate celelalte cuvinte din listă este un algoritm $O(n^2)$. Pentru 5.110 cuvinte, $n^2$ înseamnă peste 26 de milioane de comparații.

Ne putem descurca mult mai bine folosind abordarea arătată în [Figura 7.8.2](#wordbuckets). Să presupunem că avem un număr de cutii (buckets), fiecare etichetată cu un cuvânt de patru litere, doar că una dintre literele de pe etichetă a fost înlocuită cu o liniuță de subliniere. Pe măsură ce prelucrăm o listă de cuvinte, comparăm fiecare cuvânt cu fiecare cutie, folosind liniuța de subliniere (\_) ca joker (wildcard). De fiecare dată când găsim o cutie potrivită, punem cuvântul în ea, astfel încât atât POPE, cât și POPS ar ajunge amândouă în cutia POP\_. Odată ce avem toate cuvintele în cutiile potrivite, știm că toate cuvintele din fiecare cutie trebuie să fie legate între ele.

![Figura 2: Cutii pentru cuvintele care diferă printr-o literă](pictures/graphs-and-graphing-algorithms/wordbuckets.png "Figura 7.8.2. Figura 2: Cutii pentru cuvintele care diferă printr-o literă")

În Python, putem implementa schema pe care tocmai am descris-o folosind un dicționar. Etichetele de pe cutiile pe care tocmai le-am descris sunt cheile din dicționarul nostru. Valoarea stocată pentru fiecare cheie este o listă de cuvinte. Odată ce avem dicționarul construit, putem crea graful. Începem graful creând câte un nod pentru fiecare cuvânt din graf. Apoi creăm muchii între toate nodurile pe care le găsim pentru cuvintele aflate sub aceeași cheie în dicționar. [Listing 7.8.3](#78-building-the-word-ladder-graph) arată codul Python necesar ca să construim graful.

```text title="Listing 7.8.3."
from pythonds3.graphs import Graph


def build_graph(filename):
    buckets = {}
    the_graph = Graph()
    with open(filename, "r", encoding="utf8") as file_in:
        all_words = file_in.readlines()
    # create buckets of words that differ by 1 letter
    for line in all_words:
        word = line.strip()
        for i, _ in enumerate(word):
            bucket = f"{word[:i]}_{word[i + 1 :]}"
            buckets.setdefault(bucket, set()).add(word)

    # add edges between different words in the same bucket
    for similar_words in buckets.values():
        for word1 in similar_words:
            for word2 in similar_words - {word1}:
                the_graph.add_edge(word1, word2)
    return the_graph
```

Pentru că aceasta este prima noastră problemă reală cu grafuri, s-ar putea să te întrebi cât de rar este graful. Lista de cuvinte de patru litere pe care o avem pentru această problemă are 5.110 cuvinte. Dacă am folosi o matrice de adiacență, matricea ar avea $5,110 \cdot 5,110$ = 26.112.100 de celule. Graful construit de funcția `build_graph` are exact 53.286 de muchii, așa că matricea ar avea doar 0,20% dintre celule completate! Este într-adevăr o matrice foarte rară.

## 7.9 Implementarea parcurgerii în lățime {#79-implementing-breadth-first-search}

Cu graful construit, ne putem îndrepta acum atenția spre algoritmul pe care îl vom folosi ca să găsim cea mai scurtă soluție a problemei word ladder. Algoritmul pe grafuri pe care îl vom folosi se numește **parcurgere în lățime** (**BFS**) și este unul dintre cei mai simpli algoritmi de căutare într-un graf. Servește, de asemenea, ca prototip pentru mai mulți alți algoritmi importanți pe grafuri pe care îi vom studia mai târziu.

Pornind de la un nod $s$ al unui graf $G$, o parcurgere în lățime explorează muchiile grafului ca să găsească toate nodurile din $G$ pentru care există un drum de la $s$. Lucrul remarcabil la o parcurgere în lățime este că găsește *toate* nodurile aflate la distanța $k$ de $s$ înainte să găsească *vreun* nod aflat la distanța $k+1$. Un mod bun de a-ți imagina ce face algoritmul de parcurgere în lățime este să te gândești că el construiește un arbore, câte un nivel al arborelui pe rând. O parcurgere în lățime adaugă toți copiii nodului de pornire înainte să înceapă să descopere vreunul dintre nepoți.

Ca să țină evidența progresului, BFS colorează fiecare nod în alb, gri sau negru. Toate nodurile sunt inițializate cu alb când sunt construite. Un nod alb este un nod nedescoperit. Când un nod este descoperit prima dată, este colorat în gri, iar când BFS a explorat complet un nod, acesta este colorat în negru. Asta înseamnă că, odată ce un nod este colorat în negru, nu mai are niciun nod alb adiacent. Un nod gri, pe de altă parte, poate avea câteva noduri albe adiacente, ceea ce arată că mai sunt noduri de explorat.

Algoritmul de parcurgere în lățime arătat mai jos în [Listing 7.9.1](#79-implementing-breadth-first-search) folosește reprezentarea grafului cu listă de adiacență pe care am dezvoltat-o mai devreme. În plus, folosește o `Queue`, un punct esențial, după cum vom vedea, ca să decidă ce nod să exploreze în continuare.

```text title="Listing 7.9.1."
from pythonds3.basic import Queue
from pythonds3.graphs import Graph


def bfs(start):
    start.distance = 0
    start.previous = None
    vert_queue = Queue()
    vert_queue.enqueue(start)
    while vert_queue.size() > 0:
        current = vert_queue.dequeue()
        for neighbor in current.get_neighbors():
            if neighbor.color == "white":
                neighbor.color = "gray"
                neighbor.distance = current.distance + 1
                neighbor.previous = current
                vert_queue.enqueue(neighbor)
        current.color = "black"
```

Algoritmul BFS folosește o versiune extinsă a clasei `Vertex`, care adaugă trei variabile de instanță noi: `distance`, `previous` și `color`. Fiecare dintre aceste variabile de instanță are și metodele getter și setter potrivite. Codul pentru această clasă `Vertex` extinsă este inclus în pachetul `pythonds3`, dar nu ți-l vom arăta aici, pentru că nu e nimic nou de învățat din variabilele de instanță suplimentare.

BFS începe de la nodul de pornire `start` și îl colorează în gri ca să arate că este explorat în acest moment. Alte două valori, `distance` și `previous`, sunt inițializate cu 0 și, respectiv, `None` pentru nodul de pornire. În final, `start` este pus într-o `Queue`. Pasul următor este să începem să explorăm sistematic nodurile din fața cozii. Explorăm fiecare nod nou din fața cozii iterând peste lista lui de adiacență. Pe măsură ce examinăm fiecare nod din lista de adiacență, îi verificăm culoarea. Dacă este alb, nodul este neexplorat și se întâmplă patru lucruri:

1. Noul nod neexplorat `neighbor` este colorat în gri.
2. Predecesorul lui `neighbor` devine nodul curent `current`.
3. Distanța până la `neighbor` devine distanța până la `current + 1`.
4. `neighbor` este adăugat la sfârșitul unei cozi. Adăugarea lui `neighbor` la sfârșitul cozii programează de fapt acest nod pentru explorare ulterioară, dar abia după ce toate celelalte noduri din lista de adiacență a lui `current` au fost explorate.

Să vedem cum ar construi funcția `bfs` arborele parcurgerii în lățime care corespunde grafului din [Secțiunea 7.8](#78-building-the-word-ladder-graph). Pornind de la FOOL, luăm toate nodurile adiacente lui FOOL și le adăugăm în arbore. Nodurile adiacente sunt POOL, FOIL, FOUL și COOL. Fiecare dintre aceste noduri este adăugat în coada de noduri noi de extins. [Figura 7.9.2](#bfs1) arată starea arborelui în construcție, împreună cu coada, după acest pas.

![Figura 3: Primul pas al parcurgerii în lățime](pictures/graphs-and-graphing-algorithms/bfs1.png "Figura 7.9.2. Figura 3: Primul pas al parcurgerii în lățime")

La pasul următor, `bfs` scoate următorul nod (POOL) din fața cozii și repetă procesul pentru toate nodurile lui adiacente. Totuși, când `bfs` examinează nodul COOL, constată că culoarea lui COOL a fost deja schimbată în gri. Asta arată că există un drum mai scurt până la COOL și că COOL este deja în coadă pentru a fi extins mai târziu. Singurul nod nou adăugat în coadă în timp ce examinăm POOL este POLL. Noua stare a arborelui și a cozii este arătată în [Figura 7.9.3](#bfs2).

![Figura 4: Al doilea pas al parcurgerii în lățime](pictures/graphs-and-graphing-algorithms/bfs2.png "Figura 7.9.3. Figura 4: Al doilea pas al parcurgerii în lățime")

Următorul nod din coadă este FOIL. Singurul nod nou pe care FOIL îl poate adăuga în arbore este FAIL. Pe măsură ce `bfs` continuă să prelucreze coada, niciunul dintre următoarele două noduri nu adaugă ceva nou în coadă sau în arbore. [Figura 7.9.4](#bfs3) arată arborele și coada după extinderea tuturor nodurilor de pe al doilea nivel al arborelui.

![Figura 5: Arborele parcurgerii în lățime după terminarea unui nivel](pictures/graphs-and-graphing-algorithms/bfs3.png "Figura 7.9.4. Figura 5: Arborele parcurgerii în lățime după terminarea unui nivel")

![Figura 6: Arborele final al parcurgerii în lățime](pictures/graphs-and-graphing-algorithms/bfsDone.png "Figura 7.9.5. Figura 6: Arborele final al parcurgerii în lățime")

Ar trebui să continui singur să parcurgi algoritmul, ca să te simți în largul tău cu felul în care funcționează. [Figura 7.9.5](#bfsdone) arată arborele final al parcurgerii în lățime, după ce toate nodurile din [Secțiunea 7.8](#78-building-the-word-ladder-graph) au fost extinse. Lucrul uimitor la soluția cu parcurgere în lățime este că nu am rezolvat doar problema FOOL–SAGE de la care am pornit, ci am rezolvat pe parcurs și multe alte probleme. Putem porni de la orice nod din arborele parcurgerii în lățime și putem urma săgețile spre predecesori înapoi până la rădăcină, ca să găsim cel mai scurt word ladder de la orice cuvânt înapoi la FOOL. Funcția de mai jos ([Listing 7.9.6](#79-implementing-breadth-first-search)) arată cum să urmăm legăturile spre predecesori ca să afișăm word ladder-ul.

```text title="Listing 7.9.6."
def traverse(starting_vertex):
    current = starting_vertex
    while current:
        print(current.key)
        current = current.previous

traverse(g.get_vertex("sage"))
```

## 7.10 Analiza parcurgerii în lățime {#710-breadth-first-search-analysis}

Înainte să continuăm cu alți algoritmi pe grafuri, să analizăm timpul de execuție al algoritmului de parcurgere în lățime. Primul lucru de observat este că bucla `while` se execută cel mult o dată pentru fiecare nod din graf (până la $|V|$ iterații). Poți vedea că așa este pentru că un nod trebuie să fie alb înainte să poată fi examinat și adăugat în coadă. Asta ne dă $O(|V|)$ pentru bucla `while`. Bucla `for`, care este imbricată în `while`, se execută cel mult o dată pentru fiecare muchie din graf (până la $|E|$ iterații). Motivul este că fiecare nod este scos din coadă cel mult o dată și examinăm o muchie de la nodul $u$ la nodul $v$ doar atunci când nodul $u$ este scos din coadă. Asta ne dă $O(|E|)$ pentru bucla `for`. Combinând cele două bucle, obținem $O(|V| + |E|)$.

Desigur, parcurgerea în lățime este doar o parte a sarcinii. Urmarea legăturilor de la nodul de pornire la nodul țintă este cealaltă parte. Cazul cel mai rău ar fi ca graful să fie un singur lanț lung. În acest caz, parcurgerea tuturor nodurilor ar fi $O(|V|)$. Cazul obișnuit va fi o fracțiune din $|V|$, dar tot am scrie $O(|V|)$.

În final, cel puțin pentru această problemă, mai este timpul necesar ca să construim graful inițial. Îți lăsăm ca exercițiu analiza funcției `build_graph`.

## 7.11 Problema turului calului {#711-the-knights-tour-problem}

O altă problemă clasică pe care o putem folosi ca să ilustrăm un al doilea algoritm des folosit pe grafuri se numește turul calului. Jocul turului calului se joacă pe o tablă de șah, cu o singură piesă, calul. Scopul jocului este să găsești o succesiune de mutări care îi permite calului să viziteze fiecare căsuță de pe tablă exact o dată. O astfel de succesiune se numește *tur*. Jocul turului calului i-a fascinat pe jucătorii de șah, pe matematicieni și, acum, pe informaticieni de peste o mie de ani. Se știe că limita superioară a numărului de tururi posibile pe o tablă de șah de $8 \times 8$ este $1.305 \times 10^{35}$; totuși, există și mai multe fundături posibile. Clar, aceasta este o problemă care cere ceva minte serioasă, ceva putere de calcul serioasă sau amândouă.

Deși cercetătorii au studiat mulți algoritmi diferiți pentru rezolvarea problemei turului calului, o căutare în graf este unul dintre cei mai ușor de înțeles și de programat. Din nou, vom rezolva problema în doi pași principali:

- Reprezentăm mutările permise ale unui cal pe o tablă de șah ca un graf.
- Folosim un algoritm pe grafuri ca să găsim un drum de lungime $rows \times columns - 1$ în care fiecare nod din graf este vizitat exact o dată.

## 7.12 Construirea grafului pentru turul calului {#712-building-the-knights-tour-graph}

Ca să reprezentăm problema turului calului ca un graf, vom folosi următoarele două idei: fiecare căsuță de pe tabla de șah poate fi reprezentată ca un nod în graf și fiecare mutare permisă a calului poate fi reprezentată ca o muchie în graf. [Figura 7.12.1](#knightmoves) ilustrează mutările permise ale unui cal și muchiile corespunzătoare dintr-un graf.

![Figura 1: Mutările permise ale unui cal aflat pe căsuța 12 și graful corespunzător](pictures/graphs-and-graphing-algorithms/knightmoves.png "Figura 7.12.1. Figura 1: Mutările permise ale unui cal aflat pe căsuța 12 și graful corespunzător")

Ca să construim graful complet pentru o tablă de *n* pe *n*, putem folosi funcția Python arătată în [Listing 7.12.2](#712-building-the-knights-tour-graph). Funcția `knight_graph` face o singură trecere peste toată tabla. La fiecare căsuță de pe tablă, funcția `knight_graph` apelează o funcție ajutătoare, `gen_legal_moves`, ca să creeze o listă de mutări permise pentru acea poziție de pe tablă. Toate mutările permise sunt apoi transformate în muchii în graf. Fiecare poziție de pe tablă este transformată într-un număr de nod liniar, asemănător cu numerele de noduri arătate în [Figura 7.12.1](#knightmoves).

```text title="Listing 7.12.2."
from pythonds3.graphs import Graph


def knight_graph(board_size):
    kt_graph = Graph()
    for row in range(board_size):
        for col in range(board_size):
            node_id = row * board_size + col
            new_positions = gen_legal_moves(row, col, board_size)
            for row2, col2 in new_positions:
                other_node_id = row2 * board_size + col2
                kt_graph.add_edge(node_id, other_node_id)
    return kt_graph
```

Funcția `gen_legal_moves` ([Listing 7.12.3](#712-building-the-knights-tour-graph)) primește poziția calului pe tablă și generează fiecare dintre cele opt mutări posibile, având grijă ca acele mutări să rămână în interiorul tablei.

```text title="Listing 7.12.3."
def gen_legal_moves(row, col, board_size):
    new_moves = []
    move_offsets = [
        (-1, -2),  # left-down-down
        (-1, 2),   # left-up-up
        (-2, -1),  # left-left-down
        (-2, 1),   # left-left-up
        (1, -2),   # right-down-down
        (1, 2),    # right-up-up
        (2, -1),   # right-right-down
        (2, 1),    # right-right-up
    ]
    for r_off, c_off in move_offsets:
        if 0 <= row + r_off < board_size and 0 <= col + c_off < board_size:
            new_moves.append((row + r_off, col + c_off))
    return new_moves
```

[Figura 7.12.4](#bigknight) arată graful complet al mutărilor posibile pe o tablă de $8 \times 8$. Graful are exact 336 de muchii. Observă că nodurile care corespund marginilor tablei au mai puține legături (mutări permise) decât nodurile din mijlocul tablei. Din nou, putem vedea cât de rar este graful. Dacă graful ar fi complet conectat, ar avea 4.096 de muchii. Pentru că sunt doar 336 de muchii, matricea de adiacență ar fi plină doar în proporție de 8,2 la sută.

![Figura 2: Toate mutările permise ale unui cal pe o tablă de șah de 8 \\times 8](pictures/graphs-and-graphing-algorithms/bigknight.png "Figura 7.12.4. Figura 2: Toate mutările permise ale unui cal pe o tablă de șah de 8 \\times 8")

## 7.13 Implementarea turului calului {#713-implementing-knights-tour}

Algoritmul de căutare pe care îl vom folosi ca să rezolvăm problema turului calului se numește **parcurgere în adâncime** (**DFS**). În timp ce algoritmul de parcurgere în lățime construiește un arbore de căutare câte un nivel pe rând, o parcurgere în adâncime creează un arbore de căutare explorând o ramură a arborelui cât de adânc se poate. În această secțiune ne vom uita la doi algoritmi care implementează o parcurgere în adâncime. Primul algoritm la care ne vom uita rezolvă anume problema turului calului, interzicând explicit vizitarea unui nod de mai multe ori. A doua implementare este mai generală, dar permite ca nodurile să fie vizitate de mai multe ori pe măsură ce arborele este construit. A doua versiune este folosită în secțiunile următoare ca să dezvoltăm alți algoritmi pe grafuri.

Explorarea în adâncime a grafului este exact ce ne trebuie ca să găsim un drum prin 64 de noduri (câte unul pentru fiecare căsuță de pe tabla de șah) și 63 de muchii. Vom vedea că, atunci când algoritmul de parcurgere în adâncime ajunge într-o fundătură (un loc din graf din care nu mai sunt mutări posibile), se întoarce în arbore până la următorul nod cel mai adânc care îi permite să facă o mutare permisă.

Funcția `knight_tour` arătată în [Listing 7.13.1](#713-implementing-knights-tour) primește patru parametri: `n`, adâncimea curentă în arborele de căutare; `path`, o listă cu nodurile vizitate până în acest punct; `u`, nodul din graf pe care vrem să-l explorăm; și `limit`, numărul de noduri din drum. Funcția `knight_tour` este recursivă. Când funcția `knight_tour` este apelată, verifică mai întâi condiția cazului de bază. Dacă avem un drum care conține 64 de noduri, ieșim din `knight_tour` cu starea `True`, ceea ce arată că am găsit un tur reușit. Dacă drumul nu este destul de lung, continuăm să explorăm cu un nivel mai adânc, alegând un nod nou de explorat și apelând `knight_tour` recursiv pentru acel nod.

```text title="Listing 7.13.1."
from pythonds3.graphs import Graph


def knight_tour(n, path, u, limit):
    u.color = "gray"
    path.append(u)
    if n < limit:
        neighbors = sorted(list(u.get_neighbors()))
        i = 0
        done = False
        while i < len(neighbors) and not done:
            if neighbors[i].color == "white":
                done = knight_tour(n + 1, path, neighbors[i], limit)
            i = i + 1
        if not done:  # prepare to backtrack
            path.pop()
            u.color = "white"
    else:
        done = True
    return done
```

DFS folosește și el culori ca să țină evidența nodurilor din graf care au fost vizitate. Nodurile nevizitate sunt colorate în alb, iar cele vizitate sunt colorate în gri. Dacă toți vecinii unui anumit nod au fost explorați și încă nu am atins lungimea țintă de 64 de noduri, am ajuns într-o fundătură și trebuie să ne întoarcem (backtracking). Întoarcerea are loc atunci când ieșim din `knight_tour` cu starea `False`. La parcurgerea în lățime am folosit o coadă ca să ținem evidența nodului de vizitat în continuare. Pentru că parcurgerea în adâncime este recursivă, folosim implicit o stivă care ne ajută la întoarcere. Când ne întoarcem dintr-un apel la `knight_tour` cu starea `False`, pe linia 11, rămânem în bucla `while` și ne uităm la următorul nod din `neighbors`.

Să ne uităm la un exemplu simplu de `knight_tour` ([Listing 7.13.1](#713-implementing-knights-tour)) în acțiune. Poți folosi figurile de mai jos ca să urmărești pașii căutării. Pentru acest exemplu vom presupune că apelul metodei `get_neighbors` de pe linia 6 ordonează nodurile alfabetic. Începem prin a apela `knight_tour(0, path, A, 6)`.

![Figura 3: Începem cu nodul A](pictures/graphs-and-graphing-algorithms/ktdfsa.png "Figura 7.13.2. Figura 3: Începem cu nodul A")

![Figura 4: Explorăm B](pictures/graphs-and-graphing-algorithms/ktdfsb.png "Figura 7.13.3. Figura 4: Explorăm B")

![Figura 5: Nodul C este o fundătură](pictures/graphs-and-graphing-algorithms/ktdfsc.png "Figura 7.13.4. Figura 5: Nodul C este o fundătură")

![Figura 6: Ne întoarcem la B](pictures/graphs-and-graphing-algorithms/ktdfsd.png "Figura 7.13.5. Figura 6: Ne întoarcem la B")

![Figura 7: Explorăm D](pictures/graphs-and-graphing-algorithms/ktdfse.png "Figura 7.13.6. Figura 7: Explorăm D")

![Figura 8: Explorăm E](pictures/graphs-and-graphing-algorithms/ktdfsf.png "Figura 7.13.7. Figura 8: Explorăm E")

![Figura 9: Explorăm F](pictures/graphs-and-graphing-algorithms/ktdfsg.png "Figura 7.13.8. Figura 9: Explorăm F")

![Figura 10: Gata](pictures/graphs-and-graphing-algorithms/ktdfsh.png "Figura 7.13.9. Figura 10: Gata")

`knight_tour` pornește cu nodul A în [Figura 7.13.2](#ktdfsa). Nodurile adiacente lui A sunt B și D. Pentru că B este înaintea lui D în ordine alfabetică, DFS îl alege pe B ca următorul nod de extins, așa cum se vede în [Figura 7.13.3](#ktdfsb). Explorarea lui B are loc atunci când `knight_tour` este apelată recursiv. B este adiacent cu C și D, așa că `knight_tour` alege să exploreze C în continuare. Totuși, după cum poți vedea în [Figura 7.13.4](#ktdfsc), nodul C este o fundătură, fără noduri albe adiacente. În acest punct schimbăm culoarea nodului C înapoi în alb. Apelul la `knight_tour` returnează valoarea `False`. Ieșirea din apelul recursiv întoarce de fapt căutarea la nodul B (vezi [Figura 7.13.5](#ktdfsd)). Următorul nod de explorat din listă este nodul D, așa că `knight_tour` face un apel recursiv și trece la nodul D (vezi [Figura 7.13.6](#ktdfse)). De la nodul D încolo, `knight_tour` poate continua să facă apeluri recursive până ajungem din nou la nodul C (vezi [Figura 7.13.7](#ktdfsf), [Figura 7.13.8](#ktdfsg) și [Figura 7.13.9](#ktdfsh)). Totuși, de data aceasta, când ajungem la nodul C, testul `n < limit` eșuează, așa că știm că am epuizat toate nodurile din graf. În acest punct putem returna `True` ca să arătăm că am făcut un tur reușit al grafului. Când returnăm lista, `path` are valorile `[A, B, D, E, F, C]`, care este ordinea în care trebuie să parcurgem graful ca să vizităm fiecare nod exact o dată.

[Figura 7.13.10](#completetour) îți arată cum arată un tur complet al unei table de $8 \times 8$. Există multe tururi posibile; unele sunt simetrice. Cu câteva modificări poți face tururi circulare, care încep și se termină în aceeași căsuță.

![Figura 11: Un tur complet al tablei găsit de knight_tour](pictures/graphs-and-graphing-algorithms/completeTour.png "Figura 7.13.10. Figura 11: Un tur complet al tablei găsit de knight_tour")

## 7.14 Analiza turului calului {#714-knights-tour-analysis}

Mai există un ultim subiect interesant legat de problema turului calului, apoi vom trece la versiunea generală a parcurgerii în adâncime. Subiectul este performanța. Mai exact, `knight_tour` este foarte sensibilă la metoda pe care o folosești ca să alegi următorul nod de vizitat. De exemplu, pe o tablă de $5 \times 5$ poți obține un drum în aproximativ 1,5 secunde pe un calculator destul de rapid. Dar ce se întâmplă dacă încerci o tablă de $8 \times 8$? În acest caz, în funcție de viteza calculatorului tău, s-ar putea să aștepți până la o jumătate de oră ca să obții rezultatele! Motivul este că problema turului calului, așa cum am implementat-o până acum, este un algoritm exponențial de mărime $O(k^N)$, unde $N$ este numărul de căsuțe de pe tabla de șah, iar $k$ este o constantă mică. [Figura 7.14.1](#8arraytree) ne poate ajuta să vedem de ce se întâmplă asta. Rădăcina arborelui reprezintă punctul de pornire al căutării. De acolo, algoritmul generează și verifică fiecare dintre mutările posibile pe care le poate face calul. Așa cum am observat mai devreme, numărul de mutări posibile depinde de poziția calului pe tablă. În colțuri sunt doar două mutări permise, pe căsuțele vecine cu colțurile sunt trei, iar în mijlocul tablei sunt opt. [Figura 7.14.2](#movecount) arată numărul de mutări posibile pentru fiecare poziție de pe o tablă. La nivelul următor al arborelui există din nou între două și opt mutări posibile din poziția pe care o explorăm în acest moment. Numărul de poziții posibile de examinat corespunde numărului de noduri din arborele de căutare.

![Figura 12: Un arbore de căutare pentru turul calului](pictures/graphs-and-graphing-algorithms/8arrayTree.png "Figura 7.14.1. Figura 12: Un arbore de căutare pentru turul calului")

![Figura 13: Numărul de mutări posibile pentru fiecare căsuță](pictures/graphs-and-graphing-algorithms/moveCount.png "Figura 7.14.2. Figura 13: Numărul de mutări posibile pentru fiecare căsuță")

Am văzut deja că numărul de noduri dintr-un arbore binar de înălțime $N$ este $2^{N+1}-1$. Pentru un arbore cu noduri care pot avea până la opt copii în loc de doi, numărul de noduri este mult mai mare. Pentru că factorul de ramificare al fiecărui nod variază, am putea estima numărul de noduri folosind un factor de ramificare mediu. Lucrul important de observat este că acest algoritm este exponențial: $k^{N+1}-1$, unde $k$ este factorul de ramificare mediu pentru tablă. Să vedem cât de repede crește asta! Pentru o tablă de $5 \times 5$, arborele va avea 25 de niveluri, adică $N = 24$ dacă numărăm primul nivel ca nivelul 0. Factorul de ramificare mediu este $k = 3.8$, așa că numărul de noduri din arborele de căutare este $3.8^{25}-1$, adică $3.12 \times 10^{14}$. Pentru o tablă de $6 \times 6$, $k = 4.4$, există $1.5 \times 10^{23}$ noduri, iar pentru o tablă de șah obișnuită de $8 \times 8$, $k = 5.25$, există $1.3 \times 10^{46}$. Desigur, pentru că problema are mai multe soluții, nu va trebui să explorăm fiecare nod în parte, dar fracțiunea de noduri pe care trebuie să le explorăm este doar un factor constant, care nu schimbă natura exponențială a problemei. Îți lăsăm ca exercițiu să vezi dacă poți exprima $k$ ca funcție de mărimea tablei.

Din fericire, există o cale de a accelera cazul de $8 \times 8$ astfel încât să ruleze în mai puțin de o secundă. În [Listing 7.14.3](#714-knights-tour-analysis) arătăm codul care accelerează `knight_tour`. Această funcție, numită `order_by_avail`, va fi folosită în locul apelului la `u.get_neighbors` de pe linia 8 din [Secțiunea 7.13](#713-implementing-knights-tour). Linia critică din funcția `order_by_avail` este linia 10. Această linie face ca următorul nod ales să fie cel care are cele mai puține mutări disponibile. Ai putea crede că asta este chiar contraproductiv; de ce să nu alegem nodul care are cele mai multe mutări disponibile? Poți încerca ușor această abordare rulând singur programul și inserând linia `res_list.reverse()` imediat după sortare.

Problema cu folosirea nodului care are cele mai multe mutări disponibile ca următor nod din drum este că tinde să-l facă pe cal să viziteze căsuțele din mijloc devreme în tur. Când se întâmplă asta, calul poate rămâne ușor blocat pe o parte a tablei, de unde nu mai poate ajunge la căsuțele nevizitate de pe cealaltă parte. Pe de altă parte, vizitarea mai întâi a căsuțelor cu cele mai puține mutări disponibile îl împinge pe cal să viziteze mai întâi căsuțele de pe marginile tablei. Asta face ca acel cal să viziteze devreme colțurile greu accesibile și să poată folosi căsuțele din mijloc ca să sară peste tablă doar când e nevoie.

Folosirea acestui fel de cunoștințe ca să accelerăm un algoritm se numește *euristică*. Oamenii folosesc euristici în fiecare zi ca să ia decizii, iar căutările euristice sunt des folosite în domeniul inteligenței artificiale. Această euristică anume se numește algoritmul lui Warnsdorff, după H. C. von Warnsdorff, care și-a publicat ideea în 1823.

```python title="Listing 7.14.3."
def order_by_avail(n):
    res_list = []
    for v in n.get_neighbors():
        if v.color == "white":
            c = 0
            for w in v.get_neighbors():
                if w.color == "white":
                    c = c + 1
            res_list.append((c, v))
    res_list.sort(key=lambda x: x[0])
    return [y[1] for y in res_list]
```

## 7.15 Parcurgerea în adâncime generală {#715-general-depth-first-search}

Turul calului este un caz special de parcurgere în adâncime în care scopul este să creăm cel mai adânc arbore de parcurgere în adâncime, fără nicio ramificare. Parcurgerea în adâncime mai generală este de fapt mai ușoară. Scopul ei este să caute cât mai adânc posibil, legând cât mai multe noduri din graf și ramificându-se acolo unde e nevoie.

Este chiar posibil ca o parcurgere în adâncime să creeze mai mult de un arbore. Când algoritmul de parcurgere în adâncime creează un grup de arbori, îl numim **pădure de parcurgere în adâncime**. Ca și la parcurgerea în lățime, parcurgerea noastră în adâncime folosește legături spre predecesori ca să construiască arborele. În plus, parcurgerea în adâncime va folosi două variabile de instanță suplimentare în clasa `Vertex`. Noile variabile de instanță sunt timpul de descoperire și timpul de terminare. Timpul de descoperire ține evidența numărului de pași ai algoritmului până când un nod este întâlnit prima dată. Timpul de terminare este numărul de pași ai algoritmului până când un nod este colorat în negru. După cum vom vedea după ce ne uităm la algoritm, timpii de descoperire și de terminare ai nodurilor au câteva proprietăți interesante pe care le putem folosi în algoritmii de mai târziu.

Codul pentru parcurgerea noastră în adâncime este arătat în [Listing 7.15.1](#715-general-depth-first-search). Pentru că cele două funcții, `dfs` și funcția ei ajutătoare `dfs_visit`, folosesc o variabilă ca să țină evidența timpului între apelurile la `dfs_visit`, am ales să implementăm codul ca metode ale unei clase care moștenește clasa `Graph`. Această implementare extinde clasa graf adăugând o variabilă de instanță `time` și cele două metode `dfs` și `dfs_visit`. Uitându-te la linia 11, vei observa că metoda `dfs` iterează peste toate nodurile din graf și apelează `dfs_visit` pentru nodurile albe. Motivul pentru care iterăm peste toate nodurile, în loc să căutăm pur și simplu de la un nod de pornire ales, este să ne asigurăm că toate nodurile din graf sunt luate în calcul și că niciun nod nu rămâne în afara pădurii de parcurgere în adâncime. Poate părea neobișnuit să vezi instrucțiunea `for vertex in self`, dar amintește-ți că în acest caz `self` este o instanță a clasei `DFSGraph`, iar iterarea peste toate nodurile dintr-o instanță de graf este un lucru firesc.

```python title="Listing 7.15.1."
from pythonds3.graphs import Graph


class DFSGraph(Graph):
    def __init__(self):
        super().__init__()
        self.time = 0

    def dfs(self):
        for vertex in self:
            vertex.color = "white"
            vertex.previous = -1
        for vertex in self:
            if vertex.color == "white":
                self.dfs_visit(vertex)

    def dfs_visit(self, start_vertex):
        start_vertex.color = "gray"
        self.time = self.time + 1
        start_vertex.discovery_time = self.time
        for next_vertex in start_vertex.get_neighbors():
            if next_vertex.color == "white":
                next_vertex.previous = start_vertex
                self.dfs_visit(next_vertex)
        start_vertex.color = "black"
        self.time = self.time + 1
        start_vertex.closing_time = self.time
```

Deși implementarea noastră pentru `bfs` ia în calcul doar nodurile pentru care există un drum înapoi până la start, este posibil să creăm o pădure de parcurgere în lățime care reprezintă drumul minim dintre toate perechile de noduri din graf. Lăsăm asta ca exercițiu. În următorii doi algoritmi vom vedea de ce este importantă evidența pădurii de parcurgere în adâncime.

Metoda `dfs_visit` pornește de la un singur nod numit `start_vertex` și explorează toate nodurile albe vecine cât de adânc se poate. Dacă te uiți atent la codul pentru `dfs_visit` și îl compari cu parcurgerea în lățime, ar trebui să observi că algoritmul `dfs_visit` este aproape identic cu `bfs`, doar că pe ultima linie a buclei `for` interioare `dfs_visit` se apelează recursiv pe sine ca să continue căutarea la un nivel mai adânc, în timp ce `bfs` adaugă nodul într-o coadă pentru explorare ulterioară. Este interesant de observat că acolo unde `bfs` folosește o coadă, `dfs_visit` folosește o stivă. Nu vezi o stivă în cod, dar ea este implicită în apelul recursiv la `dfs_visit`.

Următoarea succesiune de figuri ilustrează algoritmul de parcurgere în adâncime în acțiune pe un graf mic. În aceste figuri, liniile punctate arată muchiile care sunt verificate, dar nodul de la celălalt capăt al muchiei a fost deja adăugat în arborele de parcurgere în adâncime. În cod, acest test se face verificând că culoarea celuilalt nod nu este alb.

![Figura 14: Construirea arborelui de parcurgere în adâncime-10](pictures/graphs-and-graphing-algorithms/gendfsa.png "Figura 7.15.2. Figura 14: Construirea arborelui de parcurgere în adâncime-10")

![Figura 15: Construirea arborelui de parcurgere în adâncime-11](pictures/graphs-and-graphing-algorithms/gendfsb.png "Figura 7.15.3. Figura 15: Construirea arborelui de parcurgere în adâncime-11")

![Figura 16: Construirea arborelui de parcurgere în adâncime-12](pictures/graphs-and-graphing-algorithms/gendfsc.png "Figura 7.15.4. Figura 16: Construirea arborelui de parcurgere în adâncime-12")

![Figura 17: Construirea arborelui de parcurgere în adâncime-13](pictures/graphs-and-graphing-algorithms/gendfsd.png "Figura 7.15.5. Figura 17: Construirea arborelui de parcurgere în adâncime-13")

![Figura 18: Construirea arborelui de parcurgere în adâncime-14](pictures/graphs-and-graphing-algorithms/gendfse.png "Figura 7.15.6. Figura 18: Construirea arborelui de parcurgere în adâncime-14")

![Figura 19: Construirea arborelui de parcurgere în adâncime-15](pictures/graphs-and-graphing-algorithms/gendfsf.png "Figura 7.15.7. Figura 19: Construirea arborelui de parcurgere în adâncime-15")

![Figura 20: Construirea arborelui de parcurgere în adâncime-16](pictures/graphs-and-graphing-algorithms/gendfsg.png "Figura 7.15.8. Figura 20: Construirea arborelui de parcurgere în adâncime-16")

![Figura 21: Construirea arborelui de parcurgere în adâncime-17](pictures/graphs-and-graphing-algorithms/gendfsh.png "Figura 7.15.9. Figura 21: Construirea arborelui de parcurgere în adâncime-17")

![Figura 22: Construirea arborelui de parcurgere în adâncime-18](pictures/graphs-and-graphing-algorithms/gendfsi.png "Figura 7.15.10. Figura 22: Construirea arborelui de parcurgere în adâncime-18")

![Figura 23: Construirea arborelui de parcurgere în adâncime-19](pictures/graphs-and-graphing-algorithms/gendfsj.png "Figura 7.15.11. Figura 23: Construirea arborelui de parcurgere în adâncime-19")

![Figura 24: Construirea arborelui de parcurgere în adâncime-20](pictures/graphs-and-graphing-algorithms/gendfsk.png "Figura 7.15.12. Figura 24: Construirea arborelui de parcurgere în adâncime-20")

![Figura 25: Construirea arborelui de parcurgere în adâncime-21](pictures/graphs-and-graphing-algorithms/gendfsl.png "Figura 7.15.13. Figura 25: Construirea arborelui de parcurgere în adâncime-21")

Căutarea începe de la nodul A al grafului ([Figura 7.15.2](#gendfsa)). Pentru că toate nodurile sunt albe la începutul căutării, algoritmul vizitează nodul A. Primul pas în vizitarea unui nod este să-i setăm culoarea gri, ceea ce arată că nodul este explorat, iar timpul de descoperire devine 1. Pentru că nodul A are două noduri adiacente (B, D), fiecare dintre ele trebuie vizitat și el. Vom lua decizia arbitrară să vizităm nodurile adiacente în ordine alfabetică.

Nodul B este vizitat în continuare ([Figura 7.15.3](#gendfsb)), așa că i se setează culoarea gri, iar timpul de descoperire devine 2. Nodul B este și el adiacent cu alte două noduri (C, D), așa că vom urma ordinea alfabetică și vom vizita în continuare nodul C.

Vizitarea nodului C ([Figura 7.15.4](#gendfsc)) ne aduce la capătul unei ramuri a arborelui. După ce colorează nodul în gri și îi setează timpul de descoperire la 3, algoritmul constată și că C nu are noduri adiacente. Asta înseamnă că am terminat de explorat nodul C, așa că putem colora nodul în negru și putem seta timpul de terminare la 4. Poți vedea starea căutării noastre în acest punct în [Figura 7.15.5](#gendfsd).

Pentru că nodul C este capătul unei ramuri, ne întoarcem acum la nodul B și continuăm să explorăm nodurile adiacente lui B. Singurul nod suplimentar de explorat de la B este D, așa că acum putem vizita D ([Figura 7.15.6](#gendfse)) și putem continua căutarea de la nodul D. Nodul D ne duce repede la nodul E ([Figura 7.15.7](#gendfsf)). Nodul E are două noduri adiacente, B și F. În mod normal am explora aceste noduri adiacente în ordine alfabetică, dar pentru că B este deja colorat în gri, algoritmul își dă seama că nu ar trebui să-l viziteze pe B, pentru că asta l-ar băga într-o buclă! Așa că explorarea continuă cu următorul nod din listă, adică F ([Figura 7.15.8](#gendfsg)).

Nodul F are un singur nod adiacent, C, dar pentru că C este colorat în negru, nu mai e nimic de explorat, iar algoritmul a ajuns la capătul altei ramuri. De aici încolo, vei vedea de la [Figura 7.15.9](#gendfsh) până la [Figura 7.15.14](#dfstree) că algoritmul se întoarce până la primul nod, setând timpii de terminare și colorând nodurile în negru.

Timpii de descoperire și de terminare ai fiecărui nod au o proprietate numită **proprietatea parantezelor**. Această proprietate înseamnă că toți copiii unui anumit nod din arborele de parcurgere în adâncime au un timp de descoperire mai târziu și un timp de terminare mai devreme decât părintele lor. [Figura 7.15.14](#dfstree) arată arborele construit de algoritmul de parcurgere în adâncime.

![Figura 26: Arborele de parcurgere în adâncime rezultat](pictures/graphs-and-graphing-algorithms/dfstree.png "Figura 7.15.14. Figura 26: Arborele de parcurgere în adâncime rezultat")

## 7.16 Analiza parcurgerii în adâncime {#716-depth-first-search-analysis}

Timpul de execuție general al parcurgerii în adâncime este următorul. Buclele din `dfs` rulează amândouă în $O(|V|)$, fără să socotim ce se întâmplă în `dfs_visit`, pentru că se execută o dată pentru fiecare nod din graf. În `dfs_visit`, bucla se execută o dată pentru fiecare muchie din lista de adiacență a nodului curent. Pentru că `dfs_visit` este apelată recursiv doar dacă nodul este alb, bucla se va executa cel mult o dată pentru fiecare muchie din graf, adică $O(|E|)$. Prin urmare, timpul total pentru parcurgerea în adâncime este $O(|V| + |E|)$.

## 7.17 Sortarea topologică {#717-topological-sorting}

Ca să demonstrăm că informaticienii pot transforma aproape orice într-o problemă de grafuri, să ne gândim la problema grea a pregătirii unei porții de clătite. Rețeta este chiar destul de simplă: 1 ou, 1 cană de mix pentru clătite, 1 lingură de ulei și $3 \over 4$ cană de lapte. Ca să faci clătite, trebuie să încingi tigaia, să amesteci toate ingredientele și să torni compoziția cu lingura în tigaia fierbinte. Când clătitele încep să facă bule, le întorci și le lași să se facă până se rumenesc pe dedesubt. Înainte să mănânci clătitele, o să vrei să încălzești niște sirop. [Figura 7.17.1](#pancakes) ilustrează acest proces ca un graf de dependențe.

![Figura 27: Pașii pentru făcutul clătitelor](pictures/graphs-and-graphing-algorithms/pancakes.png "Figura 7.17.1. Figura 27: Pașii pentru făcutul clătitelor")

Partea grea la făcutul clătitelor este să știi ce să faci mai întâi. După cum poți vedea în [Figura 7.17.1](#pancakes), ai putea începe prin a încinge tigaia sau prin a adăuga oricare dintre ingrediente în mixul pentru clătite. Ca să ne ajute să decidem ordinea exactă în care ar trebui să facem fiecare dintre pașii necesari pentru clătitele noastre, apelăm la un algoritm pe grafuri numit **sortare topologică**.

O sortare topologică primește un graf orientat aciclic și produce o ordonare liniară a tuturor nodurilor lui, astfel încât, dacă graful $G$ conține o muchie $(v, w)$, atunci nodul $v$ vine înaintea nodului $w$ în ordonare. Grafurile orientate aciclice sunt folosite în multe aplicații ca să arate ordinea de precedență a unor evenimente. Făcutul clătitelor este doar un exemplu; alte exemple sunt planificarea proiectelor software, diagramele de precedență pentru optimizarea interogărilor în bazele de date și înmulțirea matricelor.

Sortarea topologică este o adaptare simplă, dar utilă, a parcurgerii în adâncime. Algoritmul pentru sortarea topologică este următorul:

1. Apelăm `dfs(g)` pentru un graf `g`. Motivul principal pentru care vrem să apelăm parcurgerea în adâncime este să calculăm timpii de terminare pentru fiecare nod.
2. Stocăm nodurile într-o listă, în ordinea descrescătoare a timpului de terminare.
3. Returnăm lista ordonată ca rezultat al sortării topologice.

[Figura 7.17.2](#pancakesdfs) arată pădurea de parcurgere în adâncime construită de `dfs` pe graful pentru făcutul clătitelor arătat în [Figura 7.17.1](#pancakes).

![Figura 28: Rezultatul parcurgerii în adâncime pe graful clătitelor](pictures/graphs-and-graphing-algorithms/pancakesDFS.png "Figura 7.17.2. Figura 28: Rezultatul parcurgerii în adâncime pe graful clătitelor")

În final, [Figura 7.17.3](#pancakests) arată rezultatele aplicării algoritmului de sortare topologică pe graful nostru. Acum orice ambiguitate a dispărut și știm exact ordinea în care trebuie să facem pașii pentru clătite.

![Figura 29: Rezultatul sortării topologice pe un graf orientat aciclic](pictures/graphs-and-graphing-algorithms/pancakesTS.png "Figura 7.17.3. Figura 29: Rezultatul sortării topologice pe un graf orientat aciclic")

## 7.18 Componente tare conexe {#718-strongly-connected-components}

În restul acestui capitol ne vom îndrepta atenția spre câteva grafuri extrem de mari. Grafurile pe care le vom folosi ca să studiem câțiva algoritmi în plus sunt grafurile produse de conexiunile dintre gazdele de pe internet și de legăturile dintre paginile web. Vom începe cu paginile web.

Motoarele de căutare precum Google și Bing profită de faptul că paginile de pe web formează un graf orientat foarte mare. Ca să transformăm World Wide Web-ul într-un graf, vom trata o pagină ca pe un nod, iar hyperlinkurile de pe pagină ca pe muchii care leagă un nod de altul. [Figura 7.18.1](#cshome) arată o parte foarte mică din graful produs urmând legăturile de la o pagină la alta, începând cu pagina principală a departamentului de informatică de la Luther College. Desigur, acest graf ar putea fi uriaș, așa că l-am limitat la site-urile aflate la cel mult 10 legături distanță de pagina principală a departamentului de informatică.

![Figura 30: Graful produs de legăturile de pe pagina principală a departamentului de informatică de la Luther](pictures/graphs-and-graphing-algorithms/cshome.png "Figura 7.18.1. Figura 30: Graful produs de legăturile de pe pagina principală a departamentului de informatică de la Luther")

Dacă studiezi graful din [Figura 7.18.1](#cshome), s-ar putea să faci câteva observații interesante. Mai întâi, ai putea observa că multe dintre celelalte site-uri din graf sunt alte site-uri ale Luther College. Apoi, ai putea observa că există mai multe legături spre alte colegii din Iowa. În al treilea rând, ai putea observa că există mai multe legături spre alte colegii de arte liberale. Ai putea trage de aici concluzia că web-ul are o structură ascunsă care grupează laolaltă site-urile care seamănă la un anumit nivel.

Un algoritm pe grafuri care ne poate ajuta să găsim grupuri de noduri puternic interconectate într-un graf se numește algoritmul **componentelor tare conexe**, sau **SCC**. Definim formal o componentă tare conexă, $C$, a unui graf $G$, ca cea mai mare submulțime de noduri $C \subset V$ astfel încât pentru fiecare pereche de noduri $v, w \in C$ avem un drum de la $v$ la $w$ și un drum de la $w$ la $v$. [Figura 7.18.2](#scc1) arată un graf simplu cu trei componente tare conexe, care sunt marcate prin zonele hașurate diferit.

![Figura 31: Un graf orientat cu trei componente tare conexe](pictures/graphs-and-graphing-algorithms/scc1.png "Figura 7.18.2. Figura 31: Un graf orientat cu trei componente tare conexe")

Odată ce componentele tare conexe au fost identificate, putem arăta o vedere simplificată a grafului, combinând toate nodurile dintr-o componentă tare conexă într-un singur nod mai mare. Versiunea simplificată a grafului din [Figura 7.18.2](#scc1) este arătată în [Figura 7.18.3](#scc2).

![Figura 32: Graful redus](pictures/graphs-and-graphing-algorithms/scc2.png "Figura 7.18.3. Figura 32: Graful redus")

Din nou vom vedea că putem crea un algoritm foarte puternic și eficient folosind o parcurgere în adâncime. Înainte să ne apucăm de algoritmul SCC principal, trebuie să ne uităm la încă o definiție. Transpusul unui graf $G$ este definit ca graful $G^T$ în care toate muchiile grafului au fost inversate. Adică, dacă în graful original există o muchie orientată de la nodul A la nodul B, atunci $G^T$ va conține o muchie de la nodul B la nodul A. [Figura 7.18.4](#transpose1) și [Figura 7.18.5](#transpose2) arată un graf simplu și transpusul lui.

![Figura 33: Un graf G](pictures/graphs-and-graphing-algorithms/transpose1.png "Figura 7.18.4. Figura 33: Un graf G")

![Figura 34: Transpusul lui G, G^T](pictures/graphs-and-graphing-algorithms/transpose2.png "Figura 7.18.5. Figura 34: Transpusul lui G, G^T")

Uită-te din nou la figuri. Observă că graful din [Figura 7.18.4](#transpose1) are două componente tare conexe. Acum uită-te la [Figura 7.18.5](#transpose2). Observă că are aceleași două componente tare conexe.

Acum putem descrie algoritmul care calculează componentele tare conexe ale unui graf.

1. Apelăm `dfs` pentru graful $G$ ca să calculăm timpii de terminare pentru fiecare nod.
2. Calculăm $G^T$.
3. Apelăm `dfs` pentru graful $G^T$, dar în bucla principală a DFS explorăm fiecare nod în ordinea descrescătoare a timpului de terminare.
4. Fiecare arbore din pădurea calculată la pasul 3 este o componentă tare conexă. Afișăm ID-urile tuturor nodurilor din fiecare arbore al pădurii ca să identificăm componenta.

Să urmărim pașii descriși mai sus pe graful din exemplul din [Figura 7.18.2](#scc1). [Figura 7.18.6](#scc1a) arată timpii de pornire și de terminare calculați de algoritmul DFS pentru graful original. [Figura 7.18.7](#scc1b) arată timpii de pornire și de terminare calculați rulând DFS pe graful transpus.

![Figura 35: Timpii de terminare pentru graful original G](pictures/graphs-and-graphing-algorithms/scc1a.png "Figura 7.18.6. Figura 35: Timpii de terminare pentru graful original G")

![Figura 36: Timpii de terminare pentru G^T](pictures/graphs-and-graphing-algorithms/scc1b.png "Figura 7.18.7. Figura 36: Timpii de terminare pentru G^T")

În final, [Figura 7.18.8](#sccforest) arată pădurea de trei arbori produsă la pasul 3 al algoritmului componentelor tare conexe. Vei observa că nu îți dăm codul Python pentru algoritmul SCC; lăsăm scrierea acestui program ca exercițiu.

![Figura 37: Componente tare conexe](pictures/graphs-and-graphing-algorithms/sccforest.png "Figura 7.18.8. Figura 37: Componente tare conexe")

## 7.19 Probleme de drum minim {#719-shortest-path-problems}

Când navighezi pe web, trimiți un email sau te conectezi la un calculator din laborator din alt loc din campus, în culise se face multă muncă pentru ca informațiile de pe calculatorul tău să ajungă pe alt calculator. Studiul aprofundat al felului în care circulă informația de la un calculator la altul prin internet este subiectul principal al unui curs de rețele de calculatoare. Totuși, vom vorbi despre cum funcționează internetul doar cât să înțelegem încă un algoritm foarte important pe grafuri.

![Figura 1: Privire de ansamblu asupra conectivității din internet](pictures/graphs-and-graphing-algorithms/Internet.png "Figura 7.19.1. Figura 1: Privire de ansamblu asupra conectivității din internet")

[Figura 7.19.1](#internet) îți arată o privire de ansamblu, la nivel înalt, asupra felului în care funcționează comunicarea pe internet. Când folosești browserul ca să ceri o pagină web de la un server, cererea trebuie să treacă prin rețeaua ta locală și să iasă pe internet printr-un router. Cererea călătorește prin internet și ajunge în cele din urmă la un router al rețelei locale în care se află serverul. Pagina web pe care ai cerut-o călătorește apoi înapoi prin aceleași routere ca să ajungă la browserul tău. În interiorul norului etichetat „Internet” din [Figura 7.19.1](#internet) sunt alte routere. Treaba tuturor acestor routere este să lucreze împreună ca să ducă informațiile tale dintr-un loc în altul. Poți vedea singur că sunt multe routere dacă calculatorul tău are comanda `traceroute`. Textul de mai jos arată rezultatul comenzii `traceroute`, care ilustrează că între serverul web de la Luther College și serverul de mail de la University of Minnesota sunt 13 routere.

Fiecare router de pe internet este legat de unul sau mai multe alte routere. Dacă rulezi comanda `traceroute` la ore diferite ale zilei, probabil vei vedea că informațiile tale trec prin routere diferite la momente diferite. Asta se întâmplă pentru că fiecare legătură dintre o pereche de routere are un cost care depinde de volumul de trafic, de ora din zi și de mulți alți factori. Până acum nu te va mai surprinde să afli că putem reprezenta rețeaua de routere ca un graf cu muchii cu costuri.

```text
1  192.203.196.1
2  hilda.luther.edu (216.159.75.1)
3  ICN-Luther-Ether.icn.state.ia.us (207.165.237.137)
4  ICN-ISP-1.icn.state.ia.us (209.56.255.1)
5  p3-0.hsa1.chi1.bbnplanet.net (4.24.202.13)
6  ae-1-54.bbr2.Chicago1.Level3.net (4.68.101.97)
7  so-3-0-0.mpls2.Minneapolis1.Level3.net (64.159.4.214)
8  ge-3-0.hsa2.Minneapolis1.Level3.net (4.68.112.18)
9  p1-0.minnesota.bbnplanet.net (4.24.226.74)
10  TelecomB-BR-01-V4002.ggnet.umn.edu (192.42.152.37)
11  TelecomB-BN-01-Vlan-3000.ggnet.umn.edu (128.101.58.1)
12  TelecomB-CN-01-Vlan-710.ggnet.umn.edu (128.101.80.158)
13  baldrick.cs.umn.edu (128.101.80.129)(N!)  88.631 ms (N!)


Routers from One Host to the Next over the Internet
```

[Figura 7.19.2](#routegraph) arată un mic exemplu de graf cu costuri care reprezintă interconectarea routerelor din internet. Problema pe care vrem să o rezolvăm este să găsim **drumul minim**, cel cu cel mai mic cost total, pe care să trimitem un mesaj oarecare. Problema ar trebui să-ți sune cunoscut, pentru că seamănă cu problema pe care am rezolvat-o cu o parcurgere în lățime, doar că aici ne interesează costul total al drumului, nu numărul de salturi din drum. Trebuie observat că, dacă toate costurile sunt egale, problema este aceeași.

![Figura 2: Legăturile și costurile dintre routerele din internet](pictures/graphs-and-graphing-algorithms/routeGraph.png "Figura 7.19.2. Figura 2: Legăturile și costurile dintre routerele din internet")

## 7.20 Algoritmul lui Dijkstra {#720-dijkstras-algorithm}

Algoritmul pe care îl vom folosi ca să determinăm drumul minim se numește algoritmul lui Dijkstra. Algoritmul lui Dijkstra este un algoritm iterativ care ne dă drumul minim de la un anumit nod de pornire la toate celelalte noduri din graf. Din nou, asta seamănă cu rezultatele unei parcurgeri în lățime.

Ca să ținem evidența costului total de la nodul de pornire la fiecare destinație, vom folosi variabila de instanță `distance` din clasa `Vertex`. Variabila de instanță `distance` va conține costul total curent al drumului cu cel mai mic cost de la start la nodul respectiv. Algoritmul face câte o iterație pentru fiecare nod din graf; totuși, ordinea în care iterează peste noduri este controlată de o coadă de priorități. Valoarea folosită ca să se stabilească ordinea obiectelor din coada de priorități este `distance`. Când un nod este creat, `distance` primește un număr foarte mare. Teoretic, ai seta `distance` la infinit, dar în practică îl setăm pur și simplu la un număr mai mare decât orice distanță reală pe care am avea-o în problema pe care încercăm să o rezolvăm.

Codul pentru algoritmul lui Dijkstra este arătat în [Listing 7.20.1](#720-dijkstras-algorithm). Când algoritmul se termină, distanțele sunt setate corect, la fel și legăturile spre predecesor pentru fiecare nod din graf.

```text title="Listing 7.20.1."
from pythonds3.graphs import PriorityQueue

def dijkstra(graph, start):
   pq = PriorityQueue()
   start.distance = 0
   pq.heapify([(v.distance, v) for v in graph])
   while pq:
      distance, current_v = pq.delete()
      for next_v in current_v.get_neighbors():
            new_distance = current_v.distance + current_v.get_neighbor(next_v)
            if new_distance < next_v.distance:
               next_v.distance = new_distance
               next_v.previous = current_v
               pq.change_priority(next_v, new_distance)
```

Algoritmul lui Dijkstra folosește o coadă de priorități. Poate îți amintești că o coadă de priorități se bazează pe heap-ul pe care l-am implementat în Capitolul 6. Există totuși câteva diferențe între acea implementare simplă și implementarea pe care o folosim pentru algoritmul lui Dijkstra. În primul rând, clasa `PriorityQueue` stochează tupluri de perechi (prioritate, cheie). Acesta este un punct important, pentru că algoritmul lui Dijkstra cere ca cheia din coada de priorități să se potrivească cu cheia nodului din graf. Prioritatea este folosită ca să se decidă poziția cheii în coada de priorități. În această implementare folosim distanța până la nod ca prioritate pentru că, după cum vom vedea când explorăm următorul nod, vrem mereu să explorăm nodul care are cea mai mică distanță. A doua diferență este adăugarea metodei `change_priority`. După cum poți vedea pe linia 17, această metodă este folosită atunci când distanța până la un nod care este deja în coadă scade, iar nodul este astfel mutat spre fața cozii.

Să parcurgem o aplicare a algoritmului lui Dijkstra nod cu nod, folosind ca ghid următoarea succesiune de figuri. Începem cu nodul $u$. Cele trei noduri adiacente lui $u$ sunt $v, w,$ și $x$. Pentru că distanțele inițiale până la $v, w,$ și $x$ sunt toate inițializate cu `sys.maxsize`, noile costuri pentru a ajunge la ele prin nodul de pornire sunt toate costurile lor directe. Așa că actualizăm costurile pentru fiecare dintre aceste trei noduri. Setăm și predecesorul fiecărui nod la $u$ și adăugăm fiecare nod în coada de priorități. Folosim distanța ca cheie pentru coada de priorități. Starea algoritmului este arătată în [Figura 7.20.2](#dijkstraa).

La următoarea iterație a buclei `while` examinăm nodurile adiacente lui $x$. Nodul $x$ urmează pentru că are cel mai mic cost total și, prin urmare, a urcat până la începutul cozii de priorități. La $x$ ne uităm la vecinii lui $u, v, w,$ și $y$. Pentru fiecare nod vecin verificăm dacă distanța până la acel nod prin $x$ este mai mică decât distanța cunoscută până atunci. Evident, așa este pentru $y$, pentru că distanța lui era `sys.maxsize`. Nu este așa pentru $u$ sau $v$, pentru că distanțele lor sunt 0 și, respectiv, 2. Totuși, aflăm acum că distanța până la $w$ este mai mică dacă trecem prin $x$ decât dacă mergem direct de la $u$ la $w$. Pentru că așa stau lucrurile, actualizăm $w$ cu o distanță nouă și schimbăm predecesorul lui $w$ din $u$ în $x$. Vezi [Figura 7.20.3](#dijkstrab) pentru starea tuturor nodurilor.

Pasul următor este să ne uităm la nodurile vecine cu $v$ (vezi [Figura 7.20.4](#dijkstrac)). Acest pas nu aduce nicio schimbare în graf, așa că trecem la nodul $y$. La nodul $y$ (vezi [Figura 7.20.5](#dijkstrad)) descoperim că e mai ieftin să ajungem atât la $w$, cât și la $z$, așa că ajustăm distanțele și legăturile spre predecesor în consecință. În final, verificăm nodurile $w$ și $z$ (vezi [Figura 7.20.6](#dijkstrae) și [Figura 7.20.7](#dijkstraf)). Totuși, nu mai găsim alte schimbări, așa că coada de priorități este goală și algoritmul lui Dijkstra se termină.

![Figura 3: Urmărirea algoritmului lui Dijkstra](pictures/graphs-and-graphing-algorithms/dijkstraa.png "Figura 7.20.2. Figura 3: Urmărirea algoritmului lui Dijkstra")

![Figura 4: Urmărirea algoritmului lui Dijkstra](pictures/graphs-and-graphing-algorithms/dijkstrab.png "Figura 7.20.3. Figura 4: Urmărirea algoritmului lui Dijkstra")

![Figura 5: Urmărirea algoritmului lui Dijkstra](pictures/graphs-and-graphing-algorithms/dijkstrac.png "Figura 7.20.4. Figura 5: Urmărirea algoritmului lui Dijkstra")

![Figura 6: Urmărirea algoritmului lui Dijkstra](pictures/graphs-and-graphing-algorithms/dijkstrad.png "Figura 7.20.5. Figura 6: Urmărirea algoritmului lui Dijkstra")

![Figura 7: Urmărirea algoritmului lui Dijkstra](pictures/graphs-and-graphing-algorithms/dijkstrae.png "Figura 7.20.6. Figura 7: Urmărirea algoritmului lui Dijkstra")

![Figura 8: Urmărirea algoritmului lui Dijkstra](pictures/graphs-and-graphing-algorithms/dijkstraf.png "Figura 7.20.7. Figura 8: Urmărirea algoritmului lui Dijkstra")

Este important de observat că algoritmul lui Dijkstra funcționează doar atunci când toate costurile sunt pozitive. Ar trebui să te convingi singur că, dacă ai introduce un cost negativ pe una dintre muchiile grafului din [Secțiunea 7.19](#719-shortest-path-problems), algoritmul nu s-ar termina niciodată.

Vom observa că, pentru trimiterea mesajelor prin internet, se folosesc alți algoritmi pentru găsirea drumului minim. Una dintre problemele folosirii algoritmului lui Dijkstra pe internet este că trebuie să ai o reprezentare completă a grafului ca algoritmul să poată rula. Asta înseamnă că fiecare router are o hartă completă a tuturor routerelor din internet. În practică nu este așa, iar alte variante ale algoritmului permit fiecărui router să descopere graful pe parcurs. Un astfel de algoritm despre care ai putea vrea să citești se numește algoritmul de rutare *distance vector* (vector de distanțe).

## 7.21 Analiza algoritmului lui Dijkstra {#721-analysis-of-dijkstras-algorithm}

În final, să ne uităm la timpul de execuție al algoritmului lui Dijkstra. Observăm mai întâi că construirea cozii de priorități durează $O(|V|)$, pentru că la început adăugăm fiecare nod din graf în coada de priorități. Odată construită coada, bucla `while` se execută o dată pentru fiecare nod, pentru că toate nodurile sunt adăugate la început și doar scoase după aceea. În această buclă, fiecare apel la `delete` durează $O(\log{|V|})$. Luate împreună, acea parte a buclei și apelurile la `delete` durează $O(|V| \times \log{|V|})$. Bucla `for` se execută o dată pentru fiecare muchie din graf, iar în bucla `for` apelul la `change_priority` durează $O(|E| \times \log{|V|})$. Așa că timpul de execuție combinat este $O((|V|+|E|) \times \log{|V|}).$

## 7.22 Algoritmul lui Prim pentru arborele parțial {#722-prims-spanning-tree-algorithm}

Pentru ultimul nostru algoritm pe grafuri, să ne gândim la o problemă pe care o au designerii de jocuri online și furnizorii de radio pe internet. Problema este că vor să transmită eficient o informație oricui și tuturor celor care ar putea asculta. Asta este important în jocuri, pentru ca toți jucătorii să știe cea mai recentă poziție a fiecărui alt jucător. Este important pentru radioul pe internet, pentru ca toți ascultătorii conectați să primească toate datele de care au nevoie ca să reconstituie melodia pe care o ascultă. [Figura 7.22.1](#bcast1) ilustrează problema de broadcast.

![Figura 9: Problema de broadcast](pictures/graphs-and-graphing-algorithms/bcast1.png "Figura 7.22.1. Figura 9: Problema de broadcast")

Există câteva soluții prin forță brută pentru această problemă, așa că hai să ne uităm mai întâi la ele, ca să înțelegem mai bine problema de broadcast. Asta te va ajuta și să apreciezi soluția pe care o vom propune la final. Ca să începem, gazda de broadcast are niște informații pe care trebuie să le primească toți ascultătorii. Cea mai simplă soluție este ca gazda de broadcast să țină o listă cu toți ascultătorii și să trimită mesaje separate fiecăruia. În [Figura 7.22.1](#bcast1) arătăm o rețea mică, cu o gazdă de broadcast și câțiva ascultători. Cu această primă abordare, s-ar trimite patru copii ale fiecărui mesaj. Presupunând că se folosește drumul cu cel mai mic cost, să vedem de câte ori ar prelucra fiecare router același mesaj.

Toate mesajele de la gazda de broadcast trec prin routerul A, așa că A vede toate cele patru copii ale fiecărui mesaj. Routerul C vede doar o copie a fiecărui mesaj, pentru ascultătorul lui. Totuși, routerele B și D ar vedea trei copii ale fiecărui mesaj, pentru că routerele B și D sunt pe drumul cel mai ieftin pentru ascultătorii 1, 2 și 4. Când te gândești că gazda de broadcast trebuie să trimită sute de mesaje pe secundă pentru o transmisie radio, asta înseamnă mult trafic în plus.

O soluție prin forță brută este ca gazda de broadcast să trimită o singură copie a mesajului și să lase routerele să se descurce. În acest caz, cea mai simplă soluție este o strategie numită **inundare necontrolată** (uncontrolled flooding). Strategia de inundare funcționează astfel. Fiecare mesaj pornește cu o durată de viață (`TTL`) setată la un număr mai mare sau egal cu numărul de muchii dintre gazda de broadcast și cel mai îndepărtat ascultător al ei. Fiecare router primește o copie a mesajului și o trimite mai departe *tuturor* routerelor vecine. Când mesajul este trimis mai departe, `TTL` scade. Pentru că fiecare router continuă să trimită copii ale mesajului tuturor vecinilor lui până când valoarea `TTL` ajunge la 0, te poți convinge ușor că inundarea necontrolată generează mult mai multe mesaje inutile decât prima noastră strategie.

Soluția acestei probleme stă în construirea unui **arbore parțial** de cost minim. Definim formal arborele parțial de cost minim $T$ pentru un graf $G = (V,E)$ astfel. $T$ este o submulțime aciclică a lui $E$ care leagă toate nodurile din $V$. Suma costurilor muchiilor din T este minimă.

[Figura 7.22.2](#mst1) arată o versiune simplificată a grafului de broadcast și evidențiază muchiile care formează un arbore parțial de cost minim pentru graf. Acum, ca să rezolvăm problema de broadcast, gazda de broadcast trimite pur și simplu o singură copie a mesajului în rețea. Fiecare router trimite mesajul mai departe oricărui vecin care face parte din arborele parțial, în afară de vecinul care tocmai i-a trimis mesajul. În acest exemplu, A trimite mesajul la B. B trimite mesajul la D și la C. D trimite mesajul la E, care îl trimite la F, care îl trimite la G. Niciun router nu vede mai mult de o copie a vreunui mesaj, iar toți ascultătorii interesați văd o copie a mesajului.

![Figura 10: Arborele parțial de cost minim pentru graful de broadcast](pictures/graphs-and-graphing-algorithms/mst1.png "Figura 7.22.2. Figura 10: Arborele parțial de cost minim pentru graful de broadcast")

Algoritmul pe care îl vom folosi ca să rezolvăm această problemă se numește algoritmul lui Prim. Algoritmul lui Prim face parte dintr-o familie de algoritmi numiți *algoritmi greedy*, pentru că la fiecare pas alege cel mai ieftin pas următor. În acest caz, cel mai ieftin pas următor este să urmăm muchia cu cel mai mic cost.

Ca să dezvoltăm algoritmul lui Prim, să examinăm mai întâi ideea de bază din construirea unui arbore parțial, după cum urmează:

```text
While T is not yet a spanning tree
  Find an edge that is safe to add to the tree
  Add the new edge to T
```

Șmecheria stă în pasul care ne spune să „găsim o muchie sigură” (*find an edge that is safe*). Definim o muchie sigură ca orice muchie care leagă un nod aflat în arborele parțial de un nod care nu este în arborele parțial. Asta face ca arborele să rămână mereu un arbore și, prin urmare, să nu aibă cicluri.

Codul Python care implementează algoritmul lui Prim este arătat în [Listing 7.22.3](#722-prims-spanning-tree-algorithm). Algoritmul lui Prim seamănă cu algoritmul lui Dijkstra prin faptul că amândoi folosesc o coadă de priorități ca să aleagă următorul nod de adăugat în graful care crește.

```text title="Listing 7.22.3."
import sys
from pythonds3.graphs import PriorityQueue


def prim(graph, start):
    pq = PriorityQueue()
    for vertex in graph:
        vertex.distance = sys.maxsize
        vertex.previous = None
    start.distance = 0
    pq.heapify([(vertex.distance, vertex) for vertex in graph])
    while not pq.is_empty():
        distance, current_v = pq.delete()
        for next_v in current_v.get_neighbors():
            new_distance = current_v.get_neighbor(next_v)
            if next_v in pq and new_distance < next_v.distance:
                next_v.previous = current_v
                next_v.distance = new_distance
                pq.change_priority(next_v, new_distance)
```

Următoarea succesiune de figuri (de la [Figura 7.22.2](#mst1) până la [Figura 7.22.2](#mst1)) arată algoritmul în funcțiune pe arborele nostru de exemplu. Începem cu A ca nod de pornire. Distanțele până la toate celelalte noduri sunt inițializate cu infinit. Uitându-ne la vecinii lui A, putem actualiza distanțele până la două dintre celelalte noduri, B și C, pentru că distanțele până la B și C prin A sunt mai mici decât infinitul. Asta le mută pe B și C în fața cozii de priorități. Actualizăm legăturile spre predecesor pentru B și C, setându-le să arate spre A. Este important de observat că încă nu am adăugat formal B sau C în arborele parțial. Un nod nu este considerat parte din arborele parțial până nu este scos din coada de priorități.

![Figura 11: Urmărirea algoritmului lui Prim](pictures/graphs-and-graphing-algorithms/prima.png "Figura 7.22.4. Figura 11: Urmărirea algoritmului lui Prim")

![Figura 12: Urmărirea algoritmului lui Prim](pictures/graphs-and-graphing-algorithms/primb.png "Figura 7.22.5. Figura 12: Urmărirea algoritmului lui Prim")

![Figura 13: Urmărirea algoritmului lui Prim](pictures/graphs-and-graphing-algorithms/primc.png "Figura 7.22.6. Figura 13: Urmărirea algoritmului lui Prim")

![Figura 14: Urmărirea algoritmului lui Prim](pictures/graphs-and-graphing-algorithms/primd.png "Figura 7.22.7. Figura 14: Urmărirea algoritmului lui Prim")

![Figura 15: Urmărirea algoritmului lui Prim](pictures/graphs-and-graphing-algorithms/prime.png "Figura 7.22.8. Figura 15: Urmărirea algoritmului lui Prim")

![Figura 16: Urmărirea algoritmului lui Prim](pictures/graphs-and-graphing-algorithms/primf.png "Figura 7.22.9. Figura 16: Urmărirea algoritmului lui Prim")

![Figura 17: Urmărirea algoritmului lui Prim](pictures/graphs-and-graphing-algorithms/primg.png "Figura 7.22.10. Figura 17: Urmărirea algoritmului lui Prim")

Pentru că B are cea mai mică distanță, ne uităm în continuare la B. Examinând vecinii lui B, vedem că D și E pot fi actualizate. Atât D, cât și E primesc valori noi pentru distanță, iar legăturile lor spre predecesor sunt actualizate. Trecând la următorul nod din coada de priorități, îl găsim pe C. Singurul nod adiacent lui C care este încă în coada de priorități este F; astfel, putem actualiza distanța până la F și putem ajusta poziția lui F în coada de priorități.

Acum examinăm nodurile adiacente nodului D. Descoperim că putem actualiza E și putem reduce distanța până la E de la 6 la 4. Când facem asta, schimbăm legătura spre predecesor a lui E ca să arate înapoi spre D, pregătindu-l astfel să fie altoit în arborele parțial, dar într-un alt loc. Restul algoritmului merge așa cum te-ai aștepta, adăugând fiecare nod nou în arbore.

## 7.23 Rezumat {#723-summary}

În acest capitol ne-am uitat la tipul abstract de date graf și la câteva implementări ale unui graf. Un graf ne permite să rezolvăm multe probleme, cu condiția să putem transforma problema originală în ceva ce poate fi reprezentat printr-un graf. Mai exact, am văzut că grafurile sunt utile pentru rezolvarea problemelor din următoarele domenii generale:

- Parcurgerea în lățime pentru găsirea drumului minim fără costuri.
- Algoritmul lui Dijkstra pentru drumul minim cu costuri.
- Parcurgerea în adâncime pentru explorarea grafului.
- Componentele tare conexe pentru simplificarea unui graf.
- Sortarea topologică pentru ordonarea sarcinilor.
- Arborii parțiali de cost minim pentru transmiterea mesajelor prin broadcast.

## 7.24 Termeni cheie {#724-key-terms}

**Tabelul 7.24.1.**

|  |  |
| --- | --- |
| graf aciclic | muchie |
| listă de adiacență | costul muchiei |
| matrice de adiacență | graf |
| adiacent | proprietatea parantezelor |
| pădure de parcurgere în lățime | drum |
| parcurgere în lățime (BFS) | drum minim |
| ciclu | arbore parțial |
| pădure de parcurgere în adâncime | componente tare conexe (SCC) |
| parcurgere în adâncime (DFS) | sortare topologică |
| digraf | inundare necontrolată |
| graf orientat aciclic (DAG) | nod |
| graf orientat | cost |
