# Funcții {#functions}

> Oamenii cred că informatica e arta geniilor, dar realitatea e de fapt pe dos: doar mulți oameni care fac lucruri ce se clădesc unele pe altele, ca un zid din pietre mărunte.
>
> Donald Knuth

![Ilustrație cu frunze de ferigă în formă de fractal, cu albine în fundal](pictures/chapter_picture_3.jpg)

Funcțiile sunt una dintre cele mai importante unelte din programarea în JavaScript. Ideea de a împacheta o bucată de program într-o valoare are multe folosințe. Ne dă un fel de a structura programe mai mari, de a reduce repetiția, de a lega nume de subprograme și de a izola aceste subprograme unele de altele.

Cea mai evidentă folosire a funcțiilor e să definești vocabular nou. Să inventezi cuvinte noi într-un text obișnuit e de obicei un stil prost, dar în programare e indispensabil.

Un vorbitor adult obișnuit de engleză are în vocabular cam 20.000 de cuvinte. Puține limbaje de programare vin cu 20.000 de comenzi incluse. Iar vocabularul care *este* disponibil tinde să fie definit mai precis, deci mai puțin flexibil, decât în limbajul oamenilor. De aceea, *trebuie* să introducem cuvinte noi, ca să nu ajungem să ne exprimăm mult prea lung.

## Definirea unei funcții {#defining-a-function}

Definiția unei funcții e o variabilă obișnuită, a cărei valoare e o funcție. De exemplu, codul acesta definește `square` ca să se refere la o funcție care calculează pătratul unui număr dat:

```javascript
const square = function(x) {
  return x * x;
};

console.log(square(12));
// → 144
```

O funcție se creează cu o expresie care începe cu cuvântul cheie `function`. Funcțiile au un set de *parametri* (în cazul acesta, doar `x`) și un *corp*, care conține instrucțiunile ce trebuie executate când funcția e apelată. Corpul unei funcții create astfel trebuie pus mereu între acolade, chiar și când e format dintr-o singură instrucțiune.

O funcție poate avea mai mulți parametri sau niciunul. În exemplul următor, `makeNoise` nu are niciun parametru în listă, pe când `roundTo` (care rotunjește `n` la cel mai apropiat multiplu al lui `step`) are doi:

```javascript
const makeNoise = function() {
  console.log("Pling!");
};

makeNoise();
// → Pling!

const roundTo = function(n, step) {
  let remainder = n % step;
  return n - remainder + (remainder < step / 2 ? 0 : step);
};

console.log(roundTo(23, 10));
// → 20
```

Unele funcții, ca `roundTo` și `square`, produc o valoare, iar altele nu, ca `makeNoise`, al cărei singur rezultat e un efect secundar. O instrucțiune `return` stabilește valoarea pe care o returnează funcția. Când fluxul de control dă peste o astfel de instrucțiune, sare imediat afară din funcția curentă și îi dă valoarea returnată codului care a apelat funcția. Un cuvânt cheie `return` fără nicio expresie după el face ca funcția să returneze `undefined`. Funcțiile care nu au deloc o instrucțiune `return`, ca `makeNoise`, returnează tot `undefined`.

Parametrii unei funcții se poartă ca niște variabile obișnuite, dar valorile lor de început le dă *apelantul* funcției, nu codul din funcția însăși.

## Variabile și scope-uri {#bindings-and-scopes}

Fiecare variabilă are un *scope* (domeniul de vizibilitate), adică partea din program în care variabila se vede. Pentru variabilele definite în afara oricărei funcții, oricărui bloc sau modul (vezi [Capitolul 10](modules.md)), scope-ul e tot programul. Te poți referi la astfel de variabile oriunde vrei. Ele se numesc *globale*.

Variabilele create pentru parametrii unei funcții sau declarate în interiorul unei funcții pot fi folosite doar în acea funcție, așa că se numesc variabile *locale*. De fiecare dată când funcția e apelată, se creează instanțe noi ale acestor variabile. Asta oferă o anumită izolare între funcții. Fiecare apel de funcție se petrece în propria lui lume mică (mediul lui local) și poate fi înțeles de multe ori fără să știi prea multe despre ce se întâmplă în mediul global.

Variabilele declarate cu `let` și `const` sunt de fapt locale pentru *blocul* în care sunt declarate, așa că, dacă creezi una în interiorul unei bucle, codul dinainte și de după buclă n-o poate „vedea”. În JavaScript-ul de dinainte de 2015, doar funcțiile creau scope-uri noi, așa că variabilele în stil vechi, create cu cuvântul cheie `var`, se văd în toată funcția în care apar sau în tot scope-ul global, dacă nu sunt într-o funcție.

```javascript
let x = 10;   // global
if (true) {
  let y = 20; // local to block
  var z = 30; // also global
}
```

Fiecare scope se poate „uita afară”, în scope-ul din jurul lui, așa că `x` se vede în interiorul blocului din exemplu. Excepția e când mai multe variabile au același nume. În cazul acesta, codul o poate vedea doar pe cea mai din interior. De exemplu, când codul din funcția `halve` se referă la `n`, vede `n`-ul *lui*, nu `n`-ul global.

```javascript
const halve = function(n) {
  return n / 2;
};

let n = 10;
console.log(halve(100));
// → 50
console.log(n);
// → 10
```

## Scope-uri imbricate {#nested-scope}

JavaScript nu face diferența doar între variabile globale și locale. Blocurile și funcțiile pot fi create în interiorul altor blocuri și funcții, ceea ce dă mai multe niveluri de localitate.

De exemplu, funcția aceasta, care afișează ingredientele necesare pentru o porție de hummus, are o altă funcție în interiorul ei:

```javascript
const hummus = function(factor) {
  const ingredient = function(amount, unit, name) {
    let ingredientAmount = amount * factor;
    if (ingredientAmount > 1) {
      unit += "s";
    }
    console.log(`${ingredientAmount} ${unit} ${name}`);
  };
  ingredient(1, "can", "chickpeas");
  ingredient(0.25, "cup", "tahini");
  ingredient(0.25, "cup", "lemon juice");
  ingredient(1, "clove", "garlic");
  ingredient(2, "tablespoon", "olive oil");
  ingredient(0.5, "teaspoon", "cumin");
};
```

Codul din funcția `ingredient` poate vedea variabila `factor` din funcția exterioară, dar variabilele ei locale, ca `unit` sau `ingredientAmount`, nu se văd în funcția exterioară.

Setul de variabile vizibile într-un bloc e stabilit de locul acelui bloc în textul programului. Fiecare scope local poate vedea și toate scope-urile locale care îl conțin, iar toate scope-urile pot vedea scope-ul global. Acest fel de a stabili vizibilitatea variabilelor se numește *scope lexical* (lexical scoping).

## Funcțiile ca valori {#functions-as-values}

O variabilă care ține o funcție se poartă de obicei pur și simplu ca un nume pentru o anumită bucată din program. O astfel de variabilă e definită o singură dată și nu mai e schimbată niciodată. Asta face ușor să confunzi funcția cu numele ei.

Dar cele două sunt diferite. O valoare de tip funcție poate face tot ce pot face și celelalte valori. O poți folosi în orice expresie, nu doar s-o apelezi. Poți păstra o valoare de tip funcție într-o variabilă nouă, o poți da ca argument unei funcții și așa mai departe. La fel, o variabilă care ține o funcție e tot o variabilă obișnuită și, dacă nu e constantă, poate primi o valoare nouă, așa:

```javascript
let launchMissiles = function() {
  missileSystem.launch("now");
};
if (safeMode) {
  launchMissiles = function() {/* do nothing */};
}
```

În [Capitolul 5](higher-order-functions.md) vom vorbi despre lucrurile interesante pe care le putem face dând valori de tip funcție altor funcții.

## Notația cu declarație {#declaration-notation}

Există un fel puțin mai scurt de a crea o variabilă care ține o funcție. Când cuvântul cheie `function` e folosit la începutul unei instrucțiuni, funcționează altfel:

```javascript
function square(x) {
  return x * x;
}
```

Aceasta e o *declarație* de funcție. Instrucțiunea definește variabila `square` și o face să arate spre funcția dată. Se scrie puțin mai ușor și nu cere punct și virgulă după funcție.

Această formă de definire a funcțiilor are o subtilitate.

```javascript
console.log("The future says:", future());

function future() {
  return "You'll never have flying cars";
}
```

Codul de mai sus merge, deși funcția e definită *sub* codul care o folosește. Declarațiile de funcții nu fac parte din fluxul de control obișnuit, de sus în jos. Ele sunt mutate, conceptual, la începutul scope-ului lor și pot fi folosite de tot codul din acel scope. Asta e uneori util, pentru că îți dă libertatea să ordonezi codul cum ți se pare cel mai clar, fără să-ți faci griji că trebuie să definești toate funcțiile înainte să fie folosite.

## Arrow functions {#arrow-functions}

Există și o a treia notație pentru funcții, care arată foarte diferit de celelalte. În loc de cuvântul cheie `function`, folosește o săgeată (`=>`) formată dintr-un semn egal și un semn „mai mare” (să nu fie confundată cu operatorul „mai mare sau egal”, care se scrie `>=`):

```javascript
const roundTo = (n, step) => {
  let remainder = n % step;
  return n - remainder + (remainder < step / 2 ? 0 : step);
};
```

Săgeata vine *după* lista de parametri și e urmată de corpul funcției. Ea spune ceva de genul „inputul acesta (parametrii) produce rezultatul acesta (corpul)”.

Când există un singur parametru, poți să nu mai pui parantezele din jurul listei de parametri. Dacă în corp e o singură expresie, nu un bloc între acolade, funcția va returna acea expresie. Așa că aceste două definiții ale lui `square` fac același lucru:

```javascript
const square1 = (x) => { return x * x; };
const square2 = x => x * x;
```

Când un arrow function (o funcție săgeată) nu are deloc parametri, lista lui de parametri e doar o pereche de paranteze goale.

```javascript
const horn = () => {
  console.log("Toot");
};
```

Nu există un motiv profund pentru care limbajul are și arrow functions, și expresii `function`. În afară de un mic detaliu, despre care vom vorbi în [Capitolul 6](the-secret-life-of-objects.md), ele fac același lucru. Arrow functions au fost adăugate în 2015, mai ales ca să poți scrie expresii mici de funcții într-un fel mai puțin vorbăreț. Le vom folosi des în [Capitolul 5](higher-order-functions.md).

## Stiva de apeluri {#the-call-stack}

Felul în care fluxul de control trece prin funcții e cam complicat. Hai să ne uităm mai de aproape la el. Iată un program simplu care face câteva apeluri de funcții:

```javascript
function greet(who) {
  console.log("Hello " + who);
}
greet("Harry");
console.log("Bye");
```

O rulare a acestui program arată cam așa: apelul lui `greet` face ca fluxul de control să sară la începutul acelei funcții (linia 2). Funcția apelează `console.log`, care preia controlul, își face treaba și apoi dă controlul înapoi liniei 2. Acolo ajunge la sfârșitul funcției `greet`, așa că se întoarce în locul care a apelat-o, linia 4. Linia de după ea apelează din nou `console.log`. După ce acesta se întoarce, programul ajunge la sfârșit.

Am putea arăta schematic fluxul de control așa:

```text
not in function
  in greet
    in console.log
  in greet
not in function
  in console.log
not in function
```

Pentru că o funcție trebuie să sară înapoi în locul care a apelat-o când se termină, calculatorul trebuie să țină minte contextul din care s-a făcut apelul. Într-un caz, `console.log` trebuie să se întoarcă la funcția `greet` când termină. În celălalt caz, se întoarce la sfârșitul programului.

Locul în care calculatorul păstrează acest context e *stiva de apeluri* (call stack). De fiecare dată când e apelată o funcție, contextul curent e pus în vârful acestei stive. Când o funcție se termină, ea scoate contextul din vârful stivei și îl folosește ca să continue execuția.

Păstrarea acestei stive cere spațiu în memoria calculatorului. Când stiva crește prea mult, calculatorul va eșua cu un mesaj de genul „out of stack space” (nu mai e spațiu pe stivă) sau „too much recursion” (prea multă recursivitate). Codul următor arată asta punându-i calculatorului o întrebare foarte grea, care duce la un du-te-vino nesfârșit între două funcții. Sau, mai bine zis, *ar fi* nesfârșit, dacă calculatorul ar avea o stivă infinită. Așa cum stau lucrurile, vom rămâne fără spațiu sau, cum se spune, vom „arunca stiva în aer” (blow the stack).

```javascript
function chicken() {
  return egg();
}
function egg() {
  return chicken();
}
console.log(chicken() + " came first.");
// → ??
```

## Argumente opționale {#optional-arguments}

Codul următor e permis și se execută fără nicio problemă:

```javascript
function square(x) { return x * x; }
console.log(square(4, true, "hedgehog"));
// → 16
```

Am definit `square` cu un singur parametru. Totuși, când o apelăm cu trei, limbajul nu se plânge. Ignoră argumentele în plus și calculează pătratul primului.

JavaScript e extrem de îngăduitor cu numărul de argumente pe care le poți da unei funcții. Dacă dai prea multe, cele în plus sunt ignorate. Dacă dai prea puține, parametrii care lipsesc primesc valoarea `undefined`.

Partea proastă e că se poate întâmpla (ba chiar e probabil) să dai din greșeală un număr greșit de argumente unor funcții. Și nimeni nu-ți va spune asta. Partea bună e că poți folosi acest comportament ca să lași o funcție să fie apelată cu un număr diferit de argumente. De exemplu, funcția `minus` de mai jos încearcă să imite operatorul `-`, lucrând fie cu un argument, fie cu două:

```javascript
function minus(a, b) {
  if (b === undefined) return -a;
  else return a - b;
}

console.log(minus(10));
// → -10
console.log(minus(10, 5));
// → 5
```

Dacă scrii un operator `=` după un parametru, urmat de o expresie, valoarea acelei expresii va lua locul argumentului atunci când el nu e dat. De exemplu, această versiune a lui `roundTo` face al doilea argument opțional. Dacă nu-l dai sau dai valoarea `undefined`, va fi implicit unu:

```javascript
function roundTo(n, step = 1) {
  let remainder = n % step;
  return n - remainder + (remainder < step / 2 ? 0 : step);
};

console.log(roundTo(4.5));
// → 5
console.log(roundTo(4.5, 2));
// → 4
```

[Capitolul următor](data-structures-objects-and-arrays.md#rest-parameters) va prezenta un fel prin care corpul unei funcții poate ajunge la toată lista de argumente pe care le-a primit. Asta e util, pentru că îi permite unei funcții să accepte oricâte argumente. De exemplu, `console.log` face asta și afișează toate valorile pe care le primește:

```javascript
console.log("C", "O", 2);
// → C O 2
```

## Closure {#closure}

Faptul că poți trata funcțiile ca valori, împreună cu faptul că variabilele locale sunt create din nou la fiecare apel al unei funcții, ridică o întrebare interesantă: ce se întâmplă cu variabilele locale când apelul de funcție care le-a creat nu mai e activ?

Codul următor arată un exemplu. Definește o funcție, `wrapValue`, care creează o variabilă locală. Apoi returnează o funcție care folosește și returnează această variabilă locală.

```javascript
function wrapValue(n) {
  let local = n;
  return () => local;
}

let wrap1 = wrapValue(1);
let wrap2 = wrapValue(2);
console.log(wrap1());
// → 1
console.log(wrap2());
// → 2
```

Asta e permis și merge cum ai spera. Ambele instanțe ale variabilei pot fi încă folosite. Situația arată bine faptul că variabilele locale sunt create din nou la fiecare apel și că apelurile diferite nu se încurcă unul pe altul în variabilele lor locale.

Această posibilitate, de a te referi la o anumită instanță a unei variabile locale dintr-un scope din jur, se numește *closure*. O funcție care se referă la variabile din scope-urile locale din jurul ei se numește *un* closure. Acest comportament nu doar că te scapă de grija cât trăiesc variabilele, dar face posibil și să folosești valorile de tip funcție în feluri creative.

Cu o mică schimbare, putem transforma exemplul de mai sus într-un fel de a crea funcții care înmulțesc cu orice număr.

```javascript
function multiplier(factor) {
  return number => number * factor;
}

let twice = multiplier(2);
console.log(twice(5));
// → 10
```

Variabila `local` scrisă explicit în exemplul cu `wrapValue` nu e chiar necesară, pentru că un parametru e el însuși o variabilă locală.

Să gândești programele așa cere puțină practică. Un model mental bun e să-ți imaginezi că valorile de tip funcție conțin atât codul din corpul lor, cât și mediul în care au fost create. Când e apelată, funcția vede în corpul ei mediul în care a fost creată, nu mediul din care e apelată.

În exemplul de mai sus, `multiplier` e apelată și creează un mediu în care parametrul ei `factor` are valoarea 2. Valoarea de tip funcție pe care o returnează, păstrată în `twice`, ține minte acest mediu, așa că atunci când e apelată, își înmulțește argumentul cu 2.

## Recursivitate {#recursion}

E perfect în regulă ca o funcție să se apeleze pe ea însăși, cât timp n-o face de atâtea ori încât să depășească stiva. O funcție care se apelează pe ea însăși se numește *recursivă*. Recursivitatea permite ca unele funcții să fie scrise într-un alt stil. Ia, de exemplu, această funcție `power`, care face același lucru ca operatorul `**` (ridicarea la putere):

```javascript
function power(base, exponent) {
  if (exponent == 0) {
    return 1;
  } else {
    return base * power(base, exponent - 1);
  }
}

console.log(power(2, 3));
// → 8
```

Asta e destul de aproape de felul în care matematicienii definesc ridicarea la putere și, s-ar putea spune, descrie ideea mai clar decât bucla pe care am folosit-o în [Capitolul 2](program-structure.md). Funcția se apelează pe ea însăși de mai multe ori, cu exponenți tot mai mici, ca să obțină înmulțirea repetată.

Totuși, această implementare are o problemă: în implementările obișnuite de JavaScript, e de vreo trei ori mai lentă decât o versiune cu o buclă `for`. Să treci printr-o buclă simplă costă în general mai puțin decât să apelezi o funcție de mai multe ori.

Dilema vitezei contra eleganței e una interesantă. O poți vedea ca pe un fel de continuum între a fi prietenos cu oamenii și a fi prietenos cu mașina. Aproape orice program poate fi făcut mai rapid dacă îl faci mai mare și mai încâlcit. Programatorul trebuie să găsească un echilibru potrivit.

În cazul funcției `power`, o versiune mai puțin elegantă (cu buclă) e totuși destul de simplă și ușor de citit. Nu prea are sens s-o înlocuiești cu o funcție recursivă. De multe ori însă, un program lucrează cu idei atât de complexe încât e util să renunți la o parte din eficiență ca să faci programul mai simplu.

Grija pentru eficiență te poate distrage. E încă un factor care complică proiectarea programului, iar când faci ceva care e deja greu, încă o grijă în plus te poate paraliza.

De aceea, în general ar trebui să începi prin a scrie ceva corect și ușor de înțeles. Dacă îți faci griji că e prea lent (de obicei nu e, pentru că cea mai mare parte a codului pur și simplu nu e executată destul de des încât să dureze vreun timp semnificativ), poți măsura după aceea și îl poți îmbunătăți dacă e nevoie.

Recursivitatea nu e mereu doar o alternativă ineficientă la bucle. Unele probleme chiar se rezolvă mai ușor cu recursivitate decât cu bucle. Cel mai des sunt probleme care cer să explorezi sau să prelucrezi mai multe „ramuri”, iar fiecare dintre ele se poate ramifica din nou în și mai multe ramuri.

Gândește-te la acest puzzle: dacă pornești de la numărul 1 și, la fiecare pas, fie aduni 5, fie înmulțești cu 3, poți obține o mulțime infinită de numere. Cum ai scrie o funcție care, primind un număr, încearcă să găsească un șir de astfel de adunări și înmulțiri care produce acel număr? De exemplu, la numărul 13 se poate ajunge înmulțind întâi cu 3 și apoi adunând 5 de două ori, pe când la numărul 15 nu se poate ajunge deloc.

Iată o soluție recursivă:

```javascript
function findSolution(target) {
  function find(current, history) {
    if (current == target) {
      return history;
    } else if (current > target) {
      return null;
    } else {
      return find(current + 5, `(${history} + 5)`) ??
             find(current * 3, `(${history} * 3)`);
    }
  }
  return find(1, "1");
}

console.log(findSolution(24));
// → (((1 * 3) + 5) * 3)
```

Reține că acest program nu găsește neapărat cel mai *scurt* șir de operații. Se mulțumește când găsește orice șir.

E în regulă dacă nu vezi imediat cum funcționează codul acesta. Hai să-l luăm pas cu pas, pentru că e un exercițiu excelent de gândire recursivă.

Funcția interioară `find` e cea care face recursivitatea propriu-zisă. Primește două argumente: numărul curent și un string care ține minte cum am ajuns la acest număr. Dacă găsește o soluție, returnează un string care arată cum ajungi la țintă. Dacă nu găsește nicio soluție pornind de la acest număr, returnează `null`.

Pentru asta, funcția face una din trei acțiuni. Dacă numărul curent e numărul țintă, istoricul curent e un fel de a ajunge la acea țintă, așa că e returnat. Dacă numărul curent e mai mare decât ținta, nu are sens să explorăm mai departe această ramură, pentru că și adunarea, și înmulțirea doar vor face numărul mai mare, așa că returnează `null`. În sfârșit, dacă suntem încă sub numărul țintă, funcția încearcă ambele drumuri posibile care pornesc de la numărul curent, apelându-se pe ea însăși de două ori, o dată pentru adunare și o dată pentru înmulțire. Dacă primul apel returnează ceva care nu e `null`, acel rezultat e returnat. Altfel, e returnat rezultatul celui de-al doilea apel, indiferent dacă e un string sau `null`.

Ca să înțelegem mai bine cum obține funcția efectul pe care îl căutăm, hai să ne uităm la toate apelurile lui `find` făcute când căutăm o soluție pentru numărul 13:

```text
find(1, "1")
  find(6, "(1 + 5)")
    find(11, "((1 + 5) + 5)")
      find(16, "(((1 + 5) + 5) + 5)")
        too big
      find(33, "(((1 + 5) + 5) * 3)")
        too big
    find(18, "((1 + 5) * 3)")
      too big
  find(3, "(1 * 3)")
    find(8, "((1 * 3) + 5)")
      find(13, "(((1 * 3) + 5) + 5)")
        found!
```

Indentarea arată adâncimea stivei de apeluri. Prima dată când e apelată `find`, funcția începe prin a se apela pe ea însăși ca să exploreze soluția care începe cu `(1 + 5)`. Acel apel va continua recursiv ca să exploreze *fiecare* continuare a soluției care dă un număr mai mic sau egal cu numărul țintă. Pentru că nu găsește una care să nimerească ținta, returnează `null` înapoi primului apel. Acolo, operatorul `??` face să aibă loc apelul care explorează `(1 * 3)`. Această căutare are mai mult noroc. Primul ei apel recursiv, prin încă *un* apel recursiv, dă peste numărul țintă. Acel apel cel mai din interior returnează un string, iar fiecare operator `??` din apelurile intermediare dă mai departe acel string, iar la final se returnează soluția.

## Cum cresc funcțiile {#growing-functions}

Există două feluri mai mult sau mai puțin naturale prin care funcțiile apar în programe.

Primul e când te trezești că scrii de mai multe ori cod asemănător. Ai prefera să nu faci asta, pentru că mai mult cod înseamnă mai mult loc în care să se ascundă greșeli și mai mult material de citit pentru cei care încearcă să înțeleagă programul. Așa că iei funcționalitatea repetată, îi găsești un nume bun și o pui într-o funcție.

Al doilea e când îți dai seama că ai nevoie de o funcționalitate pe care n-ai scris-o încă și care pare să merite o funcție a ei. Începi prin a da un nume funcției, apoi îi scrii corpul. Poate chiar începi să scrii cod care folosește funcția înainte s-o definești efectiv.

Cât de greu îți e să găsești un nume bun pentru o funcție arată bine cât de clară e ideea pe care încerci s-o împachetezi. Hai să luăm un exemplu.

Vrem să scriem un program care afișează două numere: numărul de vaci și numărul de găini de la o fermă, cu cuvintele `Cows` și `Chickens` după ele și cu zerouri puse în fața ambelor numere, ca să aibă mereu trei cifre:

```text
007 Cows
011 Chickens
```

Asta cere o funcție cu două argumente, numărul de vaci și numărul de găini. Hai să ne apucăm de scris cod.

```javascript
function printFarmInventory(cows, chickens) {
  let cowString = String(cows);
  while (cowString.length < 3) {
    cowString = "0" + cowString;
  }
  console.log(`${cowString} Cows`);
  let chickenString = String(chickens);
  while (chickenString.length < 3) {
    chickenString = "0" + chickenString;
  }
  console.log(`${chickenString} Chickens`);
}
printFarmInventory(7, 11);
```

Dacă scrii `.length` după o expresie de tip string, obții lungimea acelui string. Astfel, buclele `while` tot adaugă zerouri în fața stringurilor cu numere până când au cel puțin trei caractere.

Misiune îndeplinită! Dar exact când suntem pe cale să-i trimitem fermierei codul (împreună cu o factură zdravănă), ne sună și ne spune că a început să crească și porci și dacă n-am putea, vă rog frumos, să extindem programul ca să afișeze și porcii.

Sigur că putem. Dar exact când suntem pe cale să copiem și să lipim încă o dată acele patru linii, ne oprim și ne gândim din nou. Trebuie să existe o cale mai bună. Iată o primă încercare:

```javascript
function printZeroPaddedWithLabel(number, label) {
  let numberString = String(number);
  while (numberString.length < 3) {
    numberString = "0" + numberString;
  }
  console.log(`${numberString} ${label}`);
}

function printFarmInventory(cows, chickens, pigs) {
  printZeroPaddedWithLabel(cows, "Cows");
  printZeroPaddedWithLabel(chickens, "Chickens");
  printZeroPaddedWithLabel(pigs, "Pigs");
}

printFarmInventory(7, 11, 3);
```

Merge! Dar numele acela, `printZeroPaddedWithLabel`, e puțin stângaci. Amestecă trei lucruri (afișarea, completarea cu zerouri și adăugarea unei etichete) într-o singură funcție.

În loc să scoatem în bloc partea repetată din program, hai să încercăm să alegem o singură *idee*:

```javascript
function zeroPad(number, width) {
  let string = String(number);
  while (string.length < width) {
    string = "0" + string;
  }
  return string;
}

function printFarmInventory(cows, chickens, pigs) {
  console.log(`${zeroPad(cows, 3)} Cows`);
  console.log(`${zeroPad(chickens, 3)} Chickens`);
  console.log(`${zeroPad(pigs, 3)} Pigs`);
}

printFarmInventory(7, 16, 3);
```

O funcție cu un nume frumos și clar, ca `zeroPad`, îi face mai ușor celui care citește codul să-și dea seama ce face. O astfel de funcție e utilă și în mai multe situații, nu doar în acest program. De exemplu, ai putea s-o folosești ca să afișezi tabele de numere frumos aliniate.

Cât de deșteaptă și de versatilă *ar trebui* să fie funcția noastră? Am putea scrie orice, de la o funcție teribil de simplă, care doar completează un număr până la trei caractere, până la un sistem complicat și general de formatare a numerelor, care se descurcă cu numere cu zecimale, numere negative, alinierea virgulelor zecimale, completarea cu alte caractere și așa mai departe.

Un principiu util e să nu adaugi isteții decât dacă ești absolut sigur că vei avea nevoie de ele. Poate fi tentant să scrii „framework-uri” generale pentru fiecare bucățică de funcționalitate pe care o întâlnești. Rezistă tentației. Nu vei termina nicio treabă reală. Vei fi prea ocupat să scrii cod pe care nu-l folosești niciodată.

## Funcții și efecte secundare {#functions-and-side-effects}

Funcțiile pot fi împărțite, în mare, în cele apelate pentru efectele lor secundare și cele apelate pentru valoarea pe care o returnează (deși se poate și ca o funcție să aibă efecte secundare, și să returneze o valoare).

Prima funcție ajutătoare din exemplul cu ferma, `printZeroPaddedWithLabel`, e apelată pentru efectul ei secundar: afișează o linie. A doua versiune, `zeroPad`, e apelată pentru valoarea pe care o returnează. Nu e o coincidență că a doua e utilă în mai multe situații decât prima. Funcțiile care creează valori se combină mai ușor în feluri noi decât funcțiile care produc direct efecte secundare.

O funcție *pură* e un anumit fel de funcție care produce valori și care nu doar că nu are efecte secundare, dar nici nu se bazează pe efectele secundare ale altui cod. De exemplu, nu citește variabile globale a căror valoare s-ar putea schimba. O funcție pură are proprietatea plăcută că, apelată cu aceleași argumente, produce mereu aceeași valoare (și nu face nimic altceva). Un apel al unei astfel de funcții poate fi înlocuit cu valoarea pe care o returnează fără să se schimbe sensul codului. Când nu ești sigur că o funcție pură merge corect, o poți testa pur și simplu apelând-o și știi că, dacă merge în acel context, va merge în orice context. Funcțiile care nu sunt pure cer de obicei mai multă schelărie ca să le testezi.

Totuși, nu trebuie să te simți prost când scrii funcții care nu sunt pure. Efectele secundare sunt adesea utile. Nu există, de exemplu, niciun fel de a scrie o versiune pură a lui `console.log`, iar `console.log` e bine că există. Unele operații sunt și mai ușor de exprimat eficient când folosim efecte secundare.

## Rezumat {#summary}

Acest capitol te-a învățat cum să-ți scrii propriile funcții. Cuvântul cheie `function`, folosit ca expresie, poate crea o valoare de tip funcție. Ca instrucțiune, poate fi folosit ca să declare o variabilă și să-i dea o funcție ca valoare. Arrow functions sunt încă un fel de a crea funcții.

```javascript
// Define f to hold a function value
const f = function(a) {
  console.log(a + 2);
};

// Declare g to be a function
function g(a, b) {
  return a * b * 3.5;
}

// A less verbose function value
let h = a => a % 3;
```

O parte esențială din înțelegerea funcțiilor e înțelegerea scope-urilor. Fiecare bloc creează un scope nou. Parametrii și variabilele declarate într-un anumit scope sunt locale și nu se văd din afară. Variabilele declarate cu `var` se poartă altfel. Ele ajung în cel mai apropiat scope de funcție sau în scope-ul global.

E util să împarți în funcții diferite treburile pe care le face programul tău. Nu va trebui să te repeți la fel de mult, iar funcțiile pot ajuta la organizarea unui program, grupând codul în bucăți care fac lucruri anume.

## Exerciții {#exercises}

### Minimul {#minimum}

[Capitolul anterior](program-structure.md#return-values) a prezentat funcția standard `Math.min`, care returnează cel mai mic dintre argumentele ei. Acum putem scrie singuri o funcție de felul acesta. Definește funcția `min`, care primește două argumente și returnează minimul lor.

> [!TIP] Indicii
>
> Dacă îți e greu să pui acoladele și parantezele la locul potrivit ca să obții o definiție de funcție validă, începe prin a copia unul dintre exemplele din acest capitol și modifică-l.
>
> O funcție poate conține mai multe instrucțiuni `return`.

### Recursivitate {#recursion-1}

Am văzut că putem folosi `%` (operatorul rest) ca să testăm dacă un număr e par sau impar, folosind `% 2` ca să vedem dacă se împarte la doi. Iată un alt fel de a defini dacă un număr întreg pozitiv e par sau impar:

- Zero e par.

- Unu e impar.

- Pentru orice alt număr *N*, paritatea lui e aceeași cu a lui *N* - 2.

Definește o funcție recursivă `isEven` care corespunde acestei descrieri. Funcția ar trebui să primească un singur parametru (un număr întreg, pozitiv) și să returneze o valoare booleană.

Testeaz-o pe 50 și pe 75. Vezi cum se poartă cu -1. De ce? Te poți gândi la un fel de a repara asta?

> [!TIP] Indicii
>
> Funcția ta va arăta probabil cam ca funcția interioară `find` din [exemplul](#recursion) recursiv `findSolution` din acest capitol, cu un lanț `if`/`else if`/`else` care testează care dintre cele trei cazuri se aplică. Ultimul `else`, care corespunde celui de-al treilea caz, face apelul recursiv. Fiecare ramură ar trebui să conțină o instrucțiune `return` sau să aibă grijă în alt fel ca o anumită valoare să fie returnată.
>
> Când primește un număr negativ, funcția se va apela recursiv iar și iar, dându-și un număr tot mai negativ, și astfel se va îndepărta tot mai mult de returnarea unui rezultat. Până la urmă va rămâne fără spațiu pe stivă și se va opri.

### Număratul boabelor (bean counting) {#bean-counting}

Poți obține al *N*-lea caracter, sau literă, dintr-un string scriind `[N]` după string (de exemplu, `string[2]`). Valoarea obținută va fi un string care conține un singur caracter (de exemplu, `"b"`). Primul caracter are poziția 0, așa că ultimul se găsește la poziția `string.length - 1`. Cu alte cuvinte, un string de două caractere are lungimea 2, iar caracterele lui au pozițiile 0 și 1.

Scrie o funcție numită `countBs`, care primește un string ca singur argument și returnează un număr care arată câte caractere B mare sunt în string.

Apoi scrie o funcție numită `countChar`, care se poartă ca `countBs`, doar că primește un al doilea argument, care arată caracterul ce trebuie numărat (în loc să numere doar caracterele B mare). Rescrie `countBs` ca să folosească această funcție nouă.

> [!TIP] Indicii
>
> Funcția ta va avea nevoie de o buclă care se uită la fiecare caracter din string. Poate merge cu un index de la zero până la unu mai puțin decât lungimea lui (`< string.length`). Dacă caracterul de la poziția curentă e același cu cel pe care îl caută funcția, adună 1 la o variabilă contor. După ce bucla s-a terminat, contorul poate fi returnat.
>
> Ai grijă ca toate variabilele folosite în funcție să fie *locale* funcției, declarându-le corect cu cuvântul cheie `let` sau `const`.

[Rulează exemplele online](https://eloquentjavascript.net/03_functions.html)
