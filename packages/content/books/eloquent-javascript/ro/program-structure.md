# Structura programului {#program-structure}

> Și inima mea strălucește roșu aprins sub pielea mea subțire și străvezie, iar ei trebuie să-mi administreze 10cc de JavaScript ca să mă aducă înapoi. (Reacționez bine la toxinele din sânge.) Omule, chestia aia îți scoate piersicile direct din branhii!
>
> \_why, *Why's (Poignant) Guide to Ruby* (Ghidul (emoționant) al lui Why pentru Ruby)

![Ilustrație cu mai multe tentacule care țin piese de șah](pictures/chapter_picture_2.jpg)

În acest capitol vom începe să facem lucruri care chiar pot fi numite *programare*. Ne vom lărgi stăpânirea asupra limbajului JavaScript dincolo de substantivele și frânturile de propoziții văzute până acum, până la punctul în care putem exprima o proză cu sens.

## Expresii și instrucțiuni {#expressions-and-statements}

În [Capitolul 1](values-types-and-operators.md) am creat valori și le-am aplicat operatori ca să obținem valori noi. Crearea de valori în felul acesta e substanța principală a oricărui program JavaScript. Dar ca să fie utilă, această substanță trebuie încadrată într-o structură mai mare. Despre asta vom vorbi în acest capitol.

O bucată de cod care produce o valoare se numește *expresie*. Orice valoare scrisă direct (cum ar fi `22` sau `"psychoanalysis"`) e o expresie. O expresie între paranteze e tot o expresie, la fel ca un operator binar aplicat la două expresii sau un operator unar aplicat la una.

Aici se vede o parte din frumusețea unei interfețe bazate pe limbaj. Expresiile pot conține alte expresii, cam în felul în care propozițiile subordonate se pun unele în altele în limbile oamenilor. O subordonată poate avea propriile ei subordonate și așa mai departe. Asta ne permite să construim expresii care descriu calcule oricât de complexe.

Dacă o expresie corespunde unei frânturi de propoziție, o *instrucțiune* JavaScript corespunde unei propoziții întregi. Un program e o listă de instrucțiuni.

Cel mai simplu fel de instrucțiune e o expresie urmată de punct și virgulă. Acesta e un program:

```javascript
1;
!false;
```

E totuși un program inutil. O expresie se poate mulțumi doar să producă o valoare, pe care apoi o poate folosi codul din jurul ei. Însă o instrucțiune stă pe propriile picioare, așa că, dacă nu schimbă nimic în lume, e inutilă. Poate afișa ceva pe ecran, cum face `console.log`, sau poate schimba starea mașinii într-un fel care va influența instrucțiunile de după ea. Aceste schimbări se numesc *efecte secundare* (side effects). Instrucțiunile din exemplul de mai sus doar produc valorile `1` și `true` și apoi le aruncă imediat. Asta nu lasă nicio urmă în lume. Când rulezi programul acesta, nu se întâmplă nimic din ce ai putea observa.

În unele cazuri, JavaScript te lasă să omiți punctul și virgula de la sfârșitul unei instrucțiuni. În alte cazuri, trebuie să fie acolo, altfel linia următoare va fi tratată ca parte a aceleiași instrucțiuni. Regulile despre când poate fi omis fără probleme sunt destul de complicate și te fac ușor să greșești. Așa că, în cartea asta, fiecare instrucțiune care are nevoie de punct și virgulă îl va primi mereu. Îți recomand să faci la fel, cel puțin până înveți mai multe despre subtilitățile punctului și virgulei lipsă.

## Variabile {#bindings}

Cum își păstrează un program starea internă? Cum ține minte lucruri? Am văzut cum se produc valori noi din valori vechi, dar asta nu schimbă valorile vechi, iar valoarea nouă trebuie folosită imediat, altfel se risipește din nou. Ca să prindă și să țină valori, JavaScript oferă ceva numit *variabilă* (în engleză, *binding*).

```javascript
let caught = 5 * 5;
```

Asta ne dă un al doilea fel de instrucțiune. Cuvântul special (*cuvântul cheie*) `let` arată că propoziția aceasta va defini o variabilă. După el vine numele variabilei și, dacă vrem să-i dăm imediat o valoare, un operator `=` și o expresie.

Exemplul creează o variabilă numită `caught` și o folosește ca să înșface numărul care se obține înmulțind 5 cu 5.

După ce o variabilă a fost definită, numele ei poate fi folosit ca expresie. Valoarea unei astfel de expresii e valoarea pe care o ține variabila în acel moment. Iată un exemplu:

```javascript
let ten = 10;
console.log(ten * ten);
// → 100
```

Când o variabilă arată spre o valoare, asta nu înseamnă că e legată de valoarea aceea pentru totdeauna. Operatorul `=` poate fi folosit oricând cu variabile existente, ca să le desprindă de valoarea lor de acum și să le facă să arate spre una nouă:

```javascript
let mood = "light";
console.log(mood);
// → light
mood = "dark";
console.log(mood);
// → dark
```

Ar trebui să-ți imaginezi variabilele ca pe niște tentacule, nu ca pe niște cutii. Ele nu *conțin* valori, ci le *apucă*. Două variabile se pot referi la aceeași valoare. Un program poate ajunge doar la valorile spre care mai are o referință. Când trebuie să ții minte ceva, fie îți crești un tentacul ca să-l apuci, fie prinzi de el unul dintre tentaculele pe care le ai deja.

Hai să ne uităm la încă un exemplu. Ca să ții minte câți dolari îți mai datorează Luigi, creezi o variabilă. Când îți dă înapoi 35 de dolari, îi dai acestei variabile o valoare nouă.

```javascript
let luigisDebt = 140;
luigisDebt = luigisDebt - 35;
console.log(luigisDebt);
// → 105
```

Când definești o variabilă fără să-i dai o valoare, tentaculul nu are ce apuca, așa că se termină în aer. Dacă ceri valoarea unei variabile goale, vei primi valoarea `undefined`.

O singură instrucțiune `let` poate defini mai multe variabile. Definițiile trebuie despărțite prin virgule:

```javascript
let one = 1, two = 2;
console.log(one + two);
// → 3
```

Cuvintele `var` și `const` pot fi folosite și ele ca să creezi variabile, într-un fel asemănător cu `let`.

```javascript
var name = "Ayda";
const greeting = "Hello ";
console.log(greeting + name);
// → Hello Ayda
```

Primul dintre ele, `var` (prescurtare de la „variable”, variabilă), e felul în care se declarau variabilele în JavaScript-ul de dinainte de 2015, când `let` nu exista încă. Voi reveni la diferența exactă dintre el și `let` în [capitolul următor](functions.md). Deocamdată, ține minte că face în mare parte același lucru, dar îl vom folosi rar în cartea asta, pentru că se poartă ciudat în unele situații.

Cuvântul `const` vine de la *constantă*. El definește o variabilă constantă, care arată spre aceeași valoare cât timp trăiește. Asta e util pentru variabilele care doar dau un nume unei valori, ca să te poți referi ușor la ea mai târziu.

## Numele variabilelor {#binding-names}

Numele de variabile pot fi orice șir de una sau mai multe litere. Cifrele pot face parte din numele variabilelor (`catch22` e un nume valid, de exemplu), dar numele nu are voie să înceapă cu o cifră. Un nume de variabilă poate conține semnul dolarului (`$`) sau underscore (`_`), dar niciun alt semn de punctuație sau caracter special.

Cuvintele cu un sens special, cum e `let`, sunt *cuvinte cheie* și nu pot fi folosite ca nume de variabile. Mai există și o serie de cuvinte „rezervate” pentru versiunile viitoare ale JavaScript, care nici ele nu pot fi folosite ca nume de variabile. Lista completă a cuvintelor cheie și a cuvintelor rezervate e destul de lungă:

```text
break case catch class const continue debugger default
delete do else enum export extends false finally for
function if implements import interface in instanceof let
new package private protected public return static super
switch this throw true try typeof var void while with yield
```

Nu-ți bate capul să înveți lista pe de rost. Când crearea unei variabile dă o eroare de sintaxă neașteptată, verifică dacă nu cumva încerci să definești un cuvânt rezervat.

## Mediul {#the-environment}

Colecția de variabile și de valori ale lor care există la un moment dat se numește *mediu*. Când pornește un program, acest mediu nu e gol. Conține mereu variabile care fac parte din standardul limbajului și, de cele mai multe ori, are și variabile care oferă moduri de a lucra cu sistemul din jur. De exemplu, într-un browser există funcții care lucrează cu site-ul încărcat acum și care citesc ce vine de la mouse și tastatură.

## Funcții {#functions}

Multe dintre valorile din mediul implicit sunt de tip *funcție*. O funcție e o bucată de program împachetată într-o valoare. Astfel de valori pot fi *aplicate*, ca să ruleze programul împachetat. De exemplu, într-un mediu de browser, variabila `prompt` ține o funcție care arată o mică fereastră de dialog ce cere utilizatorului să scrie ceva. Se folosește așa:

```javascript
prompt("Enter passcode");
```

![O fereastră de dialog prompt pe care scrie 'enter passcode'](pictures/prompt.png)

Executarea unei funcții se numește *invocare*, *apel* sau *aplicare*. Poți apela o funcție punând paranteze după o expresie care produce o valoare de tip funcție. De obicei vei folosi direct numele variabilei care ține funcția. Valorile dintre paranteze sunt date programului din interiorul funcției. În exemplu, funcția `prompt` folosește stringul pe care i-l dăm ca text de arătat în fereastra de dialog. Valorile date funcțiilor se numesc *argumente*. Funcții diferite pot avea nevoie de un număr diferit de argumente sau de argumente de tipuri diferite.

Funcția `prompt` nu prea mai e folosită în programarea web modernă, mai ales pentru că nu ai niciun control asupra felului în care arată fereastra de dialog, dar poate fi de folos în programe de jucărie și în experimente.

## Funcția console.log {#the-consolelog-function}

În exemple am folosit `console.log` ca să afișez valori. Cele mai multe sisteme JavaScript (inclusiv toate browserele web moderne și Node.js) oferă o funcție `console.log` care scrie argumentele ei pe *un* dispozitiv de ieșire pentru text. În browsere, ce afișează ajunge în consola JavaScript. Această parte a interfeței browserului e ascunsă implicit, dar cele mai multe browsere o deschid când apeși F12 sau, pe un Mac, Command-Option-I. Dacă asta nu merge, caută prin meniuri un element numit Developer Tools sau ceva asemănător.

Deși numele de variabile nu pot conține puncte, `console.log` are unul. Asta pentru că `console.log` nu e o variabilă simplă, ci o expresie care ia proprietatea `log` din valoarea ținută de variabila `console`. Vom afla exact ce înseamnă asta în [Capitolul 4](data-structures-objects-and-arrays.md#properties).

## Valori returnate {#return-values}

Să arăți o fereastră de dialog sau să scrii text pe ecran e un *efect secundar*. Multe funcții sunt utile datorită efectelor secundare pe care le produc. Funcțiile pot și să producă valori, iar în cazul acesta nu au nevoie de un efect secundar ca să fie utile. De exemplu, funcția `Math.max` ia oricâte argumente numerice și îl dă înapoi pe cel mai mare.

```javascript
console.log(Math.max(2, 4));
// → 4
```

Când o funcție produce o valoare, se spune că *returnează* acea valoare. Orice produce o valoare e o expresie în JavaScript, ceea ce înseamnă că apelurile de funcții pot fi folosite în expresii mai mari. În codul următor, un apel la `Math.min`, opusul lui `Math.max`, e folosit ca parte dintr-o adunare:

```javascript
console.log(Math.min(2, 4) + 100);
// → 102
```

[Capitolul 3](functions.md) îți va arăta cum să-ți scrii propriile funcții.

## Fluxul de control {#control-flow}

Când programul tău conține mai multe instrucțiuni, ele sunt executate ca și cum ar fi o poveste, de sus în jos. De exemplu, programul următor are două instrucțiuni. Prima îi cere utilizatorului un număr, iar a doua, executată după prima, arată pătratul acelui număr:

```javascript
let theNumber = Number(prompt("Pick a number"));
console.log("Your number is the square root of " +
            theNumber * theNumber);
```

Funcția `Number` transformă o valoare în număr. Avem nevoie de această conversie pentru că rezultatul lui `prompt` e o valoare de tip string, iar noi vrem un număr. Există funcții asemănătoare numite `String` și `Boolean`, care transformă valori în aceste tipuri.

Iată reprezentarea schematică, destul de banală, a unui flux de control în linie dreaptă:

![Diagramă cu o săgeată dreaptă](pictures/controlflow-straight.svg)

## Execuția condiționată {#conditional-execution}

Nu toate programele sunt drumuri drepte. Am putea, de exemplu, să vrem un drum care se ramifică, unde programul ia ramura potrivită în funcție de situația în care se află. Asta se numește *execuție condiționată*.

![Diagramă cu o săgeată care se desparte în două și apoi se unește din nou](pictures/controlflow-if.svg)

În JavaScript, execuția condiționată se face cu cuvântul cheie `if`. În cazul simplu, vrem ca un cod să fie executat dacă și numai dacă o anumită condiție e adevărată. Am putea, de exemplu, să vrem să arătăm pătratul numărului primit doar dacă ce s-a scris chiar e un număr:

```javascript
let theNumber = Number(prompt("Pick a number"));
if (!Number.isNaN(theNumber)) {
  console.log("Your number is the square root of " +
              theNumber * theNumber);
}
```

Cu această modificare, dacă scrii „parrot” (papagal), nu se afișează nimic.

Cuvântul cheie `if` execută sau sare peste o instrucțiune în funcție de valoarea unei expresii booleene. Expresia care decide se scrie după cuvântul cheie, între paranteze, urmată de instrucțiunea de executat.

Funcția `Number.isNaN` e o funcție standard din JavaScript care returnează `true` doar dacă argumentul primit e `NaN`. Funcția `Number` returnează `NaN` când îi dai un string care nu reprezintă un număr valid. Astfel, condiția se traduce prin „dacă `theNumber` nu e not-a-number, fă asta”.

În acest exemplu, instrucțiunea de după `if` e pusă între acolade (`{` și `}`). Acoladele pot fi folosite ca să grupezi oricâte instrucțiuni într-o singură instrucțiune, numită *bloc*. Le puteai omite în cazul acesta, pentru că conțin o singură instrucțiune, dar, ca să nu trebuiască să se gândească dacă e nevoie de ele, cei mai mulți programatori JavaScript le folosesc la fiecare instrucțiune împachetată în felul acesta. În cartea asta vom urma în mare parte această convenție, cu excepția câte unei linii scurte, din când în când.

```javascript
if (1 + 1 == 2) console.log("It's true");
// → It's true
```

Adesea nu vei avea doar cod care se execută când o condiție e adevărată, ci și cod care se ocupă de celălalt caz. Acest drum alternativ e reprezentat de a doua săgeată din diagramă. Poți folosi cuvântul cheie `else`, împreună cu `if`, ca să creezi două drumuri de execuție separate, alternative:

```javascript
let theNumber = Number(prompt("Pick a number"));
if (!Number.isNaN(theNumber)) {
  console.log("Your number is the square root of " +
              theNumber * theNumber);
} else {
  console.log("Hey. Why didn't you give me a number?");
}
```

Dacă ai mai mult de două drumuri din care să alegi, poți „înlănțui” mai multe perechi `if`/`else`. Iată un exemplu:

```javascript
let num = Number(prompt("Pick a number"));

if (num < 10) {
  console.log("Small");
} else if (num < 100) {
  console.log("Medium");
} else {
  console.log("Large");
}
```

Programul va verifica mai întâi dacă `num` e mai mic decât 10. Dacă e, alege acea ramură, arată `"Small"` și a terminat. Dacă nu e, ia ramura `else`, care conține la rândul ei un al doilea `if`. Dacă a doua condiție (`< 100`) e adevărată, înseamnă că numărul e cel puțin 10, dar sub 100, și se arată `"Medium"`. Dacă nu e, se alege a doua și ultima ramură `else`.

Schema acestui program arată cam așa:

![Diagramă cu o săgeată care se desparte în două, iar pe ramuri se desparte din nou, înainte ca toate ramurile să se unească la loc](pictures/controlflow-nested-if.svg)

## Buclele while și do {#while-and-do-loops}

Să luăm un program care afișează toate numerele pare de la 0 la 12. Un fel de a-l scrie e acesta:

```javascript
console.log(0);
console.log(2);
console.log(4);
console.log(6);
console.log(8);
console.log(10);
console.log(12);
```

Merge, dar ideea când scrii un program e să faci ceva să ceară *mai puțină* muncă, nu mai multă. Dacă am avea nevoie de toate numerele pare mai mici de 1.000, abordarea asta n-ar mai fi practică. Ne trebuie un mod de a rula o bucată de cod de mai multe ori. Această formă a fluxului de control se numește *buclă*.

![Diagramă cu o săgeată spre un punct care are o săgeată ce se întoarce în cerc la el însuși și o altă săgeată care merge mai departe](pictures/controlflow-loop.svg)

Fluxul de control cu bucle ne permite să ne întoarcem la un punct din program unde am mai fost și să-l repetăm cu starea de acum a programului. Dacă îl combinăm cu o variabilă care numără, putem face ceva de genul acesta:

```javascript
let number = 0;
while (number <= 12) {
  console.log(number);
  number = number + 2;
}
// → 0
// → 2
//   … etcetera
```

O instrucțiune care începe cu cuvântul cheie `while` creează o buclă. După cuvântul `while` vine o expresie între paranteze și apoi o instrucțiune, cam ca la `if`. Bucla tot intră în acea instrucțiune cât timp expresia produce o valoare care dă `true` când e transformată în boolean.

Variabila `number` arată cum poate o variabilă să urmărească progresul unui program. De fiecare dată când bucla se repetă, `number` primește o valoare cu 2 mai mare decât valoarea de dinainte. La începutul fiecărei repetări, e comparată cu numărul 12, ca să se decidă dacă programul și-a terminat treaba.

Ca exemplu care chiar face ceva util, putem scrie acum un program care calculează și arată valoarea lui 2¹⁰ (2 la puterea a 10-a). Folosim două variabile: una ca să ținem evidența rezultatului și una ca să numărăm de câte ori am înmulțit rezultatul cu 2. Bucla verifică dacă a doua variabilă a ajuns deja la 10 și, dacă nu, le actualizează pe amândouă.

```javascript
let result = 1;
let counter = 0;
while (counter < 10) {
  result = result * 2;
  counter = counter + 1;
}
console.log(result);
// → 1024
```

Contorul putea la fel de bine să înceapă de la `1` și să verifice `<= 10`, dar, din motive care vor deveni clare în [Capitolul 4](data-structures-objects-and-arrays.md#datasets), e o idee bună să te obișnuiești să numeri de la 0.

Reține că JavaScript are și un operator pentru ridicarea la putere (`2 ** 10`), pe care l-ai folosi ca să calculezi asta în cod adevărat, dar asta ar fi stricat exemplul.

O buclă `do` e o structură de control asemănătoare cu bucla `while`. Diferă doar într-un punct: o buclă `do` își execută mereu corpul cel puțin o dată și începe să verifice dacă trebuie să se oprească abia după această primă execuție. Ca să se vadă asta, testul apare după corpul buclei:

```javascript
let yourName;
do {
  yourName = prompt("Who are you?");
} while (!yourName);
console.log("Hello " + yourName);
```

Programul acesta te va obliga să scrii un nume. Te va întreba iar și iar până primește ceva care nu e un string gol. Aplicarea operatorului `!` transformă o valoare în boolean înainte să o nege, iar toate stringurile în afară de `""` se transformă în `true`. Asta înseamnă că bucla se tot învârte până când dai un nume care nu e gol.

## Indentarea codului {#indenting-code}

În exemple am tot pus spații în fața instrucțiunilor care fac parte dintr-o instrucțiune mai mare. Aceste spații nu sunt obligatorii. Calculatorul va accepta programul fără probleme și fără ele. De fapt, chiar și trecerile la linie nouă din programe sunt opționale. Ai putea scrie un program pe o singură linie lungă, dacă ai chef.

Rolul acestei indentări în blocuri e să facă structura codului vizibilă pentru cititorii umani. În codul în care se deschid blocuri noi în alte blocuri, poate deveni greu de văzut unde se termină un bloc și unde începe altul. Cu o indentare corectă, forma vizuală a unui program corespunde formei blocurilor din el. Mie îmi place să folosesc două spații pentru fiecare bloc deschis, dar gusturile diferă. Unii folosesc patru spații, alții folosesc caractere tab. Important e ca fiecare bloc nou să adauge la fel de mult spațiu.

```javascript
if (false != true) {
  console.log("That makes sense.");
  if (1 < 2) {
    console.log("No surprise there.");
  }
}
```

Cele mai multe editoare de cod te ajută prin faptul că indentează automat liniile noi cât trebuie.

## Buclele for {#for-loops}

Multe bucle urmează tiparul din exemplele cu `while`. Mai întâi se creează o variabilă „contor”, care urmărește progresul buclei. Apoi vine o buclă `while`, de obicei cu o expresie de test care verifică dacă contorul a ajuns la valoarea de final. La sfârșitul corpului buclei, contorul e actualizat ca să urmărească progresul.

Pentru că tiparul acesta e atât de des întâlnit, JavaScript și limbajele asemănătoare oferă o formă puțin mai scurtă și mai completă, bucla `for`:

```javascript
for (let number = 0; number <= 12; number = number + 2) {
  console.log(number);
}
// → 0
// → 2
//   … etcetera
```

Programul acesta e exact echivalent cu exemplul de [mai devreme](#while-and-do-loops) care afișa numerele pare. Singura schimbare e că toate instrucțiunile legate de „starea” buclei sunt grupate împreună după `for`.

Parantezele de după cuvântul cheie `for` trebuie să conțină două caractere punct și virgulă. Partea dinaintea primului punct și virgulă *inițializează* bucla, de obicei definind o variabilă. A doua parte e expresia care *verifică* dacă bucla trebuie să continue. Ultima parte *actualizează* starea buclei după fiecare iterație. În cele mai multe cazuri, asta e mai scurt și mai clar decât o construcție `while`.

Acesta e codul care calculează 2¹⁰ folosind `for` în loc de `while`:

```javascript
let result = 1;
for (let counter = 0; counter < 10; counter = counter + 1) {
  result = result * 2;
}
console.log(result);
// → 1024
```

## Ieșirea dintr-o buclă {#breaking-out-of-a-loop}

Condiția buclei care dă `false` nu e singurul fel în care se poate termina o buclă. Instrucțiunea `break` are ca efect ieșirea imediată din bucla în care se află. Folosirea ei e arătată în programul următor, care găsește primul număr care e în același timp mai mare sau egal cu 20 și divizibil cu 7:

```javascript
for (let current = 20; ; current = current + 1) {
  if (current % 7 == 0) {
    console.log(current);
    break;
  }
}
// → 21
```

Folosirea operatorului rest (`%`) e un mod ușor de a verifica dacă un număr e divizibil cu alt număr. Dacă este, restul împărțirii lor e zero.

Construcția `for` din exemplu nu are o parte care verifică sfârșitul buclei. Asta înseamnă că bucla nu se va opri niciodată, decât dacă se execută instrucțiunea `break` din ea.

Dacă ai scoate acea instrucțiune `break` sau dacă ai scrie din greșeală o condiție de final care dă mereu `true`, programul tău s-ar bloca într-o *buclă infinită*. Un program blocat într-o buclă infinită nu își va termina niciodată rularea, ceea ce de obicei e un lucru rău.

Cuvântul cheie `continue` seamănă cu `break` prin faptul că influențează mersul unei bucle. Când în corpul unei bucle se ajunge la `continue`, controlul sare afară din corp și continuă cu următoarea iterație a buclei.

## Actualizarea pe scurt a variabilelor {#updating-bindings-succinctly}

Mai ales în bucle, un program are des nevoie să „actualizeze” o variabilă, ca să țină o valoare bazată pe valoarea ei de dinainte.

```javascript
counter = counter + 1;
```

JavaScript oferă o scurtătură pentru asta:

```javascript
counter += 1;
```

Scurtături asemănătoare merg și pentru mulți alți operatori, cum ar fi `result *= 2` ca să dublezi `result` sau `counter -= 1` ca să numeri în jos.

Asta ne permite să scurtăm și mai mult exemplul cu numărarea:

```javascript
for (let number = 0; number <= 12; number += 2) {
  console.log(number);
}
```

Pentru `counter += 1` și `counter -= 1` există echivalente și mai scurte: `counter++` și `counter--`.

## Alegerea după o valoare cu switch {#dispatching-on-a-value-with-switch}

Nu e neobișnuit să vezi cod care arată așa:

```javascript
if (x == "value1") action1();
else if (x == "value2") action2();
else if (x == "value3") action3();
else defaultAction();
```

Există o construcție numită `switch`, care are rolul de a exprima o astfel de „alegere” (dispatch) într-un mod mai direct. Din păcate, sintaxa pe care o folosește JavaScript pentru ea (moștenită din familia de limbaje de programare C/Java) e cam stângace. Un șir de instrucțiuni `if` poate arăta mai bine. Iată un exemplu:

```javascript
switch (prompt("What is the weather like?")) {
  case "rainy":
    console.log("Remember to bring an umbrella.");
    break;
  case "sunny":
    console.log("Dress lightly.");
  case "cloudy":
    console.log("Go outside.");
    break;
  default:
    console.log("Unknown weather type!");
    break;
}
```

Poți pune oricâte etichete `case` în blocul deschis de `switch`. Programul va începe execuția de la eticheta care corespunde valorii primite de `switch` sau de la `default` dacă nu se găsește nicio valoare potrivită. Va continua execuția, trecând și peste alte etichete, până ajunge la o instrucțiune `break`. În unele cazuri, cum e cazul `"sunny"` din exemplu, asta poate fi folosit ca să împarți o parte din cod între cazuri (programul îți recomandă să ieși afară și pe vreme însorită, și pe vreme înnorată). Dar ai grijă. E ușor să uiți un astfel de `break`, iar atunci programul execută cod pe care nu vrei să-l execute.

## Literele mari {#capitalization}

Numele de variabile nu pot conține spații, dar adesea e util să folosești mai multe cuvinte ca să descrii clar ce reprezintă variabila. Cam acestea sunt variantele tale pentru a scrie un nume de variabilă format din mai multe cuvinte:

```text
fuzzylittleturtle
fuzzy_little_turtle
FuzzyLittleTurtle
fuzzyLittleTurtle
```

Primul stil poate fi greu de citit. Mie îmi place destul de mult cum arată underscore-urile, deși stilul acesta e puțin chinuitor de tastat. Funcțiile standard din JavaScript și cei mai mulți programatori JavaScript urmează ultimul stil. Ei scriu cu literă mare fiecare cuvânt în afară de primul. Nu e greu să te obișnuiești cu mărunțișuri de felul ăsta, iar codul cu stiluri de nume amestecate poate fi deranjant la citit, așa că urmăm această convenție.

În câteva cazuri, cum e funcția `Number`, și prima literă din numele unei variabile e mare. Asta s-a făcut ca să marcheze funcția ca fiind un constructor. Ce e un constructor va deveni clar în [Capitolul 6](the-secret-life-of-objects.md#classes). Deocamdată, important e să nu te deranjeze această aparentă lipsă de consecvență.

## Comentarii {#comments}

Adesea, codul în sine nu transmite toate informațiile pe care vrei ca un program să le transmită cititorilor umani sau le transmite într-un fel atât de criptic încât oamenii s-ar putea să nu le înțeleagă. Alteori, poate vrei doar să incluzi niște gânduri legate de program ca parte din el. Pentru asta sunt *comentariile*.

Un comentariu e o bucată de text care face parte dintr-un program, dar e ignorată complet de calculator. JavaScript are două feluri de a scrie comentarii. Ca să scrii un comentariu pe o singură linie, poți folosi două bare oblice (`//`) și apoi textul comentariului după ele:

```javascript
let accountBalance = calculateBalance(account);
// It's a green hollow where a river sings
accountBalance.adjust();
// Madly catching white tatters in the grass.
let report = new Report();
// Where the sun on the proud mountain rings:
addToReport(accountBalance, report);
// It's a little valley, foaming like light in a glass.
```

Un comentariu `//` merge doar până la sfârșitul liniei. O bucată de text între `/*` și `*/` va fi ignorată în întregime, indiferent dacă are sau nu treceri la linie nouă. Asta e util ca să adaugi blocuri de informații despre un fișier sau despre o bucată de program:

```javascript
/*
  I first found this number scrawled on the back of an old
  notebook. Since then, it has often dropped by, showing up in
  phone numbers and the serial numbers of products that I've
  bought. It obviously likes me, so I've decided to keep it.
*/
const myNumber = 11213;
```

## Rezumat {#summary}

Acum știi că un program e construit din instrucțiuni, care uneori conțin la rândul lor alte instrucțiuni. Instrucțiunile conțin de obicei expresii, care la rândul lor pot fi construite din expresii mai mici.

Dacă pui instrucțiunile una după alta, obții un program care se execută de sus în jos. Poți introduce abateri în fluxul de control folosind instrucțiuni condiționale (`if`, `else` și `switch`) și bucle (`while`, `do` și `for`).

Variabilele pot fi folosite ca să pui bucăți de date sub un nume și sunt utile ca să urmărești starea programului. Mediul e setul de variabile definite. Sistemele JavaScript pun mereu în mediul tău o serie de variabile standard utile.

Funcțiile sunt valori speciale care încapsulează o bucată de program. Le poți invoca scriind `functionName(argument1, argument2)`. Un astfel de apel de funcție e o expresie și poate produce o valoare.

## Exerciții {#exercises}

Dacă nu ești sigur cum să-ți testezi soluțiile la exerciții, uită-te în [introducere](introduction.md).

Fiecare exercițiu începe cu descrierea unei probleme. Citește descrierea și încearcă să rezolvi exercițiul. Dacă dai de probleme, poți citi indiciile de după exercițiu. Găsești soluțiile complete ale exercițiilor online, la [*https://eloquentjavascript.net/code*](https://eloquentjavascript.net/code#2). Dacă vrei să înveți ceva din exerciții, îți recomand să te uiți la soluții doar după ce ai rezolvat exercițiul sau măcar după ce te-ai luptat cu el destul de mult și de serios cât să te doară puțin capul.

### Un triunghi cu bucle {#looping-a-triangle}

Scrie o buclă care face șapte apeluri la `console.log` ca să afișeze triunghiul următor:

```text
#
##
###
####
#####
######
#######
```

Poate fi util să știi că afli lungimea unui string scriind `.length` după el.

```javascript
let abc = "abc";
console.log(abc.length);
// → 3
```

> [!TIP] Indicii
>
> Poți începe cu un program care afișează numerele de la 1 la 7, pe care îl obții făcând câteva modificări [exemplului care afișa numerele pare](#while-and-do-loops), dat mai devreme în capitol, acolo unde a fost prezentată bucla `for`.
>
> Acum gândește-te la echivalența dintre numere și stringurile de caractere diez. Poți trece de la 1 la 2 adunând 1 (`+= 1`). Poți trece de la `"#"` la `"##"` adăugând un caracter (`+= "#"`). Astfel, soluția ta poate urma îndeaproape programul care afișează numere.

### FizzBuzz {#fizzbuzz}

Scrie un program care folosește `console.log` ca să afișeze toate numerele de la 1 la 100, cu două excepții. Pentru numerele divizibile cu 3, afișează `"Fizz"` în locul numărului, iar pentru numerele divizibile cu 5 (și nu cu 3), afișează în schimb `"Buzz"`.

După ce asta merge, modifică programul ca să afișeze `"FizzBuzz"` pentru numerele divizibile atât cu 3, cât și cu 5 (și să afișeze în continuare `"Fizz"` sau `"Buzz"` pentru numerele divizibile doar cu unul dintre ele).

(Aceasta e de fapt o întrebare de interviu despre care se spune că elimină un procent important din candidații la posturi de programator. Așa că, dacă ai rezolvat-o, valoarea ta pe piața muncii tocmai a crescut.)

> [!TIP] Indicii
>
> Parcurgerea numerelor e clar o treabă pentru o buclă, iar alegerea a ce să afișezi e o chestiune de execuție condiționată. Amintește-ți trucul cu operatorul rest (`%`), prin care verifici dacă un număr e divizibil cu alt număr (are restul zero).
>
> În prima versiune, pentru fiecare număr sunt trei rezultate posibile, așa că va trebui să faci un lanț `if`/`else if`/`else`.
>
> A doua versiune a programului are o soluție directă și una isteață. Soluția simplă e să adaugi încă o „ramură” condițională, care să testeze exact condiția dată. Pentru soluția isteață, construiește un string care conține cuvântul sau cuvintele de afișat și afișează fie acest cuvânt, fie numărul dacă nu e niciun cuvânt, eventual folosind cu pricepere operatorul `||`.

### Tabla de șah {#chessboard}

Scrie un program care creează un string ce reprezintă o grilă de 8×8, folosind caractere de linie nouă ca să despartă liniile. În fiecare poziție a grilei e fie un spațiu, fie un caracter „#”. Caracterele trebuie să formeze o tablă de șah.

Dacă dai acest string lui `console.log`, ar trebui să vezi ceva de genul acesta:

```text
 # # # #
# # # # 
 # # # #
# # # # 
 # # # #
# # # # 
 # # # #
# # # # 
```

Când ai un program care generează acest model, definește o variabilă `size = 8` și schimbă programul astfel încât să meargă pentru orice `size`, afișând o grilă cu lățimea și înălțimea date.

> [!TIP] Indicii
>
> Poți construi stringul pornind de la unul gol (`""`) și adăugând caractere iar și iar. Un caracter de linie nouă se scrie `"\n"`.
>
> Ca să lucrezi în două dimensiuni, vei avea nevoie de o buclă în altă buclă. Pune acolade în jurul corpurilor ambelor bucle, ca să vezi ușor unde încep și unde se termină. Încearcă să indentezi corect aceste corpuri. Ordinea buclelor trebuie să urmeze ordinea în care construim stringul (linie cu linie, de la stânga la dreapta, de sus în jos). Așa că bucla exterioară se ocupă de linii, iar bucla interioară de caracterele de pe o linie.
>
> Vei avea nevoie de două variabile ca să urmărești progresul. Ca să știi dacă pui un spațiu sau un diez într-o anumită poziție, poți verifica dacă suma celor două contoare e pară (`% 2`).
>
> Încheierea unei linii prin adăugarea unui caracter de linie nouă trebuie să se facă după ce linia a fost construită, așa că fă asta după bucla interioară, dar în bucla exterioară.

[Rulează exemplele online](https://eloquentjavascript.net/02_program_structure.html)
