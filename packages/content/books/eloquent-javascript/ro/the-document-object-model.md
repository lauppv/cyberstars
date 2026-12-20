# Document Object Model (DOM) {#the-document-object-model}

> Ce păcat! Aceeași poveste veche! Abia după ce ți-ai terminat de construit casa observi că, fără să vrei, ai învățat ceva ce chiar ar fi trebuit să știi înainte să începi.
>
> Friedrich Nietzsche, *Beyond Good and Evil* (Dincolo de bine și de rău)

![Ilustrație cu un copac în ale cărui ramuri atârnă litere, imagini și roți dințate](pictures/chapter_picture_14.jpg)

Când deschizi o pagină web, browserul ia textul HTML al paginii și îl parsează, cam cum parserul nostru din [Capitolul 12](project-a-programming-language.md#parsing) parsa programe. Browserul construiește un model al structurii documentului și folosește acest model ca să deseneze pagina pe ecran.

Această reprezentare a documentului e una dintre jucăriile pe care un program JavaScript le are la dispoziție în sandboxul lui. E o structură de date pe care o poți citi sau modifica. Se poartă ca o structură de date *vie*: când e modificată, pagina de pe ecran e actualizată ca să reflecte schimbările.

## Structura documentului {#document-structure}

Îți poți imagina un document HTML ca pe un set de cutii puse unele în altele. Taguri precum `<body>` și `</body>` cuprind alte taguri, care la rândul lor conțin alte taguri sau text. Iată documentul de exemplu din [capitolul anterior](javascript-and-the-browser.md):

```html
<!doctype html>
<html>
  <head>
    <title>My home page</title>
  </head>
  <body>
    <h1>My home page</h1>
    <p>Hello, I am Marijn and this is my home page.</p>
    <p>I also wrote a book! Read it
      <a href="http://eloquentjavascript.net">here</a>.</p>
  </body>
</html>
```

Pagina aceasta are următoarea structură:

![Diagramă care arată un document HTML ca pe un set de cutii puse unele în altele. Cutia exterioară e etichetată „html” și conține două cutii etichetate „head” și „body”. În ele sunt alte cutii, iar unele dintre cutiile cele mai din interior conțin textul documentului.](pictures/html-boxes.svg)

Structura de date pe care browserul o folosește ca să reprezinte documentul urmează această formă. Pentru fiecare cutie există un obiect, cu care putem interacționa ca să aflăm lucruri precum ce tag HTML reprezintă și ce cutii și ce text conține. Această reprezentare se numește *Document Object Model* (modelul obiectual al documentului) sau, pe scurt, *DOM*.

Variabila globală `document` ne dă acces la aceste obiecte. Proprietatea ei `documentElement` trimite la obiectul care reprezintă tagul `<html>`. Cum fiecare document HTML are un cap (head) și un corp (body), are și proprietățile `head` și `body`, care trimit la acele elemente.

## Arbori {#trees}

Gândește-te puțin înapoi la arborii sintactici din [Capitolul 12](project-a-programming-language.md#parsing). Structurile lor seamănă izbitor cu structura documentului dintr-un browser. Fiecare *nod* poate face referire la alte noduri, *copii*, care la rândul lor pot avea proprii copii. Forma aceasta e tipică pentru structurile imbricate, în care elementele pot conține subelemente asemănătoare cu ele însele.

Numim o structură de date *arbore* când are o structură ramificată, nu are cicluri (un nod nu se poate conține pe sine, direct sau indirect) și are o singură *rădăcină*, bine definită. În cazul DOM-ului, `document.documentElement` servește drept rădăcină.

Arborii apar des în informatică. Pe lângă reprezentarea structurilor recursive, cum sunt documentele HTML sau programele, sunt adesea folosiți ca să păstreze seturi de date sortate, pentru că de obicei elementele pot fi găsite sau inserate mai eficient într-un arbore decât într-un array plat.

Un arbore tipic are mai multe feluri de noduri. Arborele sintactic pentru [limbajul Egg](project-a-programming-language.md) avea identificatori, valori și noduri de aplicare. Nodurile de aplicare pot avea copii, în timp ce identificatorii și valorile sunt *frunze*, adică noduri fără copii.

La fel e și cu DOM-ul. Nodurile pentru *elemente*, care reprezintă taguri HTML, determină structura documentului. Acestea pot avea noduri copil. Un exemplu de astfel de nod e `document.body`. Unii dintre acești copii pot fi noduri frunză, cum ar fi bucățile de text sau nodurile de comentariu.

Fiecare obiect nod din DOM are o proprietate `nodeType`, care conține un cod (un număr) ce identifică tipul nodului. Elementele au codul 1, definit și ca proprietatea constantă `Node.ELEMENT_NODE`. Nodurile de text, care reprezintă o porțiune de text din document, primesc codul 3 (`Node.TEXT_NODE`). Comentariile au codul 8 (`Node.COMMENT_NODE`).

Un alt fel de a vizualiza arborele documentului nostru e acesta:

![Diagramă care arată documentul HTML ca arbore, cu săgeți de la nodurile părinte la nodurile copil](pictures/html-tree.svg)

Frunzele sunt noduri de text, iar săgețile arată relațiile părinte-copil dintre noduri.

## Standardul {#the-standard}

Să folosești coduri numerice criptice ca să reprezinți tipurile de noduri nu prea e în stilul JavaScript. Mai încolo în capitolul acesta vom vedea că și alte părți ale interfeței DOM par greoaie și străine. Asta pentru că interfața DOM n-a fost gândită doar pentru JavaScript. Ea încearcă, mai degrabă, să fie o interfață neutră față de limbaj, care să poată fi folosită și în alte sisteme, nu doar pentru HTML, ci și pentru XML, un format de date generic cu o sintaxă asemănătoare cu HTML.

E păcat. Standardele sunt adesea utile. Dar în cazul acesta, avantajul (coerența între limbaje) nu e chiar atât de convingător. O interfață bine integrată cu limbajul pe care îl folosești îți va economisi mai mult timp decât o interfață cunoscută în mai multe limbaje.

Ca exemplu pentru această integrare slabă, ia proprietatea `childNodes` pe care o au nodurile element din DOM. Proprietatea asta păstrează un obiect asemănător cu un array, cu o proprietate `length` și cu proprietăți etichetate cu numere, prin care accesezi nodurile copil. Dar e o instanță a tipului `NodeList`, nu un array adevărat, așa că nu are metode precum `slice` și `map`.

Apoi sunt probleme cauzate pur și simplu de o proiectare proastă. De exemplu, nu există niciun mod de a crea un nod nou și de a-i adăuga imediat copii sau atribute. În schimb, trebuie mai întâi să-l creezi și apoi să adaugi copiii și atributele pe rând, unul câte unul, folosind efecte secundare. Codul care lucrează mult cu DOM-ul tinde să devină lung, repetitiv și urât.

Dar aceste defecte nu sunt fatale. Cum JavaScript ne permite să ne creăm propriile abstractizări, putem gândi moduri mai bune de a exprima operațiile pe care le facem. Multe biblioteci făcute pentru programarea în browser vin cu astfel de unelte.

## Deplasarea prin arbore {#moving-through-the-tree}

Nodurile DOM conțin o mulțime de legături către alte noduri din apropiere. Diagrama următoare le ilustrează:

![Diagramă care arată legăturile dintre nodurile DOM. Nodul „body” e desenat ca o cutie, cu o săgeată „firstChild” care arată spre nodul „h1” de la începutul lui, o săgeată „lastChild” care arată spre ultimul nod paragraf și o săgeată „childNodes” care arată spre un array de legături către toți copiii lui. Paragraful din mijloc are o săgeată „previousSibling” care arată spre nodul dinaintea lui, o săgeată „nextSibling” spre nodul de după el și o săgeată „parentNode” care arată spre nodul „body”.](pictures/html-links.svg)

Deși diagrama arată doar câte o legătură de fiecare tip, fiecare nod are o proprietate `parentNode`, care trimite la nodul din care face parte, dacă există. La fel, fiecare nod element (nodul de tip 1) are o proprietate `childNodes`, care trimite la un obiect asemănător cu un array ce conține copiii lui.

În teorie, ai putea ajunge oriunde în arbore folosind doar aceste legături spre părinte și spre copii. Dar JavaScript îți dă acces și la o serie de legături suplimentare, puse pentru comoditate. Proprietățile `firstChild` și `lastChild` trimit la primul și la ultimul element copil sau au valoarea `null` pentru nodurile fără copii. La fel, `previousSibling` și `nextSibling` trimit la nodurile vecine, adică nodurile cu același părinte care apar imediat înainte sau după nodul însuși. Pentru primul copil, `previousSibling` va fi null, iar pentru ultimul copil, `nextSibling` va fi null.

Mai există și proprietatea `children`, care e ca `childNodes`, dar conține doar copiii de tip element (tipul 1), nu și alte tipuri de noduri copil. Asta poate fi util când nu te interesează nodurile de text.

Când lucrezi cu o structură de date imbricată ca aceasta, funcțiile recursive sunt adesea utile. Funcția următoare caută într-un document noduri de text care conțin un string dat și returnează `true` când a găsit unul:

```javascript
function talksAbout(node, string) {
  if (node.nodeType == Node.ELEMENT_NODE) {
    for (let child of node.childNodes) {
      if (talksAbout(child, string)) {
        return true;
      }
    }
    return false;
  } else if (node.nodeType == Node.TEXT_NODE) {
    return node.nodeValue.indexOf(string) > -1;
  }
}

console.log(talksAbout(document.body, "book"));
// → true
```

Proprietatea `nodeValue` a unui nod de text păstrează stringul de text pe care îl reprezintă.

## Găsirea elementelor {#finding-elements}

E adesea util să navighezi prin aceste legături dintre părinți, copii și frați. Dar dacă vrem să găsim un nod anume din document, să ajungem la el pornind de la `document.body` și urmând o cale fixă de proprietăți e o idee proastă. Așa ne bagăm în program presupuneri despre structura exactă a documentului, o structură pe care s-ar putea să vrei s-o schimbi mai târziu. Un alt lucru care complică situația e că se creează noduri de text chiar și pentru spațiile albe dintre noduri. Tagul `<body>` din documentul de exemplu nu are doar trei copii (`<h1>` și două elemente `<p>`), ci șapte: acei trei, plus spațiile dinaintea lor, de după ei și dintre ei.

Dacă vrem să luăm atributul `href` al linkului din acel document, nu vrem să spunem ceva de genul „Ia al doilea copil al celui de-al șaselea copil al corpului documentului”. Ar fi mai bine să putem spune „Ia primul link din document”. Și chiar putem.

```javascript
let link = document.body.getElementsByTagName("a")[0];
console.log(link.href);
```

Toate nodurile element au o metodă `getElementsByTagName`, care adună toate elementele cu numele de tag dat care sunt descendenți (copii direcți sau indirecți) ai acelui nod și le returnează ca obiect asemănător cu un array.

Ca să găsești un *singur* nod anume, îi poți da un atribut `id` și poți folosi în schimb `document.getElementById`.

```html
<p>My ostrich Gertrude:</p>
<p><img id="gertrude" src="img/ostrich.png"></p>

<script>
  let ostrich = document.getElementById("gertrude");
  console.log(ostrich.src);
</script>
```

O a treia metodă, asemănătoare, e `getElementsByClassName`, care, ca și `getElementsByTagName`, caută prin conținutul unui nod element și ia toate elementele care au stringul dat în atributul lor `class`.

## Modificarea documentului {#changing-the-document}

Aproape orice din structura de date DOM poate fi schimbat. Forma arborelui documentului poate fi modificată schimbând relațiile părinte-copil. Nodurile au o metodă `remove`, care le scoate din nodul părinte curent. Ca să adăugăm un nod copil unui nod element, putem folosi `appendChild`, care îl pune la sfârșitul listei de copii, sau `insertBefore`, care inserează nodul dat ca prim argument înaintea nodului dat ca al doilea argument.

```html
<p>One</p>
<p>Two</p>
<p>Three</p>

<script>
  let paragraphs = document.body.getElementsByTagName("p");
  document.body.insertBefore(paragraphs[2], paragraphs[0]);
</script>
```

Un nod poate exista în document într-un singur loc. Așadar, inserarea paragrafului *Three* în fața paragrafului *One* îl va scoate mai întâi de la sfârșitul documentului și apoi îl va insera în față, rezultând *Three*/*One*/*Two*. Toate operațiile care inserează un nod undeva vor face, ca efect secundar, ca el să fie scos din poziția lui curentă (dacă are una).

Metoda `replaceChild` e folosită ca să înlocuiești un nod copil cu altul. Primește ca argumente două noduri: un nod nou și nodul care trebuie înlocuit. Nodul înlocuit trebuie să fie copil al elementului pe care e apelată metoda. Observă că atât `replaceChild`, cât și `insertBefore` așteaptă nodul *nou* ca prim argument.

## Crearea nodurilor {#creating-nodes}

Să zicem că vrem să scriem un script care înlocuiește toate imaginile (tagurile `<img>`) din document cu textul din atributele lor `alt`, care dă o reprezentare textuală alternativă a imaginii. Asta înseamnă nu doar să scoatem imaginile, ci și să adăugăm un nod de text nou care să le înlocuiască.

```html
<p>The <img src="img/cat.png" alt="Cat"> in the
  <img src="img/hat.png" alt="Hat">.</p>

<p><button onclick="replaceImages()">Replace</button></p>

<script>
  function replaceImages() {
    let images = document.body.getElementsByTagName("img");
    for (let i = images.length - 1; i >= 0; i--) {
      let image = images[i];
      if (image.alt) {
        let text = document.createTextNode(image.alt);
        image.parentNode.replaceChild(text, image);
      }
    }
  }
</script>
```

Primind un string, `createTextNode` ne dă un nod de text pe care îl putem insera în document ca să apară pe ecran.

Bucla care trece prin imagini începe de la sfârșitul listei. E necesar, pentru că lista de noduri returnată de o metodă ca `getElementsByTagName` (sau de o proprietate ca `childNodes`) e *vie*. Adică e actualizată pe măsură ce se schimbă documentul. Dacă am începe din față, scoaterea primei imagini ar face lista să-și piardă primul element, așa că a doua oară când se repetă bucla, când `i` e 1, s-ar opri, pentru că lungimea colecției e acum tot 1.

Dacă vrei o colecție de noduri *fixă*, și nu una vie, poți converti colecția într-un array adevărat apelând `Array.from`.

```javascript
let arrayish = {0: "one", 1: "two", length: 2};
let array = Array.from(arrayish);
console.log(array.map(s => s.toUpperCase()));
// → ["ONE", "TWO"]
```

Ca să creezi noduri element, poți folosi metoda `document.createElement`. Metoda asta primește un nume de tag și returnează un nod nou, gol, de tipul dat.

Exemplul următor definește o funcție ajutătoare `elt`, care creează un nod element și tratează restul argumentelor ca pe copiii acelui nod. Funcția e apoi folosită ca să adauge unui citat numele autorului.

```html
<blockquote id="quote">
  No book can ever be finished. While working on it we learn
  just enough to find it immature the moment we turn away
  from it.
</blockquote>

<script>
  function elt(type, ...children) {
    let node = document.createElement(type);
    for (let child of children) {
      if (typeof child != "string") node.appendChild(child);
      else node.appendChild(document.createTextNode(child));
    }
    return node;
  }

  document.getElementById("quote").appendChild(
    elt("footer", "—",
        elt("strong", "Karl Popper"),
        ", preface to the second edition of ",
        elt("em", "The Open Society and Its Enemies"),
        ", 1950"));
</script>
```

Așa arată documentul rezultat:

![Imagine afișată a citatului (blockquote) cu numele autorului](pictures/blockquote.png)

## Atribute {#attributes}

Unele atribute ale elementelor, cum e `href` pentru linkuri, pot fi accesate printr-o proprietate cu același nume a obiectului DOM al elementului. Așa e pentru majoritatea atributelor standard folosite des.

HTML îți permite să pui pe noduri orice atribut vrei. Asta poate fi util, pentru că îți permite să păstrezi informații în plus într-un document. Ca să citești sau să schimbi atribute proprii, care nu sunt disponibile ca proprietăți obișnuite ale obiectului, trebuie să folosești metodele `getAttribute` și `setAttribute`.

```html
<p data-classified="secret">The launch code is 00000000.</p>
<p data-classified="unclassified">I have two feet.</p>

<script>
  let paras = document.body.getElementsByTagName("p");
  for (let para of Array.from(paras)) {
    if (para.getAttribute("data-classified") == "secret") {
      para.remove();
    }
  }
</script>
```

Se recomandă ca numele acestor atribute inventate să înceapă cu `data-`, ca să fii sigur că nu intră în conflict cu alte atribute.

Există un atribut folosit des, `class`, care e un cuvânt cheie în limbajul JavaScript. Din motive istorice (unele implementări vechi de JavaScript nu se descurcau cu nume de proprietăți identice cu cuvinte cheie), proprietatea folosită ca să accesezi acest atribut se numește `className`. Îl poți accesa și sub numele lui adevărat, `"class"`, cu metodele `getAttribute` și `setAttribute`.

## Layout {#layout}

Poate ai observat că diferitele tipuri de elemente sunt așezate diferit. Unele, cum sunt paragrafele (`<p>`) sau titlurile (`<h1>`), ocupă toată lățimea documentului și sunt afișate pe linii separate. Acestea se numesc elemente *bloc* (block). Altele, cum sunt linkurile (`<a>`) sau elementul `<strong>`, sunt afișate pe aceeași linie cu textul din jurul lor. Astfel de elemente se numesc elemente *inline*.

Pentru orice document, browserele pot calcula un layout (o aranjare), care dă fiecărui element o mărime și o poziție în funcție de tipul și conținutul lui. Layoutul acesta e apoi folosit ca să se deseneze efectiv documentul.

Mărimea și poziția unui element pot fi accesate din JavaScript. Proprietățile `offsetWidth` și `offsetHeight` îți dau spațiul pe care îl ocupă elementul, în *pixeli*. Pixelul e unitatea de măsură de bază în browser. În mod tradițional, el corespunde celui mai mic punct pe care îl poate desena ecranul, dar pe ecranele moderne, care pot desena puncte *foarte* mici, s-ar putea să nu mai fie așa, iar un pixel de browser poate acoperi mai multe puncte ale ecranului.

La fel, `clientWidth` și `clientHeight` îți dau mărimea spațiului *din interiorul* elementului, fără lățimea bordurii.

```html
<p style="border: 3px solid red">
  I'm boxed in
</p>

<script>
  let para = document.body.getElementsByTagName("p")[0];
  console.log("clientHeight:", para.clientHeight);
  // → 19
  console.log("offsetHeight:", para.offsetHeight);
  // → 25
</script>
```

Dacă îi dai unui paragraf o bordură, în jurul lui se desenează un dreptunghi.

![Imagine afișată a unui paragraf cu bordură](pictures/boxed-in.png)

Cel mai eficient mod de a afla poziția exactă a unui element pe ecran e metoda `getBoundingClientRect`. Ea returnează un obiect cu proprietățile `top`, `bottom`, `left` și `right`, care arată pozițiile în pixeli ale laturilor elementului față de colțul din stânga sus al ecranului. Dacă vrei pozițiile în pixeli față de tot documentul, trebuie să adaugi poziția curentă a derulării, pe care o găsești în variabilele `pageXOffset` și `pageYOffset`.

Așezarea unui document poate cere destul de multă muncă. De dragul vitezei, motoarele browserelor nu refac imediat layoutul unui document de fiecare dată când îl schimbi, ci așteaptă cât de mult pot înainte s-o facă. Când un program JavaScript care a schimbat documentul își termină rularea, browserul va trebui să calculeze un layout nou ca să deseneze pe ecran documentul schimbat. Când un program *cere* poziția sau mărimea a ceva, citind proprietăți precum `offsetHeight` sau apelând `getBoundingClientRect`, și furnizarea acestei informații cere calcularea unui layout.

Un program care alternează în mod repetat între citirea informațiilor de layout din DOM și schimbarea DOM-ului forțează o mulțime de calcule de layout și, prin urmare, va rula foarte încet. Codul următor e un exemplu. Conține două programe diferite care construiesc o linie de caractere *X* lată de 2.000 de pixeli și măsoară timpul cât durează fiecare.

```html
<p><span id="one"></span></p>
<p><span id="two"></span></p>

<script>
  function time(name, action) {
    let start = Date.now(); // Current time in milliseconds
    action();
    console.log(name, "took", Date.now() - start, "ms");
  }

  time("naive", () => {
    let target = document.getElementById("one");
    while (target.offsetWidth < 2000) {
      target.appendChild(document.createTextNode("X"));
    }
  });
  // → naive took 32 ms

  time("clever", function() {
    let target = document.getElementById("two");
    target.appendChild(document.createTextNode("XXXXX"));
    let total = Math.ceil(2000 / (target.offsetWidth / 5));
    target.firstChild.nodeValue = "X".repeat(total);
  });
  // → clever took 1 ms
</script>
```

## Stilizare {#styling}

Am văzut că diferitele elemente HTML sunt desenate diferit. Unele sunt afișate ca blocuri, altele inline. Unele adaugă stil. `<strong>` face conținutul îngroșat (bold), iar `<a>` îl face albastru și îl subliniază.

Felul în care un tag `<img>` arată o imagine sau un tag `<a>` face să fie urmat un link când se dă click pe el e strâns legat de tipul elementului. Dar putem schimba stilul asociat cu un element, cum ar fi culoarea textului sau sublinierea. Iată un exemplu care folosește proprietatea `style`:

```html
<p><a href=".">Normal link</a></p>
<p><a href="." style="color: green">Green link</a></p>
```

Al doilea link va fi verde, în loc să aibă culoarea implicită a linkurilor:

![Imagine afișată cu un link albastru obișnuit și un link stilizat verde](pictures/colored-links.png)

Un atribut style poate conține una sau mai multe *declarații*, adică o proprietate (cum ar fi `color`) urmată de două puncte și de o valoare (cum ar fi `green`). Când există mai multe declarații, ele trebuie despărțite prin punct și virgulă, ca în `"color: red; border: none"`.

O mulțime de aspecte ale documentului pot fi influențate prin stil. De exemplu, proprietatea `display` controlează dacă un element e afișat ca bloc sau ca element inline.

```html
This text is displayed <strong>inline</strong>,
<strong style="display: block">as a block</strong>, and
<strong style="display: none">not at all</strong>.
```

Tagul `block` va ajunge pe o linie separată, pentru că elementele bloc nu sunt afișate în linie cu textul din jurul lor. Ultimul tag nu e afișat deloc. `display: none` împiedică un element să apară pe ecran. E un fel de a ascunde elemente. E adesea preferabil scoaterii lor complete din document, pentru că e ușor să le arăți din nou mai târziu.

![Diferite stiluri de afișare (display)](pictures/display.png)

Codul JavaScript poate lucra direct cu stilul unui element prin proprietatea `style` a elementului. Proprietatea asta păstrează un obiect care are proprietăți pentru toate proprietățile de stil posibile. Valorile acestor proprietăți sunt stringuri, pe care le putem scrie ca să schimbăm un anumit aspect al stilului elementului.

```html
<p id="para" style="color: purple">
  Nice text
</p>

<script>
  let para = document.getElementById("para");
  console.log(para.style.color);
  para.style.color = "magenta";
</script>
```

Unele nume de proprietăți de stil conțin cratime, cum ar fi `font-family`. Pentru că e incomod să lucrezi cu astfel de nume de proprietăți în JavaScript (ar trebui să scrii `style["font-family"]`), în obiectul `style` numele acestor proprietăți nu mai au cratimele, iar literele de după ele sunt scrise cu majusculă (`style.fontFamily`).

## Stiluri în cascadă {#cascading-styles}

Sistemul de stilizare pentru HTML se numește *CSS*, de la *Cascading Style Sheets* (foi de stil în cascadă). O *foaie de stil* (style sheet) e un set de reguli despre cum să fie stilizate elementele dintr-un document. Poate fi dată într-un tag `<style>`.

```html
<style>
  strong {
    font-style: italic;
    color: gray;
  }
</style>
<p>Now <strong>strong text</strong> is italic and gray.</p>
```

Cuvântul *cascading* (în cascadă) din nume se referă la faptul că mai multe astfel de reguli sunt combinate ca să producă stilul final al unui element. În exemplu, stilul implicit pentru tagurile `<strong>`, care le dă `font-weight: bold`, e suprapus de regula din tagul `<style>`, care adaugă `font-style` și `color`.

Când mai multe reguli definesc o valoare pentru aceeași proprietate, regula citită cel mai recent are prioritate mai mare și câștigă. De exemplu, dacă regula din tagul `<style>` ar include `font-weight: normal`, contrazicând regula implicită pentru `font-weight`, textul ar fi normal, *nu* îngroșat. Stilurile dintr-un atribut `style` aplicat direct pe nod au cea mai mare prioritate și câștigă mereu.

În regulile CSS se pot ținti și alte lucruri decât numele de taguri. O regulă pentru `.abc` se aplică tuturor elementelor care au `"abc"` în atributul lor `class`. O regulă pentru `#xyz` se aplică elementului cu atributul `id` egal cu `"xyz"` (care ar trebui să fie unic în document).

```css
.subtle {
  color: gray;
  font-size: 80%;
}
#header {
  background: blue;
  color: white;
}
/* p elements with id main and with classes a and b */
p#main.a.b {
  margin-bottom: 20px;
}
```

Regula de prioritate care favorizează regula definită cel mai recent se aplică doar când regulile au aceeași *specificitate*. Specificitatea unei reguli e o măsură a cât de precis descrie ea elementele care se potrivesc, stabilită de numărul și felul (tag, clasă sau ID) caracteristicilor de element pe care le cere. De exemplu, o regulă care țintește `p.a` e mai specifică decât regulile care țintesc `p` sau doar `.a` și, deci, ar avea prioritate față de ele.

Notația `p > a {…}` aplică stilurile date tuturor tagurilor `<a>` care sunt copii direcți ai tagurilor `<p>`. La fel, `p a {…}` se aplică tuturor tagurilor `<a>` din interiorul tagurilor `<p>`, fie că sunt copii direcți, fie indirecți.

## Selectori pentru căutare (query selectors) {#query-selectors}

Nu vom folosi prea mult foile de stil în cartea asta. Să le înțelegi e util când programezi în browser, dar sunt destul de complicate încât să merite o carte separată. Motivul principal pentru care am prezentat sintaxa *selectorilor* (notația folosită în foile de stil ca să stabilească elementele cărora li se aplică un set de stiluri) e că putem folosi același mini-limbaj ca pe un mod eficient de a găsi elemente DOM.

Metoda `querySelectorAll`, definită atât pe obiectul `document`, cât și pe nodurile element, primește un string cu un selector și returnează un `NodeList` care conține toate elementele cu care se potrivește.

```html
<p>And if you go chasing
  <span class="animal">rabbits</span></p>
<p>And you know you're going to fall</p>
<p>Tell 'em a <span class="character">hookah smoking
  <span class="animal">caterpillar</span></span></p>
<p>Has given you the call</p>

<script>
  function count(selector) {
    return document.querySelectorAll(selector).length;
  }
  console.log(count("p"));           // All <p> elements
  // → 4
  console.log(count(".animal"));     // Class animal
  // → 2
  console.log(count("p .animal"));   // Animal inside of <p>
  // → 2
  console.log(count("p > .animal")); // Direct child of <p>
  // → 1
</script>
```

Spre deosebire de metode precum `getElementsByTagName`, obiectul returnat de `querySelectorAll` *nu* e viu. Nu se va schimba când schimbi documentul. Totuși, nici el nu e un array adevărat, așa că trebuie să apelezi `Array.from` dacă vrei să-l tratezi ca pe unul.

Metoda `querySelector` (fără partea `All`) funcționează asemănător. E utilă dacă vrei un singur element anume. Va returna doar primul element care se potrivește sau `null` când nu se potrivește niciun element.

## Poziționare și animație {#positioning-and-animating}

Proprietatea de stil `position` influențează puternic layoutul. Valoarea ei implicită e `static`, adică elementul stă la locul lui normal în document. Când e setată la `relative`, elementul ocupă în continuare spațiu în document, dar acum proprietățile de stil `top` și `left` pot fi folosite ca să-l muți față de acel loc normal. Când `position` e setată la `absolute`, elementul e scos din fluxul normal al documentului, adică nu mai ocupă spațiu și se poate suprapune cu alte elemente. Proprietățile lui `top` și `left` pot fi folosite ca să-l poziționezi absolut față de colțul din stânga sus al celui mai apropiat element care îl cuprinde și a cărui proprietate `position` nu e `static`, sau față de document, dacă nu există un astfel de element.

Putem folosi asta ca să creăm o animație. Documentul următor afișează imaginea unei pisici care se mișcă pe o elipsă:

```html
<p style="text-align: center">
  <img src="img/cat.png" style="position: relative">
</p>
<script>
  let cat = document.querySelector("img");
  let angle = Math.PI / 2;
  function animate(time, lastTime) {
    if (lastTime != null) {
      angle += (time - lastTime) * 0.001;
    }
    cat.style.top = (Math.sin(angle) * 20) + "px";
    cat.style.left = (Math.cos(angle) * 200) + "px";
    requestAnimationFrame(newTime => animate(newTime, time));
  }
  requestAnimationFrame(animate);
</script>
```

Săgeata gri arată traseul pe care se mișcă imaginea.

![O diagramă cu imaginea unei pisici și o săgeată circulară care îi arată mișcarea](pictures/cat-animation.png)

Imaginea noastră e centrată pe pagină și primește `position` cu valoarea `relative`. Vom actualiza în mod repetat stilurile `top` și `left` ale imaginii ca s-o mișcăm.

Scriptul folosește `requestAnimationFrame` ca să programeze rularea funcției `animate` ori de câte ori browserul e gata să redeseneze ecranul. Funcția `animate` apelează și ea, la rândul ei, `requestAnimationFrame` ca să programeze următoarea actualizare. Când fereastra (sau tabul) browserului e activă, asta va face ca actualizările să aibă loc cam de 60 de ori pe secundă, ceea ce de obicei dă o animație care arată bine.

Dacă am actualiza pur și simplu DOM-ul într-o buclă, pagina ar îngheța și nu s-ar vedea nimic pe ecran. Browserele nu își actualizează afișajul cât timp rulează un program JavaScript și nici nu permit vreo interacțiune cu pagina. De aceea avem nevoie de `requestAnimationFrame`. Îi spune browserului că am terminat deocamdată și că se poate apuca de lucrurile pe care le fac browserele, cum ar fi actualizarea ecranului și răspunsul la acțiunile utilizatorului.

Funcția de animație primește ca argument timpul curent. Ca mișcarea pisicii pe milisecundă să fie constantă, ea calculează viteza cu care se schimbă unghiul pe baza diferenței dintre timpul curent și ultima dată când a rulat funcția. Dacă ar muta unghiul cu o cantitate fixă la fiecare pas, mișcarea ar deveni sacadată când, de exemplu, o altă sarcină grea care rulează pe același calculator ar împiedica funcția să ruleze pentru o fracțiune de secundă.

Mișcarea în cerc se face cu funcțiile trigonometrice `Math.cos` și `Math.sin`. Pentru cei care nu le cunosc, le voi prezenta pe scurt, pentru că le vom folosi din când în când în cartea asta.

`Math.cos` și `Math.sin` sunt utile ca să găsești puncte care se află pe un cerc cu raza 1 în jurul punctului (0, 0). Ambele funcții își interpretează argumentul ca pe poziția pe acest cerc, unde 0 înseamnă punctul din extremitatea dreaptă a cercului, mergând în sensul acelor de ceasornic până când 2π (cam 6,28) ne-a dus în jurul întregului cerc. `Math.cos` îți spune coordonata x a punctului care corespunde poziției date, iar `Math.sin` dă coordonata y. Pozițiile (sau unghiurile) mai mari decât 2π sau mai mici decât 0 sunt valide. Rotația se repetă, astfel încât *a*+2π se referă la același unghi ca *a*.

Unitatea aceasta de măsură pentru unghiuri se numește radian. Un cerc întreg are 2π radiani, cam cum are 360 de grade când măsori în grade. Constanta π e disponibilă în JavaScript ca `Math.PI`.

![Diagramă care arată folosirea cosinusului și sinusului pentru calculul coordonatelor. E desenat un cerc cu raza 1, cu două puncte pe el. Unghiul, în radiani, de la partea dreaptă a cercului până la punct e folosit ca să se calculeze poziția fiecărui punct, cu „cos(unghi)” pentru distanța orizontală față de centrul cercului și sin(unghi) pentru distanța verticală.](pictures/cos_sin.svg)

Codul animației cu pisica ține un contor, `angle`, pentru unghiul curent al animației și îl mărește de fiecare dată când e apelată funcția `animate`. Apoi poate folosi acest unghi ca să calculeze poziția curentă a elementului imagine. Stilul `top` e calculat cu `Math.sin` și înmulțit cu 20, care e raza verticală a elipsei noastre. Stilul `left` se bazează pe `Math.cos` și e înmulțit cu 200, ca elipsa să fie mult mai lată decât e de înaltă.

Observă că stilurile au de obicei nevoie de *unități*. În cazul acesta, trebuie să adăugăm `"px"` la număr ca să-i spunem browserului că numărăm în pixeli (și nu în centimetri, „em”-uri sau alte unități). E ușor de uitat. Dacă folosești numere fără unități, stilul tău va fi ignorat, în afară de cazul în care numărul e 0, care înseamnă mereu același lucru, indiferent de unitate.

## Rezumat {#summary}

Programele JavaScript pot inspecta documentul pe care îl afișează browserul și se pot amesteca în el printr-o structură de date numită DOM. Această structură de date reprezintă modelul browserului pentru document, iar un program JavaScript o poate modifica ca să schimbe documentul vizibil.

DOM-ul e organizat ca un arbore, în care elementele sunt aranjate ierarhic după structura documentului. Obiectele care reprezintă elemente au proprietăți precum `parentNode` și `childNodes`, care pot fi folosite ca să navighezi prin acest arbore.

Felul în care e afișat un document poate fi influențat prin *stilizare*, atât atașând stiluri direct nodurilor, cât și definind reguli care se potrivesc cu anumite noduri. Există multe proprietăți de stil diferite, cum ar fi `color` sau `display`. Codul JavaScript poate lucra direct cu stilul unui element prin proprietatea lui `style`.

## Exerciții {#exercises}

### Construiește un tabel {#build-a-table}

Un tabel HTML e construit cu următoarea structură de taguri:

```html
<table>
  <tr>
    <th>name</th>
    <th>height</th>
    <th>place</th>
  </tr>
  <tr>
    <td>Kilimanjaro</td>
    <td>5895</td>
    <td>Tanzania</td>
  </tr>
</table>
```

Pentru fiecare *rând*, tagul `<table>` conține un tag `<tr>`. În aceste taguri `<tr>` putem pune elemente-celulă: fie celule de antet (`<th>`), fie celule obișnuite (`<td>`).

Pornind de la un set de date despre munți, un array de obiecte cu proprietățile `name`, `height` și `place`, generează structura DOM pentru un tabel care enumeră obiectele. Tabelul are o coloană pentru fiecare cheie și un rând pentru fiecare obiect, plus un rând de antet cu elemente `<th>` sus, care listează numele coloanelor.

Scrie asta astfel încât coloanele să fie deduse automat din obiecte, luând numele proprietăților primului obiect din date.

Afișează tabelul rezultat în document adăugându-l la elementul care are atributul `id` egal cu `"mountains"`.

După ce merge, aliniază la dreapta celulele care conțin valori numerice, setându-le proprietatea `style.textAlign` la `"right"`.

> [!TIP] Indicii
>
> Poți folosi `document.createElement` ca să creezi noduri element noi, `document.createTextNode` ca să creezi noduri de text și metoda `appendChild` ca să pui noduri în alte noduri.
>
> Va trebui să parcurgi numele cheilor o dată, ca să completezi rândul de sus, și apoi încă o dată pentru fiecare obiect din array, ca să construiești rândurile cu date. Ca să obții un array cu numele cheilor din primul obiect, îți va fi util `Object.keys`.
>
> Ca să adaugi tabelul la nodul părinte corect, poți folosi `document.getElementById` sau `document.querySelector` cu `"#mountains"` ca să găsești nodul.

### Elemente după numele tagului {#elements-by-tag-name}

Metoda `document.getElementsByTagName` returnează toate elementele copil cu un nume de tag dat. Implementează-ți propria versiune a ei, ca funcție care primește ca argumente un nod și un string (numele tagului) și returnează un array care conține toate nodurile element descendente cu numele de tag dat. Funcția ta ar trebui să parcurgă ea însăși documentul. Nu are voie să folosească o metodă ca `querySelectorAll` ca să facă treaba.

Ca să afli numele tagului unui element, folosește proprietatea lui `nodeName`. Dar observă că aceasta va returna numele tagului scris numai cu majuscule. Folosește metodele de string `toLowerCase` sau `toUpperCase` ca să compensezi asta.

> [!TIP] Indicii
>
> Soluția se exprimă cel mai ușor cu o funcție recursivă, asemănătoare cu [funcția `talksAbout`](#moving-through-the-tree) definită mai devreme în capitolul acesta.
>
> Ai putea apela recursiv chiar `byTagname`, concatenând array-urile rezultate ca să produci rezultatul. Sau ai putea crea o funcție interioară care se apelează recursiv și care are acces la o variabilă array definită în funcția exterioară, la care poate adăuga elementele potrivite pe care le găsește. Nu uita să apelezi o dată funcția interioară din funcția exterioară, ca să pornești procesul.
>
> Funcția recursivă trebuie să verifice tipul nodului. Aici ne interesează doar nodurile de tip 1 (`Node.ELEMENT_NODE`). Pentru astfel de noduri, trebuie să parcurgem copiii lor și, pentru fiecare copil, să vedem dacă se potrivește cu căutarea, făcând totodată un apel recursiv pe el ca să-i inspectăm propriii copii.

### Pălăria pisicii {#the-cats-hat}

Extinde animația cu pisica definită [mai devreme](#positioning-and-animating) astfel încât atât pisica, cât și pălăria ei (`<img src="img/hat.png">`) să se rotească pe orbită în părți opuse ale elipsei.

Sau fă pălăria să se învârtă în jurul pisicii. Sau schimbă animația în alt fel interesant.

Ca să-ți fie mai ușor să poziționezi mai multe obiecte, probabil vei vrea să treci la poziționarea absolută. Asta înseamnă că `top` și `left` sunt socotite față de colțul din stânga sus al documentului. Ca să eviți coordonatele negative, care ar face imaginea să iasă din pagina vizibilă, poți adăuga un număr fix de pixeli la valorile poziției.

> [!TIP] Indicii
>
> `Math.cos` și `Math.sin` măsoară unghiurile în radiani, unde un cerc întreg e 2π. Pentru un unghi dat, poți obține unghiul opus adunând jumătate din acesta, adică `Math.PI`. Asta poate fi util ca să pui pălăria în partea opusă a orbitei.

[Rulează exemplele online](https://eloquentjavascript.net/14_dom.html)
