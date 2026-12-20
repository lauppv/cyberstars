# Funcții de ordin superior {#higher-order-functions}

> Există două feluri de a construi designul unui program: unul e să-l faci atât de simplu încât, în mod evident, să nu aibă defecte, iar celălalt e să-l faci atât de complicat încât să nu aibă defecte evidente.
>
> C.A.R. Hoare, *1980 ACM Turing Award Lecture* (Prelegerea de la Premiul Turing ACM din 1980)

![Ilustrație cu litere și hieroglife din diferite sisteme de scriere (latin, grecesc, arab, egiptean antic și altele)](pictures/chapter_picture_5.jpg)

Un program mare e un program costisitor, și nu doar din cauza timpului în care îl construiești. Mărimea aduce aproape mereu complexitate, iar complexitatea îi încurcă pe programatori. La rândul lor, programatorii încurcați strecoară greșeli (*buguri*) în programe. Un program mare oferă apoi mult loc în care aceste buguri să se ascundă, așa că sunt greu de găsit.

Hai să ne întoarcem pe scurt la ultimele două programe de exemplu din introducere. Primul se descurcă singur și are șase linii.

```javascript
let total = 0, count = 1;
while (count <= 10) {
  total += count;
  count += 1;
}
console.log(total);
```

Al doilea se bazează pe două funcții externe și are o singură linie.

```javascript
console.log(sum(range(1, 10)));
```

Care dintre ele are mai multe șanse să conțină un bug?

Dacă punem la socoteală și mărimea definițiilor lui `sum` și `range`, și al doilea program e mare, chiar mai mare decât primul. Totuși, eu aș spune că are mai multe șanse să fie corect.

Asta pentru că soluția e exprimată într-un vocabular care se potrivește cu problema pe care o rezolvăm. Să aduni un interval de numere nu ține de bucle și contoare. Ține de intervale și sume.

Definițiile acestui vocabular (funcțiile `sum` și `range`) vor avea tot bucle, contoare și alte detalii întâmplătoare. Dar, pentru că exprimă idei mai simple decât programul în întregul lui, e mai ușor să le scrii corect.

## Abstractizare {#abstraction}

În programare, vocabularele de felul acesta se numesc de obicei *abstractizări*. Abstractizările ne dau posibilitatea să vorbim despre probleme la un nivel mai înalt (sau mai abstract), fără să ne lăsăm distrași de detalii neinteresante.

Ca analogie, compară aceste două rețete de supă de mazăre. Prima sună așa:

> Pune într-un vas 1 cană de mazăre uscată pentru fiecare persoană. Adaugă apă până când mazărea e bine acoperită. Lasă mazărea în apă cel puțin 12 ore. Scoate mazărea din apă și pune-o într-o oală. Adaugă 4 căni de apă pentru fiecare persoană. Acoperă oala și lasă mazărea să fiarbă încet două ore. Ia o jumătate de ceapă pentru fiecare persoană. Taie-o bucăți cu un cuțit. Adaug-o la mazăre. Ia o tulpină de țelină pentru fiecare persoană. Taie-o bucăți cu un cuțit. Adaug-o la mazăre. Ia un morcov pentru fiecare persoană. Taie-l bucăți. Cu un cuțit! Adaugă-l la mazăre. Mai fierbe 10 minute.

Iar aceasta e a doua rețetă:

> Pentru fiecare persoană: 1 cană de mazăre uscată decorticată, 4 căni de apă, o jumătate de ceapă tocată, o tulpină de țelină și un morcov.
>
> Înmoaie mazărea 12 ore. Fierbe-o la foc mic 2 ore. Toacă legumele și adaugă-le. Mai fierbe 10 minute.

A doua e mai scurtă și mai ușor de înțeles. Dar trebuie să înțelegi câteva cuvinte în plus legate de gătit, cum ar fi *înmoaie*, *fierbe la foc mic*, *toacă* și, presupun, *legume*.

Când programăm, nu ne putem baza pe faptul că toate cuvintele de care avem nevoie ne așteaptă în dicționar. Așa că s-ar putea să cădem în tiparul primei rețete: să stabilim pașii exacți pe care trebuie să-i facă calculatorul, unul câte unul, fără să vedem ideile de nivel mai înalt pe care le exprimă.

În programare, e o abilitate utilă să-ți dai seama când lucrezi la un nivel de abstractizare prea jos.

## Abstractizarea repetiției {#abstracting-repetition}

Funcțiile simple, așa cum le-am văzut până acum, sunt un mod bun de a construi abstractizări. Dar uneori nu ajung.

E ceva obișnuit ca un program să facă un lucru de un anumit număr de ori. Poți scrie o buclă `for` pentru asta, așa:

```javascript
for (let i = 0; i < 10; i++) {
  console.log(i);
}
```

Putem abstractiza „fă ceva de *N* ori” sub forma unei funcții? Ei bine, e ușor să scrii o funcție care apelează `console.log` de *N* ori.

```javascript
function repeatLog(n) {
  for (let i = 0; i < n; i++) {
    console.log(i);
  }
}
```

Dar dacă vrem să facem altceva decât să afișăm numerele? Pentru că „a face ceva” poate fi reprezentat ca o funcție, iar funcțiile sunt doar valori, putem da acțiunea noastră ca valoare de tip funcție.

```javascript
function repeat(n, action) {
  for (let i = 0; i < n; i++) {
    action(i);
  }
}

repeat(3, console.log);
// → 0
// → 1
// → 2
```

Nu trebuie să-i dăm lui `repeat` o funcție definită dinainte. De multe ori e mai ușor să creăm pe loc o valoare de tip funcție.

```javascript
let labels = [];
repeat(5, i => {
  labels.push(`Unit ${i + 1}`);
});
console.log(labels);
// → ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"]
```

Asta e structurat puțin ca o buclă `for`. Întâi descrie felul buclei, apoi îi dă un corp. Doar că acum corpul e scris ca o valoare de tip funcție, pusă între parantezele apelului lui `repeat`. De aceea trebuie închis cu acolada de închidere *și* cu paranteza de închidere. În cazuri ca exemplul acesta, în care corpul e o singură expresie mică, ai putea să nu pui acoladele și să scrii bucla pe o singură linie.

## Funcții de ordin superior {#higher-order-functions-1}

Funcțiile care lucrează cu alte funcții, fie primindu-le ca argumente, fie returnându-le, se numesc *funcții de ordin superior*. Pentru că am văzut deja că funcțiile sunt valori obișnuite, nu e nimic deosebit de remarcabil în faptul că există astfel de funcții. Termenul vine din matematică, unde diferența dintre funcții și alte valori e luată mai în serios.

Funcțiile de ordin superior ne permit să abstractizăm *acțiuni*, nu doar valori. Ele vin în mai multe forme. De exemplu, putem avea funcții care creează funcții noi.

```javascript
function greaterThan(n) {
  return m => m > n;
}
let greaterThan10 = greaterThan(10);
console.log(greaterThan10(11));
// → true
```

Putem avea și funcții care schimbă alte funcții.

```javascript
function noisy(f) {
  return (...args) => {
    console.log("calling with", args);
    let result = f(...args);
    console.log("called with", args, ", returned", result);
    return result;
  };
}
noisy(Math.min)(3, 2, 1);
// → calling with [3, 2, 1]
// → called with [3, 2, 1] , returned 1
```

Putem chiar să scriem funcții care oferă tipuri noi de flux de control.

```javascript
function unless(test, then) {
  if (!test) then();
}

repeat(3, n => {
  unless(n % 2 == 1, () => {
    console.log(n, "is even");
  });
});
// → 0 is even
// → 2 is even
```

Există o metodă de array inclusă în limbaj, `forEach`, care oferă ceva asemănător cu o buclă `for`/`of`, sub forma unei funcții de ordin superior.

```javascript
["A", "B"].forEach(l => console.log(l));
// → A
// → B
```

## Setul de date cu sisteme de scriere {#script-dataset}

Un domeniu în care funcțiile de ordin superior strălucesc e prelucrarea datelor. Ca să prelucrăm date, avem nevoie de niște date de exemplu reale. Acest capitol va folosi un set de date despre sisteme de scriere (scripts), cum sunt cel latin, cel chirilic sau cel arab.

Îți amintești de Unicode, sistemul care dă un număr fiecărui caracter din limba scrisă, din [Capitolul 1](values-types-and-operators.md#strings)? Cele mai multe dintre aceste caractere țin de un anumit sistem de scriere. Standardul conține 140 de sisteme de scriere diferite, dintre care 81 sunt folosite și azi, iar 59 sunt istorice.

Deși eu pot citi cu ușurință doar caractere latine, apreciez faptul că oamenii scriu texte în cel puțin alte 80 de sisteme de scriere, multe dintre ele pe care nici măcar nu le-aș recunoaște. De exemplu, iată o mostră de scris de mână în tamilă:

![Un vers scris de mână în tamilă. Caracterele sunt relativ simple și bine despărțite, dar complet diferite de cele latine.](pictures/tamil.png)

Setul de date de exemplu conține câteva informații despre cele 140 de sisteme de scriere definite în Unicode. Îl găsești în [sandbox-ul de cod](https://eloquentjavascript.net/code#5) al acestui capitol ([*https://eloquentjavascript.net/code#5*](https://eloquentjavascript.net/code#5)), ca variabila `SCRIPTS`. Variabila conține un array de obiecte, iar fiecare dintre ele descrie un sistem de scriere.

```json
{
  name: "Coptic",
  ranges: [[994, 1008], [11392, 11508], [11513, 11520]],
  direction: "ltr",
  year: -200,
  living: false,
  link: "https://en.wikipedia.org/wiki/Coptic_alphabet"
}
```

Un astfel de obiect ne spune numele sistemului de scriere, intervalele Unicode care îi sunt atribuite, direcția în care se scrie, perioada (aproximativă) în care a apărut, dacă e încă folosit și un link spre mai multe informații. Direcția poate fi `"ltr"` pentru „de la stânga la dreapta” (left to right), `"rtl"` pentru „de la dreapta la stânga” (right to left, felul în care se scriu textele în arabă și ebraică) sau `"ttb"` pentru „de sus în jos” (top to bottom, ca în scrierea mongolă).

Proprietatea `ranges` conține un array de intervale de caractere Unicode, iar fiecare interval e un array cu două elemente: o limită de jos și una de sus. Orice cod de caracter din aceste intervale e atribuit sistemului de scriere. Limita de jos e inclusă (codul 994 e un caracter copt), iar cea de sus nu e inclusă (codul 1008 nu e).

## Filtrarea array-urilor {#filtering-arrays}

Dacă vrem să găsim sistemele de scriere din setul de date care sunt încă folosite, funcția următoare ne-ar putea ajuta. Ea scoate dintr-un array elementele care nu trec un test.

```javascript
function filter(array, test) {
  let passed = [];
  for (let element of array) {
    if (test(element)) {
      passed.push(element);
    }
  }
  return passed;
}

console.log(filter(SCRIPTS, script => script.living));
// → [{name: "Adlam", …}, …]
```

Funcția folosește argumentul numit `test`, o valoare de tip funcție, ca să umple un „gol” din calcul: procesul prin care decide ce elemente să adune.

Observă cum funcția `filter`, în loc să șteargă elemente din array-ul existent, construiește un array nou, doar cu elementele care trec testul. Această funcție e *pură*. Nu modifică array-ul pe care îl primește.

Ca `forEach`, și `filter` e o metodă standard a array-urilor. În exemplu am definit funcția doar ca să arătăm ce face pe dinăuntru. De acum înainte, o vom folosi în schimb așa:

```javascript
console.log(SCRIPTS.filter(s => s.direction == "ttb"));
// → [{name: "Mongolian", …}, …]
```

## Transformarea cu map {#transforming-with-map}

Să zicem că avem un array de obiecte care reprezintă sisteme de scriere, obținut cumva filtrând array-ul `SCRIPTS`. Vrem în schimb un array de nume, care e mai ușor de cercetat.

Metoda `map` transformă un array aplicând o funcție tuturor elementelor lui și construind un array nou din valorile returnate. Array-ul nou va avea aceeași lungime ca array-ul primit, dar conținutul lui va fi fost *transformat* (mapped) de funcție într-o formă nouă.

```javascript
function map(array, transform) {
  let mapped = [];
  for (let element of array) {
    mapped.push(transform(element));
  }
  return mapped;
}

let rtlScripts = SCRIPTS.filter(s => s.direction == "rtl");
console.log(map(rtlScripts, s => s.name));
// → ["Adlam", "Arabic", "Imperial Aramaic", …]
```

Ca `forEach` și `filter`, și `map` e o metodă standard a array-urilor.

## Rezumarea cu reduce {#summarizing-with-reduce}

Un alt lucru obișnuit pe care îl faci cu array-urile e să calculezi din ele o singură valoare. Exemplul nostru care tot revine, adunarea unei colecții de numere, e un caz de felul acesta. Un alt exemplu e găsirea sistemului de scriere cu cele mai multe caractere.

Operația de ordin superior care reprezintă acest tipar se numește *reduce* (uneori i se spune și *fold*). Ea construiește o valoare luând, iar și iar, câte un element din array și combinându-l cu valoarea curentă. Când aduni numere, ai începe cu numărul zero și, pentru fiecare element, l-ai aduna la sumă.

Parametrii lui `reduce` sunt, pe lângă array, o funcție de combinare și o valoare de început. Funcția aceasta e puțin mai puțin directă decât `filter` și `map`, așa că uită-te atent la ea:

```javascript
function reduce(array, combine, start) {
  let current = start;
  for (let element of array) {
    current = combine(current, element);
  }
  return current;
}

console.log(reduce([1, 2, 3, 4], (a, b) => a + b, 0));
// → 10
```

Metoda standard a array-urilor `reduce`, care desigur corespunde acestei funcții, are o comoditate în plus. Dacă array-ul tău conține cel puțin un element, ai voie să nu dai argumentul `start`. Metoda va lua primul element al array-ului ca valoare de început și va începe reducerea de la al doilea element.

```javascript
console.log([1, 2, 3, 4].reduce((a, b) => a + b));
// → 10
```

Ca să folosim `reduce` (de două ori) pentru a găsi sistemul de scriere cu cele mai multe caractere, putem scrie ceva de genul acesta:

```javascript
function characterCount(script) {
  return script.ranges.reduce((count, [from, to]) => {
    return count + (to - from);
  }, 0);
}

console.log(SCRIPTS.reduce((a, b) => {
  return characterCount(a) < characterCount(b) ? b : a;
}));
// → {name: "Han", …}
```

Funcția `characterCount` reduce intervalele atribuite unui sistem de scriere adunându-le mărimile. Observă folosirea destructurării (destructuring) în lista de parametri a funcției de reducere. Al doilea apel al lui `reduce` folosește apoi asta ca să găsească cel mai mare sistem de scriere, comparând iar și iar două sisteme de scriere și returnându-l pe cel mai mare.

Sistemul de scriere Han are peste 89.000 de caractere atribuite în standardul Unicode, deci e de departe cel mai mare sistem de scriere din setul de date. Han e un sistem de scriere folosit uneori pentru texte în chineză, japoneză și coreeană. Aceste limbi au multe caractere în comun, deși tind să le scrie diferit. Consorțiul Unicode (cu sediul în SUA) a decis să le trateze ca un singur sistem de scriere, ca să economisească coduri de caractere. Asta se numește *unificarea Han* (Han unification) și încă îi înfurie tare pe unii oameni.

## Compozabilitate {#composability}

Gândește-te cum am fi scris exemplul de mai sus (găsirea celui mai mare sistem de scriere) fără funcții de ordin superior. Codul nu e cu mult mai rău.

```javascript
let biggest = null;
for (let script of SCRIPTS) {
  if (biggest == null ||
      characterCount(biggest) < characterCount(script)) {
    biggest = script;
  }
}
console.log(biggest);
// → {name: "Han", …}
```

Sunt câteva variabile în plus, iar programul are patru linii mai mult, dar tot se citește foarte bine.

Abstractizările oferite de aceste funcții strălucesc cu adevărat când trebuie să *compui* operații. Ca exemplu, hai să scriem cod care găsește anul mediu de apariție al sistemelor de scriere vii și al celor moarte din setul de date.

```javascript
function average(array) {
  return array.reduce((a, b) => a + b) / array.length;
}

console.log(Math.round(average(
  SCRIPTS.filter(s => s.living).map(s => s.year))));
// → 1165
console.log(Math.round(average(
  SCRIPTS.filter(s => !s.living).map(s => s.year))));
// → 204
```

După cum vezi, sistemele de scriere moarte din Unicode sunt, în medie, mai vechi decât cele vii. Nu e o statistică teribil de importantă sau de surprinzătoare. Dar sper că vei fi de acord că nu e greu de citit codul folosit ca s-o calculeze. Îl poți vedea ca pe o bandă de prelucrare (pipeline): pornim cu toate sistemele de scriere, le păstrăm doar pe cele vii (sau pe cele moarte), luăm anii lor, facem media lor și rotunjim rezultatul.

Sigur că ai putea scrie acest calcul și ca o singură buclă mare.

```javascript
let total = 0, count = 0;
for (let script of SCRIPTS) {
  if (script.living) {
    total += script.year;
    count += 1;
  }
}
console.log(Math.round(total / count));
// → 1165
```

Totuși, e mai greu de văzut ce se calcula și cum. Și, pentru că rezultatele intermediare nu sunt reprezentate ca valori coerente, ar fi mult mai multă muncă să scoți ceva de genul `average` într-o funcție separată.

Din punctul de vedere a ceea ce face efectiv calculatorul, cele două abordări sunt și ele destul de diferite. Prima va construi array-uri noi când rulează `filter` și `map`, pe când a doua calculează doar niște numere, deci face mai puțină muncă. De obicei îți poți permite abordarea ușor de citit, dar dacă prelucrezi array-uri uriașe, și o faci de multe ori, stilul mai puțin abstract ar putea merita pentru viteza în plus.

## Stringuri și coduri de caractere {#strings-and-character-codes}

O folosire interesantă a acestui set de date ar fi să ne dăm seama ce sistem de scriere folosește o bucată de text. Hai să trecem printr-un program care face asta.

Ține minte că fiecare sistem de scriere are asociat un array de intervale de coduri de caractere. Având un cod de caracter, am putea folosi o funcție ca aceasta ca să găsim sistemul de scriere corespunzător (dacă există):

```javascript
function characterScript(code) {
  for (let script of SCRIPTS) {
    if (script.ranges.some(([from, to]) => {
      return code >= from && code < to;
    })) {
      return script;
    }
  }
  return null;
}

console.log(characterScript(121));
// → {name: "Latin", …}
```

Metoda `some` e încă o funcție de ordin superior. Primește o funcție de test și îți spune dacă acea funcție returnează true pentru vreunul dintre elementele array-ului.

Dar cum obținem codurile caracterelor dintr-un string?

În [Capitolul 1](values-types-and-operators.md) am spus că stringurile din JavaScript sunt codificate ca un șir de numere pe 16 biți. Acestea se numesc *unități de cod* (code units). La început, se presupunea că un cod de caracter Unicode încape într-o astfel de unitate (ceea ce îți dă ceva mai mult de 65.000 de caractere). Când a devenit clar că asta nu avea să ajungă, mulți oameni s-au opus ideii de a folosi mai multă memorie pentru fiecare caracter. Ca să se rezolve aceste griji, a fost inventat UTF-16, formatul folosit și de stringurile din JavaScript. El descrie cele mai obișnuite caractere cu o singură unitate de cod de 16 biți, dar folosește o pereche de două astfel de unități pentru celelalte.

Azi, UTF-16 e considerat în general o idee proastă. Pare gândit aproape intenționat ca să te îmbie la greșeli. E ușor să scrii programe care se prefac că unitățile de cod și caracterele sunt același lucru. Iar dacă limba ta nu folosește caractere din două unități, asta va părea că merge foarte bine. Dar de îndată ce cineva încearcă să folosească un astfel de program cu niște caractere chinezești mai puțin obișnuite, programul se strică. Din fericire, odată cu apariția emoji-urilor, toată lumea a început să folosească caractere din două unități, iar povara de a te descurca cu astfel de probleme e împărțită mai corect.

Din păcate, operațiile evidente pe stringurile din JavaScript, cum ar fi aflarea lungimii prin proprietatea `length` și accesarea conținutului cu paranteze pătrate, lucrează doar cu unități de cod.

```javascript
// Two emoji characters, horse and shoe
let horseShoe = "🐴👟";
console.log(horseShoe.length);
// → 4
console.log(horseShoe[0]);
// → (Invalid half-character)
console.log(horseShoe.charCodeAt(0));
// → 55357 (Code of the half-character)
console.log(horseShoe.codePointAt(0));
// → 128052 (Actual code for horse emoji)
```

Metoda `charCodeAt` din JavaScript îți dă o unitate de cod, nu un cod de caracter întreg. Metoda `codePointAt`, adăugată mai târziu, chiar îți dă un caracter Unicode întreg, așa că am putea s-o folosim ca să luăm caracterele dintr-un string. Dar argumentul dat lui `codePointAt` e tot un index în șirul de unități de cod. Ca să trecem prin toate caracterele unui string, tot ar trebui să ne ocupăm de întrebarea dacă un caracter ocupă una sau două unități de cod.

În [capitolul anterior](data-structures-objects-and-arrays.md#array-loops), am spus că o buclă `for`/`of` poate fi folosită și pe stringuri. Ca `codePointAt`, acest tip de buclă a fost introdus într-o vreme în care oamenii erau foarte conștienți de problemele cu UTF-16. Când o folosești ca să treci printr-un string, îți dă caractere adevărate, nu unități de cod.

```javascript
let roseDragon = "🌹🐉";
for (let char of roseDragon) {
  console.log(char);
}
// → 🌹
// → 🐉
```

Dacă ai un caracter (care va fi un string de una sau două unități de cod), poți folosi `codePointAt(0)` ca să-i afli codul.

## Recunoașterea textului {#recognizing-text}

Avem o funcție `characterScript` și un fel de a trece corect prin caractere. Următorul pas e să numărăm caracterele care țin de fiecare sistem de scriere. Abstractizarea de numărare de mai jos ne va fi utilă aici:

```javascript
function countBy(items, groupName) {
  let counts = [];
  for (let item of items) {
    let name = groupName(item);
    let known = counts.find(c => c.name == name);
    if (!known) {
      counts.push({name, count: 1});
    } else {
      known.count++;
    }
  }
  return counts;
}

console.log(countBy([1, 2, 3, 4, 5], n => n > 2));
// → [{name: false, count: 2}, {name: true, count: 3}]
```

Funcția `countBy` așteaptă o colecție (orice prin care putem trece cu `for`/`of`) și o funcție care calculează un nume de grup pentru un element dat. Ea returnează un array de obiecte, iar fiecare dintre ele numește un grup și îți spune numărul de elemente găsite în acel grup.

Folosește încă o metodă a array-urilor, `find`, care trece prin elementele array-ului și returnează primul element pentru care o funcție returnează true. Returnează `undefined` când nu găsește un astfel de element.

Cu `countBy`, putem scrie funcția care ne spune ce sisteme de scriere sunt folosite într-o bucată de text.

```javascript
function textScripts(text) {
  let scripts = countBy(text, char => {
    let script = characterScript(char.codePointAt(0));
    return script ? script.name : "none";
  }).filter(({name}) => name != "none");

  let total = scripts.reduce((n, {count}) => n + count, 0);
  if (total == 0) return "No scripts found";

  return scripts.map(({name, count}) => {
    return `${Math.round(count * 100 / total)}% ${name}`;
  }).join(", ");
}

console.log(textScripts('英国的狗说"woof", 俄罗斯的狗说"тяв"'));
// → 61% Han, 22% Latin, 17% Cyrillic
```

Funcția numără întâi caracterele după nume, folosind `characterScript` ca să le dea un nume și folosind stringul `"none"` pentru caracterele care nu fac parte din niciun sistem de scriere. Apelul lui `filter` scoate din array-ul rezultat intrarea pentru `"none"`, pentru că nu ne interesează acele caractere.

Ca să putem calcula procente, avem nevoie întâi de numărul total de caractere care țin de un sistem de scriere, pe care îl putem calcula cu `reduce`. Dacă nu găsim astfel de caractere, funcția returnează un anumit string. Altfel, transformă intrările numărate în stringuri ușor de citit cu `map` și apoi le combină cu `join`.

## Rezumat {#summary}

Faptul că poți da valori de tip funcție altor funcții e o parte profund utilă din JavaScript. Ne permite să scriem funcții care modelează calcule cu „goluri” în ele. Codul care apelează aceste funcții poate umple golurile dând valori de tip funcție.

Array-urile oferă câteva metode de ordin superior utile. Poți folosi `forEach` ca să treci prin elementele unui array. Metoda `filter` returnează un array nou, care conține doar elementele ce trec de funcția predicat. Poți transforma un array trecând fiecare element printr-o funcție, cu `map`. Poți folosi `reduce` ca să combini toate elementele unui array într-o singură valoare. Metoda `some` testează dacă vreun element se potrivește cu o funcție predicat dată, iar `find` găsește primul element care se potrivește cu un predicat.

## Exerciții {#exercises}

### Aplatizare {#flattening}

Folosește metoda `reduce` împreună cu metoda `concat` ca să „aplatizezi” un array de array-uri într-un singur array, care are toate elementele array-urilor de la început.

### Bucla ta {#your-own-loop}

Scrie o funcție de ordin superior `loop`, care oferă ceva asemănător cu o instrucțiune buclă `for`. Ar trebui să primească o valoare, o funcție de test, o funcție de actualizare și o funcție corp. La fiecare pas, ar trebui să ruleze întâi funcția de test pe valoarea curentă a buclei și să se oprească dacă aceasta returnează `false`. Apoi ar trebui să apeleze funcția corp, dându-i valoarea curentă, și la final să apeleze funcția de actualizare ca să creeze o valoare nouă și să o ia de la capăt.

Când definești funcția, poți folosi o buclă obișnuită ca să faci repetarea propriu-zisă.

### Toate {#everything}

Array-urile au și o metodă `every`, asemănătoare cu metoda `some`. Această metodă returnează `true` când funcția dată returnează `true` pentru *fiecare* element din array. Într-un fel, `some` e o versiune a operatorului `||` care lucrează pe array-uri, iar `every` e ca operatorul `&&`.

Implementează `every` ca o funcție care primește ca parametri un array și o funcție predicat. Scrie două versiuni, una cu o buclă și una cu metoda `some`.

> [!TIP] Indicii
>
> Ca operatorul `&&`, metoda `every` poate să nu mai evalueze alte elemente de îndată ce a găsit unul care nu se potrivește. Așa că versiunea cu buclă poate sări afară din buclă (cu `break` sau `return`) imediat ce dă peste un element pentru care funcția predicat returnează `false`. Dacă bucla ajunge la capăt fără să găsească un astfel de element, știm că toate elementele s-au potrivit și ar trebui să returnăm `true`.
>
> Ca să construim `every` peste `some`, putem aplica *legile lui De Morgan*, care spun că `a && b` e egal cu `!(!a || !b)`. Asta se poate generaliza la array-uri: toate elementele din array se potrivesc dacă nu există în array niciun element care să nu se potrivească.

### Direcția dominantă de scriere {#dominant-writing-direction}

Scrie o funcție care calculează direcția dominantă de scriere într-un string de text. Ține minte că fiecare obiect care descrie un sistem de scriere are o proprietate `direction`, care poate fi `"ltr"` (de la stânga la dreapta), `"rtl"` (de la dreapta la stânga) sau `"ttb"` (de sus în jos).

Direcția dominantă e direcția majorității caracterelor care au asociat un sistem de scriere. Funcțiile `characterScript` și `countBy`, definite mai devreme în capitol, îți vor fi probabil utile aici.

> [!TIP] Indicii
>
> Soluția ta ar putea semăna mult cu prima jumătate a exemplului `textScripts`. Din nou trebuie să numeri caracterele după un criteriu bazat pe `characterScript` și apoi să scoți partea din rezultat care se referă la caractere neinteresante (fără sistem de scriere).
>
> Direcția cu cele mai multe caractere poate fi găsită cu `reduce`. Dacă nu e clar cum, uită-te la exemplul de mai devreme din capitol, în care `reduce` a fost folosit ca să găsească sistemul de scriere cu cele mai multe caractere.

[Rulează exemplele online](https://eloquentjavascript.net/05_higher_order.html)
