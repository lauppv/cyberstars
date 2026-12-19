Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Programarea ca mod de a gândi {#programming-as-a-way-of-thinking}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap01.ipynb)

Primul scop al acestei cărți este să te învețe să programezi în Python.
Dar a învăța să programezi înseamnă a învăța un nou mod de a gândi, așa că al doilea scop al cărții este să te ajute să gândești ca un informatician.
Acest mod de a gândi îmbină câteva dintre cele mai bune trăsături ale matematicii, ingineriei și științelor naturii.
Asemenea matematicienilor, informaticienii folosesc limbaje formale ca să noteze idei, mai exact calcule.
Asemenea inginerilor, ei proiectează lucruri, asamblează componente în sisteme și cântăresc avantajele și dezavantajele diferitelor variante.
Asemenea oamenilor de știință, ei observă comportamentul sistemelor complexe, formulează ipoteze și verifică predicții.

Vom începe cu elementele cele mai simple ale programării și vom urca treptat.
În acest capitol vom vedea cum reprezintă Python numerele, literele și cuvintele.
Și vei învăța să faci operații aritmetice.

Vei începe să înveți și vocabularul programării, inclusiv termeni precum operator, expresie, valoare și tip.
Acest vocabular este important. Vei avea nevoie de el ca să înțelegi restul cărții, ca să comunici cu alți programatori și ca să folosești și să înțelegi asistenții virtuali.

## Operatori aritmetici {#arithmetic-operators}

Un **operator aritmetic** este un simbol care reprezintă un calcul aritmetic. De exemplu, semnul plus, `+`, face adunarea.

```python
30 + 12
```

```text
42
```

Semnul minus, `-`, este operatorul care face scăderea.

```python
43 - 1
```

```text
42
```

Asteriscul, `*`, face înmulțirea.

```python
6 * 7
```

```text
42
```

Iar bara oblică, `/`, face împărțirea:

```python
84 / 2
```

```text
42.0
```

Observă că rezultatul împărțirii este `42.0` și nu `42`. Asta pentru că în Python există două tipuri de numere:

* **numere întregi**, care reprezintă numere fără parte fracționară sau zecimală, și

* **numere cu virgulă mobilă (floating-point)**, care reprezintă numere întregi și numere cu zecimale.

Dacă aduni, scazi sau înmulțești două numere întregi, rezultatul este un număr întreg.
Dar dacă împarți două numere întregi, rezultatul este un număr cu virgulă.
Python are încă un operator, `//`, care face **împărțirea întreagă**.
Rezultatul împărțirii întregi este întotdeauna un număr întreg.

```python
84 // 2
```

```text
42
```

Împărțirea întreagă se mai numește și „floor division” (împărțire cu rotunjire în jos), pentru că rotunjește mereu în jos (spre „podea”, *floor* în engleză).

```python
85 // 2
```

```text
42
```

În sfârșit, operatorul `**` face ridicarea la putere; adică ridică un
număr la o putere:

```python
7 ** 2
```

```text
49
```

În alte limbaje, pentru ridicarea la putere se folosește căciulița, `^`, dar în Python
ea este un operator pe biți numit XOR.
Dacă nu ești obișnuit cu operatorii pe biți, rezultatul te-ar putea surprinde:

```python
7 ^ 2
```

```text
5
```

Nu voi vorbi despre operatorii pe biți în această carte, dar poți citi despre
ei la <http://wiki.python.org/moin/BitwiseOperators>.

## Expresii {#expressions}

O combinație de operatori și numere se numește **expresie**.
O expresie poate conține oricâți operatori și oricâte numere.
De exemplu, iată o expresie care conține doi operatori.

```python
6 + 6 ** 2
```

```text
42
```

Observă că ridicarea la putere se face înaintea adunării.
Python respectă ordinea operațiilor pe care poate ai învățat-o la ora de matematică: ridicarea la putere se face înaintea înmulțirii și împărțirii, care se fac înaintea adunării și scăderii.

În exemplul următor, înmulțirea se face înaintea adunării.

```python
12 + 5 * 6
```

```text
42
```

Dacă vrei ca adunarea să se facă prima, poți folosi paranteze.

```python
(12 + 5) * 6
```

```text
102
```

Fiecare expresie are o **valoare**.
De exemplu, expresia `6 * 7` are valoarea `42`.

## Funcții aritmetice {#arithmetic-functions}

Pe lângă operatorii aritmetici, Python are și câteva **funcții** care lucrează cu numere.
De exemplu, funcția `round` primește un număr cu virgulă și îl rotunjește la cel mai apropiat număr întreg.

```python
round(42.4)
```

```text
42
```

```python
round(42.6)
```

```text
43
```

Funcția `abs` calculează valoarea absolută a unui număr.
Pentru un număr pozitiv, valoarea absolută este chiar numărul.

```python
abs(42)
```

```text
42
```

Pentru un număr negativ, valoarea absolută este pozitivă.

```python
abs(-42)
```

```text
42
```

Când folosim o funcție în felul acesta, spunem că **apelăm** funcția.
O expresie care apelează o funcție este un **apel de funcție**.

Când apelezi o funcție, parantezele sunt obligatorii.
Dacă le lași deoparte, primești un mesaj de eroare.

```python
abs 42
```

```text
  Cell In[17], line 1
    abs 42
        ^
SyntaxError: invalid syntax
```

Poți ignora prima linie a acestui mesaj; nu conține nimic de care să avem nevoie acum.
A doua linie este codul care conține eroarea, cu o căciuliță (`^`) sub el care arată unde a fost descoperită eroarea.

Ultima linie arată că este vorba de o **eroare de sintaxă**, adică ceva nu e în regulă cu structura expresiei.
În acest exemplu, problema este că un apel de funcție are nevoie de paranteze.

Hai să vedem ce se întâmplă dacă lași deoparte parantezele *și* valoarea.

```python
abs
```

```text
<function abs(x, /)>
```

Numele unei funcții, singur, este o expresie corectă care are o valoare.
Când este afișată, valoarea arată că `abs` este o funcție și include câteva informații în plus pe care le voi explica mai târziu.

## String-uri {#strings}

Pe lângă numere, Python poate reprezenta și secvențe de litere, care se numesc **string-uri** pentru că literele sunt înșirate una după alta, ca mărgelele pe un colier (*to string* înseamnă „a înșira” în engleză).
Ca să scriem un string, putem pune o secvență de litere între ghilimele drepte simple.

```python
'Hello'
```

```text
'Hello'
```

Este corect să folosim și ghilimele duble.

```python
"world"
```

```text
'world'
```

Ghilimelele duble îți permit să scrii ușor un string care conține un apostrof, care este același simbol ca o ghilimea simplă dreaptă.

```python
"it's a small "
```

```text
"it's a small "
```

String-urile pot conține și spații, semne de punctuație și cifre.

```python
'Well, '
```

```text
'Well, '
```

Operatorul `+` funcționează și cu string-uri; el lipește două string-uri într-un singur string, iar asta se numește **concatenare**

```python
'Well, ' + "it's a small " + 'world.'
```

```text
"Well, it's a small world."
```

Și operatorul `*` funcționează cu string-uri; el face mai multe copii ale unui string și le concatenează.

```python
'Spam, ' * 4
```

```text
'Spam, Spam, Spam, Spam, '
```

Ceilalți operatori aritmetici nu funcționează cu string-uri.

Python are o funcție numită `len` care calculează lungimea unui string.

```python
len('Spam')
```

```text
4
```

Observă că `len` numără literele dintre ghilimele, dar nu și ghilimelele.

Când creezi un string, ai grijă să folosești ghilimele drepte.
Apostroful invers, numit și backtick, produce o eroare de sintaxă.

```python
`Hello`
```

```text
  Cell In[26], line 1
    `Hello`
    ^
SyntaxError: invalid syntax
```

Nici ghilimelele „inteligente”, numite și ghilimele curbe, nu sunt permise.

## Valori și tipuri {#values-and-types}

Până acum am văzut trei feluri de valori:

* `2` este un număr întreg,

* `42.0` este un număr cu virgulă, iar

* `'Hello'` este un string.

Un fel de valoare se numește **tip**.
Fiecare valoare are un tip, sau, cum mai spunem uneori, „aparține” unui tip.

Python are o funcție numită `type` care îți spune tipul oricărei valori.
Tipul unui număr întreg este `int`.

```python
type(2)
```

```text
int
```

Tipul unui număr cu virgulă este `float`.

```python
type(42.0)
```

```text
float
```

Iar tipul unui string este `str`.

```python
type('Hello, World!')
```

```text
str
```

Tipurile `int`, `float` și `str` pot fi folosite ca funcții.
De exemplu, `int` poate primi un număr cu virgulă și îl poate transforma într-un număr întreg (rotunjind mereu în jos).

```python
int(42.9)
```

```text
42
```

Iar `float` poate transforma un număr întreg într-o valoare cu virgulă.

```python
float(42)
```

```text
42.0
```

Acum, iată ceva care poate să te încurce.
Ce obții dacă pui o secvență de cifre între ghilimele?

```python
'126'
```

```text
'126'
```

Arată ca un număr, dar de fapt este un string.

```python
type('126')
```

```text
str
```

Dacă încerci să-l folosești ca pe un număr, s-ar putea să primești o eroare.

```python
'126' / 3
```

```text
TypeError: unsupported operand type(s) for /: 'str' and 'int'
```

Acest exemplu produce un `TypeError`, adică valorile din expresie, care se numesc **operanzi**, au tipul greșit.
Mesajul de eroare arată că operatorul `/` nu acceptă tipurile acestor valori, care sunt `str` și `int`.

Dacă ai un string care conține cifre, poți folosi `int` ca să-l transformi într-un număr întreg.

```python
int('126') / 3
```

```text
42.0
```

Dacă ai un string care conține cifre și un punct zecimal, poți folosi `float` ca să-l transformi într-un număr cu virgulă.

```python
float('12.6')
```

```text
12.6
```

Când scrii un număr întreg mare, ai putea fi tentat să pui virgule
între grupurile de cifre, ca în `1,000,000`.
Aceasta este o expresie corectă în Python, dar rezultatul nu este un număr întreg.

```python
1,000,000
```

```text
(1, 0, 0)
```

Python interpretează `1,000,000` ca pe o secvență de numere întregi despărțite prin virgulă.
Vom afla mai multe despre acest fel de secvență mai târziu.

Poți folosi caractere underscore ca să faci numerele mari mai ușor de citit.

```python
1_000_000
```

```text
1000000
```

## Limbaje formale și limbaje naturale {#formal-and-natural-languages}

**Limbajele naturale** sunt limbile pe care le vorbesc oamenii, precum engleza, spaniola și franceza. Ele nu au fost proiectate de oameni; au evoluat în mod natural.

**Limbajele formale** sunt limbaje proiectate de oameni pentru anumite scopuri.
De exemplu, notația pe care o folosesc matematicienii este un limbaj formal foarte bun la exprimarea relațiilor dintre numere și simboluri.
La fel, limbajele de programare sunt limbaje formale proiectate ca să exprime calcule.

Deși limbajele formale și cele naturale au câteva trăsături
comune, există diferențe importante:

* Ambiguitatea: limbajele naturale sunt pline de ambiguitate, pe care oamenii o rezolvă
    folosindu-se de indicii din context și de alte informații. Limbajele formale sunt
    proiectate să fie aproape sau complet lipsite de ambiguitate, adică
    orice program are exact un singur înțeles, indiferent de context.

* Redundanța: ca să compenseze ambiguitatea și să reducă neînțelegerile,
    limbajele naturale folosesc redundanța. Din această cauză, ele sunt
    adesea vorbărețe. Limbajele formale sunt mai puțin redundante și mai concise.

* Sensul literal: limbajele naturale sunt pline de expresii idiomatice și de metafore. Limbajele formale înseamnă exact ce spun.

Pentru că toți creștem vorbind limbaje naturale, uneori ne este greu să ne obișnuim cu limbajele formale.
Limbajele formale sunt mai dense decât cele naturale, așa că durează mai mult să le citești.
De asemenea, structura contează, așa că nu e întotdeauna cel mai bine să citești de sus în jos și de la stânga la dreapta.
În sfârșit, detaliile contează. Greșelile mici de scriere și de
punctuație, care îți sunt iertate în limbajele naturale, pot face
o mare diferență într-un limbaj formal.

## Debugging {#debugging}

Programatorii fac greșeli. Din motive hazlii, greșelile de programare se numesc **bug-uri** (gângănii), iar procesul de a le găsi se numește **debugging**.

Programarea, și mai ales debugging-ul, stârnește uneori emoții puternice. Dacă te lupți cu un bug greu, s-ar putea să te simți furios, trist sau stânjenit.

Dacă te pregătești pentru aceste reacții, îți poate fi mai ușor să le faci față. O idee este să te gândești la calculator ca la un angajat cu anumite puncte forte, precum viteza și precizia, și cu anumite slăbiciuni, precum lipsa de empatie și incapacitatea de a vedea imaginea de ansamblu.

Treaba ta este să fii un șef bun: găsește moduri de a profita de punctele forte și de a atenua slăbiciunile. Și găsește moduri de a-ți folosi emoțiile ca să te implici în problemă, fără să lași reacțiile tale să te împiedice să lucrezi eficient.

A învăța să faci debugging poate fi frustrant, dar este o abilitate valoroasă, utilă în multe activități în afară de programare. La finalul fiecărui capitol există o secțiune, ca aceasta, cu sfaturile mele pentru debugging. Sper să te ajute!

## Glosar {#glossary}

**operator aritmetic (arithmetic operator):**
Un simbol, precum `+` și `*`, care notează o operație aritmetică precum adunarea sau înmulțirea.

**număr întreg (integer):**
Un tip care reprezintă numere fără parte fracționară sau zecimală.

**număr cu virgulă mobilă (floating-point):**
Un tip care reprezintă numere întregi și numere cu zecimale.

**împărțire întreagă (integer division):**
Un operator, `//`, care împarte două numere și rotunjește în jos la un număr întreg.

**expresie (expression):**
O combinație de variabile, valori și operatori.

**valoare (value):**
Un număr întreg, un număr cu virgulă sau un string, ori un alt fel de valoare pe care o vom vedea mai târziu.

**funcție (function):**
O secvență de instrucțiuni cu un nume, care face o operație utilă.
Funcțiile pot să primească sau nu argumente și pot să producă sau nu un rezultat.

**apel de funcție (function call):**
O expresie, sau o parte dintr-o expresie, care rulează o funcție.
Este alcătuit din numele funcției urmat de o listă de argumente între paranteze.

**eroare de sintaxă (syntax error):**
O eroare într-un program care îl face imposibil de analizat (parsat) și, prin urmare, imposibil de rulat.

**string:**
 Un tip care reprezintă secvențe de caractere.

**concatenare (concatenation):**
Lipirea a două string-uri, unul după celălalt.

**tip (type):**
O categorie de valori.
Tipurile pe care le-am văzut până acum sunt numerele întregi (tipul `int`), numerele cu virgulă (tipul ` float`) și string-urile (tipul `str`).

**operand:**
Una dintre valorile asupra cărora acționează un operator.

**limbaj natural (natural language):**
Oricare dintre limbile vorbite de oameni, care au evoluat în mod natural.

**limbaj formal (formal language):**
Oricare dintre limbajele pe care oamenii le-au proiectat pentru anumite scopuri, cum ar fi reprezentarea ideilor matematice sau a programelor de calculator.
Toate limbajele de programare sunt limbaje formale.

**bug:**
O eroare într-un program.

**debugging:**
Procesul de a găsi și de a corecta erorile.

## Exerciții {#exercises}

```python
# This cell tells Jupyter to provide detailed debugging information
# when a runtime error occurs. Run it before working on the exercises.

%xmode Verbose
```

```text
Exception reporting mode: Verbose
```

### Întreabă un asistent virtual {#ask-a-virtual-assistant}

Pe măsură ce parcurgi această carte, poți folosi un asistent virtual sau un chatbot în mai multe feluri ca să te ajute să înveți.

* Dacă vrei să afli mai multe despre un subiect din capitol sau dacă ceva nu e clar, poți cere o explicație.

* Dacă îți vine greu cu vreunul dintre exerciții, poți cere ajutor.

În fiecare capitol îți voi sugera exerciții pe care le poți face cu un asistent virtual, dar te încurajez să încerci lucrurile și singur și să vezi ce funcționează pentru tine.

Iată câteva subiecte despre care ai putea întreba un asistent virtual:

* Mai devreme am pomenit de operatorii pe biți, dar nu am explicat de ce valoarea lui `7 ^ 2` este 5. Încearcă să întrebi „Care sunt operatorii pe biți în Python?” sau „Care este valoarea lui `7 XOR 2`?”

* Am pomenit și de ordinea operațiilor. Pentru mai multe detalii, întreabă „Care este ordinea operațiilor în Python?”

* Funcția `round`, pe care am folosit-o ca să rotunjim un număr cu virgulă la cel mai apropiat număr întreg, poate primi un al doilea argument. Încearcă să întrebi „Care sunt argumentele funcției round?” sau „Cum rotunjesc numărul pi la trei zecimale?”

* Mai există un operator aritmetic pe care nu l-am pomenit; încearcă să întrebi „Ce este operatorul modulo în Python?”

Majoritatea asistenților virtuali știu Python, așa că răspund destul de sigur la întrebări ca acestea.
Dar ține minte că aceste unelte fac greșeli.
Dacă primești cod de la un chatbot, testează-l!

### Exercițiu {#exercise}

Poate te întrebi ce face `round` dacă un număr se termină în `0.5`.
Răspunsul este că uneori rotunjește în sus și alteori în jos.
Încearcă aceste exemple și vezi dacă îți dai seama ce regulă urmează.

```python
round(42.5)
```

```text
42
```

```python
round(43.5)
```

```text
44
```

Dacă ești curios, întreabă un asistent virtual: „Dacă un număr se termină în 0.5, Python îl rotunjește în sus sau în jos?”

### Exercițiu {#exercise-1}

Când înveți ceva nou, ar trebui să încerci și să faci greșeli intenționat.
Așa înveți mesajele de eroare, iar când le vei vedea din nou, vei ști ce înseamnă.
E mai bine să faci greșeli acum și intenționat decât mai târziu și din întâmplare.

1.  Poți folosi semnul minus ca să scrii un număr negativ, precum `-2`. Ce se întâmplă dacă pui un semn plus în fața unui număr? Dar `2++2`?

2.  Ce se întâmplă dacă ai două valori fără niciun operator între ele, precum `4 2`?

3.  Dacă apelezi o funcție precum `round(42.5)`, ce se întâmplă dacă lași deoparte una sau ambele paranteze?

### Exercițiu {#exercise-2}

Amintește-ți că fiecare expresie are o valoare, fiecare valoare are un tip, iar noi putem folosi funcția `type` ca să aflăm tipul oricărei valori.

Care este tipul valorii fiecăreia dintre expresiile următoare? Încearcă să ghicești cât mai bine pentru fiecare, apoi folosește `type` ca să afli.

* `765`

* `2.718`

* `'2 pi'`

* `abs(-7)`

* `abs(-7.0)`

* `abs`

* `int`

* `type`

### Exercițiu {#exercise-3}

Întrebările următoare îți dau ocazia să exersezi scrierea expresiilor aritmetice.

1.  Câte secunde sunt în 42 de minute și 42 de secunde?

2.  Câte mile sunt în 10 kilometri? Indiciu: o milă are 1,61 kilometri.

3.  Dacă alergi o cursă de 10 kilometri în 42 de minute și 42 de secunde, care este ritmul tău mediu, în secunde pe milă?

4.  Care este ritmul tău mediu, în minute și secunde pe milă?

5.  Care este viteza ta medie, în mile pe oră?

Dacă știi deja ce sunt variabilele, le poți folosi pentru acest exercițiu.
Dacă nu, poți face exercițiul fără ele, iar pe urmă le vom vedea în capitolul următor.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
