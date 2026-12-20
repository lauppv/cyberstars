# 6 Arbori și algoritmi pe arbori {#6-trees-and-tree-algorithms}

## 6.1 Obiective {#61-objectives}

- Să înțelegi ce este structura de date arbore și cum se folosește.
- Să vezi cum se pot folosi arborii pentru a implementa o structură de date map.
- Să implementezi arbori folosind o listă.
- Să implementezi arbori folosind clase și referințe.
- Să implementezi arbori ca structură de date recursivă.
- Să implementezi o coadă de priorități folosind un heap.

## 6.2 Exemple de arbori {#62-examples-of-trees}

Acum că am studiat structuri de date liniare precum stivele și cozile și avem ceva experiență cu recursivitatea, ne vom uita la o structură de date des întâlnită, numită **arbore**. Arborii sunt folosiți în multe domenii ale informaticii, printre care sistemele de operare, grafica, sistemele de baze de date și rețelele de calculatoare. Structurile de date arbore au multe în comun cu verii lor din botanică. Un arbore ca structură de date are o rădăcină, ramuri și frunze. Diferența dintre un arbore din natură și un arbore din informatică este că structura de date arbore are rădăcina sus și frunzele jos.

Înainte să începem studiul structurilor de date arbore, să ne uităm la câteva exemple obișnuite. Primul nostru exemplu de arbore este un arbore de clasificare din biologie. [Figura 6.2.1](#biology) arată un exemplu de clasificare biologică a unor animale. Din acest exemplu simplu putem afla mai multe proprietăți ale arborilor. Prima proprietate pe care o arată acest exemplu este că arborii sunt ierarhici. Prin ierarhici înțelegem că arborii sunt structurați pe straturi, cu lucrurile mai generale aproape de vârf și cele mai specifice aproape de bază. Vârful ierarhiei este regnul, următorul strat al arborelui („copiii” stratului de deasupra) este încrengătura, apoi clasa și așa mai departe. Totuși, oricât de adânc am coborî în arborele de clasificare, toate organismele sunt tot animale.

![Figura 1: Taxonomia unor animale obișnuite, arătată ca arbore](pictures/trees-and-tree-algorithms/biology.png "Figura 6.2.1. Figura 1: Taxonomia unor animale obișnuite, arătată ca arbore")

Observă că poți porni din vârful arborelui și urma un drum făcut din cercuri și săgeți până jos de tot. La fiecare nivel al arborelui ne putem pune o întrebare și apoi urma drumul care se potrivește cu răspunsul nostru. De exemplu, ne putem întreba: „Acest animal este un cordat sau un artropod?” Dacă răspunsul este „cordat”, urmăm acel drum și întrebăm: „Acest cordat este un mamifer?” Dacă nu, ne-am blocat (dar doar în acest exemplu simplificat). Când suntem la nivelul mamiferelor, întrebăm: „Acest mamifer este o primată sau un carnivor?” Putem continua să urmăm drumuri până ajungem chiar la baza arborelui, unde avem numele comun.

O a doua proprietate a arborilor este că toți copiii unui nod sunt independenți de copiii altui nod. De exemplu, genul *Thermobia* are un copil *domestica*. Și genul *Musca* are un copil numit *domestica*, dar este un nod diferit și este independent de copilul *domestica* al lui *Thermobia*. Asta înseamnă că putem schimba nodul care este copilul lui *Musca* fără să afectăm copilul lui *Thermobia*.

O a treia proprietate este că fiecare frunză este unică. Putem specifica un drum de la rădăcina arborelui la o frunză care identifică în mod unic fiecare specie din regnul animal, de exemplu Animalia $\rightarrow$ Chordata $\rightarrow$ Mammalia $\rightarrow$ Carnivora $\rightarrow$ Felidae $\rightarrow$ *Felis* $\rightarrow$ *catus*.

Un alt exemplu de structură arbore pe care probabil o folosești în fiecare zi este un sistem de fișiere. Într-un sistem de fișiere, directoarele, sau folderele, sunt structurate ca un arbore. [Figura 6.2.2](#directory) ilustrează o mică parte din ierarhia unui sistem de fișiere Unix.

![Figura 2: O mică parte din ierarhia sistemului de fișiere Unix](pictures/trees-and-tree-algorithms/directory.png "Figura 6.2.2. Figura 2: O mică parte din ierarhia sistemului de fișiere Unix")

La fel ca arborele de clasificare biologică, arborele sistemului de fișiere îți permite să urmezi un drum de la rădăcină la orice director. Acel drum va identifica în mod unic acel subdirector (și toate fișierele din el). O altă proprietate importantă a arborilor, care vine din natura lor ierarhică, este că poți muta secțiuni întregi ale unui arbore (numite subarbori) într-o altă poziție din arbore fără să afectezi nivelurile de mai jos ale ierarhiei. De exemplu, am putea lua întregul subarbore care începe cu /etc/, să desprindem etc/ de rădăcină și să-l atașăm din nou sub usr/. Asta ar schimba calea unică spre httpd din /etc/httpd în /usr/etc/httpd, dar nu ar afecta conținutul sau vreun copil al directorului httpd.

Un ultim exemplu de arbore este o pagină web. Codul dinaintea [Figurii 6.2.3](#htmltree) este un exemplu de pagină web simplă scrisă în HTML; [Figura 6.2.3](#htmltree) arată arborele care corespunde fiecăruia dintre tag-urile HTML folosite pentru a crea pagina.

```text
<html lang="en">
<head>
    <meta charset=utf-8" />
    <title>simple</title>
</head>
<body>
<h1>A simple web page</h1>
<ul>
    <li>List item one</li>
    <li>List item two</li>
</ul>
<h2><a href="https://www.luther.edu">Luther College</a><h2>
</body>
</html>
```

![Figura 3: Un arbore care corespunde elementelor de marcare ale unei pagini web](pictures/trees-and-tree-algorithms/htmltree.png "Figura 6.2.3. Figura 3: Un arbore care corespunde elementelor de marcare ale unei pagini web")

Codul sursă HTML și arborele care îl însoțește ilustrează o altă ierarhie. Observă că fiecare nivel al arborelui corespunde unui nivel de imbricare în interiorul tag-urilor HTML. Primul tag din sursă este `<html>`, iar ultimul este `</html>`. Toate celelalte tag-uri din pagină sunt în interiorul perechii. Dacă verifici, vei vedea că această proprietate de imbricare este adevărată la toate nivelurile arborelui.

## 6.3 Vocabular și definiții {#63-vocabulary-and-definitions}

Acum că ne-am uitat la exemple de arbori, vom defini formal un arbore și componentele lui.

- **Nod**

  Un **nod** este o parte fundamentală a unui arbore. Poate avea un nume, pe care îl numim *cheie*. Un nod poate avea și informații suplimentare. Aceste informații suplimentare le numim *valoare* sau *payload*. Deși informațiile din payload nu sunt centrale pentru mulți algoritmi pe arbori, ele sunt adesea esențiale în aplicațiile care folosesc arbori.
- **Muchie**

  O **muchie** este o altă parte fundamentală a unui arbore. O muchie leagă două noduri ca să arate că există o relație între ele. Fiecare nod (în afară de rădăcină) este legat printr-o singură muchie de intrare de la un alt nod. Fiecare nod poate avea mai multe muchii de ieșire.
- **Rădăcină**

  **Rădăcina** arborelui este singurul nod din arbore care nu are muchii de intrare. În [Secțiunea 6.2](#62-examples-of-trees), / este rădăcina arborelui.
- **Drum**

  Un **drum** este o listă ordonată de noduri legate prin muchii; de exemplu, Mammalia $\rightarrow$ Carnivora $\rightarrow$ Felidae $\rightarrow$ *Felis* $\rightarrow$ *catus* este un drum.
- **Copii**

  Despre mulțimea nodurilor care au muchii de intrare de la același nod se spune că sunt **copiii** acelui nod. În [Secțiunea 6.2](#62-examples-of-trees), nodurile log/, spool/ și yp/ sunt copiii nodului var/.
- **Părinte**

  Un nod este **părintele** tuturor nodurilor de care este legat prin muchii de ieșire. În [Secțiunea 6.2](#62-examples-of-trees), nodul var/ este părintele nodurilor log/, spool/ și yp/.
- **Frate**

  Despre nodurile din arbore care sunt copiii aceluiași părinte se spune că sunt **frați**. Nodurile etc/ și usr/ sunt frați în arborele sistemului de fișiere arătat în [Secțiunea 6.2](#62-examples-of-trees).
- **Subarbore**

  Un **subarbore** este o mulțime de noduri și muchii formată dintr-un părinte și toți descendenții acelui părinte.
- **Frunză**

  O **frunză** este un nod care nu are copii. De exemplu, Human și Chimpanzee sunt frunze în [Secțiunea 6.2](#62-examples-of-trees).
- **Nivel**

  **Nivelul** unui nod $n$ este numărul de muchii de pe drumul de la rădăcină la $n$. De exemplu, nivelul nodului Felis din [Secțiunea 6.2](#62-examples-of-trees) este cinci. Prin definiție, nivelul rădăcinii este zero.
- **Înălțime**

  **Înălțimea** unui arbore este egală cu nivelul maxim al oricărui nod din arbore. Înălțimea arborelui din [Secțiunea 6.2](#62-examples-of-trees) este doi.

Acum că am definit vocabularul de bază, putem trece la o definiție formală a arborelui. De fapt, vom da două definiții ale arborelui. O definiție folosește noduri și muchii. A doua definiție, care se va dovedi foarte utilă, este o definiție recursivă.

*Definiția unu:* Un arbore este format dintr-o mulțime de noduri și o mulțime de muchii care leagă perechi de noduri. Un arbore are următoarele proprietăți:

- Un nod al arborelui este desemnat ca rădăcină.
- Fiecare nod $n$, în afară de rădăcină, este legat printr-o muchie de la exact un alt nod $p$, unde $p$ este părintele lui $n$.
- Un drum unic duce de la rădăcină la fiecare nod.
- Dacă fiecare nod din arbore are cel mult doi copii, spunem că arborele este un **arbore binar**.

[Figura 6.3.1](#treedef1) ilustrează un arbore care se potrivește cu definiția unu. Vârfurile de săgeată de pe muchii arată direcția legăturii.

![Figura 3: Un arbore format dintr-o mulțime de noduri și muchii](pictures/trees-and-tree-algorithms/treedef1.png "Figura 6.3.1. Figura 3: Un arbore format dintr-o mulțime de noduri și muchii")

*Definiția doi:* Un arbore este fie gol, fie format dintr-o rădăcină și zero sau mai mulți subarbori, fiecare dintre ei fiind tot un arbore. Rădăcina fiecărui subarbore este legată de rădăcina arborelui părinte printr-o muchie. [Figura 6.3.2](#treedefrecursive) ilustrează această definiție recursivă a arborelui. Folosind definiția recursivă, știm că arborele din [Figura 6.3.2](#treedefrecursive) are cel puțin patru noduri, pentru că fiecare dintre triunghiurile care reprezintă un subarbore trebuie să aibă o rădăcină. Poate avea mult mai multe noduri de atât, dar nu știm până nu ne uităm mai adânc în arbore.

![Figura 4: O definiție recursivă a arborelui](pictures/trees-and-tree-algorithms/TreeDefRecursive.png "Figura 6.3.2. Figura 4: O definiție recursivă a arborelui")

## 6.4 Implementare {#64-implementation}

Ținând minte definițiile din secțiunea anterioară, putem folosi următoarele funcții ca să creăm și să manipulăm un arbore binar:

- `BinaryTree()` creează o instanță nouă de arbore binar.
- `get_root_val()` returnează obiectul stocat în nodul curent.
- `set_root_val(val)` stochează în nodul curent obiectul din parametrul `val`.
- `get_left_child()` returnează arborele binar care corespunde copilului stâng al nodului curent.
- `get_right_child()` returnează arborele binar care corespunde copilului drept al nodului curent.
- `insert_left(val)` creează un arbore binar nou și îl instalează ca copil stâng al nodului curent.
- `insert_right(val)` creează un arbore binar nou și îl instalează ca copil drept al nodului curent.

Decizia cheie în implementarea unui arbore este alegerea unei tehnici bune de stocare internă. Python ne oferă două posibilități foarte interesante și le vom examina pe amândouă înainte să alegem una. Le numim *listă de liste* și *noduri și referințe*.

## 6.5 Reprezentarea ca listă de liste {#65-list-of-lists-representation}

Într-un arbore reprezentat printr-o listă de liste, vom porni de la structura de date listă din Python și vom scrie funcțiile definite mai sus. Deși scrierea interfeței ca o mulțime de operații pe o listă este puțin diferită de celelalte tipuri abstracte de date pe care le-am implementat, merită să facem asta, pentru că ne dă o structură de date recursivă simplă, la care ne putem uita și pe care o putem examina direct. Într-un arbore de tip listă de liste, vom stoca valoarea rădăcinii ca prim element al listei. Al doilea element al listei va fi el însuși o listă care reprezintă subarborele stâng. Al treilea element al listei va fi o altă listă care reprezintă subarborele drept. Ca să ilustrăm această tehnică de stocare, să ne uităm la un exemplu. [Figura 6.5.1](#smalltree) arată un arbore simplu și implementarea corespunzătoare cu liste.

![Figura 1: Un arbore mic](pictures/trees-and-tree-algorithms/smalltree.png "Figura 6.5.1. Figura 1: Un arbore mic")

```text
my_tree = [
    "a",  # root
        ["b",  # left subtree
            ["d", [], []],
            ["e", [], []]
        ],
        ["c",  # right subtree
            ["f", [], []],
            []
        ],
    ]
```

Observă că putem accesa subarborii listei folosind indexarea obișnuită a listelor. Rădăcina arborelui este `my_tree[0]`, subarborele stâng al rădăcinii este `my_tree[1]`, iar subarborele drept este `my_tree[2]`. [Listing 6.5.2](#65-list-of-lists-representation) ilustrează crearea unui arbore simplu folosind o listă. Odată construit arborele, putem accesa rădăcina și subarborii stâng și drept. O proprietate foarte frumoasă a abordării cu listă de liste este că structura unei liste care reprezintă un subarbore respectă structura definită pentru un arbore; structura însăși este recursivă! Un subarbore care are o valoare în rădăcină și două liste goale este o frunză. O altă trăsătură frumoasă a abordării cu listă de liste este că se generalizează la un arbore care are mulți subarbori. În cazul în care arborele este mai mult decât un arbore binar, un alt subarbore este pur și simplu o altă listă.

```python title="Listing 6.5.2."
my_tree = ["a", ["b", ["d", [], []], ["e", [], []]], ["c", ["f", [], []], []]]
print(my_tree)
print("left subtree = ", my_tree[1])
print("root = ", my_tree[0])
print("right subtree = ", my_tree[2])
```

Să formalizăm această definiție a structurii de date arbore, scriind câteva funcții care ne permit să folosim ușor listele ca arbori. Reține că nu vom defini o clasă pentru arborele binar. Funcțiile pe care le vom scrie ne vor ajuta doar să manipulăm o listă obișnuită ca și cum am lucra cu un arbore.

```text
def make_binary_tree(root):
    return [root, [], []]
```

Funcția `make_binary_tree` construiește pur și simplu o listă cu un nod rădăcină și două subliste goale pentru copii. Ca să adăugăm un subarbore stâng la rădăcina unui arbore, trebuie să inserăm o listă nouă în a doua poziție a listei rădăcinii. Trebuie totuși să fim atenți. Dacă lista are deja ceva în a doua poziție, trebuie să ținem minte acel lucru și să-l împingem mai jos în arbore, drept copil stâng al listei pe care o adăugăm. [Listing 6.5.3](#65-list-of-lists-representation) arată codul Python pentru inserarea unui copil stâng.

```text title="Listing 6.5.3."
def insert_left(root, new_child):
    old_child = root.pop(1)
    if len(old_child) > 1:
        root.insert(1, [new_child, old_child, []])
    else:
        root.insert(1, [new_child, [], []])
    return root
```

Observă că, pentru a insera un copil stâng, obținem mai întâi lista (posibil goală) care corespunde copilului stâng curent. Apoi adăugăm noul copil stâng, instalând vechiul copil stâng drept copil stâng al celui nou. Asta ne permite să intercalăm un nod nou în arbore în orice poziție. Codul pentru `insert_right` este asemănător cu `insert_left` și este arătat în [Listing 6.5.4](#65-list-of-lists-representation).

```text title="Listing 6.5.4."
def insert_right(root, new_child):
    old_child = root.pop(2)
    if len(old_child) > 1:
        root.insert(2, [new_child, [], old_child])
    else:
        root.insert(2, [new_child, [], []])
    return root
```

Ca să completăm această mulțime de funcții pentru construirea arborilor, să scriem câteva funcții de acces pentru obținerea și setarea valorii din rădăcină, precum și pentru obținerea subarborilor stâng sau drept. Aceste funcții se pot vedea în [Listing 6.5.5](#65-list-of-lists-representation).

```text title="Listing 6.5.5."
def get_root_val(root):
    return root[0]


def set_root_val(root, new_value):
    root[0] = new_value


def get_left_child(root):
    return root[1]


def get_right_child(root):
    return root[2]
```

[Listing 6.5.6](#65-list-of-lists-representation) folosește funcțiile pentru arbori pe care tocmai le-am scris. Ar trebui să-l încerci singur. Unul dintre exercițiile de la sfârșitul acestui capitol îți cere să desenezi structura arborelui care rezultă din această serie de apeluri.

```python title="Listing 6.5.6."
def make_binary_tree(root):
    return [root, [], []]


def insert_left(root, new_child):
    old_child = root.pop(1)
    if len(old_child) > 1:
        root.insert(1, [new_child, old_child, []])
    else:
        root.insert(1, [new_child, [], []])
    return root


def insert_right(root, new_child):
    old_child = root.pop(2)
    if len(old_child) > 1:
        root.insert(2, [new_child, [], old_child])
    else:
        root.insert(2, [new_child, [], []])
    return root


def get_root_val(root):
    return root[0]


def set_root_val(root, new_value):
    root[0] = new_value


def get_left_child(root):
    return root[1]


def get_right_child(root):
    return root[2]


a_tree = make_binary_tree(3)
insert_left(a_tree, 4)
insert_left(a_tree, 5)
insert_right(a_tree, 6)
insert_right(a_tree, 7)
left_child = get_left_child(a_tree)
print(left_child)

set_root_val(left_child, 9)
print(a_tree)
insert_left(left_child, 11)
print(a_tree)
print(get_right_child(get_right_child(a_tree)))
```

### Verifică-te {#self-check}

**1.** Q-3: Fiind date următoarele instrucțiuni:

```python
x = make_binary_tree("a")
insert_left(x, "b")
insert_right(x, "c")
insert_right(get_right_child(x), "d")
insert_left(get_right_child(get_right_child(x)), "e")
```

Care dintre răspunsuri este reprezentarea corectă a arborelui?

- A. \["a", \["b", \[\], \[\]\], \["c", \[\], \["d", \[\], \[\]\]\]\]
- B. \["a", \["c", \[\], \["d", \["e", \[\], \[\]\], \[\]\]\], \["b", \[\], \[\]\]\]
- C. \["a", \["b", \[\], \[\]\], \["c", \[\], \["d", \["e", \[\], \[\]\], \[\]\]\]\]
- D. \["a", \["b", \[\], \["d", \["e", \[\], \[\]\], \[\]\]\], \["c", \[\], \[\]\]\]

> [!NOTE] Răspuns
> Răspunsul corect: C.
>
> - A. Nu chiar, acestui arbore îi lipsește nodul "e".
> - B. E aproape, dar dacă te uiți atent vei vedea că copiii stâng și drept ai rădăcinii sunt inversați.
> - C. Foarte bine
> - D. E aproape, dar numele copiilor stâng și drept au fost inversate împreună cu structurile de sub ele.

**2.** Scrie o funcție `build_tree` care returnează, folosind funcțiile pentru lista de liste, un arbore care arată așa:

![Figura](pictures/trees-and-tree-algorithms/tree_ex.png)

```python
from test import testEqual

def build_tree():
    pass

ttree = build_tree()
testEqual(get_root_val(get_right_child(ttree)), "c")
testEqual(get_root_val(get_right_child(get_left_child(ttree))), "d")
testEqual(get_root_val(get_right_child(get_right_child(ttree))), "f")
```

## 6.6 Noduri și referințe {#66-nodes-and-references}

A doua noastră metodă de a reprezenta un arbore folosește noduri și referințe. În acest caz vom defini o clasă care are atribute pentru valoarea din rădăcină, precum și pentru subarborii stâng și drept. Folosind noduri și referințe, ne putem gândi la arbore ca fiind structurat ca cel arătat în [Figura 6.6.1](#treerecs). Pentru că această reprezentare urmează mai îndeaproape paradigma programării orientate pe obiecte, o vom folosi în continuare în restul capitolului.

![Figura 2: Un arbore simplu folosind abordarea cu noduri și referințe](pictures/trees-and-tree-algorithms/treerecs.png "Figura 6.6.1. Figura 2: Un arbore simplu folosind abordarea cu noduri și referințe")

Vom începe cu o definiție simplă de clasă pentru abordarea cu noduri și referințe, așa cum se vede în [Listing 6.6.2](#66-nodes-and-references). Lucrul important de ținut minte despre această reprezentare este că atributele `left_child` și `right_child` vor deveni referințe la alte instanțe ale clasei `BinaryTree`. De exemplu, când inserăm un copil stâng nou în arbore, creăm o altă instanță de `BinaryTree` și modificăm `self.left_child` din rădăcină ca să facă referire la noul arbore.

```text title="Listing 6.6.2."
class BinaryTree:
    def __init__(self, root_obj):
        self.key = root_obj
        self.left_child = None
        self.right_child = None
```

Observă că în [Listing 6.6.2](#66-nodes-and-references) funcția constructor se așteaptă să primească un obiect oarecare pe care să-l stocheze în rădăcină. Așa cum poți stoca orice obiect vrei într-o listă, obiectul din rădăcina unui arbore poate fi o referință la orice obiect. În primele noastre exemple vom stoca numele nodului ca valoare a rădăcinii. Folosind noduri și referințe ca să reprezentăm arborele din [Figura 6.6.1](#treerecs), am crea șase instanțe ale clasei `BinaryTree`.

În continuare, să ne uităm la funcțiile de care avem nevoie ca să construim arborele dincolo de nodul rădăcină. Ca să adăugăm un copil stâng la arbore, vom crea un obiect arbore binar nou și vom seta atributul `left_child` al rădăcinii ca să facă referire la acest obiect nou. Codul pentru `insert_left` este arătat în [Listing 6.6.3](#66-nodes-and-references).

```python title="Listing 6.6.3."
def insert_left(self, new_node):
    if self.left_child is None:
        self.left_child = BinaryTree(new_node)
    else:
        new_child = BinaryTree(new_node)
        new_child.left_child = self.left_child
        self.left_child = new_child
```

Trebuie să luăm în calcul două cazuri pentru inserare. Primul caz este cel al unui nod care nu are încă un copil stâng. Când nu există copil stâng, adăugăm pur și simplu un nod în arbore. Al doilea caz este cel al unui nod care are deja un copil stâng. În al doilea caz, inserăm un nod și împingem copilul existent cu un nivel mai jos în arbore. Al doilea caz este tratat de instrucțiunea `else` de pe linia 4 din [Listing 6.6.3](#66-nodes-and-references).

Codul pentru `insert_right` trebuie să ia în calcul o mulțime simetrică de cazuri. Fie nu va exista un copil drept, fie trebuie să inserăm nodul între rădăcină și un copil drept existent. Codul de inserare este arătat în [Listing 6.6.4](#66-nodes-and-references).

```python title="Listing 6.6.4."
def insert_right(self, new_node):
    if self.right_child == None:
        self.right_child = BinaryTree(new_node)
    else:
        new_child = BinaryTree(new_node)
        new_child.right_child = self.right_child
        self.right_child = new_child
```

Ca să completăm definiția unei structuri de date simple de tip arbore binar, vom scrie metode de acces pentru copiii stâng și drept și pentru valorile din rădăcină (vezi [Listing 6.6.5](#66-nodes-and-references)) .

```python title="Listing 6.6.5."
def get_root_val(self):
    return self.key

def set_root_val(self, new_obj):
    self.key = new_obj

def get_left_child(self):
    return self.left_child

def get_right_child(self):
    return self.right_child
```

Acum că avem toate piesele ca să creăm și să manipulăm un arbore binar, să le folosim ca să verificăm puțin mai mult structura. Să facem un arbore simplu cu nodul a ca rădăcină și să adăugăm nodurile „b” și „c” ca și copii. [Listing 6.6.6](#66-nodes-and-references) creează arborele și se uită la unele dintre valorile stocate în `key`, `left_child` și `right_child`. Observă că atât copilul stâng, cât și copilul drept al rădăcinii sunt ele însele instanțe distincte ale clasei `BinaryTree`. Cum spuneam în definiția noastră recursivă inițială a arborelui, asta ne permite să tratăm orice copil al unui arbore binar ca pe un arbore binar.

```python title="Listing 6.6.6."
class BinaryTree:
    def __init__(self, root_obj):
        self.key = root_obj
        self.left_child = None
        self.right_child = None

    def insert_left(self, new_node):
        if self.left_child is None:
            self.left_child = BinaryTree(new_node)
        else:
            new_child = BinaryTree(new_node)
            new_child.left_child = self.left_child
            self.left_child = new_child

    def insert_right(self, new_node):
        if self.right_child == None:
            self.right_child = BinaryTree(new_node)
        else:
            new_child = BinaryTree(new_node)
            new_child.right_child = self.right_child
            self.right_child = new_child

    def get_root_val(self):
        return self.key

    def set_root_val(self, new_obj):
        self.key = new_obj

    def get_left_child(self):
        return self.left_child

    def get_right_child(self):
        return self.right_child


a_tree = BinaryTree("a")
print(a_tree.get_root_val())
print(a_tree.get_left_child())
a_tree.insert_left("b")
print(a_tree.get_left_child())
print(a_tree.get_left_child().get_root_val())
a_tree.insert_right("c")
print(a_tree.get_right_child())
print(a_tree.get_right_child().get_root_val())
a_tree.get_right_child().set_root_val("hello")
print(a_tree.get_right_child().get_root_val())
```

### Verifică-te {#self-check-1}

**1.** Scrie o funcție `build_tree` care returnează, folosind implementarea cu noduri și referințe, un arbore care arată așa:

![Figura](pictures/trees-and-tree-algorithms/tree_ex-2.png)

```python
from test import testEqual

def build_tree():
    pass

ttree = build_tree()

testEqual(ttree.get_right_child().get_root_val(), "c")
testEqual(ttree.get_left_child().get_right_child().get_root_val(), "d")
testEqual(ttree.get_right_child().get_left_child().get_root_val(), "e")
```

## 6.7 Arbore de parsare {#67-parse-tree}

Cu implementarea structurii noastre de date arbore terminată, ne uităm acum la un exemplu de cum se poate folosi un arbore ca să rezolvăm niște probleme reale. În această secțiune ne vom uita la **arborii de parsare**. Arborii de parsare pot fi folosiți ca să reprezinte construcții din lumea reală, precum propoziții sau expresii matematice.

![Figura 1: Un arbore de parsare pentru o propoziție simplă](pictures/trees-and-tree-algorithms/nlParse.png "Figura 6.7.1. Figura 1: Un arbore de parsare pentru o propoziție simplă")

[Figura 6.7.1](#nlparse) arată structura ierarhică a unei propoziții simple. Reprezentarea unei propoziții ca structură arbore ne permite să lucrăm cu părțile individuale ale propoziției folosind subarbori.

![Figura 2: Arbore de parsare pentru ((7 + 3) \\cdot (5 - 2))](pictures/trees-and-tree-algorithms/meParse.png "Figura 6.7.2. Figura 2: Arbore de parsare pentru ((7 + 3) \\cdot (5 - 2))")

Putem reprezenta ca arbore de parsare și o expresie matematică precum $((7 + 3) \cdot (5 - 2))$, așa cum se vede în [Figura 6.7.2](#meparse). Ne-am uitat deja la expresiile complet parantezate, deci ce știm despre această expresie? Știm că înmulțirea are o precedență mai mare decât adunarea sau scăderea. Din cauza parantezelor, știm că înainte să putem face înmulțirea trebuie să evaluăm expresiile din paranteze, adunarea și scăderea. Ierarhia arborelui ne ajută să înțelegem ordinea de evaluare a întregii expresii. Înainte să putem evalua înmulțirea de pe nivelul de sus, trebuie să evaluăm adunarea și scăderea din subarbori. Adunarea, care este subarborele stâng, se evaluează la 10. Scăderea, care este subarborele drept, se evaluează la 3. Folosind structura ierarhică a arborilor, putem pur și simplu să înlocuim un subarbore întreg cu un singur nod, odată ce am evaluat expresiile din copii. Aplicând această procedură de înlocuire obținem arborele simplificat arătat în [Figura 6.7.3](#mesimple).

![Figura 3: Un arbore de parsare simplificat pentru ((7 + 3) \\cdot (5 - 2))](pictures/trees-and-tree-algorithms/meSimple.png "Figura 6.7.3. Figura 3: Un arbore de parsare simplificat pentru ((7 + 3) \\cdot (5 - 2))")

În restul acestei secțiuni vom examina arborii de parsare mai în detaliu. Mai exact, ne vom uita la

- Cum se construiește un arbore de parsare dintr-o expresie matematică complet parantezată.
- Cum se evaluează expresia stocată într-un arbore de parsare.
- Cum se recuperează expresia matematică originală dintr-un arbore de parsare.

Primul pas în construirea unui arbore de parsare este să spargem string-ul expresiei într-o listă de token-uri. Avem de luat în calcul patru tipuri diferite de token-uri: paranteze stângi, paranteze drepte, operatori și operanzi. Știm că de fiecare dată când citim o paranteză stângă începem o expresie nouă și, prin urmare, ar trebui să creăm un arbore nou care să corespundă acelei expresii. Invers, de fiecare dată când citim o paranteză dreaptă, am terminat o expresie. Mai știm că operanzii vor fi frunze și copii ai operatorilor lor. În fine, știm că fiecare operator va avea atât un copil stâng, cât și unul drept.

Folosind informațiile de mai sus, putem defini patru reguli, după cum urmează:

1. Dacă token-ul curent este un `"("`, adaugă un nod nou drept copil stâng al nodului curent și coboară la copilul stâng.
2. Dacă token-ul curent este în lista `["+", "-", "/", "*"]`, setează valoarea rădăcinii nodului curent la operatorul reprezentat de token-ul curent. Adaugă un nod nou ca și copil drept al nodului curent și coboară la copilul drept.
3. Dacă token-ul curent este un număr, setează valoarea rădăcinii nodului curent la acel număr și întoarce-te la părinte.
4. Dacă token-ul curent este un `")"`, mergi la părintele nodului curent.

Înainte să scriem codul Python, să ne uităm la un exemplu în care regulile descrise mai sus sunt puse în practică. Vom folosi expresia $(3 + (4 * 5))$. Vom parsa această expresie în următoarea listă de token-uri de caractere: `["(", "3", "+", "(", "4", "*", "5", ")", ")"]`. La început vom porni de la un arbore de parsare format dintr-un nod rădăcină gol. [Figura 6.7.4](#buildexp1) ilustrează structura și conținutul arborelui de parsare pe măsură ce fiecare token nou este procesat.

![Figura](pictures/trees-and-tree-algorithms/buildExp1.png "Figura 6.7.4.")

![Figura](pictures/trees-and-tree-algorithms/buildExp2.png "Figura 6.7.5.")

![Figura](pictures/trees-and-tree-algorithms/buildExp3.png "Figura 6.7.6.")

![Figura](pictures/trees-and-tree-algorithms/buildExp4.png "Figura 6.7.7.")

![Figura](pictures/trees-and-tree-algorithms/buildExp5.png "Figura 6.7.8.")

![Figura](pictures/trees-and-tree-algorithms/buildExp6.png "Figura 6.7.9.")

![Figura](pictures/trees-and-tree-algorithms/buildExp7.png "Figura 6.7.10.")

![Figura 4: Urmărirea construirii arborelui de parsare](pictures/trees-and-tree-algorithms/buildExp8.png "Figura 6.7.11. Figura 4: Urmărirea construirii arborelui de parsare")

Folosind [Figura 6.7.4](#buildexp1) și expresia din paragraful anterior, să parcurgem exemplul pas cu pas:

- a. Creează un arbore gol.
- b. Citește `(` ca prim token. După regula 1, creează un nod nou drept copil stâng al rădăcinii. Fă din acest copil nou nodul curent.
- c. Citește `3` ca token următor. După regula 3, setează valoarea rădăcinii nodului curent la 3 și urcă înapoi în arbore la părinte.
- d. Citește `+` ca token următor. După regula 2, setează valoarea rădăcinii nodului curent la + și adaugă un nod nou ca și copil drept. Noul copil drept devine nodul curent.
- e. Citește `(` ca token următor. După regula 1, creează un nod nou drept copil stâng al nodului curent. Noul copil stâng devine nodul curent.
- f. Citește `4` ca token următor. După regula 3, setează valoarea nodului curent la 4. Fă din părintele lui 4 nodul curent.
- g. Citește `*` ca token următor. După regula 2, setează valoarea rădăcinii nodului curent la \* și creează un copil drept nou. Noul copil drept devine nodul curent.
- h. Citește `5` ca token următor. După regula 3, setează valoarea rădăcinii nodului curent la 5. Fă din părintele lui 5 nodul curent.
- i. Citește `)` ca token următor. După regula 4, facem din părintele lui \* nodul curent.
- j. Citește `)` ca token următor. După regula 4, facem din părintele lui + nodul curent. În acest punct + nu are părinte, deci am terminat.

Din exemplul de mai sus e clar că trebuie să ținem evidența nodului curent, precum și a părintelui nodului curent. Interfața arborelui ne dă o cale de a obține copiii unui nod, prin metodele `get_left_child` și `get_right_child`, dar cum putem ține evidența părintelui? O soluție simplă pentru a ține evidența părinților în timp ce parcurgem arborele este să folosim o stivă. De fiecare dată când vrem să coborâm la un copil al nodului curent, punem mai întâi nodul curent pe stivă. Când vrem să ne întoarcem la părintele nodului curent, scoatem părintele de pe stivă.

Folosind regulile descrise mai sus, împreună cu operațiile `Stack` și `BinaryTree`, suntem acum gata să scriem o funcție Python care creează un arbore de parsare. Codul pentru constructorul nostru de arbori de parsare este prezentat în [Listing 6.7.12](#67-parse-tree).

```python title="Listing 6.7.12."
from pythonds3.basic import Stack
from pythonds3.trees import BinaryTree


def build_parse_tree(fp_expr):
    fp_list = fp_expr.split()
    p_stack = Stack()
    expr_tree = BinaryTree("")
    p_stack.push(expr_tree)
    current_tree = expr_tree

    for i in fp_list:
        if i == "(":
            current_tree.insert_left("")
            p_stack.push(current_tree)
            current_tree = current_tree.left_child
        elif i in ["+", "-", "*", "/"]:
            current_tree.root = i
            current_tree.insert_right("")
            p_stack.push(current_tree)
            current_tree = current_tree.right_child
        elif i.isdigit():
              current_tree.root = int(i)
              parent = p_stack.pop()
              current_tree = parent
        elif i == ")":
              current_tree = p_stack.pop()
        else:
              raise ValueError(f"Unknown operator '{i}'")

    return expr_tree


pt = build_parse_tree("( ( 10 + 5 ) * 3 )")
pt.postorder()  # defined and explained in the next section
```

Cele patru reguli pentru construirea unui arbore de parsare sunt scrise în cod ca primele patru clauze ale instrucțiunilor `if..elif` de pe liniile 13, 17, 22 și 26 din [Listing 6.7.12](#67-parse-tree). În fiecare caz poți vedea că acel cod implementează regula, așa cum a fost descrisă mai sus, cu câteva apeluri la metodele lui `BinaryTree` sau `Stack`. Singura verificare de erori pe care o facem în această funcție este în clauza `else`, unde va fi ridicată o excepție `ValueError` dacă primim din listă un token pe care nu-l recunoaștem.

Acum că am construit un arbore de parsare, ce putem face cu el? Ca prim exemplu, vom scrie o funcție care evaluează arborele de parsare și returnează rezultatul numeric. Ca să scriem această funcție, ne vom folosi de natura ierarhică a arborelui. Uită-te din nou la [Figura 6.7.2](#meparse). Amintește-ți că putem înlocui arborele original cu arborele simplificat arătat în [Figura 6.7.3](#mesimple). Asta sugerează că putem scrie un algoritm care evaluează un arbore de parsare evaluând recursiv fiecare subarbore.

Așa cum am făcut cu algoritmii recursivi de până acum, vom începe proiectarea funcției de evaluare recursivă identificând cazul de bază. Un caz de bază firesc pentru algoritmii recursivi care lucrează pe arbori este verificarea dacă am ajuns la o frunză. Într-un arbore de parsare, frunzele vor fi întotdeauna operanzi. Pentru că obiectele numerice, precum numerele întregi și cele cu virgulă mobilă, nu mai au nevoie de nicio interpretare, funcția `evaluate` poate pur și simplu să returneze valoarea stocată în frunză. Pasul recursiv care duce funcția spre cazul de bază este apelarea lui `evaluate` atât pe copilul stâng, cât și pe copilul drept al nodului curent. Apelul recursiv ne duce efectiv în jos în arbore, spre o frunză.

Ca să punem cap la cap rezultatele celor două apeluri recursive, putem aplica pur și simplu operatorul stocat în nodul părinte rezultatelor returnate de evaluarea ambilor copii. În exemplul din [Figura 6.7.3](#mesimple) vedem că cei doi copii ai rădăcinii se evaluează la ei înșiși, adică la 10 și 3. Aplicând operatorul de înmulțire obținem rezultatul final 30.

Codul pentru o funcție recursivă `evaluate` este arătat în [Listing 6.7.13](#67-parse-tree). Mai întâi obținem referințe la copiii stâng și drept ai nodului curent. Dacă atât copilul stâng, cât și cel drept se evaluează la `None`, atunci știm că nodul curent este de fapt o frunză. Această verificare este pe linia 7. Dacă nodul curent nu este o frunză, căutăm operatorul din nodul curent și îl aplicăm rezultatelor evaluării recursive a copiilor stâng și drept.

```python title="Listing 6.7.13."
import operator


def evaluate(parse_tree):
    operators = {
        "+": operator.add,
        "-": operator.sub,
        "*": operator.mul,
        "/": operator.truediv,
    }

    left_child = parse_tree.left_child
    right_child = parse_tree.right_child

    if left_child and right_child:
        fn = operators[parse_tree.root]
        return fn(evaluate(left_child), evaluate(right_child))
    else:
        return parse_tree.root
```

Ca să implementăm aritmetica, folosim un dicționar cu cheile `"+"`, `"-"`, `"*"` și `"/"`. Valorile stocate în dicționar sunt funcții din modulul operator al lui Python. Modulul operator ne oferă versiunile sub formă de funcție ale multor operatori folosiți des. Când căutăm un operator în dicționar, obținem obiectul funcție corespunzător. Pentru că obiectul obținut este o funcție, îl putem apela în mod obișnuit: `function(param1, param2)`. Deci căutarea `operators["+"](2, 2)` este echivalentă cu `operator.add(2, 2)`.

În fine, vom urmări funcția `evaluate` pe arborele de parsare pe care l-am creat în [Figura 6.7.4](#buildexp1). Când apelăm prima dată `evaluate`, transmitem rădăcina întregului arbore ca parametrul `parse_tree`. Apoi obținem referințe la copiii stâng și drept, ca să ne asigurăm că există. Apelul recursiv are loc pe linia 17. Începem prin a căuta operatorul din rădăcina arborelui, care este `"+"`. Operatorul `"+"` corespunde apelului funcției `operator.add`, care primește doi parametri. Ca de obicei la un apel de funcție în Python, primul lucru pe care îl face Python este să evalueze parametrii transmiși funcției. În acest caz, ambii parametri sunt apeluri recursive ale funcției noastre `evaluate`. Cu evaluarea de la stânga la dreapta, primul apel recursiv merge la stânga. În primul apel recursiv, funcția `evaluate` primește subarborele stâng. Aflăm că nodul nu are nici copil stâng, nici copil drept, deci suntem într-o frunză. Când suntem într-o frunză, returnăm pur și simplu valoarea stocată în frunză ca rezultat al evaluării. În acest caz returnăm numărul întreg 3.

În acest punct avem un parametru evaluat pentru apelul nostru de pe nivelul de sus la `operator.add`. Dar nu am terminat încă. Continuând evaluarea de la stânga la dreapta a parametrilor, facem acum un apel recursiv ca să evaluăm copilul drept al rădăcinii. Aflăm că nodul are și copil stâng, și copil drept, așa că căutăm operatorul stocat în acest nod, `"*"`, și apelăm această funcție folosind copiii stâng și drept ca parametri. În acest punct poți vedea că ambele apeluri recursive vor fi către frunze, care se vor evalua la numerele întregi 4, respectiv 5. Cu cei doi parametri evaluați, returnăm rezultatul lui `operator.mul(4, 5)`. În acest punct am evaluat operanzii operatorului `"+"` de pe nivelul de sus și nu ne mai rămâne decât să terminăm apelul `operator.add(3, 20)`. Rezultatul evaluării întregului arbore al expresiei $(3 + (4 * 5))$ este 23.

## 6.8 Parcurgerea arborilor {#68-tree-traversals}

Acum că am examinat funcționalitatea de bază a structurii noastre de date arbore, e momentul să ne uităm la câteva tipare suplimentare de folosire a arborilor. Aceste tipare de folosire se pot împărți în trei tipare des folosite pentru a vizita toate nodurile unui arbore. Diferența dintre aceste tipare este ordinea în care este vizitat fiecare nod. Această vizitare a nodurilor o numim **parcurgere a arborelui**. Cele trei parcurgeri la care ne vom uita se numesc preordine, inordine și postordine. Să începem prin a defini mai atent aceste trei parcurgeri, apoi să ne uităm la câteva exemple în care aceste tipare sunt utile.

- **Preordine**

  Într-o **parcurgere în preordine**, vizităm mai întâi nodul rădăcină, apoi facem recursiv o parcurgere în preordine a subarborelui stâng, urmată de o parcurgere recursivă în preordine a subarborelui drept.
- **Inordine**

  Într-o **parcurgere în inordine**, facem recursiv o parcurgere în inordine a subarborelui stâng, vizităm nodul rădăcină și, în final, facem o parcurgere recursivă în inordine a subarborelui drept.
- **Postordine**

  Într-o **parcurgere în postordine**, facem recursiv o parcurgere în postordine a subarborelui stâng și a subarborelui drept, urmată de o vizită a nodului rădăcină.

Să ne uităm la câteva exemple care ilustrează fiecare dintre aceste trei tipuri de parcurgeri. Mai întâi să ne uităm la parcurgerea în preordine, folosind o carte ca exemplu de arbore. Cartea este rădăcina arborelui, iar fiecare capitol este un copil al rădăcinii. Fiecare secțiune dintr-un capitol este un copil al capitolului, fiecare subsecțiune este un copil al secțiunii sale și așa mai departe. [Figura 6.8.1](#booktree) arată o versiune redusă a unei cărți cu doar două capitole. Reține că algoritmul de parcurgere funcționează pentru arbori cu orice număr de copii, dar deocamdată ne vom limita la arbori binari.

![Figura 5: Reprezentarea unei cărți ca arbore](pictures/trees-and-tree-algorithms/booktree.png "Figura 6.8.1. Figura 5: Reprezentarea unei cărți ca arbore")

Să presupunem că ai vrea să citești această carte de la început până la sfârșit. Parcurgerea în preordine îți dă exact această ordine. Pornind de la rădăcina arborelui (nodul Book), vom urma instrucțiunile parcurgerii în preordine. Apelăm recursiv `preorder` pe copilul stâng, în acest caz Chapter1. Apelăm din nou recursiv `preorder` pe copilul stâng ca să ajungem la Section 1.1. Pentru că Section 1.1 nu are copii, nu mai facem alte apeluri recursive. Când am terminat cu Section 1.1, urcăm în arbore la Chapter 1. În acest punct mai trebuie să vizităm subarborele drept al lui Chapter 1, care este Section 1.2. Ca înainte, vizităm subarborele stâng, care ne duce la Section 1.2.1, apoi vizităm nodul pentru Section 1.2.2. Cu Section 1.2 terminată, ne întoarcem la Chapter 1. Apoi ne întoarcem la nodul Book și urmăm aceeași procedură pentru Chapter 2.

Codul pentru scrierea parcurgerilor de arbori este surprinzător de elegant, în mare parte pentru că parcurgerile sunt scrise recursiv. Te poți întreba care este cel mai bun mod de a scrie un algoritm precum parcurgerea în preordine. Ar trebui să fie o funcție care folosește pur și simplu un arbore ca structură de date sau ar trebui să fie o metodă a structurii de date arbore însăși? [Listing 6.8.2](#68-tree-traversals) arată o versiune a parcurgerii în preordine scrisă ca funcție externă, care primește un arbore binar ca parametru. Funcția externă este deosebit de elegantă pentru că, la noi, cazul de bază este pur și simplu verificarea dacă arborele există. Dacă parametrul tree este `None`, funcția se întoarce fără să facă nimic.

```text title="Listing 6.8.2."
def preorder(tree):
    if tree:
        print(tree.key)
        preorder(tree.left_child)
        preorder(tree.right_child)
```

Putem implementa `preorder` și ca metodă a clasei `BinaryTree`. Codul pentru implementarea lui `preorder` ca metodă internă este arătat în [Listing 6.8.3](#68-tree-traversals). Observă ce se întâmplă când mutăm codul din exterior în interior. În general, înlocuim doar `tree` cu `self`. Totuși, trebuie să modificăm și cazul de bază. Metoda internă trebuie să verifice existența copiilor stâng și drept *înainte* de a face apelul recursiv la `preorder`.

```text title="Listing 6.8.3."
def preorder(self):
    print(self.key)
    if self.left_child:
        self.left_child.preorder()
    if self.right_child:
        self.right_child.preorder()
```

Care dintre aceste două moduri de a implementa `preorder` este cel mai bun? Răspunsul este că implementarea lui `preorder` ca funcție externă este probabil mai bună în acest caz. Motivul este că foarte rar vrei doar să parcurgi arborele. În cele mai multe cazuri vei vrea să realizezi altceva în timp ce folosești unul dintre tiparele de bază de parcurgere. De fapt, vom vedea în exemplul următor că tiparul de parcurgere `postorder` seamănă foarte mult cu codul pe care l-am scris mai devreme pentru evaluarea unui arbore de parsare. De aceea vom scrie restul parcurgerilor ca funcții externe.

Algoritmul pentru parcurgerea `postorder`, arătat în [Listing 6.8.4](#68-tree-traversals), este aproape identic cu `preorder`, doar că mutăm apelul la print la sfârșitul funcției.

```text title="Listing 6.8.4."
def postorder(tree):
    if tree:
        postorder(tree.left_child)
        postorder(tree.right_child)
        print(tree.key)
```

Am văzut deja o folosire obișnuită a parcurgerii în postordine, și anume evaluarea unui arbore de parsare. Uită-te din nou la [Secțiunea 6.7](#67-parse-tree). Algoritmul evaluează subarborele stâng, evaluează subarborele drept și le combină în rădăcină prin apelul de funcție al unui operator. Presupunând că arborele nostru binar va stoca doar date ale arborelui de expresie, rescrie funcția de evaluare, dar modeleaz-o și mai îndeaproape după codul pentru postordine din [Listing 6.8.4](#68-tree-traversals).

```text title="Listing 6.8.5."
def postordereval(tree):
    operators = {
        "+": operator.add,
        "-": operator.sub,
        "*": operator.mul,
        "/": operator.truediv,
    }
    result_1 = None
    result_2 = None
    if tree:
        result_1 = postordereval(tree.left_child)
        result_2 = postordereval(tree.right_child)
        if result_1 and result_2:
            return operators[tree.key](result_1, result_2)
        return tree.key
```

Observă că forma din [Listing 6.8.4](#68-tree-traversals) este aceeași cu forma din [Listing 6.8.5](#68-tree-traversals), doar că, în loc să afișăm cheia la sfârșitul funcției, o returnăm. Asta ne permite să salvăm valorile returnate de apelurile recursive de pe liniile 11 și 12. Apoi folosim aceste valori salvate împreună cu operatorul de pe linia 14.

Ultima parcurgere la care ne vom uita în această secțiune este parcurgerea în inordine. În parcurgerea în inordine vizităm subarborele stâng, apoi rădăcina și, în final, subarborele drept. [Listing 6.8.6](#68-tree-traversals) arată codul nostru pentru parcurgerea în inordine. Observă că în toate cele trei funcții de parcurgere schimbăm pur și simplu poziția funcției `print` față de cele două apeluri recursive de funcție.

```python title="Listing 6.8.6."
def inorder(tree):
    if tree:
        inorder(tree.left_child)
        print(tree.key)
        inorder(tree.right_child)
```

Dacă facem o parcurgere simplă în inordine a unui arbore de parsare, primim înapoi expresia originală, dar fără paranteze. Să modificăm algoritmul de bază pentru inordine ca să putem recupera versiunea complet parantezată a expresiei. Singurele modificări pe care le vom face șablonului de bază sunt următoarele: afișăm o paranteză stângă *înainte* de apelul recursiv pentru subarborele stâng și afișăm o paranteză dreaptă *după* apelul recursiv pentru subarborele drept. Codul modificat este arătat în [Listing 6.8.7](#68-tree-traversals).

```python title="Listing 6.8.7."
def print_exp(tree):
    result = ""
    if tree:
        result = "(" + print_exp(tree.left_child)
        result = result + str(tree.key)
        result = result + print_exp(tree.right_child) + ")"
    return result
```

Observă că funcția `print_exp`, așa cum am implementat-o, pune paranteze în jurul fiecărui număr. Deși nu e greșit, parantezele acestea clar nu sunt necesare. În exercițiile de la sfârșitul acestui capitol ți se cere să modifici funcția `print_exp` ca să elimini aceste paranteze.

## 6.9 Cozi de priorități cu heap-uri binare {#69-priority-queues-with-binary-heaps}

În secțiunile anterioare ai învățat despre structura de date „primul intrat, primul ieșit” numită coadă. O variantă importantă a cozii se numește **coadă de priorități**. O coadă de priorități se comportă ca o coadă în sensul că scoți un element din coadă luându-l din față. Totuși, într-o coadă de priorități, ordinea logică a elementelor din coadă este determinată de prioritatea lor. Elementele cu prioritatea cea mai mare sunt în fața cozii, iar cele cu prioritatea cea mai mică sunt în spate. Astfel, când adaugi un element într-o coadă de priorități, noul element poate ajunge tocmai în față. Vom vedea că, pentru unii dintre algoritmii pe grafuri pe care îi vom studia în capitolul următor, coada de priorități este o structură de date utilă.

Probabil te poți gândi la câteva moduri simple de a implementa o coadă de priorități folosind funcții de sortare și liste. Totuși, inserarea într-o listă este $O(n)$, iar sortarea unei liste este $O(n \log{n})$. Putem face mai bine. Modul clasic de a implementa o coadă de priorități este folosirea unei structuri de date numite **heap binar**. Un heap binar ne va permite atât să adăugăm, cât și să scoatem elemente din coadă în $O(\log{n})$.

Heap-ul binar e interesant de studiat pentru că, atunci când desenăm heap-ul, arată foarte mult ca un arbore, dar când îl implementăm folosim o singură listă ca reprezentare internă. Heap-ul binar are două variante obișnuite: **min-heap-ul**, în care cheia cu valoarea cea mai mică este mereu în față, și **max-heap-ul**, în care cheia cu valoarea cea mai mare este mereu în față. În această secțiune vom implementa min-heap-ul. Implementarea unui max-heap o lăsăm ca exercițiu.

## 6.10 Operații pe heap-ul binar {#610-binary-heap-operations}

Operațiile de bază pe care le vom implementa pentru heap-ul nostru binar sunt următoarele:

- `BinaryHeap()` creează un heap binar nou, gol.
- `insert(k)` adaugă un element nou în heap.
- `get_min()` returnează elementul cu valoarea minimă a cheii, lăsând elementul în heap.
- `delete()` returnează elementul cu valoarea minimă a cheii, eliminând elementul din heap.
- `is_empty()` returnează `True` dacă heap-ul este gol, altfel `False`.
- `size()` returnează numărul de elemente din heap.
- `heapify(list)` construiește un heap nou dintr-o listă de chei.

[Listing 6.10.1](#610-binary-heap-operations) arată folosirea câtorva dintre metodele heap-ului binar. Observă că, indiferent în ce ordine adăugăm elementele în heap, de fiecare dată este eliminat cel mai mic.

```python title="Listing 6.10.1."
from pythonds3.trees import BinaryHeap

my_heap = BinaryHeap()
my_heap.insert(5)
my_heap.insert(7)
my_heap.insert(3)
my_heap.insert(11)

print(my_heap.delete())
print(my_heap.delete())
print(my_heap.delete())
print(my_heap.delete())
```

## 6.11 Implementarea heap-ului binar {#611-binary-heap-implementation}

### 6.11.1 Proprietatea de structură {#6111-the-structure-property}

Ca heap-ul nostru să funcționeze eficient, ne vom folosi de natura logaritmică a arborelui binar pentru a reprezenta heap-ul. Ca să garantăm o performanță logaritmică, trebuie să ținem arborele echilibrat. Un arbore binar echilibrat are aproximativ același număr de noduri în subarborii stâng și drept ai rădăcinii. În implementarea noastră de heap ținem arborele echilibrat creând un **arbore binar complet**. Un arbore binar complet este un arbore în care fiecare nivel are toate nodurile. Excepția este nivelul de jos al arborelui, pe care îl umplem de la stânga la dreapta. [Figura 6.11.1](#comptree) arată un exemplu de arbore binar complet.

![Figura 1: Un arbore binar complet](pictures/trees-and-tree-algorithms/compTree.png "Figura 6.11.1. Figura 1: Un arbore binar complet")

O altă proprietate interesantă a unui arbore complet este că îl putem reprezenta folosind o singură listă. Nu avem nevoie de noduri și referințe și nici măcar de liste de liste. Pentru că arborele este complet, copilul stâng al unui părinte (aflat în poziția $p$) este nodul care se găsește în poziția $2p + 1$ din listă. La fel, copilul drept al părintelui este în poziția $2p + 2$ din listă. Ca să găsim părintele oricărui nod din arbore, putem folosi pur și simplu împărțirea întreagă din Python. Dacă un nod este în poziția $n$ din listă, părintele este în poziția $(n - 1) // 2$. [Figura 6.11.2](#heaporder) arată un arbore binar complet și dă și reprezentarea ca listă a arborelui. Observă relația $2p + 1$ și $2p + 2$ dintre părinte și copii. Reprezentarea ca listă a arborelui, împreună cu proprietatea de structură completă, ne permite să parcurgem eficient un arbore binar complet folosind doar câteva operații matematice simple. Vom vedea că asta duce și la o implementare eficientă a heap-ului nostru binar.

### 6.11.2 Proprietatea de ordine a heap-ului {#6112-the-heap-order-property}

Metoda pe care o vom folosi ca să stocăm elemente într-un heap se bazează pe păstrarea proprietății de ordine a heap-ului. **Proprietatea de ordine a heap-ului** este următoarea: într-un heap, pentru fiecare nod $x$ cu părintele $p$, cheia din $p$ este mai mică sau egală cu cheia din $x$. [Figura 6.11.2](#heaporder) ilustrează și un arbore binar complet care are proprietatea de ordine a heap-ului.

![Figura 2: Un arbore binar complet, împreună cu reprezentarea lui ca listă](pictures/trees-and-tree-algorithms/heapOrder.png "Figura 6.11.2. Figura 2: Un arbore binar complet, împreună cu reprezentarea lui ca listă")

### 6.11.3 Operații pe heap {#6113-heap-operations}

Vom începe implementarea heap-ului binar cu constructorul. Pentru că întregul heap binar poate fi reprezentat printr-o singură listă, tot ce va face constructorul este să inițializeze lista. [Listing 6.11.3](#6113-heap-operations) arată codul Python pentru constructor.

```text title="Listing 6.11.3."
class BinaryHeap:
    def __init__(self):
        self._heap = []
```

Următoarea metodă pe care o vom implementa este `insert`. Cel mai simplu și cel mai eficient mod de a adăuga un element într-o listă este să adăugăm pur și simplu elementul la sfârșitul listei. Vestea bună despre adăugarea la sfârșit este că ne garantează că vom păstra proprietatea de arbore complet. Vestea proastă este că foarte probabil vom încălca proprietatea de structură a heap-ului. Totuși, e posibil să scriem o metodă care să ne permită să recâștigăm proprietatea de structură a heap-ului comparând elementul nou adăugat cu părintele lui. Dacă elementul nou adăugat este mai mic decât părintele lui, putem interschimba elementul cu părintele. [Figura 6.11.4](#percup) arată seria de interschimbări necesare ca elementul nou adăugat să urce (percolate up) până la poziția potrivită din arbore.

![Figura 2: Nodul nou urcă până la poziția lui potrivită](pictures/trees-and-tree-algorithms/percUp.png "Figura 6.11.4. Figura 2: Nodul nou urcă până la poziția lui potrivită")

Observă că, atunci când un element urcă, refacem proprietatea de heap între elementul nou adăugat și părinte. Păstrăm de asemenea proprietatea de heap pentru frați. Desigur, dacă elementul nou adăugat este foarte mic, s-ar putea să trebuiască să-l mai urcăm prin interschimbare încă un nivel. De fapt, s-ar putea să trebuiască să tot interschimbăm până ajungem în vârful arborelui. [Listing 6.11.5](#6113-heap-operations) arată metoda `_perc_up`, care urcă un element nou în arbore atât de sus cât e nevoie ca să se păstreze proprietatea de heap. Am pus un underscore (`_`) la începutul numelui metodei pentru că este o operație internă. Părintele nodului curent poate fi calculat scăzând 1 din indexul nodului curent și împărțind rezultatul la 2.

Acum suntem gata să scriem metoda `insert` (vezi [Listing 6.11.6](#6113-heap-operations)). Cea mai mare parte din munca metodei `insert` este făcută de fapt de `_perc_up`. Odată ce un element nou este adăugat la sfârșitul arborelui, `_perc_up` preia controlul și pune noul element în poziția potrivită.

```text title="Listing 6.11.5."
def _perc_up(self, i):
    while (i - 1) // 2 >= 0:
        parent_idx = (i - 1) // 2
        if self._heap[i] < self._heap[parent_idx]:
            self._heap[i], self._heap[parent_idx] = (
                self._heap[parent_idx],
                self._heap[i],
            )
        i = parent_idx
```

```text title="Listing 6.11.6."
def insert(self, item):
    self._heap.append(item)
    self._perc_up(len(self._heap) - 1)
```

Cu metoda `insert` definită cum trebuie, ne putem uita acum la metoda `delete`. Pentru că proprietatea de heap cere ca rădăcina arborelui să fie cel mai mic element din arbore, găsirea elementului minim este ușoară. Partea grea din `delete` este refacerea respectării complete a proprietăților de structură și de ordine a heap-ului după ce rădăcina a fost eliminată. Ne putem reface heap-ul în doi pași. Mai întâi, refacem elementul din rădăcină luând ultimul element din listă și mutându-l în poziția rădăcinii. Mutarea ultimului element păstrează proprietatea de structură a heap-ului. Totuși, probabil am stricat proprietatea de ordine a heap-ului nostru binar. Apoi, refacem proprietatea de ordine a heap-ului împingând noul nod rădăcină în jos în arbore până la poziția lui potrivită. [Figura 6.11.7](#percdown) arată seria de interschimbări necesare ca noul nod rădăcină să ajungă în poziția lui potrivită din heap.

![Figura 3: Nodul rădăcină coboară în arbore](pictures/trees-and-tree-algorithms/percDown.png "Figura 6.11.7. Figura 3: Nodul rădăcină coboară în arbore")

Ca să păstrăm proprietatea de ordine a heap-ului, tot ce trebuie să facem este să interschimbăm rădăcina cu cel mai mic copil al ei, dacă acesta e mai mic decât rădăcina. După prima interschimbare, putem repeta procesul de interschimbare cu un nod și copiii lui până când nodul ajunge într-o poziție din arbore în care este deja mai mic decât ambii copii. Codul care coboară un nod în arbore se găsește în metodele `_perc_down` și `_get_min_child` din [Listing 6.11.8](#6113-heap-operations).

```text title="Listing 6.11.8."
def _perc_down(self, i):
    while 2 * i + 1 < len(self._heap):
        sm_child = self._get_min_child(i)
        if self._heap[i] > self._heap[sm_child]:
            self._heap[i], self._heap[sm_child] = (
                self._heap[sm_child],
                self._heap[i],
            )
        else:
            break
        i = sm_child

def _get_min_child(self, i):
    if 2 * i + 2 > len(self._heap) - 1:
        return 2 * i + 1
    if self._heap[2 * i + 1] < self._heap[2 * i + 2]:
        return 2 * i + 1
    return 2 * i + 2
```

Codul pentru operația `delete` este în [Listing 6.11.9](#6113-heap-operations). Observă că, încă o dată, munca grea este făcută de o funcție ajutătoare, în acest caz `_perc_down`.

```text title="Listing 6.11.9."
def delete(self):
    self._heap[0], self._heap[-1] = self._heap[-1], self._heap[0]
    result = self._heap.pop()
    self._perc_down(0)
    return result
```

Ca să încheiem discuția despre heap-urile binare, ne vom uita la o metodă de a construi un heap întreg dintr-o listă de chei. Prima metodă la care te-ai putea gândi ar putea fi cea de mai jos. Având o listă de chei, ai putea construi ușor un heap inserând cheile una câte una. Pentru că pornești cu o listă goală, ea este sortată și ai putea folosi căutarea binară ca să găsești poziția potrivită în care să inserezi următoarea cheie, cu un cost de aproximativ $O(\log{n})$ operații. Totuși, amintește-ți că inserarea unui element în mijlocul listei poate cere $O(n)$ operații, ca să muți restul listei și să faci loc noii chei. Prin urmare, inserarea a $n$ chei în heap ar cere în total $O(n \log{n})$ operații. Totuși, dacă pornim cu o listă întreagă, putem construi tot heap-ul în $O(n)$ operații. [Listing 6.11.10](#6113-heap-operations) arată codul care construiește întregul heap.

```text title="Listing 6.11.10."
def heapify(self, not_a_heap):
    self._heap = not_a_heap[:]
    i = len(self._heap) // 2 - 1
    while i >= 0:
        self._perc_down(i)
        i = i - 1
```

![Figura 4: Construirea unui heap din lista \[9, 6, 5, 2, 3\]](pictures/trees-and-tree-algorithms/buildheap.png "Figura 6.11.11. Figura 4: Construirea unui heap din lista [9, 6, 5, 2, 3]")

[Figura 6.11.11](#buildheap) arată interschimbările pe care le face metoda `heapify` în timp ce mută nodurile unui arbore inițial \[9, 6, 5, 2, 3\] în pozițiile lor potrivite. Deși pornim din mijlocul arborelui și ne întoarcem treptat spre rădăcină, metoda `_perc_down` se asigură că cel mai mare copil este mereu mutat în jos în arbore. Pentru că heap-ul este un arbore binar complet, toate nodurile de după jumătate vor fi frunze și deci nu au copii. Observă că, atunci când `i = 0`, coborâm de la rădăcina arborelui, așa că asta poate cere mai multe interschimbări. Cum poți vedea în cei doi arbori din dreapta din [Figura 6.11.11](#buildheap), mai întâi 9 este mutat din poziția rădăcinii, dar după ce 9 coboară un nivel în arbore, `_perc_down` se asigură că verificăm următorul set de copii mai jos în arbore, ca să ne asigurăm că este împins cât de jos se poate. În acest caz rezultă o a doua interschimbare, cu 3. Acum că 9 a fost mutat pe cel mai de jos nivel al arborelui, nu mai e posibilă nicio interschimbare. E util să comparăm reprezentarea ca listă a acestei serii de interschimbări cu reprezentarea ca arbore arătată în [Figura 6.11.11](#buildheap)

```text
start  [9, 6, 5, 2, 3]
i = 1  [9, 2, 5, 6, 3]
i = 0  [2, 3, 5, 6, 9]
```

Implementarea completă a heap-ului binar se poate vedea în ActiveCode 1.

```python
class BinaryHeap:
    def __init__(self):
        self._heap = []

    def _perc_up(self, cur_idx):
        while (cur_idx - 1) // 2 >= 0:
            parent_idx = (cur_idx - 1) // 2
            if self._heap[cur_idx] < self._heap[parent_idx]:
                self._heap[cur_idx], self._heap[parent_idx] = (
                    self._heap[parent_idx],
                    self._heap[cur_idx],
                )
            cur_idx = parent_idx

    def _perc_down(self, cur_idx):
        while 2 * cur_idx + 1 < len(self._heap):
            min_child_idx = self._get_min_child(cur_idx)
            if self._heap[cur_idx] > self._heap[min_child_idx]:
                self._heap[cur_idx], self._heap[min_child_idx] = (
                    self._heap[min_child_idx],
                    self._heap[cur_idx],
                )
            else:
                return
            cur_idx = min_child_idx

    def _get_min_child(self, parent_idx):
        if 2 * parent_idx + 2 > len(self._heap) - 1:
            return 2 * parent_idx + 1
        if self._heap[2 * parent_idx + 1] < self._heap[2 * parent_idx + 2]:
            return 2 * parent_idx + 1
        return 2 * parent_idx + 2

    def heapify(self, not_a_heap):
        self._heap = not_a_heap[:]
        cur_idx = len(self._heap) // 2 - 1
        while cur_idx >= 0:
            self._perc_down(cur_idx)
            cur_idx = cur_idx - 1

    def get_min(self):
        return self._heap[0]

    def insert(self, item):
        self._heap.append(item)
        self._perc_up(len(self._heap) - 1)

    def delete(self):
        self._heap[0], self._heap[-1] = self._heap[-1], self._heap[0]
        result = self._heap.pop()
        self._perc_down(0)
        return result

    def is_empty(self):
        return not bool(self._heap)

    def __len__(self):
        return len(self._heap)

    def __str__(self):
        return str(self._heap)

a_heap = BinaryHeap()
a_heap.heapify([9, 5, 6, 2, 3])

while not a_heap.is_empty():
    print(a_heap.delete())
```

Afirmația că putem construi heap-ul în $O(n)$ poate părea la început puțin misterioasă, iar o demonstrație depășește scopul acestei cărți. Totuși, cheia pentru a înțelege că poți construi heap-ul în $O(n)$ este să-ți amintești că factorul $\log{n}$ vine din înălțimea arborelui. Pentru cea mai mare parte din munca din `heapify`, arborele este mai scund decât $\log{n}$.

Folosind faptul că poți construi un heap dintr-o listă în timp $O(n)$, vei construi, ca exercițiu la sfârșitul acestui capitol, un algoritm de sortare care folosește un heap și sortează o listă în $O(n\log{n})$.

## 6.12 Arbori binari de căutare {#612-binary-search-trees}

Am văzut deja două moduri diferite de a obține perechi cheie-valoare într-o colecție. Amintește-ți că aceste colecții implementează tipul abstract de date **map**. Cele două implementări ale TAD-ului map pe care le-am discutat au fost căutarea binară pe o listă și tabelele hash. În această secțiune vom studia **arborii binari de căutare** ca încă un mod de a asocia o valoare unei chei. În acest caz nu ne interesează poziția exactă a elementelor în arbore, ci ne interesează să folosim structura de arbore binar ca să obținem o căutare eficientă.

## 6.13 Operații pe arborele de căutare {#613-search-tree-operations}

Înainte să ne uităm la implementare, să trecem în revistă interfața oferită de TAD-ul map. Vei observa că această interfață seamănă foarte mult cu dicționarul din Python.

- `Map()` creează un map nou, gol.
- `put(key, val)` adaugă în map o pereche cheie–valoare nouă. Dacă cheia este deja în map, înlocuiește valoarea veche cu valoarea nouă.
- `get(key)` primește o cheie și returnează valoarea corespunzătoare stocată în map, altfel `None`.
- `del` șterge din map perechea cheie–valoare folosind o instrucțiune de forma `del map[key]`.
- `size()` returnează numărul de perechi cheie–valoare stocate în map.
- `in` returnează `True` pentru o instrucțiune de forma `key in map` dacă cheia dată este în map, altfel `False`.

## 6.14 Implementarea arborelui de căutare {#614-search-tree-implementation}

Un arbore binar de căutare (BST) se bazează pe proprietatea că cheile mai mici decât părintele se găsesc în subarborele stâng, iar cheile mai mari decât părintele se găsesc în subarborele drept. Vom numi asta **proprietatea BST**. Pe măsură ce implementăm interfața `Map` descrisă mai sus, proprietatea BST ne va ghida implementarea. [Figura 6.14.1](#simplebst) ilustrează această proprietate a unui arbore binar de căutare, arătând cheile fără nicio valoare asociată. Observă că proprietatea este adevărată pentru fiecare părinte și copil. Toate cheile din subarborele stâng sunt mai mici decât cheia din rădăcină. Toate cheile din subarborele drept sunt mai mari decât rădăcina.

![Figura 1: Un arbore binar de căutare simplu](pictures/trees-and-tree-algorithms/simpleBST.png "Figura 6.14.1. Figura 1: Un arbore binar de căutare simplu")

Acum că știi ce este un arbore binar de căutare, ne vom uita la cum se construiește un arbore binar de căutare. Arborele de căutare din [Figura 6.14.1](#simplebst) reprezintă nodurile care există după ce am inserat următoarele chei în ordinea arătată: $70, 31, 93, 94, 14, 23, 73$. Pentru că 70 a fost prima cheie inserată în arbore, ea este rădăcina. Apoi, 31 este mai mic decât 70, deci devine copilul stâng al lui 70. Apoi, 93 este mai mare decât 70, deci devine copilul drept al lui 70. Acum avem două niveluri ale arborelui pline, așa că următoarea cheie va fi copilul stâng sau drept al lui 31 sau al lui 93. Pentru că 94 este mai mare decât 70 și 93, devine copilul drept al lui 93. La fel, 14 este mai mic decât 70 și 31, deci devine copilul stâng al lui 31. Și 23 este mai mic decât 31, deci trebuie să fie în subarborele stâng al lui 31. Totuși, este mai mare decât 14, deci devine copilul drept al lui 14.

Ca să implementăm arborele binar de căutare, vom folosi abordarea cu noduri și referințe, asemănătoare cu cea pe care am folosit-o la implementarea listei înlănțuite și a arborelui de expresie. Totuși, pentru că trebuie să putem crea un arbore binar de căutare gol și să lucrăm cu el, implementarea noastră va folosi două clase. Prima clasă o vom numi `BinarySearchTree`, iar a doua o vom numi `TreeNode`. Clasa `BinarySearchTree` are o referință la nodul `TreeNode` care este rădăcina arborelui binar de căutare. În cele mai multe cazuri, metodele externe definite în clasa exterioară verifică doar dacă arborele este gol. Dacă în arbore există noduri, cererea este pur și simplu transmisă unei metode private definite în clasa `BinarySearchTree`, care primește rădăcina ca parametru. În cazul în care arborele este gol sau vrem să ștergem cheia din rădăcina arborelui, trebuie să luăm măsuri speciale. Codul constructorului clasei `BinarySearchTree`, împreună cu alte câteva metode diverse, este arătat în [Listing 6.14.2](#614-search-tree-implementation).

```text title="Listing 6.14.2."
class BinarySearchTree:
    def __init__(self):
        self.root = None
        self.size = 0

    def __len__(self):
        return self.size

    def __iter__(self):
        return self.root.__iter__()
```

Clasa `TreeNode` oferă multe metode ajutătoare care fac mult mai ușoară munca din metodele clasei `BinarySearchTree`. Constructorul unui `TreeNode`, împreună cu aceste metode ajutătoare, este arătat în [Listing 6.14.3](#614-search-tree-implementation). Cum poți vedea în listing, multe dintre aceste metode ajutătoare ajută la clasificarea unui nod după propria lui poziție de copil (stâng sau drept) și după tipul de copii pe care îi are nodul. Clasa `TreeNode` va ține de asemenea explicit evidența părintelui, ca atribut al fiecărui nod. Vei vedea de ce e important asta când vom discuta implementarea operatorului `del`.

Un alt aspect interesant al implementării lui `TreeNode` din [Listing 6.14.3](#614-search-tree-implementation) este că folosim parametrii opționali din Python. Parametrii opționali ne fac ușor să creăm un `TreeNode` în mai multe situații diferite. Uneori vom vrea să construim un `TreeNode` nou care are deja atât un părinte, cât și un copil (de exemplu, stâng), iar în acest caz putem transmite `parent` și `left_child` ca parametri. Alteori vom crea doar un `TreeNode` cu perechea cheie-valoare și nu vom transmite niciun parametru pentru `parent` sau `child`. În acest caz se folosesc valorile implicite ale parametrilor opționali.

```text title="Listing 6.14.3."
class TreeNode:
    def __init__(self, key, value, left=None, right=None, parent=None):
        self.key = key
        self.value = value
        self.left_child = left
        self.right_child = right
        self.parent = parent

    def is_left_child(self):
        return self.parent and self.parent.left_child is self

    def is_right_child(self):
        return self.parent and self.parent.right_child is self

    def is_root(self):
        return not self.parent

    def is_leaf(self):
        return not (self.right_child or self.left_child)

    def has_any_child(self):
        return self.right_child or self.left_child

    def has_children(self):
        return self.right_child and self.left_child

    def replace_value(self, key, value, left, right):
        self.key = key
        self.value = value
        self.left_child = left
        self.right_child = right
        if self.left_child:
            self.left_child.parent = self
        if self.right_child:
            self.right_child.parent = self
```

Acum că avem scheletul lui `BinarySearchTree` și pe `TreeNode`, e momentul să scriem metoda `put`, care ne va permite să construim arborele nostru binar de căutare. Metoda `put` este o metodă a clasei `BinarySearchTree`. Această metodă va verifica dacă arborele are deja o rădăcină. Dacă nu există o rădăcină, `put` va crea un `TreeNode` nou și îl va instala ca rădăcină a arborelui. Dacă există deja un nod rădăcină, `put` apelează metoda ajutătoare privată și recursivă `_put`, ca să caute în arbore după următorul algoritm:

- Pornind de la rădăcina arborelui, caută în arborele binar comparând cheia nouă cu cheia din nodul curent. Dacă cheia nouă este mai mică decât nodul curent, caută în subarborele stâng. Dacă cheia nouă este mai mare decât nodul curent, caută în subarborele drept.
- Când nu mai există copil stâng sau drept în care să căutăm, am găsit poziția din arbore în care trebuie instalat noul nod.
- Ca să adaugi un nod în arbore, creează un obiect `TreeNode` nou și inserează obiectul în punctul găsit la pasul anterior.

[Listing 6.14.4](#614-search-tree-implementation) arată codul Python pentru inserarea unui nod nou în arbore. Metoda `_put` este scrisă recursiv, urmând pașii descriși mai sus. Observă că, atunci când un copil nou este inserat în arbore, `current_node` este transmis noului arbore ca părinte.

O problemă importantă a implementării noastre a inserării este că cheile duplicate nu sunt tratate corect. Așa cum este implementat arborele nostru, o cheie duplicată va crea un nod nou cu aceeași valoare a cheii în subarborele drept al nodului care are cheia originală. Rezultatul este că nodul cu cheia nouă nu va fi găsit niciodată la o căutare. Un mod mai bun de a trata inserarea unei chei duplicate este ca valoarea asociată cu cheia nouă să înlocuiască valoarea veche. Lăsăm repararea acestui bug ca exercițiu pentru tine.

```text title="Listing 6.14.4."
def put(self, key, value):
    if self.root:
        self._put(key, value, self.root)
    else:
        self.root = TreeNode(key, value)
    self.size = self.size + 1

def _put(self, key, value, current_node):
    if key < current_node.key:
        if current_node.left_child:
            self._put(key, value, current_node.left_child)
        else:
            current_node.left_child = TreeNode(key, value, parent=current_node)
    else:
        if current_node.right_child:
            self._put(key, value, current_node.right_child)
        else:
            current_node.right_child = TreeNode(key, value, parent=current_node)
```

Cu metoda `put` definită, putem supraîncărca ușor operatorul `[]` pentru atribuire, punând metoda `__setitem__` să apeleze metoda `put` (vezi [Listing 6.14.5](#614-search-tree-implementation)). Asta ne permite să scriem instrucțiuni Python precum `my_zip_tree['Plymouth'] = 55446`, exact ca la un dicționar Python.

```text title="Listing 6.14.5."
def __setitem__(self, key, value):
    self.put(key, value)
```

[Figura 6.14.6](#bstput) ilustrează procesul de inserare a unui nod nou într-un arbore binar de căutare. Nodurile ușor umbrite arată nodurile care au fost vizitate în timpul procesului de inserare.

![Figura 2: Inserarea unui nod cu cheia = 19](pictures/trees-and-tree-algorithms/bstput.png "Figura 6.14.6. Figura 2: Inserarea unui nod cu cheia = 19")

### Verifică-te {#self-check-2}

**1.** Q-1: Care dintre arbori arată un arbore binar de căutare corect, știind că cheile au fost inserate în următoarea ordine: 5, 30, 2, 40, 25, 4.

- A. ![Figura](pictures/trees-and-tree-algorithms/bintree_a.png)
- B. ![Figura](pictures/trees-and-tree-algorithms/bintree_b.png)
- C. ![Figura](pictures/trees-and-tree-algorithms/bintree_c.png)

> [!NOTE] Răspuns
> Răspunsul corect: B.
>
> - A. Amintește-ți: pornind de la rădăcină, cheile mai mici decât rădăcina trebuie să fie în subarborele stâng, iar cheile mai mari decât rădăcina merg în subarborele drept.
> - B. Bravo.
> - C. Acesta arată ca un arbore binar care îndeplinește proprietatea de arbore complet necesară pentru un heap.

Odată construit arborele, următoarea sarcină este să implementăm obținerea valorii pentru o cheie dată. Metoda `get` este chiar mai ușoară decât metoda `put`, pentru că doar caută recursiv în arbore până ajunge la o frunză care nu se potrivește sau găsește o cheie care se potrivește. Când găsește o cheie care se potrivește, returnează valoarea stocată în payload-ul nodului.

[Listing 6.14.7](#614-search-tree-implementation) arată codul pentru `get` și `_get`. Codul de căutare din metoda `_get` folosește aceeași logică pentru alegerea copilului stâng sau drept ca metoda `_put`. Observă că metoda `_get` returnează un `TreeNode` către `get`; asta permite ca `_get` să fie folosită ca metodă ajutătoare flexibilă de alte metode ale lui `BinarySearchTree`, care ar putea avea nevoie să folosească și alte date din `TreeNode` în afară de payload.

```text title="Listing 6.14.7."
def get(self, key):
    if self.root:
        result = self._get(key, self.root)
        if result:
            return result.value
    return None

def _get(self, key, current_node):
    if not current_node:
        return None
    if current_node.key == key:
        return current_node
    elif key < current_node.key:
        return self._get(key, current_node.left_child)
    else:
        return self._get(key, current_node.right_child)
```

Implementând metoda `__getitem__` putem scrie o instrucțiune Python care arată exact ca și cum am accesa un dicționar, deși de fapt folosim un arbore binar de căutare, de exemplu `z = my_zip_tree["Fargo"]`. Cum poți vedea în [Listing 6.14.8](#614-search-tree-implementation), tot ce face metoda `__getitem__` este să apeleze `get`.

```text title="Listing 6.14.8."
def __getitem__(self, key):
    return self.get(key)
```

Folosind `get`, putem implementa operația `in` scriind o metodă `__contains__` pentru `BinarySearchTree`. Metoda `__contains__` va apela pur și simplu `get` și va returna `True` dacă `get` returnează o valoare sau `False` dacă returnează `None`. Codul pentru `__contains__` este arătat în [Listing 6.14.9](#614-search-tree-implementation).

```text title="Listing 6.14.9."
def __contains__(self, key):
    return bool(self._get(key, self.root))
```

Amintește-ți că `__contains__` supraîncarcă operatorul `in` și ne permite să scriem instrucțiuni precum `"Northfield" in my_zip_tree`.

În fine, ne îndreptăm atenția spre cea mai dificilă operație pe arborele binar de căutare, ștergerea unei chei (vezi [Listing 6.14.10](#614-search-tree-implementation)). Prima sarcină este să găsim nodul de șters, căutând în arbore. Dacă arborele are mai mult de un nod, căutăm folosind metoda `_get` ca să găsim nodul `TreeNode` care trebuie eliminat. Dacă arborele are un singur nod, asta înseamnă că eliminăm rădăcina arborelui, dar tot trebuie să verificăm că cheia rădăcinii se potrivește cu cheia care trebuie ștearsă. În ambele cazuri, dacă cheia nu este găsită, operatorul `del` ridică o eroare.

```text title="Listing 6.14.10."
def delete(self, key):
    if self.size > 1:
        node_to_remove = self._get(key, self.root)
        if node_to_remove:
            self._delete(node_to_remove)
            self.size = self.size - 1
        else:
            raise KeyError("Error, key not in tree")
    elif self.size == 1 and self.root.key == key:
        self.root = None
        self.size = self.size - 1
    else:
        raise KeyError("Error, key not in tree")
```

Odată ce am găsit nodul care conține cheia pe care vrem s-o ștergem, avem trei cazuri de luat în calcul:

1. Nodul de șters nu are copii (vezi [Figura 6.14.11](#bstdel1)).
2. Nodul de șters are un singur copil (vezi [Figura 6.14.12](#bstdel2)).
3. Nodul de șters are doi copii (vezi [Figura 6.14.13](#bstdel3)).

![Figura 3: Ștergerea nodului 16, un nod fără copii](pictures/trees-and-tree-algorithms/bstdel1.png "Figura 6.14.11. Figura 3: Ștergerea nodului 16, un nod fără copii")

![Figura 4: Ștergerea nodului 25, un nod care are un singur copil](pictures/trees-and-tree-algorithms/bstdel2.png "Figura 6.14.12. Figura 4: Ștergerea nodului 25, un nod care are un singur copil")

![Figura 5: Ștergerea nodului 5, un nod cu doi copii](pictures/trees-and-tree-algorithms/bstdel3.png "Figura 6.14.13. Figura 5: Ștergerea nodului 5, un nod cu doi copii")

Primul caz este simplu. Dacă nodul curent nu are copii, tot ce trebuie să facem este să ștergem nodul și să eliminăm referința la acest nod din părinte. Codul pentru acest caz este arătat în [Listing 6.14.14](#614-search-tree-implementation).

```text title="Listing 6.14.14."
if current_node.is_leaf():
    if current_node == current_node.parent.left_child:
        current_node.parent.left_child = None
    else:
        current_node.parent.right_child = None
```

Al doilea caz este doar puțin mai complicat. Dacă un nod are un singur copil, putem pur și simplu să promovăm copilul ca să ia locul părintelui său. Codul pentru acest caz este arătat în [Listing 6.14.15](#614-search-tree-implementation). Când te uiți la acest cod, vei vedea că sunt șase cazuri de luat în calcul. Pentru că aceste cazuri sunt simetrice în funcție de existența unui copil stâng sau drept, vom discuta doar cazul în care nodul curent are un copil stâng. Decizia se ia după cum urmează:

1. Dacă nodul curent este un copil stâng, trebuie doar să actualizăm referința la părinte a copilului stâng ca să indice spre părintele nodului curent, apoi să actualizăm referința la copilul stâng a părintelui ca să indice spre copilul stâng al nodului curent.
2. Dacă nodul curent este un copil drept, trebuie doar să actualizăm referința la părinte a copilului stâng ca să indice spre părintele nodului curent, apoi să actualizăm referința la copilul drept a părintelui ca să indice spre copilul stâng al nodului curent.
3. Dacă nodul curent nu are părinte, el trebuie să fie rădăcina. În acest caz vom înlocui doar datele `key`, `value`, `left_child` și `right_child`, apelând metoda `replace_value` pe rădăcină.

```text title="Listing 6.14.15."
else:  # removing a node with one child
    if current_node.get_left_child():
        if current_node.is_left_child():
            current_node.left_child.parent = current_node.parent
            current_node.parent.left_child = current_node.left_child
        elif current_node.is_right_child():
            current_node.left_child.parent = current_node.parent
            current_node.parent.right_child = current_node.left_child
        else:
            current_node.replace_value(
                current_node.left_child.key,
                current_node.left_child.value,
                current_node.left_child.left_child,
                current_node.left_child.right_child,
            )
    else:
        if current_node.is_left_child():
            current_node.right_child.parent = current_node.parent
            current_node.parent.left_child = current_node.right_child
        elif current_node.is_right_child():
            current_node.right_child.parent = current_node.parent
            current_node.parent.right_child = current_node.right_child
        else:
            current_node.replace_value(
                current_node.right_child.key,
                current_node.right_child.value,
                current_node.right_child.left_child,
                current_node.right_child.right_child,
            )
```

Al treilea caz este cel mai greu de tratat. Dacă un nod are doi copii, e puțin probabil că putem pur și simplu să promovăm unul dintre ei ca să ia locul nodului. Putem totuși să căutăm în arbore un nod care poate fi folosit ca să-l înlocuiască pe cel care urmează să fie șters. Avem nevoie de un nod care să păstreze relațiile de arbore binar de căutare pentru ambii subarbori existenți, stâng și drept. Nodul care face asta este nodul care are următoarea cheie ca mărime din arbore. Numim acest nod **succesor** și ne vom uita în curând la un mod de a găsi succesorul. Succesorul are garantat cel mult un copil, așa că știm cum să-l eliminăm folosind cele două cazuri de ștergere pe care le-am implementat deja. Odată eliminat succesorul, îl punem pur și simplu în arbore în locul nodului de șters. Codul care tratează al treilea caz este arătat în [Listing 6.14.16](#614-search-tree-implementation).

În [Listing 6.14.16](#614-search-tree-implementation) folosim metodele ajutătoare `find_successor` și `splice_out` ca să găsim și să eliminăm succesorul. Motivul pentru care folosim `splice_out` este că merge direct la nodul pe care vrem să-l scoatem și face modificările potrivite. Am putea apela `delete` recursiv, dar atunci am pierde timp căutând din nou nodul cu cheia.

```text title="Listing 6.14.16."
elif current_node.has_children():  # removing a node with two children
    successor = current_node.find_successor()
    successor.splice_out()
    current_node.key = successor.key
    current_node.value = successor.value
```

Codul care găsește succesorul este arătat mai jos (vezi [Listing 6.14.17](#614-search-tree-implementation)) și, cum poți vedea, este o metodă a clasei `TreeNode`. Acest cod se folosește de aceleași proprietăți ale arborilor binari de căutare care fac ca o parcurgere în inordine să afișeze nodurile din arbore de la cel mai mic la cel mai mare. Sunt trei cazuri de luat în calcul când căutăm succesorul:

1. Dacă nodul are un copil drept, succesorul este cea mai mică cheie din subarborele drept.
2. Dacă nodul nu are copil drept și este copilul stâng al părintelui său, atunci părintele este succesorul.
3. Dacă nodul este copilul drept al părintelui său și nu are el însuși copil drept, atunci succesorul acestui nod este succesorul părintelui său, excluzând acest nod.

Prima condiție este singura care contează pentru noi când ștergem un nod dintr-un arbore binar de căutare. Totuși, metoda `find_successor` are și alte utilizări, pe care le vom explora în exercițiile de la sfârșitul acestui capitol.

Metoda `find_min` este apelată ca să găsim cheia minimă dintr-un subarbore. Ar trebui să te convingi singur că cheia cu valoarea minimă din orice arbore binar de căutare este copilul cel mai din stânga al arborelui. De aceea metoda `find_min` urmează pur și simplu referințele `left_child` din fiecare nod al subarborelui până ajunge la un nod care nu are copil stâng.

```text title="Listing 6.14.17."
def find_successor(self):
    successor = None
    if self.right_child:
        successor = self.right_child.find_min()
    else:
        if self.parent:
            if self.is_left_child():
                successor = self.parent
            else:
                self.parent.right_child = None
                successor = self.parent.find_successor()
                self.parent.right_child = self
    return successor

def find_min(self):
    current = self
    while current.left_child:
        current = current.left_child
    return current

def splice_out(self):
    if self.is_leaf():
        if self.is_left_child():
            self.parent.left_child = None
        else:
            self.parent.right_child = None
    elif self.has_any_child():
        if self.left_child:
            if self.is_left_child():
                self.parent.left_child = self.left_child
            else:
                self.parent.right_child = self.left_child
            self.left_child.parent = self.parent
        else:
            if self.is_left_child():
                self.parent.left_child = self.right_child
            else:
                self.parent.right_child = self.right_child
            self.right_child.parent = self.parent
```

Putem implementa operatorul `del` scriind o metodă `__delete__` pentru `BinarySearchTree`, așa cum se vede în [Listing 6.14.18](#614-search-tree-implementation). Este o metodă de împachetare care ne permite să eliminăm o cheie din map scriind `del my_zip_tree["NYC"]`.

```text title="Listing 6.14.18."
def __delitem__(self, key):
    self.delete(key)
```

Mai trebuie să ne uităm la o ultimă metodă din interfața arborelui binar de căutare. Să presupunem că am vrea doar să iterăm în ordine peste toate cheile din arbore. Asta e cu siguranță ceva ce am făcut cu dicționarele, deci de ce nu și cu arborii? Știi deja cum să parcurgi în ordine un arbore binar, folosind algoritmul de parcurgere `inorder`. Totuși, scrierea unui iterator cere puțin mai multă muncă, pentru că un iterator ar trebui să returneze un singur nod de fiecare dată când este apelat.

Python ne oferă o funcție foarte puternică pe care s-o folosim când creăm un iterator. Funcția se numește `yield`. `yield` seamănă cu `return` prin faptul că returnează o valoare către cel care a apelat. Totuși, `yield` face și pasul în plus de a îngheța starea funcției, astfel încât data următoare când funcția este apelată, ea să continue execuția exact din punctul în care rămăsese. Funcțiile care creează obiecte peste care se poate itera se numesc *funcții generator*.

Codul pentru un iterator `inorder` al unui arbore binar este arătat în listing-ul următor. Uită-te atent la acest cod; la prima vedere ai putea crede că nu e recursiv. Totuși, amintește-ți că `__iter__` suprascrie operația `for ... in` pentru iterare, deci chiar este recursiv! Pentru că este recursiv peste instanțe `TreeNode`, metoda `__iter__` este definită în clasa `TreeNode`.

```text
def __iter__(self):
    if self:
        if self.left_child:
            for elem in self.left_child:
                yield elem
        yield self.key
        if self.right_child:
            for elem in self.right_child:
                yield elem
```

În acest punct poate vrei să descarci întregul fișier care conține versiunea completă a claselor `BinarySearchTree` și `TreeNode`.

```python
class TreeNode:
    def __init__(self, key, value, left=None, right=None, parent=None):
        self.key = key
        self.value = value
        self.left_child = left
        self.right_child = right
        self.parent = parent

    def is_left_child(self):
        return self.parent and self.parent.left_child is self

    def is_right_child(self):
        return self.parent and self.parent.right_child is self

    def is_root(self):
        return not self.parent

    def is_leaf(self):
        return not (self.right_child or self.left_child)

    def has_any_child(self):
        return self.right_child or self.left_child

    def has_children(self):
        return self.right_child and self.left_child

    def replace_value(self, key, value, left, right):
        self.key = key
        self.value = value
        self.left_child = left
        self.right_child = right
        if self.left_child:
            self.left_child.parent = self
        if self.right_child:
            self.right_child.parent = self

    def find_successor(self):
        successor = None
        if self.right_child:
            successor = self.right_child.find_min()
        else:
            if self.parent:
                if self.is_left_child():
                    successor = self.parent
                else:
                    self.parent.right_child = None
                    successor = self.parent.find_successor()
                    self.parent.right_child = self
        return successor

    def find_min(self):
        current = self
        while current.left_child:
            current = current.left_child
        return current

    def splice_out(self):
        if self.is_leaf():
            if self.is_left_child():
                self.parent.left_child = None
            else:
                self.parent.right_child = None
        elif self.has_any_child():
            if self.left_child:
                if self.is_left_child():
                    self.parent.left_child = self.left_child
                else:
                    self.parent.right_child = self.left_child
                self.left_child.parent = self.parent
            else:
                if self.is_left_child():
                    self.parent.left_child = self.right_child
                else:
                    self.parent.right_child = self.right_child
                self.right_child.parent = self.parent

    def __iter__(self):
        if self:
            if self.left_child:
                for elem in self.left_child:
                    yield elem
            yield self.key
            if self.right_child:
                for elem in self.right_child:
                    yield elem


class BinarySearchTree:
    def __init__(self):
        self.root = None
        self.size = 0

    def __len__(self):
        return self.size

    def __iter__(self):
        return self.root.__iter__()

    def put(self, key, value):
        if self.root:
            self._put(key, value, self.root)
        else:
            self.root = TreeNode(key, value)
        self.size = self.size + 1

    def _put(self, key, value, current_node):
        if key < current_node.key:
            if current_node.left_child:
                self._put(key, value, current_node.left_child)
            else:
                current_node.left_child = TreeNode(
                    key, value, parent=current_node
                )
        else:
            if current_node.right_child:
                self._put(key, value, current_node.right_child)
            else:
                current_node.right_child = TreeNode(
                    key, value, parent=current_node
                )

    def __setitem__(self, key, value):
        self.put(key, value)

    def get(self, key):
        if self.root:
            result = self._get(key, self.root)
            if result:
                return result.value
        return None

    def _get(self, key, current_node):
        if not current_node:
            return None
        if current_node.key == key:
            return current_node
        elif key < current_node.key:
            return self._get(key, current_node.left_child)
        else:
            return self._get(key, current_node.right_child)

    def __getitem__(self, key):
        return self.get(key)

    def __contains__(self, key):
        return bool(self._get(key, self.root))

    def delete(self, key):
        if self.size > 1:
            node_to_remove = self._get(key, self.root)
            if node_to_remove:
                self._delete(node_to_remove)
                self.size = self.size - 1
            else:
                raise KeyError("Error, key not in tree")
        elif self.size == 1 and self.root.key == key:
            self.root = None
            self.size = self.size - 1
        else:
            raise KeyError("Error, key not in tree")

    def _delete(self, current_node):
        if current_node.is_leaf():  # removing a leaf
            if current_node == current_node.parent.left_child:
                current_node.parent.left_child = None
            else:
                current_node.parent.right_child = None
        elif current_node.has_children():  # removing a node with two children
            successor = current_node.find_successor()
            successor.splice_out()
            current_node.key = successor.key
            current_node.value = successor.value
        else:  # removing a node with one child
            if current_node.left_child:
                if current_node.is_left_child():
                    current_node.left_child.parent = current_node.parent
                    current_node.parent.left_child = current_node.left_child
                elif current_node.is_right_child():
                    current_node.left_child.parent = current_node.parent
                    current_node.parent.right_child = current_node.left_child
                else:
                    current_node.replace_value(
                        current_node.left_child.key,
                        current_node.left_child.value,
                        current_node.left_child.left_child,
                        current_node.left_child.right_child,
                    )
            else:
                if current_node.is_left_child():
                    current_node.right_child.parent = current_node.parent
                    current_node.parent.left_child = current_node.right_child
                elif current_node.is_right_child():
                    current_node.right_child.parent = current_node.parent
                    current_node.parent.right_child = current_node.right_child
                else:
                    current_node.replace_value(
                        current_node.right_child.key,
                        current_node.right_child.value,
                        current_node.right_child.left_child,
                        current_node.right_child.right_child,
                    )

    def __delitem__(self, key):
        self.delete(key)


my_tree = BinarySearchTree()
my_tree["a"] = "a"
my_tree["q"] = "quick"
my_tree["b"] = "brown"
my_tree["f"] = "fox"
my_tree["j"] = "jumps"
my_tree["o"] = "over"
my_tree["t"] = "the"
my_tree["l"] = "lazy"
my_tree["d"] = "dog"

print(my_tree["q"])
print(my_tree["l"])
print("There are {} items in this tree".format(len(my_tree)))
my_tree.delete("a")
print("There are {} items in this tree".format(len(my_tree)))

for node in my_tree:
    print(my_tree[node], end=" ")
print()
```

## 6.15 Analiza arborelui de căutare {#615-search-tree-analysis}

Cu implementarea arborelui binar de căutare acum completă, vom face o analiză rapidă a metodelor pe care le-am implementat. Să ne uităm mai întâi la metoda `put`. Factorul care îi limitează performanța este înălțimea arborelui binar. Amintește-ți din secțiunea de vocabular că înălțimea unui arbore este numărul de muchii dintre rădăcină și cea mai adâncă frunză. Înălțimea este factorul limitativ pentru că, atunci când căutăm locul potrivit în care să inserăm un nod în arbore, va trebui să facem cel mult o comparație pe fiecare nivel al arborelui.

Cât de mare e probabil să fie înălțimea unui arbore binar? Răspunsul la această întrebare depinde de cum sunt adăugate cheile în arbore. Dacă cheile sunt adăugate într-o ordine aleatoare, înălțimea arborelui va fi în jur de $\log_2{n}$, unde $n$ este numărul de noduri din arbore. Asta pentru că, dacă cheile sunt distribuite aleator, cam jumătate dintre ele vor fi mai mici decât rădăcina și cam jumătate vor fi mai mari decât rădăcina. Amintește-ți că într-un arbore binar există un nod în rădăcină, două noduri pe nivelul următor și patru pe cel de după. Numărul de noduri de pe un anumit nivel este $2^d$, unde $d$ este adâncimea nivelului. Numărul total de noduri dintr-un arbore binar perfect echilibrat este $2^{h+1}-1$, unde $h$ reprezintă înălțimea arborelui.

Un arbore perfect echilibrat are același număr de noduri în subarborele stâng ca în subarborele drept. Într-un arbore binar echilibrat, performanța lui `put` în cazul cel mai rău este $O(\log_2{n})$, unde $n$ este numărul de noduri din arbore. Observă că aceasta este relația inversă față de calculul din paragraful anterior. Deci $\log_2{n}$ ne dă înălțimea arborelui și reprezintă numărul maxim de comparații pe care va trebui să le facă `put` când caută locul potrivit în care să insereze un nod nou.

Din păcate, e posibil să construim un arbore de căutare care are înălțimea $n$ pur și simplu inserând cheile în ordine sortată! Un exemplu este arătat în [Figura 6.15.1](#skewedtree). În acest caz, performanța metodei `put` este $O(n)$.

![Figura 6: Un arbore binar de căutare dezechilibrat ar avea o performanță slabă](pictures/trees-and-tree-algorithms/skewedTree.png "Figura 6.15.1. Figura 6: Un arbore binar de căutare dezechilibrat ar avea o performanță slabă")

Acum că înțelegi că performanța metodei `put` este limitată de înălțimea arborelui, probabil poți ghici că și celelalte metode, `get`, `in` și `del`, sunt limitate la fel. Pentru că `get` caută cheia în arbore, în cazul cel mai rău se caută în arbore până la bază și nu se găsește nicio cheie. La prima vedere, `del` ar putea părea mai complicată, pentru că poate fi nevoie să caute succesorul înainte ca operația de ștergere să se poată termina. Dar amintește-ți că, în scenariul cel mai rău, și găsirea succesorului costă tot înălțimea arborelui, ceea ce înseamnă că ai dubla pur și simplu munca. Pentru că dublarea este un factor constant, nu schimbă analiza în cazul cel mai rău, $O(n)$, pentru un arbore neechilibrat.

## 6.16 Arbori binari de căutare echilibrați {#616-balanced-binary-search-trees}

În secțiunea anterioară ne-am uitat la construirea unui arbore binar de căutare. Cum am aflat, performanța arborelui binar de căutare se poate degrada până la $O(n)$ pentru operații precum `get` și `put` atunci când arborele devine neechilibrat. În această secțiune ne vom uita la un tip special de arbore binar de căutare care se asigură automat că arborele rămâne echilibrat tot timpul. Acest arbore se numește **arbore AVL** și poartă numele inventatorilor lui: G.M. Adelson-Velskii și E.M. Landis.

Un arbore AVL implementează tipul abstract de date Map exact ca un arbore binar de căutare obișnuit; singura diferență este în performanța arborelui. Ca să implementăm arborele nostru AVL, trebuie să ținem evidența unui **factor de echilibru** pentru fiecare nod din arbore. Facem asta uitându-ne la înălțimile subarborilor stâng și drept ai fiecărui nod. Mai formal, definim factorul de echilibru al unui nod ca diferența dintre înălțimea subarborelui stâng și înălțimea subarborelui drept.

$$
balance\_factor = height(left\_subtree) - height(right\_subtree)
$$

Folosind definiția factorului de echilibru dată mai sus, spunem că un subarbore este înclinat spre stânga dacă factorul de echilibru este mai mare decât zero. Dacă factorul de echilibru este mai mic decât zero, atunci subarborele este înclinat spre dreapta. Dacă factorul de echilibru este zero, atunci arborele este perfect echilibrat. Ca să implementăm un arbore AVL și să ne bucurăm de avantajul unui arbore echilibrat, vom considera că un arbore este echilibrat dacă factorul de echilibru este -1, 0 sau 1. Odată ce factorul de echilibru al unui nod din arbore iese din acest interval, vom avea nevoie de o procedură care să readucă arborele în echilibru. [Figura 6.16.1](#unbalanced) arată un exemplu de arbore neechilibrat, înclinat spre dreapta, și factorii de echilibru ai fiecărui nod.

![Figura 1: Un arbore neechilibrat, înclinat spre dreapta, cu factorii de echilibru](pictures/trees-and-tree-algorithms/unbalanced.png "Figura 6.16.1. Figura 1: Un arbore neechilibrat, înclinat spre dreapta, cu factorii de echilibru")

## 6.17 Performanța arborelui AVL {#617-avl-tree-performance}

Înainte să mergem mai departe, să ne uităm la rezultatul impunerii acestei noi cerințe pentru factorul de echilibru. Afirmația noastră este că, asigurându-ne că un arbore are mereu un factor de echilibru de -1, 0 sau 1, putem obține o performanță Big-O mai bună pentru operațiile cheie. Să începem prin a ne gândi cum schimbă această condiție de echilibru arborele din cazul cel mai rău. Avem două posibilități de luat în calcul: un arbore înclinat spre stânga și un arbore înclinat spre dreapta. Dacă luăm în calcul arbori de înălțime 0, 1, 2 și 3, [Figura 6.17.1](#worstavl) ilustrează cel mai neechilibrat arbore înclinat spre stânga posibil după noile reguli.

![Figura 2: Arbori AVL înclinați spre stânga, în cazul cel mai rău](pictures/trees-and-tree-algorithms/worstAVL.png "Figura 6.17.1. Figura 2: Arbori AVL înclinați spre stânga, în cazul cel mai rău")

Uitându-ne la numărul total de noduri din arbore, vedem că pentru un arbore de înălțime 0 există 1 nod, pentru un arbore de înălțime 1 există $1 + 1 = 2$ noduri, pentru un arbore de înălțime 2 există $1 + 1 + 2 = 4$, iar pentru un arbore de înălțime 3 există $1 + 2 + 4 = 7$. Mai general, tiparul pe care îl vedem pentru numărul de noduri dintr-un arbore de înălțime $h$ ($N_h$) este:

$$
N_h = 1 + N_{h-1} + N_{h-2}
$$

Această recurență ți se poate părea cunoscută, pentru că seamănă foarte mult cu șirul lui Fibonacci. Putem folosi acest fapt ca să deducem o formulă pentru înălțimea unui arbore AVL, dacă știm numărul de noduri din arbore. Amintește-ți că, pentru șirul lui Fibonacci, al $i^{th}$-lea număr Fibonacci este dat de:

$$
\begin{aligned}
F_0 & = 0 \\
F_1 & = 1 \\
F_i & = F_{i-1} + F_{i-2}  \text{ for all } i \ge 2
\end{aligned}
$$

Un rezultat matematic important este că, pe măsură ce numerele din șirul lui Fibonacci devin tot mai mari, raportul $F_i / F_{i-1}$ se apropie tot mai mult de secțiunea de aur $\Phi$, definită ca $\Phi = \frac{1 + \sqrt{5}}{2}$. Poți consulta o carte de matematică dacă vrei să vezi o deducere a ecuației anterioare. Noi vom folosi pur și simplu această ecuație ca să aproximăm $F_i$ prin $F_i = \Phi^i/\sqrt{5}$. Dacă folosim această aproximare, putem rescrie ecuația pentru $N_h$ astfel:

$$
N_h = F_{h+3} - 1, h \ge 1
$$

Înlocuind termenul Fibonacci cu aproximarea lui prin secțiunea de aur, obținem:

$$
N_h = \frac{\Phi^{h+2}}{\sqrt{5}} - 1
$$

Dacă rearanjăm termenii, logaritmăm în baza 2 ambele părți și apoi rezolvăm pentru $h$, obținem următoarea deducere:

$$
\begin{aligned}
\log{N_h+1} &  = (h+2)\log{\Phi} - \frac{1}{2} \log{5} \\
h & = \frac{\log{(N_h+1)} - 2 \log{\Phi} + \frac{1}{2} \log{5}}{\log{\Phi}} \\
h &  = 1.44 \log{N_h}
\end{aligned}
$$

Această deducere ne arată că, în orice moment, înălțimea arborelui nostru AVL este egală cu o constantă (1.44) înmulțită cu logaritmul numărului de noduri din arbore. Asta e o veste foarte bună pentru căutarea în arborele nostru AVL, pentru că limitează căutarea la $O(\log{n})$.

## 6.18 Implementarea arborelui AVL {#618-avl-tree-implementation}

Acum că am demonstrat că menținerea unui arbore AVL în echilibru va aduce o îmbunătățire mare a performanței, să vedem cum vom completa procedura de inserare a unei chei noi în arbore. Pentru că toate cheile noi sunt inserate în arbore ca frunze și știm că factorul de echilibru al unei frunze noi este zero, nu există cerințe noi pentru nodul care tocmai a fost inserat. Dar, odată adăugată frunza nouă, trebuie să actualizăm factorul de echilibru al părintelui ei. Felul în care această frunză nouă afectează factorul de echilibru al părintelui depinde de faptul că frunza este copil stâng sau copil drept. Dacă nodul nou este un copil drept, factorul de echilibru al părintelui va scădea cu unu. Dacă nodul nou este un copil stâng, factorul de echilibru al părintelui va crește cu unu. Această regulă poate fi aplicată recursiv bunicului nodului nou și, posibil, fiecărui strămoș, până la rădăcina arborelui. Pentru că aceasta este o procedură recursivă, să examinăm cele două cazuri de bază pentru actualizarea factorilor de echilibru:

- Apelul recursiv a ajuns la rădăcina arborelui.
- Factorul de echilibru al părintelui a fost ajustat la zero. Ar trebui să te convingi singur că, odată ce un subarbore are factorul de echilibru zero, echilibrul nodurilor strămoși nu se mai schimbă.

Vom implementa arborele AVL ca subclasă a lui `BinarySearchTree`. Pentru început, vom suprascrie metoda `_put` și vom scrie o metodă ajutătoare nouă, `update_balance`. Aceste metode sunt arătate în [Listing 6.18.1](#618-avl-tree-implementation). Vei observa că definiția lui `_put` este exact aceeași ca la arborii binari de căutare simpli, în afară de apelurile adăugate la `update_balance` de pe liniile 9 și 17.

```python title="Listing 6.18.1."
def _put(self, key, value, current_node):
    if key < current_node.key:
        if current_node.left_child:
            self._put(key, value, current_node.left_child)
        else:
            current_node.left_child = AVLTreeNode(
                key, value, 0, parent=current_node
            )
            self.update_balance(current_node.left_child)
    else:
        if current_node.right_child:
            self._put(key, value, current_node.right_child)
        else:
            current_node.right_child = AVLTreeNode(
                key, value, 0, parent=current_node
            )
            self.update_balance(current_node.right_child)

def update_balance(self, node):
    if node.balance_factor > 1 or node.balance_factor < -1:
        self.rebalance(node)
        return
    if node.parent:
        if node.is_left_child():
            node.parent.balance_factor += 1
        elif node.is_right_child():
            node.parent.balance_factor -= 1

        if node.parent.balance_factor != 0:
            self.update_balance(node.parent)
```

Noua metodă `update_balance` este locul unde se face cea mai mare parte a muncii. Ea implementează procedura recursivă pe care tocmai am descris-o. Mai întâi verifică dacă nodul curent este destul de dezechilibrat încât să ceară reechilibrare (linia 20). Dacă e așa, se face reechilibrarea și nu mai e nevoie de alte actualizări ale părinților. Dacă nodul curent nu cere reechilibrare, atunci se ajustează factorul de echilibru al părintelui. Dacă factorul de echilibru al părintelui este diferit de zero, algoritmul continuă să urce în arbore spre rădăcină, apelând recursiv `update_balance` pe părinte.

Când e necesară o reechilibrare a arborelui, cum o facem? Reechilibrarea eficientă este cheia pentru ca arborele AVL să funcționeze bine fără să sacrificăm performanța. Ca să readucem un arbore AVL în echilibru, vom face una sau mai multe **rotații** asupra arborelui.

Ca să înțelegem ce este o rotație, să ne uităm la un exemplu foarte simplu. Ia arborele din jumătatea stângă a [Figurii 6.18.2](#simpleunbalanced). Acest arbore este dezechilibrat, cu un factor de echilibru de -2. Ca să aducem acest arbore în echilibru, vom folosi o rotație la stânga în jurul subarborelui cu rădăcina în nodul A.

![Figura 3: Transformarea unui arbore neechilibrat folosind o rotație la stânga](pictures/trees-and-tree-algorithms/simpleunbalanced.png "Figura 6.18.2. Figura 3: Transformarea unui arbore neechilibrat folosind o rotație la stânga")

Ca să facem o rotație la stânga, în esență facem următoarele:

1. Promovăm copilul drept (B) ca să devină rădăcina subarborelui.
2. Mutăm vechea rădăcină (A) ca să devină copilul stâng al noii rădăcini.
3. Dacă noua rădăcină (B) are deja un copil stâng, îl facem copilul drept al noului copil stâng (A). Notă: pentru că noua rădăcină (B) era copilul drept al lui A, copilul drept al lui A este garantat gol în acest punct. Asta ne permite să adăugăm un nod nou ca și copil drept fără alte considerații.

Deși această procedură este destul de ușoară ca idee, detaliile codului sunt puțin înșelătoare, pentru că trebuie să mutăm lucrurile exact în ordinea potrivită, astfel încât toate proprietățile unui arbore binar de căutare să fie păstrate. Mai mult, trebuie să ne asigurăm că actualizăm cum trebuie toți pointerii spre părinte.

Hai să ne uităm la un arbore puțin mai complicat, ca să ilustrăm rotația la dreapta. Partea stângă a [Figurii 6.18.3](#rightrotate1) arată un arbore înclinat spre stânga, cu factorul de echilibru 2 la rădăcină.

![Figura 4: Transformarea unui arbore dezechilibrat cu o rotație la dreapta](pictures/trees-and-tree-algorithms/rightrotate1.png "Figura 6.18.3. Figura 4: Transformarea unui arbore dezechilibrat cu o rotație la dreapta")

Ca să facem o rotație la dreapta, facem în esență următoarele:

1. Promovăm copilul stâng (C) ca rădăcină a subarborelui.
2. Mutăm vechea rădăcină (E) ca să fie copilul drept al noii rădăcini.
3. Dacă noua rădăcină (C) are deja un copil drept (D), îl facem copilul stâng al noului copil drept (E). Notă: pentru că noua rădăcină (C) era copilul stâng al lui E, copilul stâng al lui E este sigur gol în acest moment. Asta ne permite să adăugăm un nod nou drept copil stâng fără alte precauții.

Acum că ai văzut rotațiile și ai ideea de bază despre cum funcționează o rotație, hai să ne uităm la cod. [Listing 6.18.4](#618-avl-tree-implementation) arată codul pentru rotația la stânga (metoda `rotate_right` este simetrică cu `rotate_left`, așa că îți lăsăm ție studiul codului pentru `rotate_right`). La linia 2 creăm o variabilă temporară care ține evidența noii rădăcini a subarborelui. Cum am spus mai devreme, noua rădăcină este copilul drept al rădăcinii anterioare. Acum că o referință la copilul drept a fost păstrată în această variabilă temporară, înlocuim copilul drept al vechii rădăcini cu copilul stâng al celei noi.

Pasul următor este să ajustăm pointerii spre părinte ai celor două noduri. Dacă `new_root` are un copil stâng, atunci noul părinte al copilului stâng devine vechea rădăcină. Părintele noii rădăcini devine părintele vechii rădăcini. Dacă vechea rădăcină era rădăcina întregului arbore, atunci trebuie să facem ca rădăcina arborelui să indice spre această nouă rădăcină. Altfel, dacă vechea rădăcină este un copil stâng, schimbăm copilul stâng al părintelui ca să indice spre noua rădăcină; altfel schimbăm copilul drept al părintelui ca să indice spre noua rădăcină. (liniile 10-13). În fine, facem ca părintele vechii rădăcini să fie noua rădăcină. Este multă contabilitate complicată, așa că te încurajăm să urmărești pas cu pas această funcție uitându-te la [Figura 6.18.2](#simpleunbalanced).

```python title="Listing 6.18.4."
def rotate_left(self, rotation_root):
    new_root = rotation_root.right_child
    rotation_root.right_child = new_root.left_child
    if new_root.left_child:
        new_root.left_child.parent = rotation_root
    new_root.parent = rotation_root.parent
    if rotation_root.is_root():
        self._root = new_root
    else:
        if rotation_root.is_left_child():
            rotation_root.parent.left_child = new_root
        else:
            rotation_root.parent.right_child = new_root
    new_root.left_child = rotation_root
    rotation_root.parent = new_root
    rotation_root.balance_factor = (
        rotation_root.balance_factor + 1 - min(new_root.balance_factor, 0)
    )
    new_root.balance_factor = (
        new_root.balance_factor + 1 + max(rotation_root.balance_factor, 0)
    )
```

În fine, liniile 16-21 cer niște explicații. În aceste linii actualizăm factorii de echilibru ai vechii și ai noii rădăcini. Pentru că toate celelalte mutări mută subarbori întregi, factorii de echilibru ai tuturor celorlalte noduri nu sunt afectați de rotație. Dar cum putem actualiza factorii de echilibru fără să recalculăm complet înălțimile noilor subarbori? [Figura 6.18.5](#bfderive) și deducția de mai jos ar trebui să te convingă că aceste linii sunt corecte.

![Figura 5: O rotație la stânga](pictures/trees-and-tree-algorithms/bfderive.png "Figura 6.18.5. Figura 5: O rotație la stânga")

[Figura 6.18.5](#bfderive) arată o rotație la stânga. B și D sunt nodurile pivot, iar A, C, E sunt subarborii lor. Fie $h_x$ înălțimea unui anumit subarbore cu rădăcina în nodul $x$. Prin definiție știm următoarele:

$$
\begin{aligned}
new\_bal(B) = h_A - h_C \\
old\_bal(B) = h_A - h_D
\end{aligned}
$$

Dar știm că vechea înălțime a lui D poate fi scrisă și ca $1 + max(h_C, h_E)$, adică înălțimea lui D este cu unu mai mare decât înălțimea maximă a celor doi copii ai săi. Amintește-ți că $h_C$ și $h_E$ nu s-au schimbat. Așa că hai să înlocuim asta în a doua ecuație, ceea ce ne dă

$old\_bal(B) = h_A - (1 + max(h_C,h_E))$

apoi să scădem cele două ecuații. Pașii următori fac scăderea și folosesc puțină algebră ca să simplifice ecuația pentru $new\_bal(B)$.

$$
\begin{aligned}
new\_bal(B) - old\_bal(B) = h_A - h_C - (h_A - (1 + max(h_C,h_E))) \\
new\_bal(B) - old\_bal(B) = h_A - h_C - h_A + (1 + max(h_C,h_E)) \\
new\_bal(B) - old\_bal(B) = h_A  - h_A + 1 + max(h_C,h_E) - h_C  \\
new\_bal(B) - old\_bal(B) =  1 + max(h_C,h_E) - h_C
\end{aligned}
$$

Apoi vom muta $old\_bal(B)$ în partea dreaptă a ecuației și vom folosi faptul că $max(a,b)-c = max(a-c, b-c)$.

$$
\begin{aligned}
new\_bal(B) = old\_bal(B) + 1 + max(h_C - h_C ,h_E - h_C) \\
\end{aligned}
$$

Dar $h_E - h_C$ este același lucru cu $-old\_bal(D)$. Așa că putem folosi o altă identitate, care spune că $max(-a,-b) = -min(a,b)$. Astfel putem termina deducția pentru $new\_bal(B)$ cu pașii următori:

$$
\begin{aligned}
new\_bal(B) = old\_bal(B) + 1 + max(0 , -old\_bal(D)) \\
new\_bal(B) = old\_bal(B) + 1 - min(0 , old\_bal(D)) \\
\end{aligned}
$$

Acum avem toate părțile în termeni pe care îi cunoaștem deja. Dacă ne amintim că B este `rotation_root` și D este `new_root`, vedem că asta corespunde exact instrucțiunii de la liniile 16-18 din [Listing 6.18.4](#618-avl-tree-implementation), adică:

```python
rotation_root.balance_factor = (
    rotation_root.balance_factor + 1 - min(new_root.balance_factor, 0)
)
```

O deducție asemănătoare ne dă ecuația pentru nodul D actualizat, precum și factorii de echilibru după o rotație la dreapta. Pe acestea ți le lăsăm ca exercițiu.

Acum ai putea crede că am terminat. Știm cum să facem rotațiile la stânga și la dreapta și știm când trebuie să facem o rotație la stânga sau la dreapta. Dar uită-te la [Figura 6.18.6](#hardunbalanced). Pentru că nodul A are factorul de echilibru -2, ar trebui să facem o rotație la stânga. Dar ce se întâmplă când facem rotația la stânga în jurul lui A?

![Figura 6: Un arbore dezechilibrat care e mai greu de echilibrat](pictures/trees-and-tree-algorithms/hardunbalanced.png "Figura 6.18.6. Figura 6: Un arbore dezechilibrat care e mai greu de echilibrat")

[Figura 6.18.7](#badrotate) ne arată că după rotația la stânga suntem acum dezechilibrați în cealaltă parte. Dacă facem o rotație la dreapta ca să corectăm situația, ne întoarcem exact de unde am plecat.

![Figura 7: După o rotație la stânga, arborele este dezechilibrat în cealaltă direcție](pictures/trees-and-tree-algorithms/badrotate.png "Figura 6.18.7. Figura 7: După o rotație la stânga, arborele este dezechilibrat în cealaltă direcție")

Ca să corectăm această problemă, trebuie să folosim următorul set de reguli:

1. Dacă un subarbore are nevoie de o rotație la stânga ca să fie echilibrat, verifică întâi factorul de echilibru al copilului drept. Dacă copilul drept este înclinat spre stânga, fă o rotație la dreapta pe copilul drept, urmată de rotația la stânga inițială.
2. Dacă un subarbore are nevoie de o rotație la dreapta ca să fie echilibrat, verifică întâi factorul de echilibru al copilului stâng. Dacă copilul stâng este înclinat spre dreapta, fă o rotație la stânga pe copilul stâng, urmată de rotația la dreapta inițială.

[Figura 6.18.8](#rotatelr) arată cum rezolvă aceste reguli dilema pe care am întâlnit-o în [Figura 6.18.6](#hardunbalanced) și în [Figura 6.18.7](#badrotate). Dacă începem cu o rotație la dreapta în jurul nodului C, arborele ajunge într-o poziție în care rotația la stânga în jurul lui A echilibrează din nou întregul subarbore.

![Figura 8: O rotație la dreapta urmată de o rotație la stânga](pictures/trees-and-tree-algorithms/rotatelr.png "Figura 6.18.8. Figura 8: O rotație la dreapta urmată de o rotație la stânga")

Codul care implementează aceste reguli se găsește în metoda noastră `rebalance`, arătată în [Listing 6.18.9](#618-avl-tree-implementation). Regula numărul 1 de mai sus este implementată de instrucțiunea `if` care începe la linia 2. Regula numărul 2 este implementată de instrucțiunea `elif` care începe la linia 8.

```python title="Listing 6.18.9."
def rebalance(self, node):
    if node.balance_factor < 0:
        if node.right_child.balance_factor > 0:
            self.rotate_right(node.right_child)
            self.rotate_left(node)
        else:
            self.rotate_left(node)
    elif node.balance_factor > 0:
        if node.left_child.balance_factor < 0:
            self.rotate_left(node.left_child)
            self.rotate_right(node)
        else:
            self.rotate_right(node)
```

[Secțiunea 6.21](#621-key-terms) îți oferă ocazia să echilibrezi un arbore care are nevoie de o rotație la stânga urmată de una la dreapta. În plus, întrebările de discuție îți oferă ocazia să echilibrezi câțiva arbori puțin mai complicați decât arborele din [Figura 6.18.8](#rotatelr).

Păstrând arborele echilibrat în orice moment, ne putem asigura că metoda `get` va rula în timp de ordinul $O(log_2(n))$. Întrebarea este însă cu ce cost pentru metoda `put`? Hai să descompunem asta în operațiile făcute de `put`. Pentru că un nod nou este inserat ca frunză, actualizarea factorilor de echilibru ai tuturor părinților va cere cel mult $log_2(n)$ operații, câte una pentru fiecare nivel al arborelui. Dacă se descoperă că un subarbore este dezechilibrat, sunt necesare cel mult două rotații ca să echilibrăm din nou arborele. Dar fiecare rotație lucrează în timp $O(1)$, așa că și operația `put` rămâne $O(log_2(n))$.

În acest punct am implementat un arbore AVL funcțional, cu excepția cazului în care ai nevoie să poți șterge un nod. Îți lăsăm ca exercițiu ștergerea nodului și actualizarea și reechilibrarea care urmează.

## 6.19 Rezumatul implementărilor tipului abstract Map {#619-summary-of-map-adt-implementations}

În ultimele două capitole ne-am uitat la mai multe structuri de date care pot fi folosite ca să implementăm tipul abstract de date map: o căutare binară într-o listă, un tabel hash, un arbore binar de căutare și un arbore binar de căutare echilibrat. Ca să încheiem această secțiune, hai să rezumăm performanța fiecărei structuri de date pentru operațiile cheie definite de TAD-ul map (vezi [Tabelul 6.19.1](#619-summary-of-map-adt-implementations)).

**Tabelul 6.19.1.** Tabelul 1: Comparația performanței diferitelor implementări ale map-ului

| operația | Listă sortată | Tabel hash | Arbore binar de căutare | Arbore AVL |
| --- | --- | --- | --- | --- |
| `put` | $O(n)$ | $O(1)$ | $O(n)$ | $O(\log_2{n})$ |
| `get` | $O(\log_2{n})$ | $O(1)$ | $O(n)$ | $O(\log_2{n})$ |
| `in` | $O(\log_2{n})$ | $O(1)$ | $O(n)$ | $O(\log_2{n})$ |
| `del` | $O(n)$ | $O(1)$ | $O(n)$ | $O(\log_2{n})$ |

## 6.20 Rezumat {#620-summary}

În acest capitol ne-am uitat la structura de date arbore, care ne permite să scriem mulți algoritmi interesanți. Am studiat algoritmi care folosesc diverse tipuri de arbori ca să facă următoarele:

- Un arbore binar pentru parsarea și evaluarea expresiilor.
- Un arbore binar pentru implementarea TAD-ului map.
- Un arbore binar echilibrat (arbore AVL) pentru implementarea TAD-ului map.
- Un arbore binar pentru implementarea unui min-heap.
- Un min-heap folosit pentru implementarea unei cozi de priorități.

## 6.21 Termeni cheie {#621-key-terms}

**Tabelul 6.21.1.**

|  |  |  |
| --- | --- | --- |
| arbore AVL | înălțime | parcurgere în postordine |
| factor de echilibru | parcurgere în inordine | parcurgere în preordine |
| heap binar | frunză | coadă de priorități |
| arbore binar de căutare | nivel | rădăcină |
| arbore binar | map | rotație |
| proprietatea BST | min-heap/max-heap | frate |
| copil / copii | nod | subarbore |
| arbore binar complet | părinte | succesor |
| muchie | arbore de parsare | arbore |
| proprietatea de ordine a heap-ului | drum | parcurgerea arborelui |
