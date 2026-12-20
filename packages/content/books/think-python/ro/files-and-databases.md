Poți comanda versiunile tipărite și ebook ale cărții *Think Python 3e* de pe
[Bookshop.org](https://bookshop.org/a/98697/9781098155438) și
[Amazon](https://www.amazon.com/_/dp/1098155432?smid=ATVPDKIKX0DER&_encoding=UTF8&tag=greenteapre01-20&linkCode=ur2&linkId=e2a529f94920295d27ec8a06e757dc7c&camp=1789&creative=9325) (linkuri de afiliere).

Dacă îți este de folos cartea, te rog să te gândești să
[susții materialele educaționale libere și gratuite](https://greenteapress.com/support/?book=tp3)
de la Green Tea Press.

Și s-ar putea să-ți placă și noua carte la care lucrează Allen Downey, [*You Would Choose Now: Measuring America's Progress Toward Fairness and Tolerance*](https://leanpub.com/ywcn).

# Fișiere și baze de date {#files-and-databases}

[Rulează acest notebook pe Colab](https://colab.research.google.com/github/AllenDowney/ThinkPython/blob/v3/chapters/chap13.ipynb)

Cele mai multe dintre programele pe care le-am văzut până acum sunt **efemere**, în sensul că rulează puțin timp și produc niște rezultate, dar când se termină, datele lor dispar.
De fiecare dată când rulezi un program efemer, el pornește de la zero.

Alte programe sunt **persistente**: rulează mult timp (sau tot timpul), își păstrează măcar o parte din date într-un loc de stocare pe termen lung și, dacă se opresc și pornesc din nou, continuă de unde au rămas.

Un mod simplu prin care programele își pot păstra datele este să citească și să scrie fișiere text.
O alternativă mai versatilă este să păstreze datele într-o bază de date.
Bazele de date sunt fișiere specializate care pot fi citite și scrise mai eficient decât fișierele text și care oferă posibilități în plus.

În acest capitol vom scrie programe care citesc și scriu fișiere text și baze de date, iar ca exercițiu vei scrie un program care caută duplicate într-o colecție de poze.
Dar înainte să poți lucra cu un fișier, trebuie să-l găsești, așa că vom începe cu numele de fișiere, căile și directoarele.

## Nume de fișiere și căi {#filenames-and-paths}

Fișierele sunt organizate în **directoare**, numite și „foldere”.
Fiecare program care rulează are un **director de lucru curent**, care este directorul implicit pentru cele mai multe operații.
De exemplu, când deschizi un fișier, Python îl caută în directorul de lucru curent.

Modulul `os` are funcții pentru lucrul cu fișiere și directoare („os” vine de la „operating system”, adică sistem de operare).
Are o funcție numită `getcwd`, care află numele directorului de lucru curent.

```python
import os

os.getcwd()
```

```text
'/home/dinsdale'
```

Rezultatul din acest exemplu este directorul personal (home) al unui utilizator numit `dinsdale`.
Un string ca `'/home/dinsdale'`, care identifică un fișier sau un director, se numește **cale**.

Un nume simplu de fișier, ca `'memo.txt'`, este și el considerat o cale, dar este o **cale relativă**, pentru că precizează un nume de fișier în raport cu directorul curent.
În acest exemplu, directorul curent este `/home/dinsdale`, așa că `'memo.txt'` este echivalent cu calea completă `'/home/dinsdale/memo.txt'`.

O cale care începe cu `/` nu depinde de directorul curent. Se numește **cale absolută**.
Ca să afli calea absolută a unui fișier, poți folosi `abspath`.

```python
os.path.abspath('memo.txt')
```

```text
'/home/dinsdale/memo.txt'
```

Modulul `os` are și alte funcții pentru lucrul cu nume de fișiere și căi.
`listdir` returnează o listă cu conținutul directorului dat, inclusiv fișiere și alte directoare.
Iată un exemplu care listează conținutul unui director numit `photos`.

```python
os.listdir('photos')
```

```text
['digests.dat',
 'digests.dir',
 'notes.txt',
 'new_notes.txt',
 'mar-2023',
 'digests.bak',
 'jan-2023',
 'feb-2023']
```

Acest director conține un fișier text numit `notes.txt` și trei directoare.
Directoarele conțin fișiere imagine în formatul JPEG.

```python
os.listdir('photos/jan-2023')
```

```text
['photo3.jpg', 'photo2.jpg', 'photo1.jpg']
```

Ca să verificăm dacă un fișier sau un director există, putem folosi `os.path.exists`.

```python
os.path.exists('photos')
```

```text
True
```

```python
os.path.exists('photos/apr-2023')
```

```text
False
```

Ca să verificăm dacă o cale se referă la un fișier sau la un director, putem folosi `isdir`, care returnează `True` dacă o cale se referă la un director.

```python
os.path.isdir('photos')
```

```text
True
```

Și `isfile`, care returnează `True` dacă o cale se referă la un fișier.

```python
os.path.isfile('photos/notes.txt')
```

```text
True
```

O dificultate când lucrezi cu căi este că arată diferit pe sisteme de operare diferite.
Pe macOS și pe sistemele UNIX, ca Linux, numele directoarelor și fișierelor dintr-o cale sunt despărțite de un slash, `/`.
Windows folosește un backslash, `\`.
Așa că, dacă rulezi aceste exemple pe Windows, vei vedea backslash-uri în căi și va trebui să înlocuiești slash-urile din exemple.

Sau, ca să scrii cod care merge pe ambele sisteme, poți folosi `os.path.join`, care unește numele de directoare și de fișiere într-o cale, folosind slash sau backslash, în funcție de sistemul de operare pe care îl folosești.

```python
os.path.join('photos', 'jan-2023', 'photo1.jpg')
```

```text
'photos/jan-2023/photo1.jpg'
```

Mai târziu în acest capitol vom folosi aceste funcții ca să căutăm într-un set de directoare și să găsim toate fișierele imagine.

## f-string-uri {#f-strings}

Un mod prin care programele pot păstra date este să le scrie într-un fișier text.
De exemplu, să presupunem că ești observator de cămile și vrei să notezi câte cămile ai văzut într-o perioadă de observație.
Și să presupunem că într-un an și jumătate ai văzut `23` de cămile.
Datele din carnetul tău de observare a cămilelor ar putea arăta așa.

```python
num_years = 1.5
num_camels = 23
```

Ca să scrii aceste date într-un fișier, poți folosi metoda `write`, pe care am văzut-o în Capitolul 8.
Argumentul lui `write` trebuie să fie un string, așa că, dacă vrem să punem alte valori într-un fișier, trebuie să le transformăm în string-uri.
Cel mai ușor mod de a face asta este cu funcția predefinită `str`.

Iată cum arată asta:

```python
writer = open('camel-spotting-book.txt', 'w')
writer.write(str(num_years))
writer.write(str(num_camels))
writer.close()
```

Merge, dar `write` nu adaugă un spațiu sau o linie nouă decât dacă le pui tu explicit.
Dacă citim înapoi fișierul, vedem că cele două numere sunt lipite.

```python
open('camel-spotting-book.txt').read()
```

```text
'1.523'
```

Măcar ar trebui să adăugăm caractere de spațiere între numere.
Și, dacă tot suntem aici, hai să adăugăm și un text explicativ.

Ca să scriem o combinație de string-uri și alte valori, putem folosi un **f-string**, adică un string care are litera `f` înainte de ghilimeaua de deschidere și conține una sau mai multe expresii Python între acolade.
F-string-ul următor conține o expresie, care este un nume de variabilă.

```python
f'I have spotted {num_camels} camels'
```

```text
'I have spotted 23 camels'
```

Rezultatul este un string în care expresia a fost evaluată și înlocuită cu rezultatul ei.
Pot fi mai multe expresii.

```python
f'In {num_years} years I have spotted {num_camels} camels'
```

```text
'In 1.5 years I have spotted 23 camels'
```

Iar expresiile pot conține operatori și apeluri de funcții.

```python
line = f'In {round(num_years * 12)} months I have spotted {num_camels} camels'
line
```

```text
'In 18 months I have spotted 23 camels'
```

Așa că am putea scrie datele într-un fișier text așa.

```python
writer = open('camel-spotting-book.txt', 'w')
writer.write(f'Years of observation: {num_years}\n')
writer.write(f'Camels spotted: {num_camels}\n')
writer.close()
```

Ambele f-string-uri se termină cu secvența `\n`, care adaugă un caracter de linie nouă.

Putem citi înapoi fișierul așa:

```python
data = open('camel-spotting-book.txt').read()
print(data)
```

```text
Years of observation: 1.5
Camels spotted: 23
```

Într-un f-string, o expresie dintre acolade este transformată în string, așa că poți include liste, dicționare și alte tipuri.

```python
t = [1, 2, 3]
d = {'one': 1}
f'Here is a list {t} and a dictionary {d}'
```

```text
"Here is a list [1, 2, 3] and a dictionary {'one': 1}"
```

## YAML {#yaml}

Unul dintre motivele pentru care programele citesc și scriu fișiere este ca să păstreze **date de configurare**, adică informații care precizează ce ar trebui să facă programul și cum.

De exemplu, într-un program care caută poze duplicate, am putea avea un dicționar numit `config`, care conține numele directorului în care căutăm, numele unui alt director în care ar trebui să păstreze rezultatele și o listă de extensii de fișiere pe care ar trebui s-o folosească ca să recunoască fișierele imagine.

Iată cum ar putea arăta:

```python
config = {
    'photo_dir': 'photos',
    'data_dir': 'photo_info',
    'extensions': ['jpg', 'jpeg'],
}
```

Ca să scriem aceste date într-un fișier text, am putea folosi f-string-uri, ca în secțiunea anterioară. Dar e mai ușor să folosim un modul numit `yaml`, care e făcut exact pentru așa ceva.

Modulul `yaml` are funcții pentru lucrul cu fișiere YAML, care sunt fișiere text formatate astfel încât să fie ușor de citit și de scris de oameni *și* de programe.

Iată un exemplu care folosește funcția `dump` ca să scrie dicționarul `config` într-un fișier YAML.

```python
import yaml

config_filename = 'config.yaml'
writer = open(config_filename, 'w')
yaml.dump(config, writer)
writer.close()
```

Dacă citim înapoi conținutul fișierului, putem vedea cum arată formatul YAML.

```python
readback = open(config_filename).read()
print(readback)
```

```text
data_dir: photo_info
extensions:
- jpg
- jpeg
photo_dir: photos
```

Acum putem folosi `safe_load` ca să citim înapoi fișierul YAML.

```python
reader = open(config_filename)
config_readback = yaml.safe_load(reader)
config_readback
```

```text
{'data_dir': 'photo_info',
 'extensions': ['jpg', 'jpeg'],
 'photo_dir': 'photos'}
```

Rezultatul este un dicționar nou, care conține aceleași informații ca originalul, dar nu este același dicționar.

```python
config is config_readback
```

```text
False
```

Transformarea unui obiect, de exemplu un dicționar, într-un string se numește **serializare**.
Transformarea string-ului înapoi într-un obiect se numește **deserializare**.
Dacă serializezi și apoi deserializezi un obiect, rezultatul ar trebui să fie echivalent cu originalul.

## Shelve {#shelve}

Până acum am citit și am scris fișiere text. Acum hai să ne uităm la bazele de date.
O **bază de date** este un fișier organizat pentru stocarea datelor.
Unele baze de date sunt organizate ca un tabel cu rânduri și coloane de informații.
Altele sunt organizate ca un dicționar care asociază chei cu valori; acestea se numesc uneori **depozite cheie-valoare** (key-value stores).

Modulul `shelve` are funcții pentru crearea și actualizarea unui depozit cheie-valoare numit „shelf” (raft).
Ca exemplu, vom crea un shelf care să conțină descrieri pentru imaginile din directorul `photos`.
Vom folosi dicționarul `config` ca să aflăm numele directorului în care ar trebui să punem shelf-ul.

```python
config['data_dir']
```

```text
'photo_info'
```

Putem folosi `os.makedirs` ca să creăm acest director, dacă nu există deja.

```python
os.makedirs(config['data_dir'], exist_ok=True)
```

Și `os.path.join` ca să facem o cale care include numele directorului și numele fișierului shelf, `captions`.

```python
db_file = os.path.join(config['data_dir'], 'captions')
db_file
```

```text
'photo_info/captions'
```

Acum putem folosi `shelve.open` ca să deschidem fișierul shelf.
Argumentul `c` arată că fișierul trebuie creat, dacă e nevoie.

```python
import shelve

db = shelve.open(db_file, 'c')
db
```

```text
<shelve.DbfilenameShelf at 0x7fcc902cc430>
```

Valoarea returnată este oficial un obiect `DbfilenameShelf`, numit mai pe scurt obiect shelf.

Obiectul shelf se comportă în multe privințe ca un dicționar.
De exemplu, putem folosi operatorul paranteze drepte ca să adăugăm un element, adică o asociere dintre o cheie și o valoare.

```python
key = 'jan-2023/photo1.jpg' 
db[key] = 'Cat nose'
```

În acest exemplu, cheia este calea către un fișier imagine, iar valoarea este un string care descrie imaginea.

Folosim tot operatorul paranteze drepte ca să căutăm o cheie și să luăm valoarea corespunzătoare.

```python
value = db[key]
value
```

```text
'Cat nose'
```

Dacă faci o altă atribuire pentru o cheie care există deja, `shelve` înlocuiește valoarea veche.

```python
db[key] = 'Close up view of a cat nose'
db[key]
```

```text
'Close up view of a cat nose'
```

Unele metode ale dicționarelor, ca `keys`, `values` și `items`, merg și cu obiectele shelf.

```python
list(db.keys())
```

```text
['jan-2023/photo1.jpg']
```

```python
list(db.values())
```

```text
['Close up view of a cat nose']
```

Putem folosi operatorul `in` ca să verificăm dacă o cheie apare în shelf.

```python
key in db
```

```text
True
```

Și putem folosi o instrucțiune `for` ca să parcurgem cheile.

```python
for key in db:
    print(key, ':', db[key])
```

```text
jan-2023/photo1.jpg : Close up view of a cat nose
```

Ca la celelalte fișiere, ar trebui să închizi baza de date când ai terminat.

```python
db.close()
```

Acum, dacă listăm conținutul directorului de date, vedem două fișiere.

```python
os.listdir(config['data_dir'])
```

```text
['captions.dir', 'captions.dat']
```

`captions.dat` conține datele pe care tocmai le-am păstrat.
`captions.dir` conține informații despre organizarea bazei de date, care fac accesul la ea mai eficient.
Sufixul `dir` vine de la „directory”, dar nu are nicio legătură cu directoarele cu fișiere cu care am lucrat până acum.

## Păstrarea structurilor de date {#storing-data-structures}

În exemplul anterior, cheile și valorile din shelf sunt string-uri.
Dar putem folosi un shelf și ca să conțină structuri de date precum listele și dicționarele.

Ca exemplu, hai să ne întoarcem la exemplul cu anagrame dintr-un exercițiu din [Capitolul 11](tuples.md#exercise-1).
Amintește-ți că am făcut un dicționar care asociază unui string sortat de litere
lista cuvintelor care pot fi scrise cu acele litere.
De exemplu, cheii `'opst'` îi corespunde lista `['opts', 'post', 'pots', 'spot', 'stop', 'tops']`.

Vom folosi funcția următoare ca să sortăm literele dintr-un cuvânt.

```python
def sort_word(word):
    return ''.join(sorted(word))
```

Și iată un exemplu.

```python
word = 'pots'
key = sort_word(word)
key
```

```text
'opst'
```

Acum hai să deschidem un shelf numit `anagram_map`.
Argumentul `'n'` înseamnă că trebuie să creăm întotdeauna un shelf nou, gol, chiar dacă există deja unul.

```python
db = shelve.open('anagram_map', 'n')
```

Acum putem adăuga un element în shelf așa.

```python
db[key] = [word]
db[key]
```

```text
['pots']
```

În acest element, cheia este un string, iar valoarea este o listă de string-uri.

Acum să presupunem că găsim un alt cuvânt care conține aceleași litere, ca `tops`

```python
word = 'tops'
key = sort_word(word)
key
```

```text
'opst'
```

Cheia este aceeași ca în exemplul anterior, așa că vrem să adăugăm un al doilea cuvânt în aceeași listă de string-uri.
Iată cum am face-o dacă `db` ar fi un dicționar.

```python
db[key].append(word)          # INCORRECT
```

Dar dacă rulăm asta și apoi căutăm cheia în shelf, pare că nu a fost actualizată.

```python
db[key]
```

```text
['pots']
```

Iată problema: când căutăm cheia, primim o listă de string-uri, dar dacă modificăm lista de string-uri, asta nu schimbă shelf-ul.
Dacă vrem să actualizăm shelf-ul, trebuie să citim valoarea veche, s-o actualizăm și apoi să scriem valoarea nouă înapoi în shelf.

```python
anagram_list = db[key]
anagram_list.append(word)
db[key] = anagram_list
```

Acum valoarea din shelf este actualizată.

```python
db[key]
```

```text
['pots', 'tops']
```

Ca exercițiu, poți termina acest exemplu citind lista de cuvinte și păstrând toate anagramele într-un shelf.

## Verificarea fișierelor echivalente {#checking-for-equivalent-files}

Acum hai să ne întoarcem la scopul acestui capitol: căutarea unor fișiere diferite care conțin aceleași date.
Un mod de a verifica este să citim conținutul ambelor fișiere și să-l comparăm.

Dacă fișierele conțin imagini, trebuie să le deschidem în modul `'rb'`, unde `'r'` înseamnă că vrem să citim conținutul, iar `'b'` arată **modul binar**.
În modul binar, conținutul nu este interpretat ca text. Este tratat ca o secvență de octeți.

Iată un exemplu care deschide și citește un fișier imagine.

```python
path1 = 'photos/jan-2023/photo1.jpg'
data1 = open(path1, 'rb').read()
type(data1)
```

```text
bytes
```

Rezultatul lui `read` este un obiect `bytes`. Cum sugerează și numele, conține o secvență de octeți (bytes).

În general, conținutul unui fișier imagine nu poate fi citit de oameni.
Dar dacă citim conținutul unui al doilea fișier, putem folosi operatorul `==` ca să le comparăm.

```python
path2 = 'photos/jan-2023/photo2.jpg'
data2 = open(path2, 'rb').read()
data1 == data2
```

```text
False
```

Aceste două fișiere nu sunt echivalente.

Hai să încapsulăm într-o funcție ce avem până acum.

```python
def same_contents(path1, path2):
    data1 = open(path1, 'rb').read()
    data2 = open(path2, 'rb').read()
    return data1 == data2
```

Dacă avem doar două fișiere, această funcție este o variantă bună.
Dar să presupunem că avem un număr mare de fișiere și vrem să știm dacă oricare două dintre ele conțin aceleași date.
Ar fi ineficient să comparăm fiecare pereche de fișiere.

O alternativă este să folosim o **funcție hash**, care primește conținutul unui fișier și calculează un **digest**, care de obicei este un număr întreg mare.
Dacă două fișiere conțin aceleași date, vor avea același digest.
Dacă două fișiere diferă, vor avea *aproape întotdeauna* digest-uri diferite.

Modulul `hashlib` are mai multe funcții hash. Cea pe care o vom folosi se numește `md5`.
Vom începe prin a folosi `hashlib.md5` ca să creăm un obiect `HASH`.

```python
import hashlib

md5_hash = hashlib.md5()
type(md5_hash)
```

```text
_hashlib.HASH
```

Obiectul `HASH` are o metodă `update`, care primește ca argument conținutul fișierului.

```python
md5_hash.update(data1)
```

Acum putem folosi `hexdigest` ca să luăm digest-ul ca pe un string de cifre hexazecimale, care reprezintă un număr întreg în baza 16.

```python
digest = md5_hash.hexdigest()
digest
```

```text
'aa1d2fc25b7ae247b2931f5a0882fa37'
```

Funcția următoare încapsulează acești pași.

```python
def md5_digest(filename):
    data = open(filename, 'rb').read()
    md5_hash = hashlib.md5()
    md5_hash.update(data)
    digest = md5_hash.hexdigest()
    return digest
```

Dacă aplicăm funcția hash pe conținutul unui alt fișier, putem confirma că obținem un digest diferit.

```python
filename2 = 'photos/feb-2023/photo2.jpg'
md5_digest(filename2)
```

```text
'6a501b11b01f89af9c3f6591d7f02c49'
```

Acum avem aproape tot ce ne trebuie ca să găsim fișiere echivalente.
Ultimul pas este să căutăm într-un director și să găsim toate fișierele imagine.

## Parcurgerea directoarelor {#walking-directories}

Funcția următoare primește ca argument directorul în care vrem să căutăm.
Folosește `listdir` ca să parcurgă conținutul directorului.
Când găsește un fișier, îi afișează calea completă.
Când găsește un director, se apelează pe sine recursiv ca să caute în subdirector.

```python
def walk(dirname):
    for name in os.listdir(dirname):
        path = os.path.join(dirname, name)

        if os.path.isfile(path):
            print(path)
        elif os.path.isdir(path):
            walk(path)
```

O putem folosi așa:

```python
walk('photos')
```

```text
photos/digests.dat
photos/digests.dir
photos/notes.txt
photos/new_notes.txt
photos/mar-2023/photo2.jpg
photos/mar-2023/photo1.jpg
photos/digests.bak
photos/jan-2023/photo3.jpg
photos/jan-2023/photo2.jpg
photos/jan-2023/photo1.jpg
photos/feb-2023/photo2.jpg
photos/feb-2023/photo1.jpg
```

Ordinea rezultatelor depinde de detalii ale sistemului de operare.

## Debugging {#debugging}

Când citești și scrii fișiere, s-ar putea să ai probleme cu caracterele de spațiere.
Aceste erori pot fi greu de depanat, pentru că, de obicei, caracterele de spațiere sunt invizibile.
De exemplu, iată un string care conține spații, un tab reprezentat de secvența `\t` și o linie nouă reprezentată de secvența `\n`.
Când îl afișăm, nu vedem caracterele de spațiere.

```python
s = '1 2\t 3\n 4'
print(s)
```

```text
1 2	 3
 4
```

Funcția predefinită `repr` ne poate ajuta. Primește orice obiect ca argument și returnează o reprezentare a obiectului sub formă de string.
Pentru string-uri, reprezintă caracterele de spațiere cu secvențe care încep cu backslash.

```python
print(repr(s))
```

```text
'1 2\t 3\n 4'
```

Asta poate fi de folos la debugging.

O altă problemă pe care s-ar putea s-o întâlnești este că sisteme diferite folosesc caractere diferite ca să marcheze sfârșitul unei linii. Unele sisteme folosesc o linie nouă, reprezentată `\n`. Altele folosesc un caracter de întoarcere (return), reprezentat `\r`.
Unele le folosesc pe amândouă. Dacă muți fișiere între sisteme diferite, aceste
nepotriviri pot cauza probleme.

Literele mari și mici din numele fișierelor sunt o altă problemă pe care s-ar putea s-o întâlnești dacă lucrezi cu sisteme de operare diferite.
Pe macOS și UNIX, numele fișierelor pot conține litere mici și mari, cifre și cele mai multe simboluri.
Dar multe aplicații de pe Windows nu țin cont de diferența dintre literele mici și cele mari, iar câteva simboluri permise pe macOS și UNIX nu sunt permise pe Windows.

## Glosar {#glossary}

**efemer (ephemeral):**
Un program efemer rulează de obicei puțin timp și, când se termină, datele lui se pierd.

**persistent:**
 Un program persistent rulează la nesfârșit și își păstrează măcar o parte din date într-un loc de stocare permanent.

**director (directory):**
O colecție de fișiere și alte directoare.

**director de lucru curent (current working directory):**
Directorul implicit folosit de un program, dacă nu se precizează alt director.

**cale (path):**
 Un string care precizează o secvență de directoare și care duce adesea la un fișier.

**cale relativă (relative path):**
O cale care pornește din directorul de lucru curent sau din alt director precizat.

**cale absolută (absolute path):**
O cale care nu depinde de directorul curent.

**f-string:**
Un string care are litera `f` înainte de ghilimeaua de deschidere și conține una sau mai multe expresii între acolade.

**date de configurare (configuration data):**
Date, păstrate adesea într-un fișier, care precizează ce ar trebui să facă un program și cum.

**serializare (serialization):**
Transformarea unui obiect într-un string.

**deserializare (deserialization):**
Transformarea unui string într-un obiect.

**bază de date (database):**
 Un fișier al cărui conținut este organizat astfel încât anumite operații să se facă eficient.

**depozite cheie-valoare (key-value stores):**
O bază de date al cărei conținut este organizat ca un dicționar, cu chei care corespund unor valori.

**mod binar (binary mode):**
Un mod de a deschide un fișier astfel încât conținutul să fie interpretat ca o secvență de octeți, nu ca o secvență de caractere.

**funcție hash (hash function):**
O funcție care primește un obiect și calculează un număr întreg, numit uneori digest.

**digest:**
Rezultatul unei funcții hash, mai ales când este folosit ca să verificăm dacă două obiecte sunt la fel.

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

În acest capitol au apărut mai multe subiecte pe care nu le-am explicat în detaliu.
Iată câteva întrebări pe care le poți pune unui asistent virtual ca să afli mai multe.

* „Care sunt diferențele dintre programele efemere și cele persistente?”

* „Care sunt câteva exemple de programe persistente?”

* „Care e diferența dintre o cale relativă și o cale absolută?”

* „De ce modulul `yaml` are funcții numite `load` și `safe_load`?”

* „Când scriu un shelf în Python, ce sunt fișierele cu sufixele `dat` și `dir`?”

* „În afară de depozitele cheie-valoare, ce alte feluri de baze de date mai există?”

* „Când citesc un fișier, care e diferența dintre modul binar și modul text?”

* „Care sunt diferențele dintre un obiect bytes și un string?”

* „Ce este o funcție hash?”

* „Ce este un digest MD5?”

Ca întotdeauna, dacă te blochezi la vreunul dintre exercițiile de mai jos, gândește-te să ceri ajutorul unui asistent virtual. Împreună cu întrebarea, s-ar putea să vrei să lipești și funcțiile relevante din acest capitol.

### Exercițiu {#exercise}

Scrie o funcție numită `replace_all` care primește ca argumente un string tipar, un string de înlocuire și două nume de fișiere.
Ar trebui să citească primul fișier și să scrie conținutul în al doilea fișier (creându-l dacă e nevoie).
Dacă string-ul tipar apare oriunde în conținut, ar trebui înlocuit cu string-ul de înlocuire.

Iată o schiță a funcției de la care poți porni.

```python
def replace_all(old, new, source_path, dest_path):
    # read the contents of the source file
    reader = open(source_path)

    # replace the old string with the new
    
    # write the result into the destination file
    
```

Ca să-ți testezi funcția, citește fișierul `photos/notes.txt`, înlocuiește `'photos'` cu `'images'` și scrie rezultatul în fișierul `photos/new_notes.txt`.

### Exercițiu {#exercise-1}

Într-o [secțiune anterioară](#storing-data-structures), am folosit modulul `shelve` ca să facem un depozit cheie-valoare care asociază unui string sortat de litere o listă de anagrame.
Ca să termini exemplul, scrie o funcție numită `add_word` care primește ca argumente un string și un obiect shelf.

Ar trebui să sorteze literele cuvântului ca să facă o cheie, apoi să verifice dacă cheia este deja în shelf. Dacă nu este, ar trebui să facă o listă care conține cuvântul nou și s-o adauge în shelf. Dacă este, ar trebui să adauge cuvântul nou la valoarea existentă.

### Exercițiu {#exercise-2}

Într-o colecție mare de fișiere, s-ar putea să existe mai multe copii ale aceluiași fișier, păstrate în directoare diferite sau cu nume de fișiere diferite.
Scopul acestui exercițiu este să căutăm duplicate.
Ca exemplu, vom lucra cu fișierele imagine din directorul `photos`.

Iată cum va funcționa:

* Vom folosi funcția `walk` din [Parcurgerea directoarelor](#walking-directories) ca să căutăm în acest director fișierele care se termină cu una dintre extensiile din `config['extensions']`.

* Pentru fiecare fișier, vom folosi `md5_digest` din [Verificarea fișierelor echivalente](#checking-for-equivalent-files) ca să calculăm un digest al conținutului.

* Folosind un shelf, vom face o asociere de la fiecare digest la o listă a căilor care au acel digest.

* În final, vom căuta în shelf digest-urile care corespund mai multor fișiere.

* Dacă găsim vreunul, vom folosi `same_contents` ca să confirmăm că fișierele conțin aceleași date.

Îți voi sugera câteva funcții pe care să le scrii mai întâi, apoi le vom pune pe toate laolaltă.

1. Ca să recunoști fișierele imagine, scrie o funcție numită `is_image` care primește o cale și o listă de extensii de fișiere și returnează `True` dacă acea cale se termină cu una dintre extensiile din listă. Indiciu: Folosește `os.path.splitext` sau roagă un asistent virtual să scrie această funcție pentru tine.

2. Scrie o funcție numită `add_path` care primește ca argumente o cale și un shelf. Ar trebui să folosească `md5_digest` ca să calculeze un digest al conținutului fișierului. Apoi ar trebui să actualizeze shelf-ul, fie creând un element nou care asociază digest-ului o listă ce conține calea, fie adăugând calea în listă, dacă aceasta există.

3. Scrie o versiune a lui `walk` numită `walk_images` care primește un director și parcurge fișierele din director și din subdirectoarele lui. Pentru fiecare fișier, ar trebui să folosească `is_image` ca să verifice dacă este un fișier imagine și `add_path` ca să-l adauge în shelf.

Când totul funcționează, poți folosi programul următor ca să creezi shelf-ul, să cauți în directorul `photos` și să adaugi căile în shelf, apoi să verifici dacă există mai multe fișiere cu același digest.

```python
db = shelve.open('photos/digests', 'n')
walk_images('photos')

for digest, paths in db.items():
    if len(paths) > 1:
        print(paths)
```

Ar trebui să găsești o pereche de fișiere care au același digest.
Folosește `same_contents` ca să verifici dacă conțin aceleași date.

[Think Python: ediția a 3-a](https://allendowney.github.io/ThinkPython/index.html)

Copyright 2024 [Allen B. Downey](https://allendowney.com)

Licența codului: [MIT License](https://mit-license.org/)

Licența textului: [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/)
