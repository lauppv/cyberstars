# Expresii regulate {#regular-expressions}

> Unii oameni, când dau de o problemă, se gândesc: „Știu, o să folosesc expresii regulate.” Acum au două probleme.
>
> Jamie Zawinski

![Ilustrație cu o rețea de cale ferată care reprezintă structura sintactică a expresiilor regulate](pictures/chapter_picture_9.jpg)

Uneltele și tehnicile de programare supraviețuiesc și se răspândesc într-un mod haotic, evolutiv. Nu câștigă mereu cele mai bune sau cele mai strălucite, ci mai degrabă cele care funcționează destul de bine în nișa potrivită sau care se întâmplă să fie integrate cu o altă tehnologie de succes.

În acest capitol voi vorbi despre o astfel de unealtă, *expresiile regulate*. Expresiile regulate sunt un mod de a descrie tipare în datele de tip string. Ele formează un limbaj mic, separat, care face parte din JavaScript și din multe alte limbaje și sisteme.

Expresiile regulate sunt în același timp teribil de incomode și extrem de utile. Sintaxa lor e criptică, iar interfața de programare pe care JavaScript o oferă pentru ele e stângace. Dar sunt o unealtă puternică pentru a inspecta și a prelucra stringuri. Dacă înțelegi cum trebuie expresiile regulate, vei fi un programator mai eficient.

## Crearea unei expresii regulate {#creating-a-regular-expression}

O expresie regulată e un tip de obiect. Poate fi construită cu constructorul `RegExp` sau scrisă ca valoare literală, punând un tipar între caractere bară oblică (`/`).

```javascript
let re1 = new RegExp("abc");
let re2 = /abc/;
```

Ambele obiecte expresie regulată reprezintă același tipar: un caracter *a* urmat de un *b* urmat de un *c*.

Când folosești constructorul `RegExp`, tiparul e scris ca un string normal, așa că se aplică regulile obișnuite pentru backslash-uri.

A doua notație, în care tiparul apare între bare oblice, tratează backslash-urile puțin diferit. În primul rând, pentru că o bară oblică încheie tiparul, trebuie să punem un backslash înaintea oricărei bare oblice pe care vrem să o facem *parte* din tipar. Pe lângă asta, backslash-urile care nu fac parte din coduri de caractere speciale (cum e `\n`) vor fi *păstrate*, în loc să fie ignorate cum sunt în stringuri, și schimbă sensul tiparului. Unele caractere, cum ar fi semnele de întrebare și semnele plus, au sensuri speciale în expresiile regulate și trebuie să fie precedate de un backslash dacă vrei să reprezinte chiar caracterul respectiv.

```javascript
let aPlus = /A\+/;
```

## Testarea potrivirilor {#testing-for-matches}

Obiectele expresie regulată au mai multe metode. Cea mai simplă e `test`. Dacă îi dai un string, va returna un boolean care îți spune dacă stringul conține o potrivire a tiparului din expresie.

```javascript
console.log(/abc/.test("abcde"));
// → true
console.log(/abc/.test("abxde"));
// → false
```

O expresie regulată formată doar din caractere care nu sunt speciale reprezintă pur și simplu acel șir de caractere. Dacă *abc* apare oriunde în stringul pe care îl testăm (nu doar la început), `test` va returna `true`.

## Seturi de caractere {#sets-of-characters}

Ca să afli dacă un string conține *abc*, ai putea la fel de bine să apelezi `indexOf`. Expresiile regulate sunt utile pentru că ne lasă să descriem tipare mai complicate.

Să zicem că vrem să potrivim orice număr. Într-o expresie regulată, dacă pui un set de caractere între paranteze pătrate, partea aceea a expresiei se va potrivi cu oricare dintre caracterele dintre paranteze.

Ambele expresii de mai jos se potrivesc cu toate stringurile care conțin o cifră:

```javascript
console.log(/[0123456789]/.test("in 1992"));
// → true
console.log(/[0-9]/.test("in 1992"));
// → true
```

Între parantezele pătrate, o cratimă (`-`) între două caractere poate fi folosită ca să indice un interval de caractere, unde ordinea e dată de numărul Unicode al caracterului. Caracterele de la 0 la 9 stau unul lângă altul în această ordine (codurile de la 48 la 57), așa că `[0-9]` le cuprinde pe toate și se potrivește cu orice cifră.

Mai multe grupuri obișnuite de caractere au propriile scurtături predefinite. Cifrele sunt unul dintre ele: `\d` înseamnă același lucru ca `[0-9]`.

|  |  |
| --- | --- |
| `\d` | Orice caracter cifră |
| `\w` | Un caracter alfanumeric („caracter de cuvânt”) |
| `\s` | Orice caracter spațiu alb (spațiu, tab, linie nouă și altele asemănătoare) |
| `\D` | Un caracter care *nu* e cifră |
| `\W` | Un caracter care nu e alfanumeric |
| `\S` | Un caracter care nu e spațiu alb |
| `.` | Orice caracter, cu excepția liniei noi |

Ai putea potrivi un format de dată și oră ca 01-30-2003 15:20 cu expresia următoare:

```javascript
let dateTime = /\d\d-\d\d-\d\d\d\d \d\d:\d\d/;
console.log(dateTime.test("01-30-2003 15:20"));
// → true
console.log(dateTime.test("30-jan-2003 15:20"));
// → false
```

Expresia regulată aceea arată absolut groaznic, nu? Jumătate din ea sunt backslash-uri, care fac un zgomot de fond din cauza căruia e greu să vezi tiparul exprimat de fapt. Vom vedea [mai târziu](#repeating-parts-of-a-pattern) o versiune puțin îmbunătățită a acestei expresii.

Codurile acestea cu backslash pot fi folosite și între paranteze pătrate. De exemplu, `[\d.]` înseamnă orice cifră sau un caracter punct. Punctul însuși, între paranteze pătrate, își pierde sensul special. La fel se întâmplă și cu alte caractere speciale, cum ar fi semnul plus (`+`).

Ca să *inversezi* un set de caractere, adică să spui că vrei să potrivești orice caracter *în afară de* cele din set, poți scrie un caracter accent circumflex (`^`) după paranteza pătrată de deschidere.

```javascript
let nonBinary = /[^01]/;
console.log(nonBinary.test("1100100010100110"));
// → false
console.log(nonBinary.test("0111010112101001"));
// → true
```

## Caractere internaționale {#international-characters}

Din cauza implementării inițiale simpliste a lui JavaScript și a faptului că abordarea aceasta simplistă a fost mai târziu bătută în cuie ca comportament standard, expresiile regulate din JavaScript sunt destul de proaste cu caracterele care nu apar în limba engleză. De exemplu, pentru expresiile regulate din JavaScript, un „caracter de cuvânt” e doar unul dintre cele 26 de caractere ale alfabetului latin (mari sau mici), cifrele zecimale și, dintr-un motiv oarecare, caracterul underscore (linia de jos). Lucruri ca *é* sau *β*, care sunt cu siguranță caractere de cuvânt, nu se vor potrivi cu `\w` (și *se vor* potrivi cu `\W` mare, categoria de caractere care nu sunt de cuvânt).

Printr-un accident istoric ciudat, `\s` (spațiu alb) nu are problema asta și se potrivește cu toate caracterele pe care standardul Unicode le consideră spații albe, inclusiv lucruri ca spațiul neseparabil și separatorul de vocale mongol.

Poți folosi `\p` într-o expresie regulată ca să potrivești toate caracterele cărora standardul Unicode le dă o anumită proprietate. Asta ne lasă să potrivim lucruri ca literele într-un mod mai cosmopolit. Totuși, tot din cauza compatibilității cu standardele originale ale limbajului, acestea sunt recunoscute doar când pui un caracter `u` (de la Unicode) după expresia regulată.

|  |  |
| --- | --- |
| `\p{L}` | Orice literă |
| `\p{N}` | Orice caracter numeric |
| `\p{P}` | Orice caracter de punctuație |
| `\P{L}` | Orice caracter care nu e literă (P mare inversează) |
| `\p{Script=Hangul}` | Orice caracter din sistemul de scriere dat (vezi [Capitolul 5](higher-order-functions.md#script-dataset)) |

Să folosești `\w` pentru prelucrarea unui text care s-ar putea să nu fie în engleză (sau chiar pentru un text în engleză cu cuvinte împrumutate, ca „cliché”) e un risc, pentru că nu va trata caractere ca „é” drept litere. Deși tind să fie puțin mai lungi, grupurile de proprietăți `\p` sunt mai robuste.

```javascript
console.log(/\p{L}/u.test("α"));
// → true
console.log(/\p{L}/u.test("!"));
// → false
console.log(/\p{Script=Greek}/u.test("α"));
// → true
console.log(/\p{Script=Arabic}/u.test("α"));
// → false
```

Pe de altă parte, dacă potrivești numere ca să faci ceva cu ele, de multe ori chiar vrei `\d` pentru cifre, pentru că o funcție ca `Number` nu poate converti pentru tine orice caracter numeric într-un număr JavaScript.

## Repetarea unor părți ale tiparului {#repeating-parts-of-a-pattern}

Acum știm cum să potrivim o singură cifră. Dar dacă vrem să potrivim un număr întreg, un șir de una sau mai multe cifre?

Când pui un semn plus (`+`) după ceva într-o expresie regulată, asta arată că elementul poate fi repetat de mai multe ori. Astfel, `/\d+/` se potrivește cu unul sau mai multe caractere cifră.

```javascript
console.log(/'\d+'/.test("'123'"));
// → true
console.log(/'\d+'/.test("''"));
// → false
console.log(/'\d*'/.test("'123'"));
// → true
console.log(/'\d*'/.test("''"));
// → true
```

Steluța (`*`) are un sens asemănător, dar lasă tiparul să se potrivească și de zero ori. Ceva urmat de o steluță nu împiedică niciodată un tipar să se potrivească. Pur și simplu se va potrivi de zero ori dacă nu găsește niciun text potrivit.

Un semn de întrebare (`?`) face ca o parte a tiparului să fie *opțională*, adică poate apărea de zero ori sau o dată. În exemplul următor, caracterul *u* are voie să apară, dar tiparul se potrivește și când lipsește:

```javascript
let neighbor = /neighbou?r/;
console.log(neighbor.test("neighbour"));
// → true
console.log(neighbor.test("neighbor"));
// → true
```

Ca să arăți că un tipar trebuie să apară de un număr exact de ori, folosește acolade. Dacă pui `{4}` după un element, de exemplu, ceri ca el să apară exact de patru ori. Tot așa poți specifica și un interval: `{2,4}` înseamnă că elementul trebuie să apară de cel puțin două ori și de cel mult patru ori.

Iată o altă versiune a tiparului pentru dată și oră, care acceptă zile, luni și ore atât cu o cifră, cât și cu două. E și puțin mai ușor de descifrat.

```javascript
let dateTime = /\d{1,2}-\d{1,2}-\d{4} \d{1,2}:\d{2}/;
console.log(dateTime.test("1-30-2003 8:45"));
// → true
```

Poți specifica și intervale deschise când folosești acolade, lăsând deoparte numărul de după virgulă. De exemplu, `{5,}` înseamnă de cinci sau mai multe ori.

## Gruparea subexpresiilor {#grouping-subexpressions}

Ca să folosești un operator ca `*` sau `+` pe mai mult de un element deodată, trebuie să folosești paranteze rotunde. O parte a unei expresii regulate pusă între paranteze contează ca un singur element pentru operatorii care o urmează.

```javascript
let cartoonCrying = /boo+(hoo+)+/i;
console.log(cartoonCrying.test("Boohoooohoohooo"));
// → true
```

Primul și al doilea caracter `+` se aplică doar celui de-al doilea `o` din `boo` și, respectiv, din `hoo`. Al treilea `+` se aplică întregului grup `(hoo+)`, potrivind una sau mai multe secvențe de felul acesta.

Litera `i` de la sfârșitul expresiei din exemplu face ca această expresie regulată să nu țină cont de litere mari și mici, așa că se poate potrivi cu *B* mare din stringul de intrare, chiar dacă tiparul în sine e scris numai cu litere mici.

## Potriviri și grupuri {#matches-and-groups}

Metoda `test` e cel mai simplu mod cu putință de a potrivi o expresie regulată. Îți spune doar dacă s-a potrivit și nimic altceva. Expresiile regulate au și o metodă `exec` (execute, „execută”) care returnează `null` dacă nu s-a găsit nicio potrivire, iar altfel returnează un obiect cu informații despre potrivire.

```javascript
let match = /\d+/.exec("one two 100");
console.log(match);
// → ["100"]
console.log(match.index);
// → 8
```

Un obiect returnat de `exec` are o proprietate `index` care ne spune *unde* începe în string potrivirea reușită. În rest, obiectul arată ca (și chiar este) un array de stringuri, al cărui prim element e stringul potrivit. În exemplul anterior, acesta e șirul de cifre pe care îl căutam.

Valorile de tip string au o metodă `match` care se poartă asemănător.

```javascript
console.log("one two 100".match(/\d+/));
// → ["100"]
```

Când expresia regulată conține subexpresii grupate cu paranteze, textul care s-a potrivit cu acele grupuri va apărea și el în array. Potrivirea întreagă e mereu primul element. Următorul element e partea potrivită de primul grup (cel a cărui paranteză de deschidere vine prima în expresie), apoi de al doilea grup și așa mai departe.

```javascript
let quotedText = /'([^']*)'/;
console.log(quotedText.exec("she said 'hello'"));
// → ["'hello'", "hello"]
```

Când un grup nu ajunge deloc să fie potrivit (de exemplu, când e urmat de un semn de întrebare), poziția lui în array-ul rezultat va conține `undefined`. Când un grup e potrivit de mai multe ori (de exemplu, când e urmat de un `+`), doar ultima potrivire ajunge în array.

```javascript
console.log(/bad(ly)?/.exec("bad"));
// → ["bad", undefined]
console.log(/(\d)+/.exec("123"));
// → ["123", "3"]
```

Dacă vrei să folosești parantezele doar pentru grupare, fără ca ele să apară în array-ul de potriviri, poți pune `?:` după paranteza de deschidere.

```javascript
console.log(/(?:na)+/.exec("banana"));
// → ["nana"]
```

Grupurile pot fi utile ca să extragi părți dintr-un string. Dacă nu vrem doar să verificăm dacă un string conține o dată, ci și s-o extragem și să construim un obiect care o reprezintă, putem pune paranteze în jurul tiparelor de cifre și să scoatem data direct din rezultatul lui `exec`.

Dar întâi facem un scurt ocol, ca să vorbim despre modul predefinit de a reprezenta date și ore în JavaScript.

## Clasa Date {#the-date-class}

JavaScript are o clasă standard `Date` pentru a reprezenta date calendaristice sau, mai bine zis, momente în timp. Dacă pur și simplu creezi un obiect dată cu `new`, primești data și ora curentă.

```javascript
console.log(new Date());
// → Fri Feb 02 2024 18:03:06 GMT+0100 (CET)
```

Poți crea și un obiect pentru un anumit moment.

```javascript
console.log(new Date(2009, 11, 9));
// → Wed Dec 09 2009 00:00:00 GMT+0100 (CET)
console.log(new Date(2009, 11, 9, 12, 59, 59, 999));
// → Wed Dec 09 2009 12:59:59 GMT+0100 (CET)
```

JavaScript folosește o convenție în care numerele lunilor încep de la zero (așa că decembrie e 11), dar numerele zilelor încep de la unu. E derutant și prostesc. Ai grijă.

Ultimele patru argumente (orele, minutele, secundele și milisecundele) sunt opționale și se consideră zero când nu sunt date.

Marcajele de timp sunt păstrate ca numărul de milisecunde de la începutul anului 1970, în fusul orar UTC. Asta urmează o convenție stabilită de „Unix time” (timpul Unix), care a fost inventat cam pe atunci. Poți folosi numere negative pentru momente dinainte de 1970. Metoda `getTime` a unui obiect dată returnează acest număr. E mare, după cum îți închipui.

```javascript
console.log(new Date(2013, 11, 19).getTime());
// → 1387407600000
console.log(new Date(1387407600000));
// → Thu Dec 19 2013 00:00:00 GMT+0100 (CET)
```

Dacă îi dai constructorului `Date` un singur argument, argumentul acela e tratat ca un astfel de număr de milisecunde. Poți afla numărul curent de milisecunde creând un obiect `Date` nou și apelând `getTime` pe el sau apelând funcția `Date.now`.

Obiectele dată au metode ca `getFullYear`, `getMonth`, `getDate`, `getHours`, `getMinutes` și `getSeconds` ca să le extragi componentele. Pe lângă `getFullYear` mai există și `getYear`, care îți dă anul minus 1900 (de exemplu `98` sau `125`) și e aproape inutilă.

Punând paranteze în jurul părților din expresie care ne interesează, putem acum crea un obiect dată dintr-un string.

```javascript
function getDate(string) {
  let [_, month, day, year] =
    /(\d{1,2})-(\d{1,2})-(\d{4})/.exec(string);
  return new Date(year, month - 1, day);
}
console.log(getDate("1-30-2003"));
// → Thu Jan 30 2003 00:00:00 GMT+0100 (CET)
```

Variabila underscore (`_`) e ignorată și folosită doar ca să sărim peste elementul cu potrivirea întreagă din array-ul returnat de `exec`.

## Limite și look-ahead {#boundaries-and-look-ahead}

Din păcate, `getDate` va extrage fericită o dată și din stringul `"100-1-30000"`. O potrivire poate avea loc oriunde în string, așa că în cazul ăsta va începe pur și simplu la al doilea caracter și se va termina la penultimul.

Dacă vrem să impunem ca potrivirea să cuprindă tot stringul, putem adăuga marcajele `^` și `$`. Accentul circumflex se potrivește cu începutul stringului de intrare, iar semnul dolar se potrivește cu sfârșitul. Astfel, `/^\d+$/` se potrivește cu un string format în întregime din una sau mai multe cifre, `/^!/` se potrivește cu orice string care începe cu un semn de exclamare, iar `/x^/` nu se potrivește cu niciun string (nu poate exista un `x` înainte de începutul stringului).

Mai există și un marcaj `\b`, care se potrivește cu *limitele de cuvânt*, pozițiile care au un caracter de cuvânt de o parte și un caracter care nu e de cuvânt de cealaltă. Din păcate, acestea folosesc aceeași idee simplistă de caracter de cuvânt ca `\w`, așa că nu sunt prea de încredere.

Observă că aceste marcaje de limită nu se potrivesc cu niciun caracter propriu-zis. Ele doar impun ca o anumită condiție să fie îndeplinită în locul în care apar în tipar.

Testele *look-ahead* (privire înainte) fac ceva asemănător. Ele dau un tipar și fac potrivirea să eșueze dacă intrarea nu se potrivește cu acel tipar, dar nu mută de fapt poziția potrivirii mai departe. Se scriu între `(?=` și `)`.

```javascript
console.log(/a(?=e)/.exec("braeburn"));
// → ["a"]
console.log(/a(?! )/.exec("a b"));
// → null
```

Litera `e` din primul exemplu e necesară pentru potrivire, dar nu face parte din stringul potrivit. Notația `(?! )` exprimă un look-ahead *negativ*. Acesta se potrivește doar dacă tiparul dintre paranteze *nu* se potrivește, așa că al doilea exemplu potrivește doar caracterele `a` care nu au un spațiu după ele.

## Tipare cu variante {#choice-patterns}

Să zicem că vrem să știm dacă o bucată de text conține nu doar un număr, ci un număr urmat de unul dintre cuvintele *pig* (porc), *cow* (vacă) sau *chicken* (găină), sau de oricare dintre formele lor de plural.

Am putea scrie trei expresii regulate și să le testăm pe rând, dar există un mod mai frumos. Caracterul bară verticală (`|`) indică o alegere între tiparul din stânga lui și tiparul din dreapta lui. Îl putem folosi în expresii ca aceasta:

```javascript
let animalCount = /\d+ (pig|cow|chicken)s?/;
console.log(animalCount.test("15 pigs"));
// → true
console.log(animalCount.test("15 pugs"));
// → false
```

Parantezele pot fi folosite ca să limitezi partea tiparului căreia i se aplică operatorul bară verticală, iar tu poți pune mai mulți astfel de operatori unul lângă altul ca să exprimi o alegere între mai mult de două variante.

## Mecanismul potrivirii {#the-mechanics-of-matching}

Conceptual, când folosești `exec` sau `test`, motorul de expresii regulate caută o potrivire în stringul tău încercând să potrivească expresia întâi de la începutul stringului, apoi de la al doilea caracter și așa mai departe, până când găsește o potrivire sau ajunge la sfârșitul stringului. Fie va returna prima potrivire pe care o poate găsi, fie nu va găsi nicio potrivire.

Ca să facă potrivirea propriu-zisă, motorul tratează o expresie regulată cam ca pe o diagramă de flux. Aceasta e diagrama pentru expresia cu animale de fermă din exemplul anterior:

![Diagramă de tip cale ferată care trece întâi printr-o cutie numită 'digit' (cifră), cu o buclă care se întoarce de după ea până înaintea ei, și apoi printr-o cutie pentru un caracter spațiu. După aceea, calea ferată se desparte în trei, trecând prin cutii pentru 'pig', 'cow' și 'chicken'. După ele se reunește și trece printr-o cutie numită 's', care, fiind opțională, are și o cale ferată care o ocolește. La final, linia ajunge în starea de acceptare.](pictures/re_pigchickens.svg)

Dacă putem găsi un drum din partea stângă a diagramei până în partea dreaptă, expresia noastră se potrivește. Ținem minte o poziție curentă în string și, de fiecare dată când trecem printr-o cutie, verificăm că partea stringului de după poziția curentă se potrivește cu acea cutie.

## Backtracking {#backtracking}

Expresia regulată `/^([01]+b|[\da-f]+h|\d+)$/` se potrivește fie cu un număr binar urmat de un `b`, fie cu un număr hexazecimal (adică în baza 16, cu literele de la `a` la `f` ținând locul cifrelor de la 10 la 15) urmat de un `h`, fie cu un număr zecimal obișnuit, fără niciun caracter sufix. Aceasta e diagrama corespunzătoare:

![Diagramă de tip cale ferată pentru expresia regulată '^(\[01\]+b|\\d+|\[\\da-f\]+h)$'](pictures/re_number.svg)

Când se potrivește această expresie, se va intra de multe ori pe ramura de sus (cea binară), chiar dacă intrarea nu conține de fapt un număr binar. Când se potrivește stringul `"103"`, de exemplu, abia la `3` devine clar că suntem pe ramura greșită. Stringul *se* potrivește cu expresia, doar că nu pe ramura pe care suntem acum.

Așa că motorul de potrivire *dă înapoi* (backtracks). Când intră pe o ramură, își amintește poziția curentă (în cazul ăsta, la începutul stringului, chiar după prima cutie de limită din diagramă), ca să se poată întoarce și să încerce altă ramură dacă cea curentă nu merge. Pentru stringul `"103"`, după ce dă de caracterul `3`, motorul începe să încerce ramura pentru numere hexazecimale, care eșuează și ea, pentru că nu există niciun `h` după număr. Apoi încearcă ramura pentru numere zecimale. Aceasta se potrivește și, până la urmă, e raportată o potrivire.

Motorul de potrivire se oprește imediat ce găsește o potrivire completă. Asta înseamnă că, dacă mai multe ramuri s-ar putea potrivi cu un string, e folosită doar prima (în ordinea în care apar ramurile în expresia regulată).

Backtracking-ul are loc și la operatorii de repetiție ca + și `*`. Dacă potrivești `/^.*x/` cu `"abcxe"`, partea `.*` va încerca întâi să consume tot stringul. Motorul își va da apoi seama că are nevoie de un `x` ca să potrivească tiparul. Pentru că nu există niciun `x` după sfârșitul stringului, operatorul steluță încearcă să potrivească un caracter mai puțin. Dar motorul nu găsește niciun `x` nici după `abcx`, așa că dă înapoi din nou și potrivește operatorul steluță doar cu `abc`. *Acum* găsește un `x` acolo unde are nevoie și raportează o potrivire reușită de la poziția 0 la poziția 4.

Se pot scrie expresii regulate care fac *foarte mult* backtracking. Problema apare când un tipar se poate potrivi cu o bucată de intrare în multe feluri diferite. De exemplu, dacă ne încurcăm când scriem o expresie regulată pentru numere binare, s-ar putea să scriem din greșeală ceva ca `/([01]+)+b/`.

![Diagramă de tip cale ferată pentru expresia regulată '(\[01\]+)+b'](pictures/re_slow.svg)

Dacă expresia încearcă să potrivească un șir lung de zerouri și unu fără niciun caracter *b* la sfârșit, motorul trece întâi prin bucla interioară până rămâne fără cifre. Apoi observă că nu există niciun *b*, așa că dă înapoi o poziție, trece o dată prin bucla exterioară și renunță din nou, încercând încă o dată să dea înapoi din bucla interioară. Va continua să încerce fiecare drum posibil prin aceste două bucle. Asta înseamnă că volumul de muncă se *dublează* cu fiecare caracter în plus. Chiar și pentru doar câteva zeci de caractere, potrivirea va dura practic o veșnicie.

## Metoda replace {#the-replace-method}

Valorile de tip string au o metodă `replace` care poate fi folosită ca să înlocuiești o parte din string cu alt string.

```javascript
console.log("papa".replace("p", "m"));
// → mapa
```

Primul argument poate fi și o expresie regulată, caz în care e înlocuită prima potrivire a expresiei regulate. Când se adaugă o opțiune `g` (de la *global*) după expresia regulată, vor fi înlocuite *toate* potrivirile din string, nu doar prima.

```javascript
console.log("Borobudur".replace(/[ou]/, "a"));
// → Barobudur
console.log("Borobudur".replace(/[ou]/g, "a"));
// → Barabadar
```

Adevărata putere a folosirii expresiilor regulate cu `replace` vine din faptul că ne putem referi la grupurile potrivite în stringul de înlocuire. De exemplu, să zicem că avem un string mare care conține nume de oameni, câte un nume pe linie, în formatul `Lastname, Firstname` (Nume, Prenume). Dacă vrem să inversăm aceste nume și să scoatem virgula, ca să obținem formatul `Firstname Lastname`, putem folosi codul următor:

```javascript
console.log(
  "Liskov, Barbara\nMcCarthy, John\nMilner, Robin"
    .replace(/(\p{L}+), (\p{L}+)/gu, "$2 $1"));
// → Barbara Liskov
//   John McCarthy
//   Robin Milner
```

`$1` și `$2` din stringul de înlocuire se referă la grupurile dintre paranteze din tipar. `$1` e înlocuit cu textul care s-a potrivit cu primul grup, `$2` cu al doilea și așa mai departe, până la `$9`. La potrivirea întreagă te poți referi cu `$&`.

Poți da o funcție (în loc de un string) ca al doilea argument pentru `replace`. Pentru fiecare înlocuire, funcția va fi apelată cu grupurile potrivite (și cu potrivirea întreagă) ca argumente, iar valoarea ei returnată va fi pusă în stringul nou.

Iată un exemplu:

```javascript
let stock = "1 lemon, 2 cabbages, and 101 eggs";
function minusOne(match, amount, unit) {
  amount = Number(amount) - 1;
  if (amount == 1) { // only one left, remove the 's'
    unit = unit.slice(0, unit.length - 1);
  } else if (amount == 0) {
    amount = "no";
  }
  return amount + " " + unit;
}
console.log(stock.replace(/(\d+) (\p{L}+)/gu, minusOne));
// → no lemon, 1 cabbage, and 100 eggs
```

Codul acesta ia un string, găsește toate aparițiile unui număr urmat de un cuvânt alfanumeric și returnează un string în care fiecare astfel de cantitate are cu unu mai puțin.

Grupul `(\d+)` ajunge să fie argumentul `amount` al funcției, iar grupul `(\p{L}+)` e legat de `unit`. Funcția îl convertește pe `amount` într-un număr (ceea ce merge mereu, pentru că s-a potrivit mai devreme cu `\d+`) și face câteva ajustări în cazul în care a mai rămas doar unul sau niciunul.

## Lăcomie {#greed}

Putem folosi `replace` ca să scriem o funcție care scoate toate comentariile dintr-o bucată de cod JavaScript. Iată o primă încercare:

```javascript
function stripComments(code) {
  return code.replace(/\/\/.*|\/\*[^]*\*\//g, "");
}
console.log(stripComments("1 + /* 2 */3"));
// → 1 + 3
console.log(stripComments("x = 10;// ten!"));
// → x = 10;
console.log(stripComments("1 /* a */+/* b */ 1"));
// → 1  1
```

Partea de dinaintea operatorului `|` se potrivește cu două caractere bară oblică urmate de oricâte caractere care nu sunt linie nouă. Partea pentru comentariile pe mai multe linii e mai complicată. Folosim `[^]` (orice caracter care nu e în setul gol de caractere) ca mod de a potrivi orice caracter. Nu putem folosi pur și simplu un punct aici, pentru că comentariile bloc pot continua pe o linie nouă, iar caracterul punct nu se potrivește cu caracterele linie nouă.

Dar rezultatul pentru ultima linie pare să fi ieșit greșit. De ce?

Partea `[^]*` a expresiei, cum am descris în secțiunea despre backtracking, va potrivi întâi cât de mult poate. Dacă asta face să eșueze următoarea parte a tiparului, motorul se mută înapoi cu un caracter și încearcă din nou de acolo. În exemplu, motorul încearcă întâi să potrivească tot restul stringului și apoi se mută înapoi de acolo. Va găsi o apariție a lui `*/` după ce se întoarce patru caractere și o va potrivi. Nu asta voiam. Intenția era să potrivim un singur comentariu, nu să mergem tocmai până la sfârșitul codului și să găsim sfârșitul ultimului comentariu bloc.

Din cauza acestui comportament, spunem că operatorii de repetiție (`+`, `*`, `?` și `{}`) sunt *lacomi* (greedy), adică potrivesc cât de mult pot și dau înapoi de acolo. Dacă pui un semn de întrebare după ei (`+?`, `*?`, `??`, `{}?`), devin nelacomi și încep prin a potrivi cât de puțin pot, potrivind mai mult doar când restul tiparului nu se potrivește cu potrivirea mai mică.

Și exact asta vrem în cazul acesta. Dacă facem ca steluța să potrivească cea mai scurtă porțiune de caractere care ne aduce la un `*/`, consumăm un singur comentariu bloc și nimic mai mult.

```javascript
function stripComments(code) {
  return code.replace(/\/\/.*|\/\*[^]*?\*\//g, "");
}
console.log(stripComments("1 /* a */+/* b */ 1"));
// → 1 + 1
```

Multe buguri din programele cu expresii regulate pot fi urmărite până la folosirea neintenționată a unui operator lacom acolo unde unul nelacom ar fi mers mai bine. Când folosești un operator de repetiție, preferă varianta nelacomă.

## Crearea dinamică a obiectelor RegExp {#dynamically-creating-regexp-objects}

În unele cazuri s-ar putea să nu știi exact tiparul cu care trebuie să potrivești atunci când scrii codul. Să zicem că vrei să cauți numele utilizatorului într-o bucată de text. Poți construi un string și să folosești constructorul `RegExp` pe el.

```javascript
let name = "harry";
let regexp = new RegExp("(^|\\s)" + name + "($|\\s)", "gi");
console.log(regexp.test("Harry is a dodgy character."));
// → true
```

Când creăm partea `\s` a stringului, trebuie să folosim două backslash-uri, pentru că le scriem într-un string normal, nu într-o expresie regulată pusă între bare oblice. Al doilea argument al constructorului `RegExp` conține opțiunile expresiei regulate, în cazul ăsta `"gi"`, pentru global și fără a ține cont de litere mari și mici.

Dar ce facem dacă numele e `"dea+hl[]rd"`, pentru că utilizatorul nostru e un adolescent tocilar? Asta ar duce la o expresie regulată fără sens, care nu se va potrivi de fapt cu numele utilizatorului.

Ca să ocolim asta, putem adăuga backslash-uri înaintea oricărui caracter care are un sens special.

```javascript
let name = "dea+hl[]rd";
let escaped = name.replace(/[\\[.+*?(){|^$]/g, "\\$&");
let regexp = new RegExp("(^|\\s)" + escaped + "($|\\s)",
                        "gi");
let text = "This dea+hl[]rd guy is super annoying.";
console.log(regexp.test(text));
// → true
```

## Metoda search {#the-search-method}

Deși metoda `indexOf` a stringurilor nu poate fi apelată cu o expresie regulată, există o altă metodă, `search`, care chiar așteaptă o expresie regulată. Ca `indexOf`, returnează primul index la care a fost găsită expresia sau -1 când nu a fost găsită.

```javascript
console.log("  word".search(/\S/));
// → 2
console.log("    ".search(/\S/));
// → -1
```

Din păcate, nu există nicio cale de a indica faptul că potrivirea ar trebui să înceapă de la o anumită poziție (cum putem face cu al doilea argument al lui `indexOf`), ceea ce ar fi adesea util.

## Proprietatea lastIndex {#the-lastindex-property}

Nici metoda `exec` nu oferă un mod comod de a începe căutarea de la o anumită poziție din string. Dar oferă un mod *in*comod.

Obiectele expresie regulată au proprietăți. Una dintre ele e `source`, care conține stringul din care a fost creată expresia. O altă proprietate e `lastIndex`, care controlează, în anumite împrejurări limitate, unde va începe următoarea potrivire.

Împrejurările acestea sunt: expresia regulată trebuie să aibă activată opțiunea global (`g`) sau sticky (`y`, „lipicioasă”), iar potrivirea trebuie să se facă prin metoda `exec`. Din nou, o soluție mai puțin derutantă ar fi fost să se permită pur și simplu un argument în plus pentru `exec`, dar confuzia e o trăsătură esențială a interfeței de expresii regulate din JavaScript.

```javascript
let pattern = /y/g;
pattern.lastIndex = 3;
let match = pattern.exec("xyzzy");
console.log(match.index);
// → 4
console.log(pattern.lastIndex);
// → 5
```

Dacă potrivirea a reușit, apelul la `exec` actualizează automat proprietatea `lastIndex` ca să arate după potrivire. Dacă nu s-a găsit nicio potrivire, `lastIndex` e pus înapoi pe 0, care e și valoarea pe care o are într-un obiect expresie regulată nou construit.

Diferența dintre opțiunile global și sticky e că, atunci când sticky e activată, potrivirea va reuși doar dacă începe direct la `lastIndex`, pe când, cu global, va căuta mai departe o poziție de la care poate începe o potrivire.

```javascript
let global = /abc/g;
console.log(global.exec("xyz abc"));
// → ["abc"]
let sticky = /abc/y;
console.log(sticky.exec("xyz abc"));
// → null
```

Când folosești aceeași valoare expresie regulată pentru mai multe apeluri `exec`, aceste actualizări automate ale proprietății `lastIndex` pot face probleme. S-ar putea ca expresia ta regulată să înceapă din greșeală de la un index rămas de la un apel anterior.

```javascript
let digit = /\d/g;
console.log(digit.exec("here it is: 1"));
// → ["1"]
console.log(digit.exec("and now: 1"));
// → null
```

Un alt efect interesant al opțiunii global e că schimbă felul în care funcționează metoda `match` a stringurilor. Când e apelată cu o expresie globală, în loc să returneze un array ca cel returnat de `exec`, `match` va găsi *toate* potrivirile tiparului din string și va returna un array care conține stringurile potrivite.

```javascript
console.log("Banana".match(/an/g));
// → ["an", "an"]
```

Așa că ai grijă cu expresiile regulate globale. Cazurile în care sunt necesare (apelurile la `replace` și locurile în care vrei să folosești explicit `lastIndex`) sunt de obicei situațiile în care vrei să le folosești.

Un lucru des întâlnit e să găsești toate potrivirile unei expresii regulate într-un string. Putem face asta cu metoda `matchAll`.

```javascript
let input = "A string with 3 numbers in it... 42 and 88.";
let matches = input.matchAll(/\d+/g);
for (let match of matches) {
  console.log("Found", match[0], "at", match.index);
}
// → Found 3 at 14
//   Found 42 at 33
//   Found 88 at 40
```

Metoda aceasta returnează un array de array-uri de potriviri. Expresia regulată dată lui `matchAll` *trebuie* să aibă `g` activată.

## Parsarea unui fișier INI {#parsing-an-ini-file}

Ca să încheiem capitolul, ne vom uita la o problemă care cere expresii regulate. Închipuie-ți că scriem un program care să adune automat de pe internet informații despre dușmanii noștri. (Nu vom scrie de fapt programul acela aici, ci doar partea care citește fișierul de configurare. Ne pare rău.) Fișierul de configurare arată așa:

```text
searchengine=https://duckduckgo.com/?q=$1
spitefulness=9.7

; comments are preceded by a semicolon...
; each section concerns an individual enemy
[larry]
fullname=Larry Doe
type=kindergarten bully
website=http://www.geocities.com/CapeCanaveral/11451

[davaeorn]
fullname=Davaeorn
type=evil wizard
outputdir=/home/marijn/enemies/davaeorn
```

Regulile exacte pentru acest format (care e un format de fișier foarte folosit, numit de obicei fișier *INI*) sunt următoarele:

- Liniile goale și liniile care încep cu punct și virgulă sunt ignorate.

- Liniile puse între `[` și `]` încep o secțiune nouă.

- Liniile care conțin un identificator alfanumeric urmat de un caracter `=` adaugă o setare în secțiunea curentă.

- Orice altceva e nevalid.

Sarcina noastră e să convertim un astfel de string într-un obiect ale cărui proprietăți conțin stringuri pentru setările scrise înainte de primul antet de secțiune și subobiecte pentru secțiuni, iar subobiectele acestea conțin setările secțiunii.

Pentru că formatul trebuie prelucrat linie cu linie, împărțirea fișierului în linii separate e un început bun. Am văzut metoda `split` în [Capitolul 4](data-structures-objects-and-arrays.md#strings-and-their-properties). Unele sisteme de operare însă nu folosesc doar un caracter linie nouă ca să despartă liniile, ci un caracter carriage return (întoarcerea carului) urmat de o linie nouă (`"\r\n"`). Având în vedere că metoda `split` acceptă și o expresie regulată ca argument, putem folosi o expresie regulată ca `/\r?\n/` ca să împărțim într-un fel care acceptă între linii atât `"\n"`, cât și `"\r\n"`.

```javascript
function parseINI(string) {
  // Start with an object to hold the top-level fields
  let result = {};
  let section = result;
  for (let line of string.split(/\r?\n/)) {
    let match;
    if (match = line.match(/^(\w+)=(.*)$/)) {
      section[match[1]] = match[2];
    } else if (match = line.match(/^\[(.*)\]$/)) {
      section = result[match[1]] = {};
    } else if (!/^\s*(;|$)/.test(line)) {
      throw new Error("Line '" + line + "' is not valid.");
    }
  };
  return result;
}

console.log(parseINI(`
name=Vasilis
[address]
city=Tessaloniki`));
// → {name: "Vasilis", address: {city: "Tessaloniki"}}
```

Codul trece prin liniile fișierului și construiește un obiect. Proprietățile de la început sunt păstrate direct în acel obiect, pe când proprietățile găsite în secțiuni sunt păstrate într-un obiect separat pentru secțiune. Variabila `section` arată spre obiectul secțiunii curente.

Există două feluri de linii importante: antete de secțiune sau linii cu proprietăți. Când o linie e o proprietate obișnuită, e păstrată în secțiunea curentă. Când e un antet de secțiune, se creează un obiect nou pentru secțiune, iar `section` e făcută să arate spre el.

Observă folosirea repetată a lui `^` și `$`, ca să ne asigurăm că expresia se potrivește cu toată linia, nu doar cu o parte din ea. Dacă le lași deoparte, obții un cod care merge de cele mai multe ori, dar se poartă ciudat pentru unele intrări, ceea ce poate fi un bug greu de găsit.

Construcția `if (match = string.match(...))` folosește faptul că valoarea unei expresii de atribuire (`=`) e valoarea atribuită. De multe ori nu ești sigur că apelul la `match` va reuși, așa că poți folosi obiectul rezultat doar într-o instrucțiune `if` care verifică asta. Ca să nu rupem frumosul lanț de forme `else if`, atribuim rezultatul potrivirii unei variabile și folosim imediat atribuirea aceea drept test pentru instrucțiunea `if`.

Dacă o linie nu e nici antet de secțiune, nici proprietate, funcția verifică dacă e un comentariu sau o linie goală, folosind expresia `/^\s*(;|$)/` ca să potrivească liniile care conțin fie doar spații albe, fie spații albe urmate de punct și virgulă (ceea ce face din restul liniei un comentariu). Când o linie nu se potrivește cu niciuna dintre formele așteptate, funcția aruncă o excepție.

## Unități de cod și caractere {#code-units-and-characters}

O altă greșeală de proiectare care a fost standardizată în expresiile regulate din JavaScript e că, implicit, operatorii ca `.` sau `?` lucrează pe unități de cod (despre care am vorbit în [Capitolul 5](higher-order-functions.md#strings-and-character-codes)), nu pe caractere propriu-zise. Asta înseamnă că caracterele formate din două unități de cod se poartă ciudat.

```javascript
console.log(/🍎{3}/.test("🍎🍎🍎"));
// → false
console.log(/<.>/.test("<🌹>"));
// → false
console.log(/<.>/u.test("<🌹>"));
// → true
```

Problema e că 🍎 din prima linie e tratat ca două unități de cod, iar `{3}` se aplică doar celei de-a doua unități. La fel, punctul se potrivește cu o singură unitate de cod, nu cu cele două din care e făcut emoji-ul trandafir.

Trebuie să adaugi opțiunea `u` (Unicode) la expresia regulată ca să trateze cum trebuie astfel de caractere.

```javascript
console.log(/🍎{3}/u.test("🍎🍎🍎"));
// → true
```

## Rezumat {#summary}

Expresiile regulate sunt obiecte care reprezintă tipare în stringuri. Ele folosesc un limbaj propriu ca să exprime aceste tipare.

|  |  |
| --- | --- |
| `/abc/` | Un șir de caractere |
| `/[abc]/` | Orice caracter dintr-un set de caractere |
| `/[^abc]/` | Orice caracter care *nu* e într-un set de caractere |
| `/[0-9]/` | Orice caracter dintr-un interval de caractere |
| `/x+/` | Una sau mai multe apariții ale tiparului `x` |
| `/x+?/` | Una sau mai multe apariții, nelacom |
| `/x*/` | Zero sau mai multe apariții |
| `/x?/` | Zero sau o apariție |
| `/x{2,4}/` | Între două și patru apariții |
| `/(abc)/` | Un grup |
| `/a\|b\|c/` | Oricare dintre mai multe tipare |
| `/\d/` | Orice caracter cifră |
| `/\w/` | Un caracter alfanumeric („caracter de cuvânt”) |
| `/\s/` | Orice caracter spațiu alb |
| `/./` | Orice caracter, cu excepția liniilor noi |
| `/\p{L}/u` | Orice caracter literă |
| `/^/` | Începutul intrării |
| `/$/` | Sfârșitul intrării |
| `/(?=a)/` | Un test look-ahead |

O expresie regulată are o metodă `test` care verifică dacă un string dat se potrivește cu ea. Are și o metodă `exec` care, atunci când găsește o potrivire, returnează un array cu toate grupurile potrivite. Un astfel de array are o proprietate `index`, care arată unde a început potrivirea.

Stringurile au o metodă `match` ca să le potrivești cu o expresie regulată și o metodă `search` ca să cauți una, care returnează doar poziția de început a potrivirii. Metoda lor `replace` poate înlocui potrivirile unui tipar cu un string sau o funcție de înlocuire.

Expresiile regulate pot avea opțiuni, care se scriu după bara oblică de închidere. Opțiunea `i` face potrivirea să nu țină cont de litere mari și mici. Opțiunea `g` face expresia *globală*, ceea ce, printre altele, face ca metoda `replace` să înlocuiască toate aparițiile, nu doar prima. Opțiunea `y` face o expresie sticky, adică nu va căuta mai departe și nu va sări peste o parte din string când caută o potrivire. Opțiunea `u` pornește modul Unicode, care activează sintaxa `\p` și rezolvă mai multe probleme legate de tratarea caracterelor care ocupă două unități de cod.

Expresiile regulate sunt o unealtă ascuțită cu un mâner incomod. Simplifică enorm unele sarcini, dar pot deveni repede greu de stăpânit când sunt aplicate la probleme complexe. Să știi să le folosești înseamnă în parte să reziști impulsului de a înghesui în ele lucruri pe care nu le pot exprima curat.

## Exerciții {#exercises}

E aproape inevitabil ca, lucrând la aceste exerciții, să te încurci și să te enervezi din cauza comportamentului inexplicabil al vreunei expresii regulate. Uneori ajută să introduci expresia într-o unealtă online ca [*debuggex.com*](https://www.debuggex.com), ca să vezi dacă vizualizarea ei corespunde cu ce aveai în minte și să experimentezi cu felul în care răspunde la diverse stringuri de intrare.

### Golf cu regexp {#regexp-golf}

*Code golf* e un termen folosit pentru jocul în care încerci să exprimi un anumit program cu cât mai puține caractere. Tot așa, *regexp golf* înseamnă să scrii o expresie regulată cât mai mică ce se potrivește cu un tipar dat și *numai* cu acel tipar.

Pentru fiecare dintre elementele următoare, scrie o expresie regulată care testează dacă tiparul dat apare într-un string. Expresia regulată ar trebui să se potrivească doar cu stringurile care conțin tiparul. Când expresia ta merge, vezi dacă o poți face și mai mică.

1. *car* și *cat*
2. *pop* și *prop*
3. *ferret*, *ferry* și *ferrari*
4. Orice cuvânt care se termină în *ious*
5. Un caracter spațiu alb urmat de un punct, o virgulă, două puncte sau punct și virgulă
6. Un cuvânt mai lung de șase litere
7. Un cuvânt fără litera *e* (sau *E*)

Uită-te la tabelul din [rezumatul capitolului](#summary) ca să te ajuți. Testează fiecare soluție cu câteva stringuri de test.

### Stilul ghilimelelor {#quoting-style}

Închipuie-ți că ai scris o poveste și ai folosit peste tot ghilimele simple ca să marchezi replicile din dialog. Acum vrei să înlocuiești toate ghilimelele de dialog cu ghilimele duble, păstrând totuși ghilimelele simple folosite în contracții ca *aren’t*.

Gândește-te la un tipar care deosebește aceste două feluri de folosire a ghilimelelor și construiește un apel la metoda `replace` care face înlocuirea corectă.

> [!TIP] Indicii
>
> Soluția cea mai evidentă e să înlocuiești doar ghilimelele care au un caracter care nu e literă de cel puțin o parte, ceva de genul `/\P{L}'|'\P{L}/u`. Dar trebuie să ții cont și de începutul și sfârșitul liniei.
>
> Pe lângă asta, trebuie să te asiguri că înlocuirea include și caracterele potrivite de tiparul `\P{L}`, ca să nu se piardă. Asta se poate face punându-le între paranteze și incluzându-le grupurile în stringul de înlocuire (`$1`, `$2`). Grupurile care nu sunt potrivite vor fi înlocuite cu nimic.

### Iar numere {#numbers-again}

Scrie o expresie care se potrivește doar cu numere scrise în stilul JavaScript. Trebuie să accepte un semn minus *sau* plus opțional în fața numărului, punctul zecimal și notația cu exponent (`5e-3` sau `1E10`), din nou cu un semn opțional în fața exponentului. Mai observă că nu e obligatoriu să existe cifre înainte sau după punct, dar numărul nu poate fi doar un punct. Adică `.5` și `5.` sunt numere JavaScript valide, dar un punct singur nu e.

> [!TIP] Indicii
>
> În primul rând, nu uita de backslash-ul din fața punctului.
>
> Potrivirea semnului opțional din fața numărului, ca și a celui din fața exponentului, se poate face cu `[+\-]?` sau cu `(\+|-|)` (plus, minus sau nimic).
>
> Partea mai complicată a exercițiului e problema de a potrivi atât `"5."`, cât și `".5"`, fără să potrivești și `"."`. Pentru asta, o soluție bună e să folosești operatorul `|` ca să separi cele două cazuri: fie una sau mai multe cifre, urmate opțional de un punct și zero sau mai multe cifre, *fie* un punct urmat de una sau mai multe cifre.
>
> În final, ca să faci ca *e* să nu țină cont de litere mari și mici, fie adaugi opțiunea `i` la expresia regulată, fie folosești `[eE]`.

[Rulează exemplele online](https://eloquentjavascript.net/09_regexp.html)
