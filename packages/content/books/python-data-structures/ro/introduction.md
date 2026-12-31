# 1 Introducere {#1-introduction}

## 1.1 Obiective {#11-objectives}

- Să recapitulăm ideile de bază din informatică, programare și rezolvarea de probleme.
- Să înțelegem abstractizarea și rolul pe care îl are în procesul de rezolvare a problemelor.
- Să înțelegem și să implementăm noțiunea de tip abstract de date.
- Să recapitulăm limbajul de programare Python.

## 1.2 Primii pași {#12-getting-started}

Felul în care ne gândim la programare s-a schimbat mult în anii care au trecut de când primele calculatoare electronice aveau nevoie de cabluri și comutatoare ca să transmită instrucțiunile de la om la mașină. Ca în multe alte aspecte ale societății, schimbările din tehnologia de calcul le oferă informaticienilor tot mai multe unelte și platforme pe care să-și practice meseria. Progrese precum procesoarele mai rapide, rețelele de mare viteză și memoriile de capacitate mare au creat o spirală a complexității prin care informaticienii trebuie să-și găsească drumul. În toată această evoluție rapidă, un principiu de bază al informaticii a rămas neschimbat: ea se ocupă de folosirea calculatoarelor pentru a rezolva probleme.

Fără îndoială, ai petrecut destul timp învățând bazele rezolvării de probleme și sperăm că ai încredere în capacitatea ta de a lua enunțul unei probleme și de a găsi o soluție. Ai aflat și că scrierea programelor este adesea grea. Complexitatea problemelor mari și complexitatea soluțiilor lor pot ajunge să umbrească ideile fundamentale legate de procesul de rezolvare a problemelor.

Acest capitol pune accent pe două domenii importante pentru restul cărții. Mai întâi, vom recapitula cadrul în care trebuie să se încadreze informatica și studiul algoritmilor și al structurilor de date. Mai exact, vom vedea de ce trebuie să studiem aceste subiecte și cum înțelegerea lor ne ajută să rezolvăm mai bine probleme. Apoi, vom recapitula limbajul de programare Python. Deși nu putem oferi o referință detaliată și completă, vom da exemple și explicații pentru construcțiile și ideile de bază care vor apărea în capitolele următoare.

## 1.3 Ce este informatica? {#13-what-is-computer-science}

Informatica este greu de definit. Probabil din cauza folosirii nefericite a cuvântului *computer* în numele ei (în engleză, *computer science*). Cum poate știi deja, informatica nu este doar studiul calculatoarelor. Deși calculatoarele au un rol important de sprijin ca unealtă în această disciplină, ele sunt doar atât: unelte.

Informatica este studiul problemelor, al rezolvării problemelor și al soluțiilor care rezultă din procesul de rezolvare. Pentru o problemă dată, scopul unui informatician este să găsească un **algoritm**, o listă de instrucțiuni pas cu pas care rezolvă orice instanță a problemei care ar putea apărea. Algoritmii sunt procese finite care, dacă sunt urmate, rezolvă problema. Algoritmii sunt soluții.

Informatica poate fi privită ca studiul algoritmilor. Totuși, trebuie să avem grijă să includem și faptul că unele probleme s-ar putea să nu aibă soluție. Deși demonstrarea acestei afirmații depășește scopul acestei cărți, faptul că unele probleme nu pot fi rezolvate este important pentru cei care studiază informatica. Putem deci defini complet informatica incluzând ambele tipuri de probleme și spunând că informatica este studiul soluțiilor problemelor, dar și studiul problemelor fără soluție.

Este foarte obișnuit să folosim și cuvântul **calculabil** când descriem probleme și soluții. Spunem că o problemă este calculabilă dacă există un algoritm care o rezolvă. O altă definiție a informaticii este deci că informatica este studiul problemelor care sunt calculabile și al celor care nu sunt, studiul existenței și al inexistenței algoritmilor. Oricum ar fi, vei observa că cuvântul *computer* nu a apărut deloc. Soluțiile sunt considerate independente de mașină.

Informatica, în ce privește procesul de rezolvare a problemelor în sine, este și studiul **abstractizării**. Abstractizarea ne permite să privim problema și soluția astfel încât să separăm așa-numitele perspective logică și fizică. Ideea de bază ne este cunoscută dintr-un exemplu obișnuit.

Gândește-te la mașina cu care poate ai condus azi până la școală sau la serviciu. Ca șofer, ca utilizator al vehiculului, ai anumite interacțiuni cu el ca să folosești mașina pentru scopul ei. Urci, introduci cheia, pornești motorul, schimbi vitezele, frânezi, accelerezi și conduci volanul ca să mergi. Din punctul de vedere al abstractizării, putem spune că vezi perspectiva logică a mașinii. Folosești funcțiile oferite de proiectanții vehiculului ca să te transporte dintr-un loc în altul. Aceste funcții se mai numesc uneori și **interfață**.

Pe de altă parte, mecanicul care trebuie să-ți repare mașina are un punct de vedere foarte diferit. El nu doar știe să conducă, ci trebuie să cunoască toate detaliile necesare ca să funcționeze toate lucrurile pe care noi le considerăm de la sine înțelese. Trebuie să înțeleagă cum funcționează motorul, cum schimbă cutia de viteze treptele, cum este controlată temperatura și așa mai departe. Aceasta se numește perspectiva fizică, detaliile care se petrec „sub capotă”.

Același lucru se întâmplă când folosim calculatoare. Cei mai mulți oameni folosesc calculatoarele ca să scrie documente, să trimită și să primească emailuri, să navigheze pe web, să asculte muzică, să păstreze imagini și să joace jocuri, fără să cunoască detaliile care fac posibilă funcționarea acestor aplicații. Ei văd calculatoarele dintr-o perspectivă logică, de utilizator. Informaticienii, programatorii, personalul de suport tehnic și administratorii de sistem văd calculatorul foarte diferit. Ei trebuie să cunoască detaliile despre cum funcționează sistemele de operare, cum sunt configurate protocoalele de rețea și cum se scriu diverse scripturi care controlează funcționarea calculatorului. Trebuie să poată controla detaliile de nivel jos pe care un utilizator pur și simplu le ia ca atare.

Punctul comun al ambelor exemple este că utilizatorul abstractizării, numit uneori și client, nu trebuie să cunoască detaliile, atâta timp cât știe cum funcționează interfața. Această interfață este modul în care noi, ca utilizatori, comunicăm cu complexitățile implementării de dedesubt.

Ca alt exemplu de abstractizare, gândește-te la modulul `math` din Python. După ce importăm modulul, putem face calcule precum

```text
>>> import math
>>> math.sqrt(16)
4.0
```

Acesta este un exemplu de **abstractizare procedurală**. Nu știm neapărat cum este calculată rădăcina pătrată, dar știm cum se numește funcția și cum se folosește. Dacă facem importul corect, putem presupune că funcția ne va da rezultatele corecte. Știm că cineva a implementat o soluție pentru problema rădăcinii pătrate, dar noi trebuie doar să știm cum s-o folosim. Aceasta se numește uneori o vedere de tip *cutie neagră* asupra unui proces. Descriem doar interfața: numele funcției, de ce are nevoie (parametrii) și ce va returna. Detaliile sunt ascunse înăuntru (vezi [Figura 1.3.1](#blackbox)).

![Figura 1: Abstractizare procedurală](pictures/introduction/blackbox.png "Figura 1.3.1. Figura 1: Abstractizare procedurală")

## 1.4 Ce este programarea? {#14-what-is-programming}

**Programarea** este procesul prin care luăm un algoritm și îl codificăm într-o notație, un limbaj de programare, ca să poată fi executat de un calculator. Deși există multe limbaje de programare și multe tipuri diferite de calculatoare, primul pas important este să ai soluția. Fără algoritm nu poate exista program.

Informatica nu este studiul programării. Totuși, programarea este o parte importantă din ce face un informatician. Programarea este adesea modul în care creăm o reprezentare pentru soluțiile noastre. De aceea, această reprezentare într-un limbaj și procesul de a o crea devin o parte fundamentală a disciplinei.

Algoritmii descriu soluția unei probleme în termenii datelor necesare pentru a reprezenta instanța problemei și ai pașilor necesari pentru a obține rezultatul dorit. Limbajele de programare trebuie să ofere o notație prin care să reprezinte atât procesul, cât și datele. În acest scop, limbajele oferă structuri de control și tipuri de date.

Structurile de control permit reprezentarea pașilor unui algoritm într-un mod comod, dar lipsit de ambiguitate. Ca minim, algoritmii au nevoie de construcții care fac procesare secvențială, selecție pentru luarea deciziilor și iterație pentru repetare. Atâta timp cât limbajul oferă aceste instrucțiuni de bază, poate fi folosit pentru reprezentarea algoritmilor.

Toate datele din calculator sunt reprezentate ca șiruri de cifre binare. Ca să dăm un sens acestor șiruri, avem nevoie de **tipuri de date**. Tipurile de date oferă o interpretare a acestor date binare, ca să ne putem gândi la date în termeni care au sens pentru problema pe care o rezolvăm. Aceste tipuri de date de nivel jos, predefinite (numite uneori tipuri de date *primitive*), sunt cărămizile din care se construiesc algoritmii.

De exemplu, majoritatea limbajelor de programare oferă un tip de date pentru numere întregi. Șirurile de cifre binare din memoria calculatorului pot fi interpretate ca numere întregi și primesc sensurile obișnuite pe care le asociem cu numerele întregi (de exemplu 23, 654 și -19). În plus, un tip de date oferă și o descriere a operațiilor la care pot participa datele. Pentru numerele întregi, operații precum adunarea, scăderea și înmulțirea sunt obișnuite. Ne așteptăm ca tipurile numerice de date să poată participa la aceste operații aritmetice.

Dificultatea care apare adesea pentru noi este faptul că problemele și soluțiile lor sunt foarte complexe. Aceste construcții și tipuri de date simple, oferite de limbaj, deși sunt cu siguranță suficiente pentru a reprezenta soluții complexe, ne pun de obicei în dezavantaj pe măsură ce lucrăm la rezolvarea problemei. Avem nevoie de moduri de a ține sub control această complexitate și de a ne ajuta să creăm soluții.

## 1.5 De ce să studiem structurile de date și tipurile abstracte de date? {#15-why-study-data-structures-and-abstract-data-types}

Ca să facă față complexității problemelor și procesului de rezolvare, informaticienii folosesc abstractizări care le permit să se concentreze pe „imaginea de ansamblu”, fără să se piardă în detalii. Creând modele ale domeniului problemei, putem folosi un proces de rezolvare mai bun și mai eficient. Aceste modele ne permit să descriem datele pe care le vor manipula algoritmii noștri într-un mod mult mai consecvent cu problema însăși.

Mai devreme, am descris abstractizarea procedurală ca pe un proces care ascunde detaliile unei anumite funcții, ca utilizatorul sau clientul să o vadă la un nivel foarte înalt. Acum ne îndreptăm atenția spre o idee asemănătoare, cea de **abstractizare a datelor**. Un **tip abstract de date**, prescurtat uneori **TAD** (în engleză **ADT**), este o descriere logică a felului în care privim datele și operațiile permise, fără să ținem cont de cum vor fi implementate. Asta înseamnă că ne interesează doar ce reprezintă datele, nu cum vor fi construite în cele din urmă. Oferind acest nivel de abstractizare, creăm o **încapsulare** în jurul datelor. Ideea este că, încapsulând detaliile implementării, le ascundem de ochii utilizatorului. Aceasta se numește **ascunderea informației**.

[Figura 1.5.1](#adt) arată ce este un tip abstract de date și cum funcționează. Utilizatorul interacționează cu interfața, folosind operațiile specificate de tipul abstract de date. Tipul abstract de date este învelișul cu care interacționează utilizatorul. Implementarea este ascunsă cu un nivel mai adânc. Utilizatorul nu se preocupă de detaliile implementării.

![Figura 2: Tip abstract de date](pictures/introduction/adt.png "Figura 1.5.1. Figura 2: Tip abstract de date")

Implementarea unui tip abstract de date, numită adesea **structură de date**, ne va cere să oferim o vedere fizică a datelor, folosind o colecție de construcții de programare și tipuri de date primitive. Cum am discutat mai devreme, separarea acestor două perspective ne va permite să definim modelele complexe de date pentru problemele noastre, fără să dăm vreo indicație despre detaliile construirii efective a modelului. Asta oferă o vedere a datelor **independentă de implementare**. Cum există de obicei multe moduri diferite de a implementa un tip abstract de date, această independență de implementare îi permite programatorului să schimbe detaliile implementării fără să schimbe felul în care utilizatorul datelor interacționează cu ele. Utilizatorul poate rămâne concentrat pe procesul de rezolvare a problemei.

## 1.6 De ce să studiem algoritmii? {#16-why-study-algorithms}

Informaticienii învață din experiență. Învățăm văzându-i pe alții cum rezolvă probleme și rezolvând noi înșine probleme. Când întâlnim diferite tehnici de rezolvare și vedem cum sunt proiectați diferiți algoritmi, ne e mai ușor să abordăm următoarea problemă dificilă pe care o primim. Analizând mai mulți algoritmi diferiți, putem începe să recunoaștem tipare, astfel încât data viitoare când apare o problemă asemănătoare, s-o putem rezolva mai bine.

Algoritmii sunt adesea destul de diferiți unii de alții. Gândește-te la exemplul cu `sqrt` de mai devreme (vezi Figura 1.1). Este foarte posibil să existe multe moduri diferite de a implementa detaliile calculului rădăcinii pătrate. Un algoritm poate folosi mult mai puține resurse decât altul. Un algoritm ar putea avea nevoie de un timp de 10 ori mai lung decât celălalt ca să returneze rezultatul. Ne-ar plăcea să avem un mod de a compara aceste două soluții. Chiar dacă amândouă funcționează, una e poate „mai bună” decât cealaltă. Am putea spune că una este mai eficientă sau că pur și simplu merge mai repede sau folosește mai puțină memorie. Studiind algoritmii, putem învăța tehnici de analiză care ne permit să comparăm soluțiile doar pe baza caracteristicilor lor proprii, nu a caracteristicilor programului sau calculatorului folosit pentru a le implementa.

În cel mai rău scenariu, putem avea o problemă intratabilă, adică o problemă pentru care nu există niciun algoritm care s-o rezolve într-un timp realist. Este important să putem deosebi problemele care au soluții, cele care nu au și cele pentru care soluțiile există, dar cer prea mult timp sau alte resurse ca să funcționeze rezonabil.

Vor exista adesea compromisuri pe care va trebui să le identificăm și asupra cărora va trebui să decidem. Ca informaticieni, pe lângă capacitatea de a rezolva probleme, va trebui să cunoaștem și să înțelegem și tehnici de evaluare a soluțiilor. La urma urmei, există adesea multe moduri de a rezolva o problemă. A găsi o soluție și apoi a decide dacă e una bună sunt sarcini pe care le vom face iar și iar.

## 1.7 Recapitularea elementelor de bază din Python {#17-review-of-basic-python}

În această secțiune vom recapitula limbajul de programare Python și vom da și câteva exemple mai detaliate pentru ideile din secțiunea anterioară. Dacă Python e nou pentru tine sau dacă ai nevoie de mai multe informații despre oricare dintre subiectele prezentate, îți recomandăm să consulți o sursă precum [„The Python Language Reference”](https://docs.python.org/3/reference/), [„The Python Tutorial”](https://docs.python.org/3/tutorial/) sau alte documente disponibile la [https://docs.python.org/](https://docs.python.org/). Scopul nostru aici este să te reobișnuim cu limbajul și să întărim câteva concepte care vor fi centrale în capitolele următoare.

Python este un limbaj de programare modern, orientat pe obiecte, ușor de învățat. Are un set puternic de tipuri de date predefinite și structuri de control ușor de folosit. Cum Python este un limbaj interpretat, cel mai ușor se recapitulează privind și descriind sesiuni interactive. Îți amintești probabil că interpretorul afișează binecunoscutul prompt `>>>` și apoi evaluează construcția Python pe care i-o dai. De exemplu,

```text
>>> print("Algorithms and Data Structures")
Algorithms and Data Structures
```

arată promptul, funcția `print`, rezultatul și următorul prompt.

## 1.8 Primii pași cu datele {#18-getting-started-with-data}

Am spus mai sus că Python suportă paradigma programării orientate pe obiecte. Asta înseamnă că Python consideră datele punctul central al procesului de rezolvare a problemelor. În Python, ca în orice alt limbaj de programare orientat pe obiecte, definim o **clasă** ca descriere a felului în care arată datele (starea) și a ce pot face datele (comportamentul). Clasele sunt analoage tipurilor abstracte de date, pentru că un utilizator al unei clase vede doar starea și comportamentul unei date. În paradigma orientată pe obiecte, datele se numesc **obiecte**. Un obiect este o instanță a unei clase.

### 1.8.1 Tipuri de date atomice predefinite {#181-built-in-atomic-data-types}

Începem recapitularea cu tipurile de date atomice. Python are două clase numerice principale predefinite, care implementează tipurile de date pentru numere întregi și numere cu virgulă mobilă. Aceste clase Python se numesc `int` și `float`. Operatorii aritmetici obișnuiți, +, -, \*, / și \*\* (ridicarea la putere), pot fi folosiți împreună cu parantezele, care schimbă ordinea operațiilor față de precedența normală a operatorilor. Alți operatori foarte utili sunt operatorul rest (modulo) (%) și împărțirea întreagă (//). Observă că, atunci când împarți două numere întregi, rezultatul este un număr cu virgulă mobilă. Operatorul de împărțire întreagă returnează partea întreagă a câtului, tăind orice parte fracționară.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 10)
print(6 / 3)
print(7 / 3)
print(7 // 3)
print(7 % 3)
print(3 / 6)
print(3 // 6)
print(3 % 6)
print(2 ** 100)
```

Tipul de date boolean, implementat de clasa Python `bool`, va fi foarte util pentru reprezentarea valorilor de adevăr. Valorile posibile pentru un obiect boolean sunt `True` și `False`, cu operatorii booleeni obișnuiți `and`, `or` și `not`.

```text
>>> True
True
>>> False
False
>>> False or True
True
>>> not (False or True)
False
>>> True and True
True
```

Obiectele booleene sunt folosite și ca rezultate ale operatorilor de comparație, precum egalitatea (==) și mai mare decât ($>$). În plus, operatorii relaționali și cei logici pot fi combinați ca să formeze întrebări logice complexe. [Tabelul 1.8.1](#181-built-in-atomic-data-types) arată operatorii relaționali și logici, cu exemple în sesiunea care urmează.

**Tabelul 1.8.1.** Tabelul 1: Operatori relaționali și logici

| **Numele operației** | **Operator** | **Explicație** |
| --- | --- | --- |
| mai mic decât | $<$ | Operatorul mai mic decât |
| mai mare decât | $>$ | Operatorul mai mare decât |
| mai mic sau egal | $<=$ | Operatorul mai mic sau egal cu |
| mai mare sau egal | $>=$ | Operatorul mai mare sau egal cu |
| egal | $==$ | Operatorul de egalitate |
| diferit | $!=$ | Operatorul diferit de |
| și logic | $and$ | Ambii operanzi trebuie să fie True ca rezultatul să fie True |
| sau logic | $or$ | Unul sau celălalt operand trebuie să fie True ca rezultatul să fie True |
| negație logică | $not$ | Neagă valoarea de adevăr: False devine True, True devine False |

```python
print(5 == 10)
print(10 > 5)
print((5 >= 1) and (5 <= 10))
print((1 < 5) or (10 < 1))
print(1 < 5 < 10)
```

Identificatorii sunt folosiți ca nume în limbajele de programare. În Python, identificatorii încep cu o literă sau cu un underscore (\_), fac diferența între literele mari și mici și pot avea orice lungime. Nu uita că e întotdeauna o idee bună să folosești nume care transmit un sens, ca programul tău să fie mai ușor de citit și de înțeles.

O variabilă Python este creată atunci când un nume este folosit pentru prima dată în partea stângă a unei instrucțiuni de atribuire. Instrucțiunile de atribuire oferă un mod de a asocia un nume cu o valoare. Variabila va păstra o referință la o dată, nu data însăși. Uită-te la următoarea sesiune:

```text
>>> the_sum = 0
>>> the_sum
0
>>> the_sum = the_sum + 1
>>> the_sum
1
>>> the_sum = True
>>> the_sum
True
```

Instrucțiunea de atribuire `the_sum = 0` creează o variabilă numită `the_sum` și o face să păstreze referința la obiectul `0` (vezi [Figura 1.8.2](#assignment1)). În general, partea dreaptă a instrucțiunii de atribuire este evaluată, iar o referință la obiectul rezultat este atribuită numelui din partea stângă. În acest punct al exemplului nostru, tipul variabilei este număr întreg, pentru că acesta este tipul datei la care se referă acum `the_sum`. Dacă tipul datei se schimbă (vezi [Figura 1.8.3](#assignment2)), cum am arătat mai sus cu valoarea booleană `True`, se schimbă și tipul variabilei (`the_sum` este acum de tip boolean). Instrucțiunea de atribuire schimbă referința păstrată de variabilă. Aceasta este o caracteristică dinamică a limbajului Python. Aceeași variabilă se poate referi la multe tipuri diferite de date.

![Figura 3: Variabilele păstrează referințe la obiecte](pictures/introduction/assignment1.png "Figura 1.8.2. Figura 3: Variabilele păstrează referințe la obiecte")

![Figura 4: Atribuirea schimbă referința](pictures/introduction/assignment2.png "Figura 1.8.3. Figura 4: Atribuirea schimbă referința")

### 1.8.2 Tipuri de date colecție predefinite {#182-built-in-collection-data-types}

Pe lângă clasele numerice și booleene, Python are mai multe clase colecție predefinite, foarte puternice. Listele, string-urile și tuplurile sunt colecții ordonate, foarte asemănătoare ca structură generală, dar cu diferențe precise care trebuie înțelese ca să fie folosite corect. Mulțimile și dicționarele sunt colecții neordonate.

O **listă** este o colecție ordonată de zero sau mai multe referințe la obiecte Python. Listele se scriu ca valori separate prin virgulă, între paranteze pătrate. Lista goală este pur și simplu `[ ]`. Listele sunt eterogene, adică obiectele nu trebuie să fie toate din aceeași clasă, iar colecția poate fi atribuită unei variabile, ca mai jos. Fragmentul următor arată o varietate de obiecte Python într-o listă.

```text
>>> [1, 3, True, 6.5]
[1, 3, True, 6.5]
>>> my_list = [1, 3, True, 6.5]
>>> my_list
[1, 3, True, 6.5]
```

Observă că, atunci când Python evaluează o listă, este returnată lista însăși. Totuși, ca să păstrezi lista pentru prelucrări ulterioare, referința ei trebuie atribuită unei variabile.

Cum listele sunt considerate ordonate secvențial, ele suportă o serie de operații care pot fi aplicate oricărei secvențe Python. [Tabelul 1.8.4](#182-built-in-collection-data-types) recapitulează aceste operații, iar sesiunea următoare dă exemple de folosire a lor.

**Tabelul 1.8.4.** Tabelul 2: Operații pe orice secvență în Python

| **Numele operației** | **Operator** | **Explicație** |
| --- | --- | --- |
| indexare | \[ \] | Accesează un element al secvenței |
| concatenare | \+ | Combină secvențe |
| repetare | \* | Concatenează de un număr de ori |
| apartenență | in | Întreabă dacă un element este în secvență |
| lungime | len | Întreabă câte elemente are secvența |
| slice | \[ : \] | Extrage o parte dintr-o secvență |

Observă că indicii listelor (secvențelor) încep de la 0. Operația slice my\_list\[1:3\] returnează o listă cu elementele care încep cu cel de la indicele 1 și merg până la elementul de la indicele 3, fără să-l includă.

Uneori vei vrea să inițializezi o listă. Asta se face rapid folosind repetarea. De exemplu,

```text
>>> my_list = [0] * 6
>>> my_list
[0, 0, 0, 0, 0, 0]
```

O observație foarte importantă despre operatorul de repetare este că rezultatul este o repetare a referințelor la obiectele din secvență. Asta se vede cel mai bine în sesiunea următoare:

```python
my_list = [1, 2, 3, 4]
big_list = [my_list] * 3
print(big_list)
my_list[2] = 45
print(big_list)
```

Variabila `big_list` păstrează o colecție de trei referințe la lista originală numită `my_list`. Observă că o schimbare a unui element din `my_list` apare în toate cele trei apariții din `big_list`.

Listele au mai multe metode care vor fi folosite pentru construirea structurilor de date. [Tabelul 1.8.5](#182-built-in-collection-data-types) oferă un rezumat. Urmează exemple de folosire.

**Tabelul 1.8.5.** Tabelul 3: Metodele listelor în Python

| **Numele metodei** | **Folosire** | **Explicație** |
| --- | --- | --- |
| `append` | `a_list.append(item)` | Adaugă un element nou la sfârșitul listei |
| `insert` | `a_list.insert(i,item)` | Inserează un element pe poziția i din listă |
| `pop` | `a_list.pop()` | Elimină și returnează ultimul element din listă |
| `pop` | `a_list.pop(i)` | Elimină și returnează elementul de pe poziția i din listă |
| `sort` | `a_list.sort()` | Sortează lista pe loc |
| `reverse` | `a_list.reverse()` | Modifică lista, punând-o în ordine inversă |
| `del` | `del a_list[i]` | Șterge elementul de pe poziția i |
| `index` | `a_list.index(item)` | Returnează indicele primei apariții a lui `item` |
| `count` | `a_list.count(item)` | Returnează numărul de apariții ale lui `item` |
| `remove` | `a_list.remove(item)` | Elimină prima apariție a lui `item` |

```python
my_list = [1024, 3, True, 6.5]
my_list.append(False)
print(my_list)
my_list.insert(2,4.5)
print(my_list)
print(my_list.pop())
print(my_list)
print(my_list.pop(1))
print(my_list)
my_list.pop(2)
print(my_list)
my_list.sort()
print(my_list)
my_list.reverse()
print(my_list)
print(my_list.count(6.5))
print(my_list.index(4.5))
my_list.remove(6.5)
print(my_list)
del my_list[0]
print(my_list)
```

Poți vedea că unele metode, precum `pop`, returnează o valoare și modifică și lista. Altele, precum `reverse`, doar modifică lista, fără să returneze vreo valoare. `pop` lucrează implicit la sfârșitul listei, dar poate și să elimine și să returneze un anumit element. Pentru aceste metode se folosesc din nou indicii care încep de la 0. Ar trebui să observi și binecunoscuta notație cu „punct” prin care cerem unui obiect să apeleze o metodă. `my_list.append(False)` poate fi citit ca „cere obiectului `my_list` să execute metoda sa `append` și trimite-i valoarea `False`”. Chiar și obiectele simple, precum numerele întregi, pot apela metode în acest fel.

```text
>>> (54).__add__(21)
75
```

În acest fragment cerem obiectului număr întreg `54` să execute metoda sa `add` (numită `__add__` în Python) și îi dăm `21` ca valoare de adunat. Rezultatul este suma, `75`. Desigur, de obicei scriem asta ca `54+21`. Vom spune mult mai multe despre aceste metode mai târziu în această secțiune.

O funcție Python obișnuită, discutată des împreună cu listele, este funcția `range`. `range` produce un obiect range care reprezintă o secvență de valori. Folosind funcția `list`, putem vedea valoarea obiectului range ca listă. Asta este ilustrat mai jos.

```text
>>> range(10)
range(0, 10)
>>> list(range(10))
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
>>> range(5, 10)
range(5, 10)
>>> list(range(5, 10))
[5, 6, 7, 8, 9]
>>> list(range(5, 10, 2))
[5, 7, 9]
>>> list(range(10, 1, -1))
[10, 9, 8, 7, 6, 5, 4, 3, 2]
```

Obiectul range reprezintă o secvență de numere întregi. Implicit, începe de la 0. Dacă dai mai mulți parametri, va începe și se va termina în anumite puncte și poate chiar să sară peste elemente. În primul nostru exemplu, `range(10)`, secvența începe de la 0 și merge până la 10, fără să-l includă. În al doilea exemplu, `range(5, 10)` începe de la 5 și merge până la 10, fără să-l includă. `range(5, 10, 2)` face la fel, dar sare din doi în doi (din nou, 10 nu este inclus).

**String-urile** sunt colecții secvențiale de zero sau mai multe litere, cifre și alte simboluri. Numim aceste litere, cifre și alte simboluri *caractere*. Valorile literale de tip string se deosebesc de identificatori prin ghilimele (simple sau duble).

```text
>>> "David"
'David'
>>> my_name = "David"
>>> my_name[3]
'i'
>>> my_name * 2
'DavidDavid'
>>> len(my_name)
5
```

Cum string-urile sunt secvențe, toate operațiile pe secvențe descrise mai sus funcționează cum te-ai aștepta. În plus, string-urile au mai multe metode, dintre care unele sunt arătate în [Tabelul 1.8.6](#182-built-in-collection-data-types).

**Tabelul 1.8.6.** Tabelul 4: Metodele string-urilor în Python

| **Numele metodei** | **Folosire** | **Explicație** |
| --- | --- | --- |
| `center` | `a_string.center(w)` | Returnează un string centrat într-un câmp de lățime `w` |
| `count` | `a_string.count(item)` | Returnează numărul de apariții ale lui `item` în string |
| `ljust` | `a_string.ljust(w)` | Returnează un string aliniat la stânga într-un câmp de lățime `w` |
| `lower` | `a_string.lower()` | Returnează string-ul scris numai cu litere mici |
| `rjust` | `a_string.rjust(w)` | Returnează un string aliniat la dreapta într-un câmp de lățime `w` |
| `find` | `a_string.find(item)` | Returnează indicele primei apariții a lui `item` |
| `split` | `a_string.split(s_char)` | Împarte un string în subșiruri la `s_char` |

Dintre acestea, `split` va fi foarte utilă la prelucrarea datelor. `split` primește un string și returnează o listă de string-uri, folosind caracterul de împărțire ca punct de separare. În exemplul de mai jos, „v” este punctul de separare. Dacă nu este specificat niciun separator, metoda split caută caractere de tip spațiu alb, precum tab, linie nouă și spațiu.

```text
>>> my_name
'David'
>>> my_name.upper()
'DAVID'
>>> my_name.center(10)
'  David   '
>>> my_name.find("v")
2
>>> my_name.split("v")
['Da', 'id']
```

O diferență majoră între liste și string-uri este că listele pot fi modificate, iar string-urile nu. Aceasta se numește **mutabilitate**. Listele sunt mutabile; string-urile sunt imutabile. De exemplu, poți schimba un element dintr-o listă folosind indexarea și atribuirea. La un string această schimbare nu este permisă, cum se vede mai jos.

```text
>>> my_list
[1, 3, True, 6.5]
>>> my_list[0] = 2 ** 10
>>> my_list
[1024, 3, True, 6.5]
>>>
>>> my_name
'David'
>>> my_name[0] = "X"
Traceback (most recent call last):
File "<stdin>", line 1, in <module>
TypeError: 'str' object does not support item assignment
```

**Tuplurile** seamănă mult cu listele, fiind secvențe eterogene de date. Diferența este că un tuplu este imutabil, ca un string. Un tuplu nu poate fi schimbat. Tuplurile se scriu ca valori separate prin virgulă, între paranteze rotunde. Fiind secvențe, pot folosi oricare dintre operațiile descrise mai sus. De exemplu,

```text
>>> my_tuple = (2, True, 4.96)
>>> my_tuple
(2, True, 4.96)
>>> len(my_tuple)
3
>>> my_tuple[0]
2
>>> my_tuple * 3
(2, True, 4.96, 2, True, 4.96, 2, True, 4.96)
>>> my_tuple[0:2]
(2, True)
```

Totuși, dacă încerci să schimbi un element dintr-un tuplu, vei primi o eroare. Observă că mesajul de eroare spune unde este problema și care este cauza ei.

```text
>>> my_tuple[1] = False
Traceback (most recent call last):
File "<stdin>", line 1, in <module>
TypeError: 'tuple' object does not support item assignment
```

O **mulțime** este o colecție neordonată de zero sau mai multe obiecte Python imutabile. Mulțimile nu permit duplicate și se scriu ca valori separate prin virgulă, între acolade. Mulțimea vidă este reprezentată de `set()`. Mulțimile sunt eterogene, iar colecția poate fi atribuită unei variabile, ca mai jos.

```text
>>> {3, 6, "cat", 4.5, False}
{False, 3, 4.5, 6, 'cat'}
>>> my_set = {3, 6, "cat", 4.5, False}
>>> my_set
{False, 3, 4.5, 6, 'cat'}
```

Chiar dacă mulțimile nu sunt considerate secvențiale, ele suportă câteva dintre operațiile cunoscute prezentate mai devreme. [Tabelul 1.8.7](#182-built-in-collection-data-types) recapitulează aceste operații, iar sesiunea următoare dă exemple de folosire a lor.

**Tabelul 1.8.7.** Tabelul 5: Operații pe o mulțime în Python

| **Numele operației** | **Operator** | **Explicație** |
| --- | --- | --- |
| apartenență | `in` | Apartenența la mulțime |
| lungime | `len` | Returnează cardinalul mulțimii |
| `\|` | `a_set \| other_set` | Returnează o mulțime nouă cu toate elementele din ambele mulțimi |
| `&` | `a_set & other_set` | Returnează o mulțime nouă doar cu elementele comune ambelor mulțimi |
| `-` | `a_set - other_set` | Returnează o mulțime nouă cu toate elementele din prima mulțime care nu sunt în a doua |
| `<=` | `a_set <= other_set` | Întreabă dacă toate elementele primei mulțimi sunt în a doua |

```text
>>> my_set
{False, 3, 4.5, 6, 'cat'}
>>> len(my_set)
5
>>> False in my_set
True
>>> "dog" in my_set
False
```

Mulțimile au mai multe metode care ar trebui să fie cunoscute celor care au lucrat cu mulțimi la matematică. [Tabelul 1.8.8](#182-built-in-collection-data-types) oferă un rezumat. Urmează exemple de folosire. Observă că `union`, `intersection`, `issubset` și `difference` au toate și operatori care pot fi folosiți în locul lor.

**Tabelul 1.8.8.** Tabelul 6: Metodele mulțimilor în Python

| **Numele metodei** | **Folosire** | **Explicație** |
| --- | --- | --- |
| `union` | `a_set.union(other_set)` | Returnează o mulțime nouă cu toate elementele din ambele mulțimi |
| `intersection` | `a_set.intersection(other_set)` | Returnează o mulțime nouă doar cu elementele comune ambelor mulțimi |
| `difference` | `a_set.difference(other_set)` | Returnează o mulțime nouă cu toate elementele din prima mulțime care nu sunt în a doua |
| `issubset` | `a_set.issubset(othe_rset)` | Întreabă dacă toate elementele unei mulțimi sunt în cealaltă |
| `add` | `a_set.add(item)` | Adaugă item în mulțime |
| `remove` | `a_set.remove(item)` | Elimină item din mulțime |
| `pop` | `a_set.pop()` | Elimină un element oarecare din mulțime |
| `clear` | `a_set.clear()` | Elimină toate elementele din mulțime |

```text
>>> my_set
{False, 3, 4.5, 6, 'cat'}
>>> your_set = {99, 3, 100}
>>> my_set.union(your_set)
{False, 3, 4.5, 'cat', 6, 99, 100}
>>> my_set | your_set
{False, 3, 4.5, 'cat', 6, 99, 100}
>>> my_set.intersection(your_set)
{3}
>>> my_set & your_set
{3}
>>> my_set.difference(your_set)
{False, 'cat', 4.5, 6}
>>> my_set - your_set
{False, 'cat', 4.5, 6}
>>> {3, 100}.issubset(your_set)
True
>>> {3, 100} <= your_set
True
>>> my_set.add("house")
>>> my_set
{False, 'house', 3, 4.5, 6, 'cat'}
>>> my_set.remove(4.5)
>>> my_set
{False, 'house', 3, 6, 'cat'}
>>> my_set.pop()
False
>>> my_set
{'house', 3, 6, 'cat'}
>>> my_set.clear()
>>> my_set
set()
```

Ultima noastră colecție Python este o structură neordonată numită **dicționar**. Dicționarele sunt colecții de perechi asociate, în care fiecare pereche este formată dintr-o cheie și o valoare. Această pereche cheie-valoare se scrie de obicei cheie:valoare. Dicționarele se scriu ca perechi cheie:valoare separate prin virgulă, între acolade. De exemplu,

```text
>>> capitals = {"Iowa": "Des Moines", "Wisconsin": "Madison"}
>>> capitals
{'Iowa': 'Des Moines', 'Wisconsin': 'Madison'}
```

Putem lucra cu un dicționar accesând o valoare prin cheia ei sau adăugând o nouă pereche cheie-valoare. Sintaxa de acces seamănă mult cu accesul la o secvență, doar că, în loc să folosim indicele elementului, folosim valoarea cheii. Adăugarea unei valori noi se face la fel.

```python
capitals = {"Iowa": "Des Moines", "Wisconsin": "Madison"}
print(capitals["Iowa"])
capitals["Utah"] = "Salt Lake City"
print(capitals)
capitals["California"] = "Sacramento"
print(len(capitals))
for k in capitals:
    print(capitals[k],"is the capital of", k)
```

Este important de observat că, înainte de Python 3.6, dicționarele nu păstrau cheile într-o anumită ordine. Prima pereche adăugată (`"Utah":` `"Salt Lake City"`) ar fi fost pusă prima în dicționar, iar a doua pereche adăugată (`"California":` `"Sacramento"`) ar fi fost pusă ultima. Locul unei chei depinde de ideea de *hashing*, care va fi explicată mai pe larg în Capitolul 5. Începând cu Python 3.6, dicționarele păstrează ordinea, așa că în exemplul de mai sus perechile apar în dicționar în ordinea în care au fost adăugate. Arătăm și că funcția de lungime are același rol ca la celelalte colecții.

Dicționarele au atât metode, cât și operatori. [Tabelul 1.8.9](#182-built-in-collection-data-types) și [Tabelul 1.8.10](#182-built-in-collection-data-types) le descriu, iar sesiunea le arată în acțiune. Metodele `keys`, `values` și `items` returnează toate obiecte care conțin valorile care ne interesează. Poți folosi funcția `list` ca să le transformi în liste. Vei vedea și că metoda `get` are două variante. Dacă cheia nu există în dicționar, `get` va returna `None`. Totuși, un al doilea parametru, opțional, poate specifica în schimb o valoare de returnat.

**Tabelul 1.8.9.** Tabelul 7: Operatorii dicționarelor în Python

| **Operator** | **Folosire** | **Explicație** |
| --- | --- | --- |
| `[]` | `a_dict[k]` | Returnează valoarea asociată cu `k`; altfel este o eroare |
| `in` | `key in a_dict` | Returnează `True` dacă key este în dicționar, altfel `False` |
| `del` | del `a_dict[key]` | Elimină intrarea din dicționar |

**Tabelul 1.8.10.** Tabelul 8: Metodele dicționarelor în Python

| **Numele metodei** | **Folosire** | **Explicație** |
| --- | --- | --- |
| `keys` | `a_dict.keys()` | Returnează cheile dicționarului într-un obiect dict\_keys |
| `values` | `a_dict.values()` | Returnează valorile dicționarului într-un obiect dict\_values |
| `items` | `a_dict.items()` | Returnează perechile cheie-valoare într-un obiect dict\_items |
| `get` | `a_dict.get(k)` | Returnează valoarea asociată cu `k`, altfel `None` |
| `get` | `a_dict.get(k, alt)` | Returnează valoarea asociată cu `k`, altfel `alt` |

```text
>>> phone_ext={"david": 1410, "brad": 1137, "roman": 1171}
>>> phone_ext
{'david': 1410, 'brad': 1137, 'roman': 1171}
>>> phone_ext.keys()
dict_keys(['david', 'brad', 'roman'])
>>> list(phone_ext.keys())
['david', 'brad', 'roman']
>>> phone_ext.values()
dict_values([1410, 1137, 1171])
>>> list(phone_ext.values())
[1410, 1137, 1171]
>>> phone_ext.items()
dict_items([('david', 1410), ('brad', 1137), ('roman', 1171)])
>>> list(phone_ext.items())
[('david', 1410), ('brad', 1137), ('roman', 1171)]
>>> phone_ext.get("kent")
>>> phone_ext.get("kent", "NO ENTRY")
'NO ENTRY'
```

## 1.9 Intrare și ieșire {#19-input-and-output}

Avem des nevoie să interacționăm cu utilizatorii, fie ca să obținem date, fie ca să oferim un fel de rezultat. Cele mai multe programe de azi folosesc o casetă de dialog ca să-i ceară utilizatorului să introducă ceva. Deși Python are un mod de a crea casete de dialog, există o funcție mult mai simplă pe care o putem folosi. Python ne oferă o funcție care ne permite să-i cerem utilizatorului să introducă niște date și care returnează o referință la date sub forma unui string. Funcția se numește `input`.

Funcția `input` din Python primește un singur parametru, care este un string. Acest string se numește adesea **prompt**, pentru că conține un text util care îl îndeamnă pe utilizator să introducă ceva. De exemplu, ai putea apela input așa:

```text
a_name = input("Please enter your name: ")
```

Acum, orice scrie utilizatorul după prompt va fi păstrat în variabila `a_name`. Folosind funcția `input`, putem scrie ușor instrucțiuni care îi cer utilizatorului să introducă date și apoi folosesc acele date în prelucrări ulterioare. De exemplu, în următoarele două instrucțiuni, prima îi cere utilizatorului numele, iar a doua afișează rezultatul unei prelucrări simple, pe baza string-ului introdus.

```python
a_name = input("Please enter your name: ")
print("Your name in all capitals is", a_name.upper(),
      "and has length", len(a_name))
```

Este important de observat că valoarea returnată de funcția `input` va fi un string care conține exact caracterele introduse după prompt. Dacă vrei ca acest string să fie interpretat ca alt tip, trebuie să faci explicit conversia de tip. În instrucțiunile de mai jos, string-ul introdus de utilizator este convertit într-un float, ca să poată fi folosit în calcule aritmetice ulterioare.

```text
>>> s_radius = input("Please enter the radius of the circle ")
Please enter the radius of the circle 10
>>> s_radius
'10'
>>> radius = float(s_radius)
>>> radius
10.0
>>> diameter = 2 * radius
>>> diameter
20.0
```

### 1.9.1 Formatarea string-urilor {#191-string-formatting}

Am văzut deja că funcția `print` oferă un mod foarte simplu de a afișa valori dintr-un program Python. `print` primește zero sau mai mulți parametri și îi afișează folosind implicit un singur spațiu ca separator. Separatorul poate fi schimbat prin argumentul `sep`. În plus, fiecare print se termină implicit cu un caracter de linie nouă. Acest comportament poate fi schimbat prin argumentul `end`. Aceste variante sunt arătate în sesiunea următoare:

```text
>>> print("Hello")
Hello
>>> print("Hello", "World")
Hello World
>>> print("Hello", "World", sep="***")
Hello***World
>>> print("Hello", "World", end="***")
Hello World***>>>
```

E adesea util să ai mai mult control asupra felului în care arată ce afișezi. Din fericire, Python ne oferă o alternativă numită **string-uri formatate**. Un string formatat este un șablon în care cuvintele sau spațiile care rămân neschimbate sunt combinate cu locuri rezervate pentru variabilele care vor fi inserate în string. De exemplu, instrucțiunea

```text
>>> print(a_name, "is", age, "years old.")
```

conține cuvintele `is` și `years old`, dar numele și vârsta se vor schimba în funcție de valorile variabilelor în momentul execuției. Folosind un string formatat, scriem instrucțiunea anterioară ca

```text
>>> print("%s is %d years old." % (a_name, age))
```

Acest exemplu simplu ilustrează o nouă expresie cu string-uri. Operatorul `%` este un operator pe string-uri numit **operator de formatare**. Partea stângă a expresiei conține șablonul, sau string-ul de format, iar partea dreaptă conține o colecție de valori care vor fi înlocuite în string-ul de format. Observă că numărul de valori din colecția din dreapta corespunde cu numărul de caractere `%` din string-ul de format. Valorile sunt luate din colecție (în ordine, de la stânga la dreapta) și inserate în string-ul de format.

Să ne uităm mai în detaliu la ambele părți ale acestei expresii de formatare. String-ul de format poate conține una sau mai multe specificații de conversie. Un caracter de conversie îi spune operatorului de formatare ce tip de valoare va fi inserat în acel loc din string. În exemplul de mai sus, `%s` specifică un string, iar `%d` specifică un număr întreg. Alte specificații de tip posibile sunt `i`, `u`, `f`, `e`, `g`, `c` sau `%`. [Tabelul 1.9.1](#191-string-formatting) rezumă toate specificațiile de tip.

**Tabelul 1.9.1.** Tabelul 9: Caractere de conversie pentru formatarea string-urilor

| **Caracter** | **Formatul afișat** |
| --- | --- |
| `d`, `i` | Număr întreg |
| `u` | Număr întreg fără semn |
| `f` | Număr cu virgulă mobilă de forma m.ddddd |
| `e` | Număr cu virgulă mobilă de forma m.ddddde+/-xx |
| `E` | Număr cu virgulă mobilă de forma m.dddddE+/-xx |
| `g` | Folosește `%e` pentru exponenți mai mici decât $-4$ sau mai mari decât $+5$, altfel folosește `%f` |
| `c` | Un singur caracter |
| `s` | String sau orice obiect Python care poate fi convertit în string cu funcția `str` |
| `%` | Inserează caracterul `%` ca atare |

Pe lângă caracterul de format, poți pune și un modificator de format între `%` și caracterul de format. Modificatorii de format pot fi folosiți ca să alinieze valoarea la stânga sau la dreapta, într-un câmp de o lățime dată. Modificatorii pot fi folosiți și ca să specifice lățimea câmpului împreună cu numărul de cifre de după virgulă. [Tabelul 1.9.2](#191-string-formatting) explică acești modificatori de format.

**Tabelul 1.9.2.** Tabelul 10: Opțiuni suplimentare de formatare

| **Modificator** | **Exemplu** | **Descriere** |
| --- | --- | --- |
| număr | `%20d` | Pune valoarea într-un câmp de lățime 20 |
| `-` | `%-20d` | Pune valoarea într-un câmp de 20 de caractere, aliniată la stânga |
| `+` | `%+20d` | Pune valoarea într-un câmp de 20 de caractere, aliniată la dreapta |
| `0` | `%020d` | Pune valoarea într-un câmp de 20 de caractere, completat cu zerouri în față |
| `.` | `%20.2f` | Pune valoarea într-un câmp de 20 de caractere, cu 2 caractere după virgulă |
| `(name)` | `%(name)d` | Ia valoarea din dicționarul dat, folosind `name` drept cheie |

Cum am spus, partea dreaptă a operatorului de formatare este o colecție de valori care vor fi inserate în string-ul de format. Colecția va fi fie un tuplu, fie un dicționar. Dacă este un tuplu, valorile sunt inserate în ordinea poziției. Adică primul element din tuplu corespunde primului caracter de format din string-ul de format. Dacă este un dicționar, valorile sunt inserate după cheile lor. În acest caz, toate caracterele de format trebuie să folosească modificatorul `(name)` ca să specifice numele cheii.

```text
>>> price = 24
>>> item = "banana"
>>> print("The %s costs %d cents" % (item, price))
The banana costs 24 cents
>>> print("The %+10s costs %5.2f cents" % (item, price))
The     banana costs 24.00 cents
>>> print("The %+10s costs %10.2f cents" % (item, price))
The     banana costs      24.00 cents
>>> itemdict = {"item": "banana", "cost": 24}
>>> print("The %(item)s costs %(cost)7.1f cents" % itemdict)
The banana costs    24.0 cents
```

Pe lângă string-urile de format care folosesc caractere de format și modificatori de format, string-urile Python au și o metodă `format`, care poate fi folosită împreună cu o nouă clasă `Formatter` pentru formatări complexe de string-uri. Mai multe despre aceste lucruri găsești în manualul de referință al bibliotecii Python.

```text
>>> print("The {} costs {} cents".format(item, price))
The banana costs 24 cents
>>> print("The {:s} costs {:d} cents".format(item, price))
The banana costs 24 cents
```

Python 3.6 a introdus **f-string-urile**, un mod de a folosi chiar numele variabilelor în locul locurilor rezervate. Simbolurile de conversie pentru formatare pot fi folosite și într-un f-string, dar simbolurile de aliniere sunt diferite de cele folosite cu locurile rezervate (vezi [Tabelul 1.9.3](#191-string-formatting)). Vom folosi această metodă de formatare în restul cărții.

**Tabelul 1.9.3.** Tabelul 11: Opțiuni de formatare pentru f-string-uri

| **Modificator** | **Exemplu** | **Descriere** |
| --- | --- | --- |
| număr | `:20d` | Pune valoarea într-un câmp de lățime 20 |
| `<` | `:<20d` | Pune valoarea într-un câmp de 20 de caractere, aliniată la stânga |
| `>` | `:>20d` | Pune valoarea într-un câmp de 20 de caractere, aliniată la dreapta |
| `^` | `:^20d` | Pune valoarea într-un câmp de 20 de caractere, centrată |
| `0` | `:020d` | Pune valoarea într-un câmp de 20 de caractere, completat cu zerouri în față. |
| `.` | `:20.2f` | Pune valoarea într-un câmp de 20 de caractere, cu 2 caractere după virgulă. |

```text
>>> print(f"The {item:10} costs {price:10.2f} cents")
The banana     costs      24.00 cents
>>> print(f"The {item:<10} costs {price:<10.2f} cents")
The banana     costs 24.00      cents
>>> print(f"The {item:^10} costs {price:^10.2f} cents")
The   banana   costs   24.00    cents
>>> print(f"The {item:>10} costs {price:>10.2f} cents")
The     banana costs      24.00 cents
>>> print(f"The {item:>10} costs {price:>010.2f} cents")
The     banana costs 0000024.00 cents
>>> itemdict = {"item": "banana", "price": 24}
>>> print(f"Item:{itemdict['item']:.>10}\n" +
... f"Price:{'$':.>4}{itemdict['price']:5.2f}")
Item:....banana
Price:...$24.00
```

Mai multe despre aceste lucruri găsești în manualul de referință al bibliotecii Python.

## 1.10 Structuri de control {#110-control-structures}

Cum am observat mai devreme, algoritmii au nevoie de două structuri de control importante: iterația și selecția. Python le suportă pe amândouă, sub diverse forme. Programatorul poate alege instrucțiunea cea mai potrivită pentru situația dată.

Pentru iterație, Python oferă instrucțiunea obișnuită `while` și o instrucțiune `for` foarte puternică. Instrucțiunea while repetă un bloc de cod atâta timp cât o condiție este evaluată la `True`. De exemplu,

```text
>>> counter = 1
>>> while counter <= 5:
...     print("Hello, world")
...     counter = counter + 1
...
Hello, world
Hello, world
Hello, world
Hello, world
Hello, world
```

afișează de cinci ori fraza `Hello, world`. Condiția instrucțiunii `while` este evaluată la începutul fiecărei repetări. Dacă este evaluată la `True`, corpul instrucțiunii se va executa. Structura unei instrucțiuni `while` din Python se vede ușor datorită indentării obligatorii pe care o impune limbajul.

Instrucțiunea `while` este o structură iterativă de uz foarte general, pe care o vom folosi în mai mulți algoritmi. În multe cazuri, iterația va fi controlată de o condiție compusă. Un fragment precum

```text
while counter <= 10 and not done:
...
```

ar face ca corpul instrucțiunii să se execute doar atunci când ambele părți ale condiției sunt îndeplinite. Valoarea variabilei `counter` ar trebui să fie mai mică sau egală cu 10, iar valoarea variabilei `done` ar trebui să fie `False` (`not False` este `True`), astfel încât `True and True` să dea `True`.

Deși acest tip de construcție este foarte util într-o mare varietate de situații, o altă structură iterativă, instrucțiunea `for`, poate fi folosită împreună cu multe dintre colecțiile Python. Instrucțiunea `for` poate fi folosită ca să parcurgă elementele unei colecții, atâta timp cât colecția este o secvență. Deci, de exemplu,

```text
>>> for item in [1, 3, 6, 2, 5]:
...    print(item)
...
1
3
6
2
5
```

îi atribuie variabilei `item`, pe rând, fiecare valoare din lista \[1, 3, 6, 2, 5\]. Apoi se execută corpul iterației. Asta funcționează pentru orice colecție care este o secvență (liste, tupluri și string-uri).

O folosire obișnuită a instrucțiunii `for` este iterația definită peste un interval de valori. Instrucțiunea

```text
>>> for item in range(5):
...    print(item ** 2)
...
0
1
4
9
16
```

va apela funcția `print` de cinci ori. Funcția `range` va returna un obiect range care reprezintă secvența 0, 1, 2, 3, 4, iar fiecare valoare va fi atribuită variabilei `item`. Această valoare este apoi ridicată la pătrat și afișată.

O altă variantă utilă a acestei structuri iterative este folosită ca să prelucrăm fiecare caracter al unui string. Următorul fragment de cod parcurge o listă de string-uri și, pentru fiecare string, prelucrează fiecare caracter, adăugându-l la o listă. Rezultatul este o listă cu toate literele din toate cuvintele.

```python
word_list = ["cat", "dog", "rabbit"]
letter_list = [ ]
for a_word in word_list:
    for a_letter in a_word:
        letter_list.append(a_letter)
print(letter_list)
```

Instrucțiunile de selecție le permit programatorilor să pună întrebări și apoi, în funcție de rezultat, să facă acțiuni diferite. Majoritatea limbajelor de programare oferă două variante ale acestei construcții utile: `if...else` și `if`. Un exemplu simplu de selecție binară folosește instrucțiunea `if...else`.

```text
>>> import math
>>> n = 16
>>> if n < 0:
...   print("Sorry, value is negative")
... else:
...   print(math.sqrt(n))
...
4.0
```

În acest exemplu, obiectul la care se referă `n` este verificat ca să vedem dacă este mai mic decât zero. Dacă este, se afișează un mesaj care spune că este negativ. Dacă nu este, instrucțiunea execută ramura `else` și calculează rădăcina pătrată.

Construcțiile de selecție, ca orice construcție de control, pot fi imbricate, astfel încât rezultatul unei întrebări să ajute la decizia de a pune sau nu următoarea întrebare. De exemplu, să presupunem că `score` este o variabilă care păstrează o referință la nota de la un test de informatică.

```text
>>> if score >= 90:
...     print("A")
... else:
...     if score >= 80:
...         print("B")
...     else:
...         if score >= 70:
...             print("C")
...         else:
...             if score >= 60:
...                 print("D")
...             else:
...                 print("F")
```

Acest fragment va clasifica o valoare numită `score`, afișând calificativul obținut. Dacă nota este mai mare sau egală cu 90, instrucțiunea va afișa `A`. Dacă nu (`else`), se pune următoarea întrebare. Dacă nota este mai mare sau egală cu 80, atunci trebuie să fie între 80 și 89, pentru că răspunsul la prima întrebare a fost fals. În acest caz se afișează `B`. Poți vedea că indentarea din Python ajută la înțelegerea legăturii dintre `if` și `else`, fără să fie nevoie de alte elemente de sintaxă.

O sintaxă alternativă pentru acest tip de selecție imbricată folosește cuvântul cheie `elif`. `else` și următorul `if` sunt combinate, ca să nu mai fie nevoie de niveluri suplimentare de imbricare. Observă că `else` de la final este în continuare necesar, ca să ofere cazul implicit dacă toate celelalte condiții eșuează.

```text
>>> if score >= 90:
...     print("A")
... elif score >= 80:
...     print("B")
... elif score >= 70:
...     print("C")
... elif score >= 60:
...     print("D")
... else:
...     print("F")
```

Python are și o construcție de selecție cu o singură ramură, instrucțiunea `if`. Cu această instrucțiune, dacă condiția este adevărată, se face o acțiune. Dacă condiția este falsă, execuția continuă pur și simplu cu următoarea instrucțiune de după `if`. De exemplu, fragmentul următor verifică mai întâi dacă valoarea variabilei `n` este negativă. Dacă este, ea este modificată cu funcția valoare absolută. Oricum ar fi, următoarea acțiune este calculul rădăcinii pătrate.

```text
if n < 0:
   n = abs(n)
print(math.sqrt(n))
```

### Verifică-te {#self-check}

Testează-ți înțelegerea a ce am parcurs până acum rezolvând exercițiul următor. Modifică codul din Activecode 8 astfel încât lista finală să conțină o singură dată fiecare literă.

```python
# the answer is: ['c', 'a', 't', 'd', 'o', 'g', 'r', 'b', 'i']
```

[Video pe YouTube](https://www.youtube.com/watch?v=vJ_KDaJZ4f4)

Revenind la liste, există o metodă alternativă de a crea o listă, care folosește construcțiile de iterație și selecție și se numește **list comprehension**. Un list comprehension îți permite să creezi ușor o listă pe baza unei prelucrări sau a unui criteriu de selecție. De exemplu, dacă am vrea să creăm o listă cu primele 10 pătrate perfecte, am putea folosi o instrucțiune `for`:

```text
>>> sq_list = []
>>> for x in range(1, 11):
...     sq_list.append(x * x)
...
>>> sq_list
[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
```

Cu un list comprehension, putem face asta într-un singur pas:

```text
>>> sq_list=[x * x for x in range(1, 11)]
>>> sq_list
[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
```

Variabila `x` ia valorile de la 1 la 10, cum specifică construcția `for`. Apoi se calculează valoarea lui `x * x` și se adaugă la lista care este construită.

Sintaxa generală a unui list comprehension permite și adăugarea unui criteriu de selecție, astfel încât doar anumite elemente să fie adăugate. De exemplu,

```text
>>> sq_list=[x * x for x in range(1,11) if x % 2 != 0]
>>> sq_list
[1, 9, 25, 49, 81]
```

Acest list comprehension construiește o listă care conține pătratele doar ale numerelor impare din intervalul de la 1 la 10. Orice secvență care suportă iterația poate fi folosită într-un list comprehension ca să construiască o listă nouă.

```text
>>>[ch.upper() for ch in 'comprehension' if ch not in 'aeiou']
['C', 'M', 'P', 'R', 'H', 'N', 'S', 'N']
```

### Verifică-te {#self-check-1}

Testează-ți înțelegerea list comprehension-urilor refăcând Activecode 1 cu list comprehension-uri. Pentru o provocare în plus, vezi dacă poți să-ți dai seama cum să elimini duplicatele.

```python
# the answer is: ['c', 'a', 't', 'd', 'o', 'g', 'r', 'a', 'b', 'b', 'i', 't']
```

[Video pe YouTube](https://www.youtube.com/watch?v=pcrcYy9UlVM)

## 1.11 Tratarea excepțiilor {#111-exception-handling}

Când scriem programe, apar de obicei două tipuri de erori. Primul, numit *eroare de sintaxă*, înseamnă pur și simplu că programatorul a greșit structura unei instrucțiuni sau a unei expresii. De exemplu, este greșit să scrii o instrucțiune for și să uiți cele două puncte.

```text
>>> for i in range(10)
File "<stdin>", line 1
    for i in range(10)
                    ^
SyntaxError: invalid syntax
```

În acest caz, interpretorul Python a constatat că nu poate termina prelucrarea acestei instrucțiuni, pentru că nu respectă regulile limbajului. Erorile de sintaxă sunt de obicei mai dese când abia înveți un limbaj.

Celălalt tip de eroare, numit *eroare de logică*, înseamnă o situație în care programul rulează, dar dă un rezultat greșit. Cauza poate fi o eroare în algoritmul de la bază sau o eroare în felul în care ai tradus acel algoritm în cod. În unele cazuri, erorile de logică duc la situații foarte proaste, precum încercarea de a împărți la zero sau de a accesa un element dintr-o listă cu un indice în afara limitelor listei. În acest caz, eroarea de logică duce la o eroare la execuție, care oprește programul. Aceste erori la execuție se numesc de obicei **excepții**.

De cele mai multe ori, programatorii începători văd excepțiile doar ca erori fatale la execuție, care opresc programul. Totuși, majoritatea limbajelor de programare oferă un mod de a trata aceste erori, care îi permite programatorului să intervină, dacă vrea. În plus, programatorii își pot crea propriile excepții, dacă observă în execuția programului o situație care o cere.

Când apare o excepție, spunem că a fost *ridicată*. Poți *trata* excepția ridicată folosind o instrucțiune `try`. De exemplu, uită-te la următoarea sesiune, care îi cere utilizatorului un număr întreg și apoi apelează funcția rădăcină pătrată din biblioteca math. Dacă utilizatorul introduce o valoare mai mare sau egală cu 0, print va afișa rădăcina pătrată. Totuși, dacă utilizatorul introduce o valoare negativă, funcția rădăcină pătrată va semnala o excepție `ValueError`.

```text
>>> import math
>>> a_number = int(input("Please enter an integer "))
Please enter an integer -23
>>> print(math.sqrt(a_number))
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ValueError: expected a nonnegative input, got -23.0
```

Putem trata această excepție apelând funcția `print` dintr-un bloc `try`. Un bloc `except` corespunzător „prinde” excepția și îi afișează utilizatorului un mesaj, în cazul în care apare o excepție. De exemplu:

```text
>>> try:
...   print(math.sqrt(a_number))
... except:
...   print("Bad value for the square root function")
...   print("Using the absolute value instead")
...   print(math.sqrt(abs(a_number)))
...
Bad value for the square root function
Using the absolute value instead
4.795831523312719
```

va prinde faptul că `sqrt` ridică o excepție și, în schimb, îi va afișa utilizatorului mesajele și va folosi valoarea absolută, ca să fim siguri că extragem rădăcina pătrată dintr-un număr nenegativ. Asta înseamnă că programul nu se va opri, ci va continua cu următoarele instrucțiuni.

Un programator poate provoca și el o excepție la execuție, folosind instrucțiunea `raise`. De exemplu, în loc să apelăm funcția rădăcină pătrată cu un număr negativ, am fi putut verifica mai întâi valoarea și apoi să ridicăm propria noastră excepție. Fragmentul de cod de mai jos arată rezultatul creării unei noi excepții `RuntimeError`. Observă că programul s-ar opri în continuare, dar acum excepția care l-a oprit este una creată explicit de programator.

```text
>>> if a_number < 0:
...   raise RuntimeError("You can't use a negative number")
... else:
...   print(math.sqrt(a_number))
...
Traceback (most recent call last):
  File "<stdin>", line 2, in <module>
RuntimeError: You can't use a negative number
```

Pe lângă `RuntimeError` de mai sus, pot fi ridicate multe alte tipuri de excepții. Vezi manualul de referință Python pentru o listă cu toate tipurile de excepții disponibile și pentru felul în care îți creezi propriile excepții.

## 1.12 Definirea funcțiilor {#112-defining-functions}

Exemplul de abstractizare procedurală de mai devreme apela o funcție Python numită `sqrt` din modulul math ca să calculeze rădăcina pătrată. În general, putem ascunde detaliile oricărui calcul definind o funcție. O definiție de funcție are nevoie de un nume, un grup de parametri și un corp. Poate și să returneze explicit o valoare. De exemplu, funcția simplă definită mai jos returnează pătratul valorii pe care i-o dai.

```text
>>> def square(n):
...    return n ** 2
...
>>> square(3)
9
>>> square(square(3))
81
```

Sintaxa acestei definiții de funcție include numele, `square`, și o listă de parametri formali între paranteze. Pentru această funcție, `n` este singurul parametru formal, ceea ce sugerează că `square` are nevoie de o singură dată ca să-și facă treaba. Detaliile, ascunse „în cutie”, doar calculează rezultatul lui `n**2` și îl returnează. Putem invoca sau apela funcția `square` cerându-i mediului Python s-o evalueze, dându-i o valoare pentru parametrul actual, în acest caz `3`. Observă că apelul lui `square` returnează un număr întreg, care poate fi dat mai departe unui alt apel.

Ne-am putea implementa propria funcție pentru rădăcina pătrată folosind o tehnică binecunoscută, numită metoda lui Newton sau metoda Newton–Raphson, după Isaac Newton și Joseph Raphson. Metoda Newton–Raphson pentru aproximarea rădăcinilor pătrate face un calcul iterativ care converge spre valoarea corectă. Ecuația $newguess = \frac {1}{2} * (oldguess + \frac {n}{oldguess})$ ia o valoare $n$ și ghicește în mod repetat rădăcina pătrată, făcând din fiecare $newguess$ valoarea $oldguess$ a iterației următoare. Prima estimare folosită aici este $\frac {n}{2}$. [Listing 1.12.1](#112-defining-functions) arată o definiție de funcție care primește o valoare $n$ și returnează rădăcina pătrată a lui $n$ după 20 de estimări. Din nou, detaliile metodei Newton–Raphson sunt ascunse în definiția funcției, iar utilizatorul nu trebuie să știe nimic despre implementare ca să folosească funcția pentru scopul ei. [Listing 1.12.1](#112-defining-functions) arată și folosirea caracterului `#` ca marcaj de comentariu. Orice caractere care urmează după `#` pe o linie sunt ignorate.

```python title="Listing 1.12.1."
def square_root(n):
    root = n / 2  # initial guess will be 1/2 of n
    for k in range(20):
        root = (1 / 2) * (root + (n / root))

    return root

print(square_root(9))
print(square_root(4563))
```

### Verifică-te {#self-check-2}

Iată o verificare care chiar acoperă tot ce am făcut până acum. Poate ai auzit de teorema maimuței infinite? Teorema spune că o maimuță care apasă la întâmplare tastele unei mașini de scris, la nesfârșit, va scrie aproape sigur un text dat, precum operele complete ale lui William Shakespeare. Ei bine, să presupunem că înlocuim maimuța cu o funcție Python. Cât crezi că i-ar lua unei funcții Python să genereze o singură propoziție din Shakespeare? Propoziția pe care o vom ținti este: „methinks it is like a weasel”

Pe acesta nu vei vrea să-l rulezi în browser, așa că pornește IDE-ul Python preferat. O să simulăm asta scriind o funcție care generează un string de 28 de caractere, alegând litere la întâmplare dintre cele 26 de litere ale alfabetului plus spațiu. Vom scrie o altă funcție care va da un scor fiecărui string generat, comparând string-ul generat aleator cu ținta.

O a treia funcție va apela în mod repetat generarea și calculul scorului, iar dacă 100% dintre litere sunt corecte, am terminat. Dacă literele nu sunt corecte, vom genera un string complet nou. Ca să urmărești mai ușor progresul programului, această a treia funcție ar trebui să afișeze, la fiecare 1000 de încercări, cel mai bun string generat până atunci și scorul lui.

### Verifică-te: provocare {#self-check-challenge}

Vezi dacă poți îmbunătăți programul de la verificarea de mai sus păstrând literele corecte și modificând doar un caracter în cel mai bun string de până atunci. Acesta este un algoritm din clasa algoritmilor de tip „hill climbing” (urcarea dealului), adică păstrăm rezultatul doar dacă este mai bun decât cel anterior.

[Video pe YouTube](https://www.youtube.com/watch?v=yZS_vb549cc)

## 1.13 Programarea orientată pe obiecte în Python: definirea claselor {#113-object-oriented-programming-in-python-defining-classes}

Am spus mai devreme că Python este un limbaj de programare orientat pe obiecte. Până acum am folosit mai multe clase predefinite ca să dăm exemple de date și de structuri de control. Una dintre cele mai puternice trăsături ale unui limbaj de programare orientat pe obiecte este că îi permite programatorului (celui care rezolvă problema) să creeze clase noi, care modelează datele necesare pentru rezolvarea problemei.

Nu uita că folosim tipurile abstracte de date ca să oferim descrierea logică a felului în care arată un obiect (starea lui) și a ce poate face (**metodele** lui). Construind o clasă care implementează un tip abstract de date, un programator poate profita de procesul de abstractizare și, în același timp, poate oferi detaliile necesare pentru a folosi efectiv abstractizarea într-un program. Ori de câte ori vrem să implementăm un tip abstract de date, o vom face cu o clasă nouă.

### 1.13.1 O clasă `Fraction` {#1131-a-fraction-class}

Un exemplu foarte obișnuit pentru a arăta detaliile implementării unei clase definite de utilizator este construirea unei clase care implementează tipul abstract de date `Fraction`. Am văzut deja că Python ne oferă mai multe clase numerice. Există totuși situații în care ar fi cel mai potrivit să putem crea obiecte care arată pentru utilizator ca niște fracții.

O fracție precum $\frac{3}{5}$ are două părți. Valoarea de sus, numită numărător, poate fi orice număr întreg. Valoarea de jos, numită numitor, poate fi orice număr întreg mai mare decât 0 (fracțiile negative au numărătorul negativ). Deși se poate crea o aproximare cu virgulă mobilă pentru orice fracție, în acest caz am vrea să reprezentăm fracția ca valoare exactă.

Operațiile tipului `Fraction` îi vor permite unui obiect `Fraction` să se comporte ca orice altă valoare numerică. Trebuie să putem aduna, scădea, înmulți și împărți fracții. Vrem să putem și afișa fracțiile în forma obișnuită cu „bară oblică”, de exemplu 3/5. În plus, toate metodele fracțiilor ar trebui să returneze rezultatele în forma ireductibilă, astfel încât, orice calcul am face, să ajungem mereu la forma cea mai simplă.

În Python, definim o clasă nouă dând un nume și un set de definiții de metode, care seamănă ca sintaxă cu definițiile de funcții. Pentru acest exemplu,

```text
class Fraction:
   # the methods go here
```

ne oferă cadrul în care să definim metodele. Prima metodă pe care ar trebui s-o aibă toate clasele este constructorul. Constructorul definește felul în care sunt create obiectele. Ca să creăm un obiect `Fraction`, va trebui să dăm două date, numărătorul și numitorul. În Python, metoda constructor se numește întotdeauna \_\_init\_\_ (două underscore-uri înainte și după `init`), cum se vede în [Listing 1.13.1](#1131-a-fraction-class).

```python title="Listing 1.13.1."
class Fraction:
  """Class Fraction"""
  def __init__(self, top, bottom):
    """Constructor definition"""
    self.num = top
    self.den = bottom
```

Observă că lista de parametri formali conține trei elemente (`self`, `top`, `bottom`). `self` este un parametru special, care va fi folosit întotdeauna ca referință înapoi la obiectul însuși. Trebuie să fie întotdeauna primul parametru formal; totuși, nu va primi niciodată o valoare de parametru actual la apel. Cum am descris mai devreme, fracțiile au nevoie de două date de stare, numărătorul și numitorul. Notația `self.num` din constructor îi dă obiectului `Fraction` un obiect de date intern numit `num`, ca parte din starea lui. La fel, `self.den` creează numitorul. Valorile celor doi parametri formali sunt atribuite inițial stării, ca noul obiect `Fraction` să-și cunoască valoarea de pornire.

Ca să creăm o instanță a clasei `Fraction`, trebuie să apelăm constructorul. Asta se face folosind numele clasei și dând valori actuale pentru starea necesară (observă că nu apelăm niciodată direct `invoke __init__`). De exemplu,

```text
my_fraction = Fraction(3, 5)
```

creează un obiect numit `my_fraction` care reprezintă fracția $\frac {3}{5}$ (trei cincimi). [Figura 1.13.2](#fraction1) arată acest obiect așa cum este implementat acum.

![Figura 5: O instanță a clasei Fraction](pictures/introduction/fraction1.png "Figura 1.13.2. Figura 5: O instanță a clasei Fraction")

Următorul lucru pe care trebuie să-l facem este să implementăm comportamentul cerut de tipul abstract de date. Pentru început, să vedem ce se întâmplă când încercăm să afișăm un obiect `Fraction`.

```text
>>> my_fraction = Fraction(3, 5)
>>> print(my_fraction)
<__main__.Fraction object at 0x103203eb8>
```

Obiectul `Fraction`, `my_fraction`, nu știe cum să răspundă acestei cereri de afișare. Funcția `print` cere ca obiectul să se transforme singur într-un string, ca string-ul să poată fi scris la ieșire. Singura variantă pe care o are `my_fraction` este să arate referința efectivă păstrată în variabilă (adresa însăși). Nu asta vrem.

Putem rezolva această problemă în două moduri. Unul este să definim o metodă numită `show`, care îi permite obiectului `Fraction` să se afișeze ca string. Putem implementa această metodă cum se vede în [Listing 1.13.3](#1131-a-fraction-class). Dacă creăm un obiect `Fraction` ca înainte, îi putem cere să se arate (cu alte cuvinte, să se afișeze în formatul potrivit). Din păcate, asta nu funcționează în general. Ca afișarea să funcționeze cum trebuie, trebuie să-i spunem clasei `Fraction` cum să se transforme într-un string. De asta are nevoie funcția `print` ca să-și facă treaba.

```python title="Listing 1.13.3."
def show(self):
print(f"{self.num}/{self.den}")
```

```text
>>> my_fraction = Fraction(3, 5)
>>> my_fraction.show()
3/5
>>> print(my_fraction)
<__main__.Fraction object at 0x40bce9ac>
```

În Python, toate clasele au un set de metode standard, care există, dar s-ar putea să nu funcționeze cum trebuie. Una dintre ele, `__str__`, este metoda care transformă un obiect într-un string. Implementarea implicită a acestei metode returnează string-ul cu adresa instanței, cum am văzut deja. Ce trebuie să facem este să oferim o implementare mai bună pentru această metodă. Vom spune că această implementare o **suprascrie** (override) pe cea anterioară, adică redefinește comportamentul metodei.

Ca să facem asta, definim pur și simplu o metodă cu numele `__str__` și îi dăm o implementare nouă, cum se vede în [Listing 1.13.4](#1131-a-fraction-class). Această definiție nu are nevoie de nicio altă informație în afară de parametrul special `self`. La rândul ei, metoda va construi o reprezentare ca string, transformând fiecare dată de stare internă într-un string și apoi punând un caracter `/` între string-uri, prin concatenare. String-ul rezultat va fi returnat de fiecare dată când unui obiect `Fraction` i se cere să se transforme într-un string. Observă diversele moduri în care este folosită această funcție.

```python title="Listing 1.13.4."
def __str__(self):
return f"{self.num}/{self.den}"
```

```text
>>> my_fraction = Fraction(3, 5)
>>> print(my_fraction)
3/5
>>> print(f"I ate {my_fraction} of pizza")
I ate 3/5 of pizza
>>> my_fraction.__str__()
'3/5'
>>> str(my_fraction)
'3/5'
```

Putem suprascrie multe alte metode pentru noua noastră clasă `Fraction`. Unele dintre cele mai importante sunt operațiile aritmetice de bază. Am vrea să putem crea două obiecte `Fraction` și apoi să le adunăm folosind notația obișnuită `+`. În acest moment, dacă încercăm să adunăm două fracții, obținem următoarele:

```text
>>> f1 = Fraction(1, 4)
>>> f2 = Fraction(1, 2)
>>> f1 + f2
Traceback (most recent call last):
File "<stdin>", line 1, in <module>
TypeError: unsupported operand type(s) for +: 'Fraction' and 'Fraction'
```

Dacă te uiți atent la eroare, vezi că problema este că operatorul `+` nu înțelege operanzii `Fraction`. Putem rezolva asta dându-i clasei `Fraction` o metodă care suprascrie metoda de adunare. În Python, această metodă se numește `__add__` și are nevoie de doi parametri. Primul, `self`, este mereu necesar, iar al doilea reprezintă celălalt operand din expresie. De exemplu,

```text
f1.__add__(f2)
```

i-ar cere obiectului `Fraction` `f1` să adune la el însuși obiectul `Fraction` `f2`. Asta se poate scrie în notația obișnuită, `f1 + f2`.

Două fracții trebuie să aibă același numitor ca să poată fi adunate. Cel mai simplu mod de a ne asigura că au același numitor este să folosim produsul celor doi numitori ca numitor comun, astfel încât $\frac {a}{b} + \frac {c}{d} = \frac {ad}{bd} + \frac {cb}{bd} = \frac{ad+cb}{bd}$. Implementarea se vede în [Listing 1.13.5](#1131-a-fraction-class). Funcția de adunare returnează un nou obiect `Fraction`, cu numărătorul și numitorul sumei. Putem folosi această metodă scriind o expresie aritmetică obișnuită cu fracții, atribuind rezultatul adunării și apoi afișând rezultatul.

```python title="Listing 1.13.5."
def __add__(self, other_fraction):
    new_num = self.num * other_fraction.den + \
    self.den * other_fraction.num
    new_den = self.den * other_fraction.den

    return Fraction(new_num, new_den)
```

```text
>>> f1 = Fraction(1, 4)
>>> f2 = Fraction(1, 2)
>>> print(f1 + f2)
6/8
```

Metoda de adunare funcționează cum ne dorim, dar ceva ar putea fi mai bine. Observă că $6/8$ este rezultatul corect ($\frac {1}{4} + \frac {1}{2}$), dar nu este în forma ireductibilă. Cea mai bună reprezentare ar fi $3/4$. Ca să fim siguri că rezultatele noastre sunt mereu în forma ireductibilă, avem nevoie de o funcție ajutătoare care știe să simplifice fracțiile. Această funcție va trebui să caute cel mai mare divizor comun, sau CMMDC (în engleză GCD). Apoi putem împărți numărătorul și numitorul la CMMDC, iar rezultatul va fi adus la forma ireductibilă.

Cel mai cunoscut algoritm pentru găsirea celui mai mare divizor comun este algoritmul lui Euclid, care va fi discutat în detaliu în Capitolul 8. El spune că cel mai mare divizor comun a două numere întregi $m$ și $n$ este $n$ dacă $n$ îl divide exact pe $m$. Totuși, dacă $n$ nu îl divide exact pe $m$, atunci răspunsul este cel mai mare divizor comun al lui $n$ și al restului împărțirii lui $m$ la $n$. Aici vom da doar o implementare iterativă (vezi [Listing 1.13.6](#1131-a-fraction-class)). Observă că această implementare a algoritmului CMMDC funcționează doar când numitorul este pozitiv. Asta este acceptabil pentru clasa noastră de fracții, pentru că am spus că o fracție negativă va fi reprezentată printr-un numărător negativ.

```python title="Listing 1.13.6."
def gcd(m, n):
    while m % n != 0:
        m, n = n, m % n
    return n

print(gcd(20, 10))
```

Acum putem folosi această funcție ca să simplificăm orice fracție. Ca să aducem o fracție la forma ireductibilă, vom împărți numărătorul și numitorul la cel mai mare divizor comun al lor. Așadar, pentru fracția $6/8$, cel mai mare divizor comun este 2. Împărțind partea de sus și partea de jos la 2 obținem o fracție nouă, $3/4$ (vezi [Listing 1.13.7](#1131-a-fraction-class)).

```python title="Listing 1.13.7."
def __add__(self, other_fraction):
    new_num = self.num * other_fraction.den + self.den * other_fraction.num
    new_den = self.den * other_fraction.den
    common = gcd(new_num, new_den)
    return Fraction(new_num // common, new_den // common)
```

Obiectul nostru `Fraction` are acum două metode foarte utile, cum se vede în [Figura 1.13.8](#fraction2).

![Figura 6: O instanță a clasei Fraction cu două metode](pictures/introduction/fraction2.png "Figura 1.13.8. Figura 6: O instanță a clasei Fraction cu două metode")

```text
>>> f1 = Fraction(1, 4)
>>> f2 = Fraction(1, 2)
>>> print(f1 + f2)
3/4
```

Un alt grup de metode pe care trebuie să-l includem în clasa noastră exemplu `Fraction` va permite ca două fracții să se compare între ele. Să presupunem că avem două obiecte `Fraction`, `f1` și `f2`. `f1==f2` va fi `True` doar dacă sunt referințe la același obiect. Două obiecte diferite, cu aceiași numărători și numitori, nu ar fi egale în această implementare. Aceasta se numește **egalitate superficială** (vezi [Figura 1.13.9](#fraction3)).

![Figura 7: Egalitate superficială și egalitate profundă](pictures/introduction/fraction3.png "Figura 1.13.9. Figura 7: Egalitate superficială și egalitate profundă")

Putem crea **egalitate profundă** (egalitate prin aceeași valoare, nu prin aceeași referință) suprascriind metoda `__eq__` (vezi [Figura 1.13.9](#fraction3)). Metoda `__eq__` este o altă metodă standard disponibilă în orice clasă. Metoda `__eq__` compară două obiecte și returnează `True` dacă valorile lor sunt aceleași, altfel `False`.

În clasa `Fraction`, putem implementa metoda `__eq__` aducând din nou cele două fracții la același numitor și apoi comparând numărătorii (vezi [Listing 1.13.10](#1131-a-fraction-class)). Este important de observat că pot fi suprascriși și alți operatori relaționali. De exemplu, metoda `__le__` oferă operația mai mic sau egal.

```python title="Listing 1.13.10."
def __eq__(self, other_fraction):
    first_num = self.num * other_fraction.den
    second_num = other_fraction.num * self.den

    return first_num == second_num
```

Clasa `Fraction` completă, până în acest punct, se vede în [Listing 1.13.11](#1131-a-fraction-class). Lăsăm ca exerciții celelalte metode aritmetice și relaționale.

```python title="Listing 1.13.11."
def gcd(m, n):
    while m % n != 0:
        m, n = n, m % n
    return n

class Fraction:
    def __init__(self, top, bottom):
        self.num = top
        self.den = bottom

    def __str__(self):
        return "{:d}/{:d}".format(self.num, self.den)

    def __eq__(self, other_fraction):
        first_num = self.num * other_fraction.den
        second_num = other_fraction.num * self.den

        return first_num == second_num

    def __add__(self, other_fraction):
        new_num = self.num * other_fraction.den + self.den * other_fraction.num
        new_den = self.den * other_fraction.den
        cmmn = gcd(new_num, new_den)
        return Fraction(new_num // cmmn, new_den // cmmn)

    def show(self):
        print("{:d}/{:d}".format(self.num, self.den))

x = Fraction(1, 2)
x.show()
y = Fraction(2, 3)
print(y)
print(x + y)
print(x == y)
```

#### Verifică-te {#self-check-3}

Ca să fii sigur că înțelegi cum sunt implementați operatorii în clasele Python și cum se scriu corect metodele, scrie câteva metode care implementează `*, /,` și `-` . Implementează și operatorii de comparație \> și \<

```python

```

[Video pe YouTube](https://www.youtube.com/watch?v=gFb9tvJZHXo)

### 1.13.2 Moștenire: porți logice și circuite {#1132-inheritance-logic-gates-and-circuits}

Ultima noastră secțiune va prezenta un alt aspect important al programării orientate pe obiecte. **Moștenirea** este capacitatea unei clase de a fi înrudită cu o altă clasă, cam în același fel în care oamenii pot fi înrudiți între ei. Copiii moștenesc trăsături de la părinții lor. La fel, clasele copil din Python pot moșteni date și comportament caracteristic de la o clasă părinte. Aceste clase se numesc adesea **subclase** și **superclase**.

[Figura 1.13.12](#inheritance1) arată colecțiile predefinite din Python și relațiile dintre ele. O astfel de structură de relații o numim **ierarhie de moștenire**. De exemplu, lista este un *copil* al colecției secvențiale. În acest caz, numim lista copilul și *secvența* părintele (sau *subclasa listă* și *superclasa secvență*). Aceasta se numește adesea **relație Is-a** („este un”: lista este o colecție secvențială). Asta înseamnă că listele moștenesc de la secvențe trăsături importante, și anume ordonarea datelor de bază și operații precum concatenarea, repetarea și indexarea.

![Figura 8: O ierarhie de moștenire pentru colecțiile din Python](pictures/introduction/inheritance1.png "Figura 1.13.12. Figura 8: O ierarhie de moștenire pentru colecțiile din Python")

Listele, tuplurile și string-urile sunt toate exemple de colecții secvențiale. Toate moștenesc o organizare comună a datelor și operații comune. Totuși, fiecare se deosebește prin faptul că datele sunt sau nu omogene și că colecția este sau nu imutabilă. Copiii câștigă toți de la părinții lor, dar se deosebesc adăugând trăsături noi.

Organizând clasele în acest fel ierarhic, limbajele de programare orientate pe obiecte permit ca un cod scris anterior să fie extins ca să răspundă nevoilor unei situații noi. În plus, organizând datele în acest mod ierarhic, putem înțelege mai bine relațiile care există. Putem fi mai eficienți în construirea reprezentărilor noastre abstracte.

Ca să explorăm mai departe această idee, vom construi o **simulare**, o aplicație care simulează circuite digitale. Piesa de bază a acestei simulări va fi poarta logică. Aceste comutatoare electronice reprezintă relații de algebră booleană între intrarea și ieșirea lor. În general, porțile au o singură linie de ieșire. Valoarea ieșirii depinde de valorile date pe liniile de intrare.

Porțile AND au două linii de intrare, fiecare putând fi 0 sau 1 (reprezentând `False`, respectiv `True`). Dacă ambele linii de intrare au valoarea 1, ieșirea rezultată este 1. Însă dacă una dintre liniile de intrare sau amândouă sunt 0, rezultatul este 0. Porțile OR au și ele două linii de intrare și produc 1 dacă una dintre valorile de intrare sau amândouă sunt 1. În cazul în care ambele linii de intrare sunt 0, rezultatul este 0.

Porțile NOT se deosebesc de celelalte două porți prin faptul că au o singură linie de intrare. Valoarea de ieșire este pur și simplu opusul valorii de intrare. Dacă la intrare apare 0, la ieșire se produce 1. La fel, 1 produce 0. [Figura 1.13.13](#truthtable) arată cum se reprezintă de obicei fiecare dintre aceste porți. Fiecare poartă are și un **tabel de adevăr** cu valori, care arată corespondența dintre intrare și ieșire realizată de poartă.

![Figura 9: Trei tipuri de porți logice](pictures/introduction/truthtable.png "Figura 1.13.13. Figura 9: Trei tipuri de porți logice")

Combinând aceste porți în diverse moduri și apoi aplicând un set de valori de intrare, putem construi circuite care au funcții logice. [Figura 1.13.14](#circuit1) arată un circuit format din două porți AND, o poartă OR și o singură poartă NOT. Liniile de ieșire ale celor două porți AND intră direct în poarta OR, iar ieșirea rezultată din poarta OR este dată porții NOT. Dacă aplicăm un set de valori de intrare pe cele patru linii de intrare (două pentru fiecare poartă AND), valorile sunt prelucrate și la ieșirea porții NOT apare un rezultat. [Figura 1.13.14](#circuit1) arată și un exemplu cu valori.

![Figura 10: Un circuit](pictures/introduction/circuit1.png "Figura 1.13.14. Figura 10: Un circuit")

Ca să implementăm un circuit, vom construi mai întâi o reprezentare pentru porțile logice. Porțile logice se organizează ușor într-o ierarhie de moștenire a claselor, cum se vede în [Figura 1.13.15](#gates). În vârful ierarhiei, clasa `LogicGate` reprezintă trăsăturile cele mai generale ale porților logice: și anume, o etichetă pentru poartă și o linie de ieșire. Următorul nivel de subclase împarte porțile logice în două familii, cele care au o linie de intrare și cele care au două. Sub acestea apar funcțiile logice specifice fiecăreia.

![Figura 11: O ierarhie de moștenire pentru porțile logice](pictures/introduction/gates.png "Figura 1.13.15. Figura 11: O ierarhie de moștenire pentru porțile logice")

Acum putem începe să implementăm clasele, pornind de la cea mai generală, `LogicGate`. Cum am observat mai devreme, fiecare poartă are o etichetă pentru identificare și o singură linie de ieșire. În plus, avem nevoie de metode care să-i permită celui care folosește o poartă să-i ceară porții eticheta ei.

Celălalt comportament de care are nevoie fiecare poartă logică este capacitatea de a-și cunoaște valoarea de ieșire. Pentru asta, poarta trebuie să execute logica potrivită pe baza intrării curente. Ca să producă ieșirea, poarta trebuie să știe exact care este această logică. Asta înseamnă apelarea unei metode care face calculul logic. Clasa completă se vede în [Listing 1.13.16](#1132-inheritance-logic-gates-and-circuits).

```python title="Listing 1.13.16."
class LogicGate:
    def __init__(self, lbl):
        self.label = lbl
        self.output = None

    def get_label(self):
        return self.label

    def get_output(self):
        self.output = self.perform_gate_logic()
        return self.output
```

Deocamdată nu vom implementa funcția `perform_gate_logic`. Motivul este că nu știm cum își va face fiecare poartă propria operație logică. Aceste detalii vor fi adăugate de fiecare poartă în parte care este adăugată în ierarhie. Aceasta este o idee foarte puternică în programarea orientată pe obiecte. Scriem o metodă care va folosi cod care nu există încă. Parametrul `self` este o referință la obiectul poartă efectiv care apelează metoda. Orice poartă logică nouă care se adaugă în ierarhie va trebui doar să implementeze funcția `perform_gate_logic`, iar aceasta va fi folosită la momentul potrivit. Odată făcut asta, poarta își poate oferi valoarea de ieșire. Această capacitate de a extinde o ierarhie care există deja și de a oferi funcțiile specifice de care are nevoie ierarhia ca să folosească noua clasă este extrem de importantă pentru refolosirea codului existent.

Am împărțit porțile logice în categorii după numărul de linii de intrare, cum se vede în [Figura 1.13.15](#gates): poarta AND și poarta OR au amândouă două linii de intrare, pe când poarta NOT are doar una. `LogicGate` are două subclase: `BinaryGate`, care va adăuga două linii de intrare, și `UnaryGate`, care va avea o singură linie de intrare. În proiectarea circuitelor pentru calculatoare, aceste linii se numesc uneori *pini*, așa că vom folosi această terminologie în implementarea noastră.

[Listing 1.13.16](#1132-inheritance-logic-gates-and-circuits) și [Listing 1.13.16](#1132-inheritance-logic-gates-and-circuits) implementează aceste două clase. Constructorii din ambele clase încep cu un apel explicit la constructorul clasei părinte, folosind metoda `__init__` a părintelui. Când creăm o instanță a clasei `BinaryGate`, vrem mai întâi să inițializăm toate datele moștenite de la `LogicGate`. În acest caz, asta înseamnă eticheta porții. Constructorul continuă apoi adăugând cele două linii de intrare (`pin_a` și `pin_b`). Acesta este un tipar foarte des întâlnit, pe care ar trebui să-l folosești mereu când construiești ierarhii de clase. Constructorii claselor copil trebuie să apeleze constructorii claselor părinte și apoi să treacă la propriile date, cele care îi deosebesc.

```python title="Listing 1.13.17."
class BinaryGate(LogicGate):
    def __init__(self, lbl):
        LogicGate.__init__(self, lbl)
        self.pin_a = None
        self.pin_b = None

    def get_pin_a(self):
        return int(input(f"Enter pin A input for gate \
        {self.get_label()}: "))

    def get_pin_b(self):
        return int(input(f"Enter pin B input for gate \
        {self.get_label()}: "))
```

```python title="Listing 1.13.18."
class UnaryGate(LogicGate):
    def __init__(self, lbl):
        LogicGate.__init__(self, lbl)
        self.pin = None

    def get_pin(self):
        return int(input(f"Enter pin input for gate \
        {self.get_label()}: "))
```

Python are și o funcție numită `super`, care poate fi folosită în loc să numim explicit clasa părinte. Acesta este un mecanism mai general și este folosit pe scară largă, mai ales când o clasă are mai mulți părinți. În exemplul nostru de mai sus, `LogicGate.__init__(self, lbl)` ar putea fi înlocuit cu `super().__init__(lbl)`, `super(UnaryGate, self).__init__(lbl)` sau `super().__init__("UnaryGate", lbl)`. Detaliile depășesc scopul acestei cărți.

Singurul comportament pe care îl adaugă clasa `BinaryGate` este capacitatea de a lua valorile de pe cele două linii de intrare. Pentru că aceste valori vin dintr-un loc extern, îi vom cere pur și simplu utilizatorului să le dea printr-o instrucțiune de citire. Aceeași implementare apare la clasa `UnaryGate`, doar că aceasta are o singură linie de intrare.

Acum că avem o clasă generală pentru porți în funcție de numărul de linii de intrare, putem construi porți specifice, care au un comportament propriu. De exemplu, clasa `AndGate` va fi o subclasă a lui `BinaryGate`, pentru că porțile AND au două linii de intrare. Ca înainte, prima linie a constructorului apelează constructorul clasei părinte (`BinaryGate`), care la rândul lui apelează constructorul clasei sale părinte (`LogicGate`). Observă că clasa `AndGate` nu aduce date noi, pentru că moștenește două linii de intrare, o linie de ieșire și o etichetă.

Singurul lucru pe care trebuie să-l adauge `AndGate` este comportamentul specific care face operația booleană descrisă mai devreme. Acesta este locul în care putem oferi metoda `perform_gate_logic`. Pentru o poartă AND, această metodă trebuie mai întâi să ia cele două valori de intrare și apoi să returneze 1 doar dacă ambele valori de intrare sunt 1. Clasa completă se vede în [Listing 1.13.19](#1132-inheritance-logic-gates-and-circuits).

```python title="Listing 1.13.19."
class AndGate(BinaryGate):
    def __init__(self, lbl):
        super().__init__(lbl)

    def perform_gate_logic(self):
        a = self.get_pin_a()
        b = self.get_pin_b()
        if a == 1 and b == 1:
            return 1
        else:
            return 0
```

Putem arăta clasa `AndGate` în acțiune creând o instanță și cerându-i să-și calculeze ieșirea. Sesiunea următoare arată un obiect `AndGate`, `g1`, care are eticheta internă `"G1"`. Când apelăm metoda `get_output`, obiectul trebuie mai întâi să-și apeleze metoda `perform_gate_logic`, care la rândul ei interoghează cele două linii de intrare. Odată ce valorile sunt date, se afișează ieșirea corectă.

```text
>>> g1 = AndGate("G1")
>>> g1.get_output()
Enter pin A input for gate G1: 1
Enter pin B input for gate G1: 0
0
```

Același lucru se poate face pentru porțile OR și porțile NOT. Clasa `OrGate` va fi tot o subclasă a lui `BinaryGate`, iar clasa `NotGate` va extinde clasa `UnaryGate`. Ambele clase vor trebui să-și ofere propriile funcții `perform_gate_logic`, pentru că acesta este comportamentul lor specific.

Putem folosi o singură poartă construind mai întâi o instanță a uneia dintre clasele de porți și apoi cerându-i porții ieșirea (pentru care, la rândul ei, va trebui să primească intrări). De exemplu:

```text
>>> g2 = OrGate("G2")
>>> g2.get_output()
Enter pin A input for gate G2: 1
Enter pin B input for gate G2: 1
1
>>> g2.get_output()
Enter pin A input for gate G2: 0
Enter pin B input for gate G2: 0
0
>>> g3 = NotGate("G3")
>>> g3.get_output()
Enter pin input for gate G3: 0
1
```

Acum că porțile de bază funcționează, ne putem îndrepta atenția spre construirea circuitelor. Ca să creăm un circuit, trebuie să legăm porțile între ele, ieșirea uneia intrând în intrarea alteia. Pentru asta, vom implementa o clasă nouă, numită `Connector`.

Clasa `Connector` nu va face parte din ierarhia porților. Va folosi totuși ierarhia porților, în sensul că fiecare conector va avea două porți, câte una la fiecare capăt (vezi [Figura 1.13.20](#connector)). Această relație este foarte importantă în programarea orientată pe obiecte. Se numește **relație Has-a** („are un”). Amintește-ți că mai devreme am folosit expresia *relație Is-a* ca să spunem că o clasă copil este înrudită cu o clasă părinte, de exemplu `UnaryGate` Is-a `LogicGate`.

![Figura 12: Un conector leagă ieșirea unei porți de intrarea alteia](pictures/introduction/connector.png "Figura 1.13.20. Figura 12: Un conector leagă ieșirea unei porți de intrarea alteia")

Acum, cu clasa `Connector`, spunem că un `Connector` Has-a `LogicGate`, adică conectorii vor avea în ei instanțe ale clasei `LogicGate`, dar nu fac parte din ierarhie. Când proiectăm clase, este foarte important să deosebim clasele care au relația Is-a (care cere moștenire) de cele care au relații Has-a (fără moștenire).

[Listing 1.13.21](#1132-inheritance-logic-gates-and-circuits) arată clasa `Connector`. Cele două instanțe de poartă din fiecare obiect conector se vor numi `from_gate` și `to_gate`, pentru că valorile datelor vor curge de la ieșirea unei porți într-o linie de intrare a următoarei. Apelul la `set_next_pin` este foarte important pentru realizarea conexiunilor (vezi [Listing 1.13.22](#1132-inheritance-logic-gates-and-circuits)). Trebuie să adăugăm această metodă în clasele noastre de porți, ca fiecare `to_gate` să poată alege linia de intrare potrivită pentru conexiune.

```python title="Listing 1.13.21."
class Connector:
    def __init__(self, fgate, tgate):
        self.from_gate = fgate
        self.to_gate = tgate

        tgate.set_next_pin(self)

    def get_from(self):
        return self.from_gate

    def get_to(self):
        return self.to_gate
```

```python title="Listing 1.13.22."
def set_next_pin(self, source):
    if self.pin_a == None:
        self.pin_a = source
    else:
        if self.pin_b == None:
            self.pin_b = source
        else:
            raise RuntimeError("Error: NO EMPTY PINS")
```

În clasa `BinaryGate`, pentru porțile cu două linii de intrare posibile, conectorul trebuie legat la o singură linie. Dacă amândouă sunt libere, vom alege implicit `pin_a`. Dacă `pin_a` este deja legat, atunci vom alege `pin_b`. Nu este posibil să ne legăm la o poartă care nu mai are linii de intrare libere.

Acum este posibil să primim intrarea din două locuri: din exterior, ca înainte, și de la ieșirea unei porți legate la acea linie de intrare. Asta cere o schimbare în metodele `get_pin_a` și `get_pin_b` (vezi [Listing 1.13.23](#1132-inheritance-logic-gates-and-circuits)). Dacă linia de intrare nu este legată la nimic (`None`), atunci îi cerem utilizatorului valoarea din exterior, ca înainte. Însă dacă există o conexiune, se accesează conexiunea și se ia valoarea de ieșire a lui `from_gate`. Asta face, la rândul ei, ca acea poartă să-și prelucreze logica. Procesul continuă până când toată intrarea este disponibilă, iar valoarea finală de ieșire devine intrarea necesară pentru poarta în cauză. Într-un fel, circuitul lucrează înapoi ca să găsească intrarea necesară pentru a produce în final ieșirea.

```python title="Listing 1.13.23."
def get_pin_a(self):
    if self.pin_a == None:
        return input(
            f"Enter pin A input for gate \
            {self.get_label()}: "
        )
    else:
        return self.pin_a.get_from().get_output()
```

Fragmentul următor construiește circuitul arătat mai devreme în secțiune:

```text
>>> g1 = AndGate("G1")
>>> g2 = AndGate("G2")
>>> g3 = OrGate("G3")
>>> g4 = NotGate("G4")
>>> c1 = Connector(g1, g3)
>>> c2 = Connector(g2, g3)
>>> c3 = Connector(g3, g4)
```

Ieșirile celor două porți AND (`g1` și `g2`) sunt legate la poarta OR (`g3`), iar ieșirea acesteia este legată la poarta NOT (`g4`). Ieșirea porții NOT este ieșirea întregului circuit. De exemplu:

```text
>>> g4.get_output()
Enter pin A input for gate G1: 0
Enter pin B input for gate G1: 1
Enter pin A input for gate G2: 1
Enter pin B input for gate G2: 1
0
```

Încearcă singur folosind ActiveCode 4.

```python
class LogicGate:

    def __init__(self, lbl):
        self.name = lbl
        self.output = None

    def get_label(self):
        return self.name

    def get_output(self):
        self.output = self.perform_gate_logic()
        return self.output


class BinaryGate(LogicGate):

    def __init__(self, lbl):
        super(BinaryGate, self).__init__(lbl)

        self.pin_a = None
        self.pin_b = None

    def get_pin_a(self):
        if self.pin_a == None:
            return int(input("Enter pin A input for gate " + self.get_label() + ": "))
        else:
            return self.pin_a.get_from().get_output()

    def get_pin_b(self):
        if self.pin_b == None:
            return int(input("Enter pin B input for gate " + self.get_label() + ": "))
        else:
            return self.pin_b.get_from().get_output()

    def set_next_pin(self, source):
        if self.pin_a == None:
            self.pin_a = source
        else:
            if self.pin_b == None:
                self.pin_b = source
            else:
                print("Cannot Connect: NO EMPTY PINS on this gate")


class AndGate(BinaryGate):

    def __init__(self, lbl):
        BinaryGate.__init__(self, lbl)

    def perform_gate_logic(self):

        a = self.get_pin_a()
        b = self.get_pin_b()
        if a == 1 and b == 1:
            return 1
        else:
            return 0

class OrGate(BinaryGate):

    def __init__(self, lbl):
        BinaryGate.__init__(self, lbl)

    def perform_gate_logic(self):

        a = self.get_pin_a()
        b = self.get_pin_b()
        if a == 1 or b == 1:
            return 1
        else:
            return 0

class UnaryGate(LogicGate):

    def __init__(self, lbl):
        LogicGate.__init__(self, lbl)

        self.pin = None

    def get_pin(self):
        if self.pin == None:
            return int(input("Enter pin input for gate " + self.get_label() + ": "))
        else:
            return self.pin.get_from().get_output()

    def set_next_pin(self, source):
        if self.pin == None:
            self.pin = source
        else:
            print("Cannot Connect: NO EMPTY PINS on this gate")


class NotGate(UnaryGate):

    def __init__(self, lbl):
        UnaryGate.__init__(self, lbl)

    def perform_gate_logic(self):
        if self.get_pin():
            return 0
        else:
            return 1


class Connector:

    def __init__(self, fgate, tgate):
        self.from_gate = fgate
        self.to_gate = tgate

        tgate.set_next_pin(self)

    def get_from(self):
        return self.from_gate

    def get_to(self):
        return self.to_gate


def main():
    g1 = AndGate("G1")
    g2 = AndGate("G2")
    g3 = OrGate("G3")
    g4 = NotGate("G4")
    c1 = Connector(g1, g3)
    c2 = Connector(g2, g3)
    c3 = Connector(g3, g4)
    print(g4.get_output())

main()
```

#### Verifică-te {#self-check-4}

Creează două clase noi de porți, una numită NorGate și cealaltă NandGate. Porțile NandGate funcționează ca niște porți AndGate care au un Not legat la ieșire. Porțile NorGate funcționează ca niște porți OrGate care au un Not legat la ieșire.

Creează o serie de porți care demonstrează că expresia NOT (( A and B) or (C and D)) este același lucru cu NOT( A and B ) and NOT (C and D). Nu uita să folosești în simulare câteva dintre porțile tale noi.

```python
class LogicGate:

    def __init__(self,n):
        self.name = n
        self.output = None

    def get_label(self):
        return self.name

    def get_output(self):
        self.output = self.perform_gate_logic()
        return self.output


class BinaryGate(LogicGate):

    def __init__(self,n):
        LogicGate.__init__(self,n)

        self.pin_a = None
        self.pin_b = None

    def get_pin_a(self):
        if self.pin_a == None:
            return int(input("Enter Pin A input for gate "+self.get_label()+"-->"))
        else:
            return self.pin_a.get_from().get_output()

    def get_pin_b(self):
        if self.pin_b == None:
            return int(input("Enter Pin B input for gate "+self.get_label()+"-->"))
        else:
            return self.pin_b.get_from().get_output()

    def set_next_pin(self,source):
        if self.pin_a == None:
            self.pin_a = source
        else:
            if self.pin_b == None:
                self.pin_b = source
            else:
                print("Cannot Connect: NO EMPTY PINS on this gate")


class AndGate(BinaryGate):

    def __init__(self,n):
        BinaryGate.__init__(self,n)

    def perform_gate_logic(self):

        a = self.get_pin_a()
        b = self.get_pin_b()
        if a==1 and b==1:
            return 1
        else:
            return 0

class OrGate(BinaryGate):

    def __init__(self,n):
        BinaryGate.__init__(self,n)

    def perform_gate_logic(self):

        a = self.get_pin_a()
        b = self.get_pin_b()
        if a ==1 or b==1:
            return 1
        else:
            return 0

class UnaryGate(LogicGate):

    def __init__(self,n):
        LogicGate.__init__(self,n)

        self.pin = None

    def get_pin(self):
        if self.pin == None:
            return int(input("Enter Pin input for gate "+self.get_label()+"-->"))
        else:
            return self.pin.get_from().get_output()

    def set_next_pin(self,source):
        if self.pin == None:
            self.pin = source
        else:
            print("Cannot Connect: NO EMPTY PINS on this gate")


class NotGate(UnaryGate):

    def __init__(self,n):
        UnaryGate.__init__(self,n)

    def perform_gate_logic(self):
        if self.get_pin():
            return 0
        else:
            return 1


class Connector:

    def __init__(self, fgate, tgate):
        self.from_gate = fgate
        self.to_gate = tgate

        tgate.set_next_pin(self)

    def get_from(self):
        return self.from_gate

    def get_to(self):
        return self.to_gate



def main():
   g1 = AndGate("G1")

   print(g1.get_output())

main()
```

[Video pe YouTube](https://www.youtube.com/watch?v=brrpvAlzOyM)

## 1.14 Rezumat {#114-summary}

- Informatica este studiul rezolvării problemelor.
- Informatica folosește abstractizarea ca instrument pentru a reprezenta atât procesele, cât și datele.
- Tipurile abstracte de date le permit programatorilor să gestioneze complexitatea unui domeniu de probleme, ascunzând detaliile datelor.
- Python este un limbaj orientat pe obiecte puternic, dar ușor de folosit.
- Listele, tuplurile și string-urile sunt colecții secvențiale predefinite în Python.
- Dicționarele și mulțimile sunt colecții de date nesecvențiale.
- Clasele le permit programatorilor să implementeze tipuri abstracte de date.
- Programatorii pot suprascrie metodele standard și pot crea metode noi.
- Clasele pot fi organizate în ierarhii.
- Constructorul unei clase ar trebui să apeleze întotdeauna constructorul părintelui, înainte de a continua cu propriile date și propriul comportament.

## 1.15 Termeni cheie {#115-key-terms}

**Tabelul 1.15.1.**

|  |  |  |
| --- | --- | --- |
| tip abstract de date (TAD) | string-uri formatate | suprascriere |
| abstractizare | relație Has-a | abstractizare procedurală |
| algoritm | independent de implementare | programare |
| clasă | ascunderea informației | prompt |
| calculabil | moștenire | `self` |
| abstractizare a datelor | ierarhie de moștenire | mulțime |
| structură de date | interfață | egalitate superficială |
| tip de date | relație Is-a | simulare |
| egalitate profundă | listă | string |
| dicționar | list comprehension | subclasă |
| încapsulare | metodă | superclasă |
| excepție | mutabilitate | tabel de adevăr |
| f-string | obiect | tuplu |
| operator de formatare |  |  |
