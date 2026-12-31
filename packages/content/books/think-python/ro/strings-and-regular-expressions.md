Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# String-uri și expresii regulate {#strings-and-regular-expressions}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap08.ipynb)

String-urile nu sunt ca numerele întregi, numerele cu virgulă și valorile booleene. Un string este o **secvență**, adică are mai multe valori într-o anumită ordine.
În acest capitol vom vedea cum ajungem la valorile din care e format un string și vom folosi funcții care prelucrează string-uri.

Vom folosi și expresii regulate, o unealtă puternică pentru a găsi tipare într-un string și pentru operații precum căutarea și înlocuirea.

Ca exercițiu, vei avea ocazia să aplici aceste unelte la un joc de cuvinte numit Wordle.

## Un string este o secvență {#a-string-is-a-sequence}

Un string este o secvență de caractere. Un **caracter** poate fi o literă (din aproape orice alfabet), o cifră, un semn de punctuație sau un spațiu.

Poți selecta un caracter dintr-un string cu operatorul paranteze drepte.
Această instrucțiune de exemplu selectează caracterul cu numărul 1 din `fruit` și
îl atribuie lui `letter`:

```python
fruit = 'banana'
letter = fruit[1]
```

Expresia dintre paranteze drepte este un **index**, numit așa pentru că *indică* ce caracter din secvență să fie selectat.
Dar rezultatul s-ar putea să nu fie cel la care te aștepți.

```python
letter
```

```text
'a'
```

Litera cu indexul `1` este de fapt a doua literă din string.
Un index este o distanță față de începutul string-ului, așa că distanța primei litere este `0`.

```python
fruit[0]
```

```text
'b'
```

Te poți gândi la `'b'` ca la a 0-a literă din `'banana'`, citit „a zero-a”.

Indexul dintre paranteze drepte poate fi o variabilă.

```python
i = 1
fruit[i]
```

```text
'a'
```

Sau o expresie care conține variabile și operatori.

```python
fruit[i+1]
```

```text
'n'
```

Dar valoarea indexului trebuie să fie un număr întreg. Altfel, primești un `TypeError`.

```python
fruit[1.5]
```

```text
TypeError: string indices must be integers, not 'float'
```

Cum am văzut în capitolul 1, putem folosi funcția predefinită `len` ca să aflăm lungimea unui string.

```python
n = len(fruit)
n
```

```text
6
```

Ca să iei ultima literă dintr-un string, ai putea fi tentat să scrii așa:

```python
fruit[n]
```

```text
IndexError: string index out of range
```

Dar asta produce un `IndexError`, pentru că în `'banana'` nu există nicio literă cu indexul 6. Pentru că am început să numărăm de la `0`, cele șase litere sunt numerotate de la `0` la `5`. Ca să iei ultimul caracter, trebuie să scazi `1` din `n`:

```python
fruit[n-1]
```

```text
'a'
```

Dar există o cale mai ușoară.
Ca să iei ultima literă dintr-un string, poți folosi un index negativ, care numără înapoi de la sfârșit.

```python
fruit[-1]
```

```text
'a'
```

Indexul `-1` selectează ultima literă, `-2` o selectează pe penultima și așa mai departe.

## Slice-uri din string-uri {#string-slices}

O bucată dintr-un string se numește **slice**.
Selectarea unui slice seamănă cu selectarea unui caracter.

```python
fruit = 'banana'
fruit[0:3]
```

```text
'ban'
```

Operatorul `[n:m]` returnează partea din string de la caracterul cu numărul `n`
până la caracterul cu numărul `m`, inclusiv primul, dar fără al doilea.
Acest comportament e contraintuitiv, dar te-ar putea ajuta să-ți imaginezi că indecșii arată *între* caractere, ca în această figură:

![Diagramă](pictures/chap08-1.png)

De exemplu, slice-ul `[3:6]` selectează literele `ana`, ceea ce înseamnă că `6` este permis ca parte a unui slice, dar nu este permis ca index.


Dacă omiți primul index, slice-ul începe de la începutul string-ului.

```python
fruit[:3]
```

```text
'ban'
```

Dacă omiți al doilea index, slice-ul merge până la sfârșitul string-ului:

```python
fruit[3:]
```

```text
'ana'
```

Dacă primul index este mai mare sau egal cu al doilea, rezultatul este un **string gol**, reprezentat prin două ghilimele:

```python
fruit[3:3]
```

```text
''
```

Un string gol nu conține niciun caracter și are lungimea 0.

Continuând acest exemplu, ce crezi că înseamnă `fruit[:]`? Încearcă și
vezi.

## String-urile sunt imutabile {#strings-are-immutable}

Ești tentat să folosești operatorul `[]` în partea stângă a unei
atribuiri, cu intenția de a schimba un caracter dintr-un string, așa:

```python
greeting = 'Hello, world!'
greeting[0] = 'J'
```

```text
TypeError: 'str' object does not support item assignment
```

Rezultatul este un `TypeError`.
În mesajul de eroare, „object” (obiectul) este string-ul, iar „item” (elementul) este caracterul
pe care am încercat să-l atribuim.
Deocamdată, un **obiect** este același lucru cu o valoare, dar vom preciza mai târziu această definiție.

Motivul acestei erori este că string-urile sunt **imutabile**, adică nu poți schimba un string existent.
Cel mai bun lucru pe care îl poți face este să creezi un string nou, care e o variantă a celui original.

```python
new_greeting = 'J' + greeting[1:]
new_greeting
```

```text
'Jello, world!'
```

Acest exemplu concatenează o nouă primă literă cu un slice din `greeting`.
String-ul original nu este afectat.

```python
greeting
```

```text
'Hello, world!'
```

## Compararea string-urilor {#string-comparison}

Operatorii relaționali merg și pe string-uri. Ca să vedem dacă două string-uri sunt
egale, putem folosi operatorul `==`.

```python
word = 'banana'

if word == 'banana':
    print('All right, banana.')
```

```text
All right, banana.
```

Celelalte operații relaționale sunt utile ca să pui cuvintele în ordine
alfabetică:

```python
def compare_word(word):
    if word < 'banana':
        print(word, 'comes before banana.')
    elif word > 'banana':
        print(word, 'comes after banana.')
    else:
        print('All right, banana.')
```

```python
compare_word('apple')
```

```text
apple comes before banana.
```

Python nu tratează literele mari și literele mici la fel cum
o fac oamenii. Toate literele mari vin înaintea tuturor literelor
mici, așa că:

```python
compare_word('Pineapple')
```

```text
Pineapple comes before banana.
```

Ca să rezolvăm această problemă, putem transforma string-urile într-un format standard, de exemplu doar cu litere mici, înainte de comparație.
Ține minte asta dacă vreodată trebuie să te aperi de un om înarmat cu un ananas (Pineapple).

## Metodele string-urilor {#string-methods}

String-urile au metode care fac o mulțime de operații utile.
O metodă seamănă cu o funcție. Primește argumente și returnează o valoare, dar sintaxa e diferită.
De exemplu, metoda `upper` primește un string și returnează un string nou, cu toate literele mari.

În loc de sintaxa de funcție, `upper(word)`, folosește sintaxa de metodă, `word.upper()`.

```python
word = 'banana'
new_word = word.upper()
new_word
```

```text
'BANANA'
```

Această folosire a operatorului punct precizează numele metodei, `upper`, și numele string-ului pe care se aplică metoda, `word`.
Parantezele goale arată că această metodă nu primește niciun argument.

Un apel de metodă se numește **invocare**; în acest caz, am spune că invocăm `upper` pe `word`.

## Scrierea fișierelor {#writing-files}

Operatorii și metodele string-urilor sunt utile pentru citirea și scrierea fișierelor text.
Ca exemplu, vom lucra cu textul romanului *Dracula* de Bram Stoker, disponibil pe Project Gutenberg (<https://www.gutenberg.org/ebooks/345>).

Am descărcat cartea într-un fișier text simplu numit `pg345.txt`, pe care îl putem deschide pentru citire așa:

Argumentul cu nume `encoding='utf-8'` nu apare în cartea tipărită.
E necesar doar pe Windows.

```python
reader = open('pg345.txt', encoding='utf-8')
```

Pe lângă textul cărții, acest fișier conține o secțiune la început, cu informații despre carte, și o secțiune la sfârșit, cu informații despre licență.
Înainte să prelucrăm textul, putem elimina acest material în plus găsind liniile speciale de la început și de la sfârșit, care încep cu `'***'`.

Funcția următoare primește o linie și verifică dacă este una dintre liniile speciale.
Folosește metoda `startswith`, care verifică dacă un string începe cu o anumită secvență de caractere.

```python
def is_special_line(line):
    return line.startswith('*** ')
```

Putem folosi această funcție ca să parcurgem liniile din fișier și să le afișăm doar pe cele speciale.

```python
for line in reader:
    if is_special_line(line):
        print(line.strip())
```

```text
*** START OF THE PROJECT GUTENBERG EBOOK DRACULA ***
*** END OF THE PROJECT GUTENBERG EBOOK DRACULA ***
```

Acum hai să creăm un fișier nou, numit `pg345_cleaned.txt`, care conține doar textul cărții.
Ca să parcurgem din nou cartea, trebuie să o deschidem din nou pentru citire.
Iar, ca să scriem un fișier nou, îl putem deschide pentru scriere.

```python
reader = open('pg345.txt', encoding='utf-8')
writer = open('pg345_cleaned.txt', 'w', encoding='utf-8')
```

`open` primește un parametru opțional care precizează „modul”. În acest exemplu, `'w'` arată că deschidem fișierul pentru scriere.
Dacă fișierul nu există, va fi creat; dacă există deja, conținutul lui va fi înlocuit.

Ca prim pas, vom parcurge fișierul până găsim prima linie specială.

```python
for line in reader:
    if is_special_line(line):
        break
```

Instrucțiunea `break` „sparge” bucla, adică o face să se termine imediat, înainte să ajungem la sfârșitul fișierului.

Când bucla se termină, `line` conține linia specială care a făcut condiția adevărată.

```python
line
```

```text
'*** START OF THE PROJECT GUTENBERG EBOOK DRACULA ***\n'
```

Pentru că `reader` ține minte unde a rămas în fișier, putem folosi o a doua buclă ca să continuăm de unde am rămas.

Bucla următoare citește restul fișierului, câte o linie odată.
Când găsește linia specială care marchează sfârșitul textului, iese din buclă.
Altfel, scrie linia în fișierul de ieșire.

```python
for line in reader:
    if is_special_line(line):
        break
    writer.write(line)
```

Când se termină această buclă, `line` conține a doua linie specială.

```python
line
```

```text
'*** END OF THE PROJECT GUTENBERG EBOOK DRACULA ***\n'
```

În acest moment, `reader` și `writer` sunt încă deschise, adică am putea citi în continuare linii din `reader` sau am putea scrie linii în `writer`.
Ca să arătăm că am terminat, putem închide ambele fișiere invocând metoda `close`.

```python
reader.close()
writer.close()
```

Ca să verificăm dacă procesul a reușit, putem citi primele câteva linii din fișierul nou pe care tocmai l-am creat.

```python
for line in open('pg345_cleaned.txt', encoding='utf-8'):
    line = line.strip()
    if len(line) > 0:
        print(line)
    if line.endswith('Stoker'):
        break
```

```text
DRACULA
_by_
Bram Stoker
```

Metoda `endswith` verifică dacă un string se termină cu o anumită secvență de caractere.

## Căutare și înlocuire {#find-and-replace}

În traducerea islandeză a lui *Dracula* din 1901, numele unuia dintre personaje a fost schimbat din „Jonathan” în „Thomas”.
Ca să facem această schimbare în versiunea în engleză, putem parcurge cartea, putem folosi metoda `replace` ca să înlocuim un nume cu altul și putem scrie rezultatul într-un fișier nou.

Vom începe prin a număra liniile din versiunea curățată a fișierului.

```python
total = 0
for line in open('pg345_cleaned.txt', encoding='utf-8'):
    total += 1
    
total
```

```text
15499
```

Ca să vedem dacă o linie conține „Jonathan”, putem folosi operatorul `in`, care verifică dacă această secvență de caractere apare oriunde în linie.

```python
total = 0
for line in open('pg345_cleaned.txt', encoding='utf-8'):
    if 'Jonathan' in line:
        total += 1

total
```

```text
199
```

Sunt 199 de linii care conțin numele, dar acesta nu este chiar numărul total de apariții, pentru că numele poate apărea de mai multe ori pe o linie.
Ca să aflăm totalul, putem folosi metoda `count`, care returnează de câte ori apare o secvență într-un string.

```python
total = 0
for line in open('pg345_cleaned.txt', encoding='utf-8'):
    total += line.count('Jonathan')

total
```

```text
200
```

Acum îl putem înlocui pe `'Jonathan'` cu `'Thomas'` așa:

```python
writer = open('pg345_replaced.txt', 'w', encoding='utf-8')

for line in open('pg345_cleaned.txt', encoding='utf-8'):
    line = line.replace('Jonathan', 'Thomas')
    writer.write(line)
```

Rezultatul este un fișier nou, numit `pg345_replaced.txt`, care conține o versiune a lui *Dracula* în care Jonathan Harker se numește Thomas.

## Expresii regulate {#regular-expressions}

Dacă știm exact ce secvență de caractere căutăm, putem folosi operatorul `in` ca s-o găsim și metoda `replace` ca s-o înlocuim.
Dar mai există o unealtă, numită **expresie regulată**, care poate face și ea aceste operații, și multe altele.

Ca să-ți arăt, voi începe cu un exemplu simplu și vom urca treptat.
Să presupunem, din nou, că vrem să găsim toate liniile care conțin un anumit cuvânt.
Ca să schimbăm puțin, hai să căutăm mențiuni ale personajului din titlul cărții, Contele Dracula.
Iată o linie care îl menționează.

```python
text = "I am Dracula; and I bid you welcome, Mr. Harker, to my house."
```

Și iată **tiparul** pe care îl vom folosi la căutare.

```python
pattern = 'Dracula'
```

Un modul numit `re` are funcții legate de expresiile regulate.
Îl putem importa așa și putem folosi funcția `search` ca să verificăm dacă tiparul apare în text.

```python
import re

result = re.search(pattern, text)
result
```

```text
<re.Match object; span=(5, 12), match='Dracula'>
```

Dacă tiparul apare în text, `search` returnează un obiect `Match`, care conține rezultatele căutării.
Printre alte informații, are o variabilă numită `string`, care conține textul în care s-a căutat.

```python
result.string
```

```text
'I am Dracula; and I bid you welcome, Mr. Harker, to my house.'
```

Are și o metodă numită `group`, care returnează partea din text care s-a potrivit cu tiparul.

```python
result.group()
```

```text
'Dracula'
```

Și are o metodă numită `span`, care returnează indecșii din text unde începe și unde se termină tiparul.

```python
result.span()
```

```text
(5, 12)
```

Dacă tiparul nu apare în text, valoarea returnată de `search` este `None`.

```python
result = re.search('Count', text)
print(result)
```

```text
None
```

Așa că putem afla dacă a reușit căutarea verificând dacă rezultatul este `None`.

```python
result == None
```

```text
True
```

Punând toate astea laolaltă, iată o funcție care parcurge liniile cărții până găsește una care se potrivește cu tiparul dat și returnează obiectul `Match`.

```python
def find_first(pattern):
    for line in open('pg345_cleaned.txt', encoding='utf-8'):
        result = re.search(pattern, line)
        if result != None:
            return result
```

O putem folosi ca să găsim prima mențiune a unui personaj.

```python
result = find_first('Harker')
result.string
```

```text
'CHAPTER I. Jonathan Harker’s Journal\n'
```

În acest exemplu, nu era nevoie să folosim expresii regulate. Am fi putut face același lucru mai ușor cu operatorul `in`.
Dar expresiile regulate pot face lucruri pe care operatorul `in` nu le poate face.

De exemplu, dacă tiparul conține caracterul bară verticală, `'|'`, se poate potrivi fie cu secvența din stânga, fie cu cea din dreapta.
Să presupunem că vrem să găsim prima mențiune a lui Mina Murray în carte, dar nu suntem siguri dacă e numită după prenume sau după numele de familie.
Putem folosi tiparul următor, care se potrivește cu oricare dintre nume.

```python
pattern = 'Mina|Murray'
result = find_first(pattern)
result.string
```

```text
'CHAPTER V. Letters—Lucy and Mina\n'
```

Putem folosi un tipar ca acesta ca să vedem de câte ori este menționat un personaj, cu oricare dintre nume.
Iată o funcție care parcurge cartea și numără liniile care se potrivesc cu tiparul dat.

```python
def count_matches(pattern):
    count = 0
    for line in open('pg345_cleaned.txt', encoding='utf-8'):
        result = re.search(pattern, line)
        if result != None:
            count += 1
    return count
```

Acum hai să vedem de câte ori este menționată Mina.

```python
count_matches('Mina|Murray')
```

```text
229
```

Caracterul special `'^'` se potrivește cu începutul unui string, așa că putem găsi o linie care începe cu un anumit tipar.

```python
result = find_first('^Dracula')
result.string
```

```text
'Dracula, jumping to his feet, said:--\n'
```

Iar caracterul special `'$'` se potrivește cu sfârșitul unui string, așa că putem găsi o linie care se termină cu un anumit tipar (fără să ținem cont de linia nouă de la sfârșit).

```python
result = find_first('Harker$')
result.string
```

```text
"by five o'clock, we must start off; for it won't do to leave Mrs. Harker\n"
```

## Substituția în string-uri {#string-substitution}

Bram Stoker s-a născut în Irlanda, iar când a fost publicat *Dracula*, în 1897, locuia în Anglia.
Așa că ne-am aștepta să folosească ortografia britanică a unor cuvinte precum „centre” și „colour”.
Ca să verificăm, putem folosi tiparul următor, care se potrivește fie cu „centre”, fie cu ortografia americană, „center”.

```python
pattern = 'cent(er|re)'
```

În acest tipar, parantezele cuprind partea din tipar la care se aplică bara verticală.
Așa că acest tipar se potrivește cu o secvență care începe cu `'cent'` și se termină fie cu `'er'`, fie cu `'re'`.

```python
result = find_first(pattern)
result.string
```

```text
'horseshoe of the Carpathians, as if it were the centre of some sort of\n'
```

Cum ne așteptam, a folosit ortografia britanică.

Putem verifica și dacă a folosit ortografia britanică pentru „colour”.
Tiparul următor folosește caracterul special `'?'`, care înseamnă că caracterul dinaintea lui este opțional.

```python
pattern = 'colou?r'
```

Acest tipar se potrivește fie cu „colour”, cu `'u'`, fie cu „color”, fără el.

```python
result = find_first(pattern)
line = result.string
line
```

```text
'undergarment with long double apron, front, and back, of coloured stuff\n'
```

Din nou, cum ne așteptam, a folosit ortografia britanică.

Acum să presupunem că vrem să facem o ediție a cărții cu ortografie americană.
Putem folosi funcția `sub` din modulul `re`, care face **substituție în string-uri**.

```python
re.sub(pattern, 'color', line)
```

```text
'undergarment with long double apron, front, and back, of colored stuff\n'
```

Primul argument este tiparul pe care vrem să-l găsim și să-l înlocuim, al doilea este ce vrem să punem în locul lui, iar al treilea este string-ul în care vrem să căutăm.
În rezultat, poți vedea că „colour” a fost înlocuit cu „color”.

## Debugging {#debugging}

Când citești și scrii fișiere, debugging-ul poate fi complicat.
Dacă lucrezi într-un notebook Jupyter, te poți ajuta de **comenzi shell**.
De exemplu, ca să afișezi primele câteva linii dintr-un fișier, poți folosi comanda `!head`, așa:

```python
!head pg345_cleaned.txt
```

Semnul exclamării de la început, `!`, arată că aceasta este o comandă shell, care nu face parte din Python.
Ca să afișezi ultimele câteva linii, poți folosi `!tail`.

```python
!tail pg345_cleaned.txt
```

Când lucrezi cu fișiere mari, debugging-ul poate fi greu, pentru că s-ar putea să fie prea mult rezultat de verificat de mână.
O strategie bună de debugging este să începi doar cu o parte din fișier, să faci programul să meargă și apoi să-l rulezi pe tot fișierul.

Ca să facem un fișier mic, care conține o parte dintr-un fișier mai mare, putem folosi din nou `!head`, cu operatorul de redirecționare, `>`, care arată că rezultatele trebuie scrise într-un fișier în loc să fie afișate.

```python
!head pg345_cleaned.txt > pg345_cleaned_10_lines.txt
```

Implicit, `!head` citește primele 10 linii, dar primește un argument opțional care arată câte linii să citească.

```python
!head -100 pg345_cleaned.txt > pg345_cleaned_100_lines.txt
```

Această comandă shell citește primele 100 de linii din `pg345_cleaned.txt` și le scrie într-un fișier numit `pg345_cleaned_100_lines.txt`.

Notă: comenzile shell `!head` și `!tail` nu sunt disponibile pe toate sistemele de operare.
Dacă nu merg la tine, putem scrie funcții asemănătoare în Python.
Vezi primul exercițiu de la sfârșitul acestui capitol pentru sugestii.

## Glosar {#glossary}

**secvență (sequence):**
 O colecție ordonată de valori, în care fiecare valoare este identificată printr-un index întreg.

**caracter (character):**
Un element al unui string, de exemplu o literă, o cifră sau un simbol.

**index:**
 O valoare întreagă folosită ca să selecteze un element dintr-o secvență, de exemplu un caracter dintr-un string. În Python, indecșii încep de la `0`.

**slice:**
 O parte dintr-un string, precizată printr-un interval de indecși.

**string gol (empty string):**
Un string care nu conține niciun caracter și are lungimea `0`.

**obiect (object):**
 Ceva la care se poate referi o variabilă. Un obiect are un tip și o valoare.

**imutabil (immutable):**
Dacă elementele unui obiect nu pot fi schimbate, obiectul este imutabil.

**invocare (invocation):**
 O expresie, sau o parte dintr-o expresie, care apelează o metodă.

**expresie regulată (regular expression):**
O secvență de caractere care definește un tipar de căutare.

**tipar (pattern):**
O regulă care precizează condițiile pe care trebuie să le îndeplinească un string ca să se potrivească.

**substituție în string-uri (string substitution):**
Înlocuirea unui string, sau a unei părți dintr-un string, cu un alt string.

**comandă shell (shell command):**
O instrucțiune într-un limbaj de shell, adică un limbaj folosit ca să interacționezi cu un sistem de operare.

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

În acest capitol, doar am zgâriat suprafața a ceea ce pot face expresiile regulate.
Ca să-ți faci o idee despre ce se poate, întreabă un asistent virtual: „Care sunt cele mai folosite caractere speciale în expresiile regulate din Python?”

Poți cere și un tipar care se potrivește cu anumite tipuri de string-uri.
De exemplu, încearcă să întrebi:

* Scrie o expresie regulată în Python care se potrivește cu un număr de telefon de 10 cifre, cu cratime.

* Scrie o expresie regulată în Python care se potrivește cu o adresă formată dintr-un număr și un nume de stradă, urmate de `ST` sau `AVE`.

* Scrie o expresie regulată în Python care se potrivește cu un nume complet care începe cu un titlu obișnuit, precum `Mr` sau `Mrs`, urmat de oricâte nume care încep cu literă mare, eventual cu cratime între unele dintre ele.

Iar dacă vrei să vezi ceva mai complicat, încearcă să ceri o expresie regulată care se potrivește cu orice URL valid.

O expresie regulată are deseori litera `r` înaintea ghilimelelor, care arată că este un „raw string” (string brut).
Pentru mai multe informații, întreabă un asistent virtual: „Ce este un raw string în Python?”

### Exercițiu {#exercise}

Vezi dacă poți scrie o funcție care face același lucru ca și comanda shell `!head`.
Ar trebui să primească ca argumente numele fișierului de citit, numărul de linii de citit și numele fișierului în care să scrie liniile.
Dacă al treilea parametru este `None`, ar trebui să afișeze liniile în loc să le scrie într-un fișier.

Poți cere ajutorul unui asistent virtual, dar dacă o faci, spune-i să nu folosească o instrucțiune `with` sau o instrucțiune `try`.

### Exercițiu {#exercise-1}

„Wordle” este un joc de cuvinte online în care scopul este să ghicești un cuvânt de cinci litere din cel mult șase încercări.
Fiecare încercare trebuie să fie recunoscută ca un cuvânt, fără substantivele proprii.
După fiecare încercare, afli care dintre literele pe care le-ai ghicit apar în cuvântul căutat și care sunt pe poziția corectă.

De exemplu, să presupunem că cuvântul căutat este `MOWER` și tu încerci `TRIED`.
Ai afla că `E` este în cuvânt și pe poziția corectă, că `R` este în cuvânt, dar nu pe poziția corectă, și că `T`, `I` și `D` nu sunt în cuvânt.

Ca alt exemplu, să presupunem că ai încercat cuvintele `SPADE` și `CLERK` și ai aflat că `E` este în cuvânt, dar pe niciuna dintre acele poziții, și că niciuna dintre celelalte litere nu apare în cuvânt.
Dintre cuvintele din lista de cuvinte, câte ar putea fi cuvântul căutat?
Scrie o funcție numită `check_word` care primește un cuvânt de cinci litere și verifică dacă ar putea fi cuvântul căutat, ținând cont de aceste încercări.

Poți folosi oricare dintre funcțiile din capitolul anterior, de exemplu `uses_any`.

### Exercițiu {#exercise-2}

Continuând exercițiul anterior, să presupunem că încerci cuvântul `TOTEM` și afli că `E` *tot* nu este pe locul potrivit, dar `M` este. Câte cuvinte au mai rămas?

### Exercițiu {#exercise-3}

*The Count of Monte Cristo* (Contele de Monte Cristo) este un roman de Alexandre Dumas considerat un clasic.
Totuși, în introducerea unei traduceri în engleză a cărții, scriitorul Umberto Eco mărturisește că i s-a părut „unul dintre cele mai prost scrise romane din toate timpurile”.

Mai exact, spune că romanul este „nerușinat în repetarea aceluiași adjectiv” și pomenește în special de câte ori „personajele fie se cutremură, fie pălesc”.

Ca să vedem dacă obiecția lui e întemeiată, hai să numărăm liniile care conțin cuvântul `pale` (palid) sub orice formă, inclusiv `pale`, `pales`, `paled` și `paleness`, precum și cuvântul înrudit `pallor`.
Folosește o singură expresie regulată care se potrivește cu oricare dintre aceste cuvinte.
Ca provocare în plus, asigură-te că nu se potrivește cu niciun alt cuvânt, de exemplu `impale`. Poate vrei să ceri ajutorul unui asistent virtual.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
