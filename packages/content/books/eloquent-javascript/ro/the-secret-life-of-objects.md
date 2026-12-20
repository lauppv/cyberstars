# Viața secretă a obiectelor {#the-secret-life-of-objects}

> Un tip de date abstract se realizează scriind un fel special de program \[…\] care definește tipul prin operațiile care pot fi făcute asupra lui.
>
> Barbara Liskov, *Programming with Abstract Data Types* (Programarea cu tipuri de date abstracte)

![Ilustrație cu un iepure lângă prototipul lui, o reprezentare schematică a unui iepure](pictures/chapter_picture_6.jpg)

[Capitolul 4](data-structures-objects-and-arrays.md) a prezentat obiectele din JavaScript ca recipiente care țin alte date. În cultura programării, *programarea orientată pe obiecte* e un set de tehnici care folosesc obiectele ca principiu central de organizare a programului. Deși nimeni nu cade cu adevărat de acord asupra definiției ei exacte, programarea orientată pe obiecte a influențat designul multor limbaje de programare, inclusiv JavaScript. Capitolul acesta descrie felul în care ideile acestea pot fi aplicate în JavaScript.

## Tipuri de date abstracte {#abstract-data-types}

Ideea principală din programarea orientată pe obiecte e să folosești obiectele, sau mai degrabă *tipurile* de obiecte, ca unitate de organizare a programului. Dacă îți construiești programul ca pe un număr de tipuri de obiecte strict separate, ai un fel de a te gândi la structura lui și, astfel, de a impune un fel de disciplină, care împiedică totul să se încurce.

Felul în care faci asta e să te gândești la obiecte cam cum te-ai gândi la un mixer electric sau la un alt aparat de uz casnic. Oamenii care proiectează și asamblează un mixer trebuie să facă o muncă specializată, care cere știința materialelor și înțelegerea electricității. Ei ascund toate astea într-o carcasă netedă de plastic, ca oamenii care vor doar să amestece aluat de clătite să nu trebuiască să-și bată capul cu ele. Aceștia trebuie să înțeleagă doar cele câteva butoane cu care se folosește mixerul.

La fel, un *tip de date abstract*, sau o *clasă de obiecte*, e un subprogram care poate conține cod oricât de complicat, dar expune un set limitat de metode și proprietăți pe care ar trebui să le folosească oamenii care lucrează cu el. Asta permite ca programele mari să fie construite dintr-un număr de tipuri de aparate, limitând cât de încurcate sunt aceste părți diferite între ele, pentru că le cere să comunice unele cu altele doar în anumite feluri.

Dacă se găsește o problemă într-o astfel de clasă de obiecte, ea poate fi adesea reparată sau chiar rescrisă complet fără să afecteze restul programului. Mai mult, s-ar putea să poți folosi clasele de obiecte în mai multe programe diferite, ca să nu fie nevoie să le refaci funcționalitatea de la zero. Te poți gândi la structurile de date incluse în JavaScript, cum sunt array-urile și stringurile, ca la astfel de tipuri de date abstracte refolosibile.

Fiecare tip de date abstract are o *interfață*, mulțimea operațiilor pe care codul din afară le poate face asupra lui. Orice detalii dincolo de această interfață sunt *încapsulate*, tratate ca fiind interne tipului și fără importanță pentru restul programului.

Chiar și lucruri de bază, cum sunt numerele, pot fi văzute ca un tip de date abstract a cărui interfață ne permite să le adunăm, să le înmulțim, să le comparăm și așa mai departe. De fapt, fixația pe *obiecte* individuale ca unitate principală de organizare din programarea orientată pe obiecte clasică e cam nefericită, pentru că bucățile de funcționalitate utile implică adesea un grup de clase de obiecte diferite care lucrează strâns împreună.

## Metode {#methods}

În JavaScript, metodele nu sunt nimic mai mult decât proprietăți care țin valori de tip funcție. Iată o metodă simplă:

```javascript
function speak(line) {
  console.log(`The ${this.type} rabbit says '${line}'`);
}
let whiteRabbit = {type: "white", speak};
let hungryRabbit = {type: "hungry", speak};

whiteRabbit.speak("Oh my fur and whiskers");
// → The white rabbit says 'Oh my fur and whiskers'
hungryRabbit.speak("Got any carrots?");
// → The hungry rabbit says 'Got any carrots?'
```

De obicei, o metodă trebuie să facă ceva cu obiectul pe care a fost apelată. Când o funcție e apelată ca metodă (căutată ca proprietate și apelată imediat, ca în `object.method()`), variabila numită `this` din corpul ei arată automat spre obiectul pe care a fost apelată.

Te poți gândi la `this` ca la un parametru în plus, care e dat funcției altfel decât parametrii obișnuiți. Dacă vrei să-l dai explicit, poți folosi metoda `call` a unei funcții, care primește valoarea lui `this` ca prim argument și tratează celelalte argumente ca parametri normali.

```javascript
speak.call(whiteRabbit, "Hurry");
// → The white rabbit says 'Hurry'
```

Pentru că fiecare funcție are propria variabilă `this`, a cărei valoare depinde de felul în care e apelată, nu te poți referi la `this` din scope-ul înconjurător într-o funcție obișnuită definită cu cuvântul cheie `function`.

Arrow functions sunt diferite. Ele nu își leagă propriul `this`, dar pot vedea variabila `this` din scope-ul din jurul lor. Așa că poți face ceva ca în codul următor, care se referă la `this` dintr-o funcție locală:

```javascript
let finder = {
  find(array) {
    return array.some(v => v == this.value);
  },
  value: 5
};
console.log(finder.find([4, 5]));
// → true
```

O proprietate ca `find(array)` într-o expresie de obiect e o prescurtare pentru definirea unei metode. Ea creează o proprietate numită `find` și îi dă ca valoare o funcție.

Dacă aș fi scris argumentul pentru `some` folosind cuvântul cheie `function`, codul acesta n-ar fi mers.

## Prototipuri {#prototypes}

Un fel de a crea un tip de obiect iepure cu o metodă `speak` ar fi să creezi o funcție ajutătoare care primește ca parametru un tip de iepure și returnează un obiect care îl ține în proprietatea lui `type` și funcția noastră de vorbit în proprietatea `speak`.

Toți iepurii au în comun aceeași metodă. Mai ales pentru tipurile cu multe metode, ar fi bine să existe un fel de a ține metodele unui tip într-un singur loc, în loc să le adaugi fiecărui obiect în parte.

În JavaScript, *prototipurile* sunt felul în care se face asta. Obiectele pot fi legate de alte obiecte, ca să primească, ca prin magie, toate proprietățile pe care le are celălalt obiect. Obiectele simple, de zi cu zi, create cu notația `{}`, sunt legate de un obiect numit `Object.prototype`.

```javascript
let empty = {};
console.log(empty.toString);
// → function toString(){…}
console.log(empty.toString());
// → [object Object]
```

Pare că tocmai am scos o proprietate dintr-un obiect gol. Dar, de fapt, `toString` e o metodă păstrată în `Object.prototype`, deci e disponibilă în majoritatea obiectelor.

Când un obiect primește o cerere pentru o proprietate pe care nu o are, proprietatea va fi căutată în prototipul lui. Dacă nici acela nu o are, se caută în prototipul *prototipului* și tot așa, până se ajunge la un obiect fără prototip (`Object.prototype` e un astfel de obiect).

```javascript
console.log(Object.getPrototypeOf({}) == Object.prototype);
// → true
console.log(Object.getPrototypeOf(Object.prototype));
// → null
```

Cum probabil ghicești, `Object.getPrototypeOf` returnează prototipul unui obiect.

Multe obiecte nu au direct `Object.prototype` ca prototip, ci au un alt obiect, care oferă un alt set de proprietăți implicite. Funcțiile derivă din `Function.prototype`, iar array-urile derivă din `Array.prototype`.

```javascript
console.log(Object.getPrototypeOf(Math.max) ==
            Function.prototype);
// → true
console.log(Object.getPrototypeOf([]) == Array.prototype);
// → true
```

Un astfel de obiect prototip va avea la rândul lui un prototip, adesea `Object.prototype`, așa că oferă în continuare, indirect, metode ca `toString`.

Poți folosi `Object.create` ca să creezi un obiect cu un anumit prototip.

```javascript
let protoRabbit = {
  speak(line) {
    console.log(`The ${this.type} rabbit says '${line}'`);
  }
};
let blackRabbit = Object.create(protoRabbit);
blackRabbit.type = "black";
blackRabbit.speak("I am fear and darkness");
// → The black rabbit says 'I am fear and darkness'
```

Iepurele „proto” se poartă ca un recipient pentru proprietățile pe care le au în comun toți iepurii. Un obiect iepure individual, cum e iepurele negru, conține proprietățile care se aplică doar lui (în cazul ăsta, tipul lui) și primește proprietățile comune de la prototipul lui.

## Clase {#classes}

Sistemul de prototipuri din JavaScript poate fi văzut ca o variantă cam liberă a tipurilor de date abstracte sau a claselor. O *clasă* definește forma unui tip de obiect, ce metode și proprietăți are. Un astfel de obiect se numește o *instanță* a clasei.

Prototipurile sunt utile ca să definești proprietăți pentru care toate instanțele unei clase au aceeași valoare. Proprietățile care diferă de la o instanță la alta, cum e proprietatea `type` a iepurilor noștri, trebuie păstrate direct în obiectele înseși.

Ca să creezi o instanță a unei clase date, trebuie să faci un obiect care derivă din prototipul potrivit, dar *și* să ai grijă ca el însuși să aibă proprietățile pe care ar trebui să le aibă instanțele acestei clase. Asta face o funcție *constructor*.

```javascript
function makeRabbit(type) {
  let rabbit = Object.create(protoRabbit);
  rabbit.type = type;
  return rabbit;
}
```

Notația de clasă din JavaScript face mai ușor să definești acest tip de funcție, împreună cu un obiect prototip.

```javascript
class Rabbit {
  constructor(type) {
    this.type = type;
  }
  speak(line) {
    console.log(`The ${this.type} rabbit says '${line}'`);
  }
}
```

Cuvântul cheie `class` începe o declarație de clasă, care ne permite să definim împreună un constructor și un set de metode. Între acoladele declarației poți scrie oricâte metode. Efectul codului acesta e că definește o variabilă numită `Rabbit`, care ține o funcție ce rulează codul din `constructor` și are o proprietate `prototype` care ține metoda `speak`.

Funcția aceasta nu poate fi apelată ca o funcție normală. În JavaScript, constructorii sunt apelați punând în fața lor cuvântul cheie `new`. Asta creează un obiect instanță nou, al cărui prototip e obiectul din proprietatea `prototype` a funcției, apoi rulează funcția cu `this` legat de noul obiect și, la final, returnează obiectul.

```javascript
let killerRabbit = new Rabbit("killer");
```

De fapt, `class` a fost introdus abia în ediția din 2015 a JavaScript. Orice funcție poate fi folosită ca constructor și, înainte de 2015, o clasă se definea scriind o funcție obișnuită și apoi modificându-i proprietatea `prototype`.

```javascript
function ArchaicRabbit(type) {
  this.type = type;
}
ArchaicRabbit.prototype.speak = function(line) {
  console.log(`The ${this.type} rabbit says '${line}'`);
};
let oldSchoolRabbit = new ArchaicRabbit("old school");
```

Din acest motiv, toate funcțiile care nu sunt arrow functions încep cu o proprietate `prototype` care ține un obiect gol.

Prin convenție, numele constructorilor se scriu cu literă mare, ca să poată fi deosebite ușor de alte funcții.

E important să înțelegi diferența dintre felul în care un prototip e asociat cu un constructor (prin proprietatea lui `prototype`) și felul în care obiectele *au* un prototip (care poate fi găsit cu `Object.getPrototypeOf`). Prototipul propriu-zis al unui constructor e `Function.prototype`, pentru că constructorii sunt funcții. *Proprietatea* `prototype` a funcției constructor ține prototipul folosit pentru instanțele create prin ea.

```javascript
console.log(Object.getPrototypeOf(Rabbit) ==
            Function.prototype);
// → true
console.log(Object.getPrototypeOf(killerRabbit) ==
            Rabbit.prototype);
// → true
```

De obicei, constructorii adaugă lui `this` niște proprietăți proprii fiecărei instanțe. Se pot declara proprietăți și direct în declarația clasei. Spre deosebire de metode, astfel de proprietăți sunt adăugate obiectelor instanță, nu prototipului.

```javascript
class Particle {
  speed = 0;
  constructor(position) {
    this.position = position;
  }
}
```

Ca și `function`, `class` poate fi folosit atât în instrucțiuni, cât și în expresii. Când e folosit ca expresie, nu definește o variabilă, ci doar produce constructorul ca valoare. Într-o expresie de clasă ai voie să lași deoparte numele clasei.

```javascript
let object = new class { getWord() { return "hello"; } };
console.log(object.getWord());
// → hello
```

## Proprietăți private {#private-properties}

E obișnuit ca o clasă să definească niște proprietăți și metode pentru uz intern, care nu fac parte din interfața ei. Acestea se numesc proprietăți *private*, spre deosebire de cele *publice*, care fac parte din interfața externă a obiectului.

Ca să declari o metodă privată, pune un semn `#` în fața numelui ei. Astfel de metode pot fi apelate doar din interiorul declarației `class` care le definește.

```javascript
class SecretiveObject {
  #getSecret() {
    return "I ate all the plums";
  }
  interrogate() {
    let shallISayIt = this.#getSecret();
    return "never";
  }
}
```

Când o clasă nu declară un constructor, primește automat unul gol.

Dacă încerci să apelezi `#getSecret` din afara clasei, primești o eroare. Existența ei e ascunsă complet în declarația clasei.

Ca să folosești proprietăți private de instanță, trebuie să le declari. Proprietățile obișnuite pot fi create doar atribuindu-le o valoare, dar proprietățile private *trebuie* declarate în declarația clasei ca să fie măcar disponibile.

Clasa aceasta implementează un aparat care îți dă un număr întreg aleator mai mic decât un număr maxim dat. Are o singură proprietate publică: `getNumber`.

```javascript
class RandomSource {
  #max;
  constructor(max) {
    this.#max = max;
  }
  getNumber() {
    return Math.floor(Math.random() * this.#max);
  }
}
```

## Suprascrierea proprietăților derivate {#overriding-derived-properties}

Când adaugi o proprietate unui obiect, fie că ea există în prototip sau nu, proprietatea e adăugată obiectului *însuși*. Dacă exista deja o proprietate cu același nume în prototip, aceasta nu va mai afecta obiectul, pentru că acum e ascunsă în spatele proprietății proprii a obiectului.

```javascript
Rabbit.prototype.teeth = "small";
console.log(killerRabbit.teeth);
// → small
killerRabbit.teeth = "long, sharp, and bloody";
console.log(killerRabbit.teeth);
// → long, sharp, and bloody
console.log((new Rabbit("basic")).teeth);
// → small
console.log(Rabbit.prototype.teeth);
// → small
```

Diagrama următoare schițează situația după ce rulează codul acesta. Prototipurile `Rabbit` și `Object` stau în spatele lui `killerRabbit` ca un fel de fundal, unde pot fi căutate proprietățile care nu se găsesc în obiectul însuși.

![O diagramă care arată structura obiectelor pentru iepuri și prototipurile lor. E o cutie pentru instanța 'killerRabbit' (care ține proprietăți de instanță ca 'type'), cu cele două prototipuri ale ei, 'Rabbit.prototype' (care ține metoda 'speak') și 'Object.prototype' (care ține metode ca 'toString'), așezate unul în spatele celuilalt în spatele ei.](pictures/rabbits.svg)

Suprascrierea proprietăților care există într-un prototip poate fi un lucru util. Cum arată exemplul cu dinții iepurelui, suprascrierea poate fi folosită ca să exprimi proprietăți excepționale în instanțele unei clase de obiecte mai generale, lăsând obiectele obișnuite să ia o valoare standard din prototipul lor.

Suprascrierea e folosită și ca să dea prototipurilor standard pentru funcții și array-uri o altă metodă `toString` decât cea a prototipului de bază pentru obiecte.

```javascript
console.log(Array.prototype.toString ==
            Object.prototype.toString);
// → false
console.log([1, 2].toString());
// → 1,2
```

Dacă apelezi `toString` pe un array, primești un rezultat asemănător cu ce obții apelând `.join(",")` pe el. Pune virgule între valorile din array. Dacă apelezi direct `Object.prototype.toString` cu un array, primești un alt string. Funcția aceea nu știe de array-uri, așa că pune pur și simplu cuvântul *object* și numele tipului între paranteze drepte.

```javascript
console.log(Object.prototype.toString.call([1, 2]));
// → [object Array]
```

## Map-uri {#maps}

Am văzut cuvântul *map* folosit în [capitolul anterior](higher-order-functions.md#transforming-with-map) pentru o operație care transformă o structură de date aplicând o funcție elementelor ei. Oricât de derutant ar fi, în programare același cuvânt e folosit pentru un lucru înrudit, dar destul de diferit.

Un *map* (substantiv) e o structură de date care asociază valori (cheile) cu alte valori. De exemplu, ai putea vrea să asociezi nume cu vârste. Se pot folosi obiecte pentru asta.

```javascript
let ages = {
  Boris: 39,
  Liang: 22,
  Júlia: 62
};

console.log(`Júlia is ${ages["Júlia"]}`);
// → Júlia is 62
console.log("Is Jack's age known?", "Jack" in ages);
// → Is Jack's age known? false
console.log("Is toString's age known?", "toString" in ages);
// → Is toString's age known? true
```

Aici, numele proprietăților obiectului sunt numele oamenilor, iar valorile proprietăților sunt vârstele lor. Dar sigur n-am pus în map-ul nostru pe nimeni numit toString. Totuși, pentru că obiectele simple derivă din `Object.prototype`, pare că proprietatea e acolo.

Din acest motiv, e periculos să folosești obiecte simple ca map-uri. Există mai multe feluri posibile de a evita problema. Mai întâi, poți crea obiecte *fără* prototip. Dacă îi dai `null` lui `Object.create`, obiectul rezultat nu va deriva din `Object.prototype` și poate fi folosit fără grijă ca map.

```javascript
console.log("toString" in Object.create(null));
// → false
```

Numele proprietăților unui obiect trebuie să fie stringuri. Dacă ai nevoie de un map ale cărui chei nu pot fi convertite ușor în stringuri, cum sunt obiectele, nu poți folosi un obiect ca map.

Din fericire, JavaScript vine cu o clasă numită `Map`, scrisă exact pentru acest scop. Ea păstrează o asociere și permite chei de orice tip.

```javascript
let ages = new Map();
ages.set("Boris", 39);
ages.set("Liang", 22);
ages.set("Júlia", 62);

console.log(`Júlia is ${ages.get("Júlia")}`);
// → Júlia is 62
console.log("Is Jack's age known?", ages.has("Jack"));
// → Is Jack's age known? false
console.log(ages.has("toString"));
// → false
```

Metodele `set`, `get` și `has` fac parte din interfața obiectului `Map`. Să scrii o structură de date care poate actualiza și căuta rapid într-un set mare de valori nu e ușor, dar nu trebuie să ne facem griji pentru asta. Altcineva a făcut-o pentru noi și putem trece prin această interfață simplă ca să-i folosim munca.

Dacă ai totuși un obiect simplu pe care trebuie, dintr-un motiv sau altul, să-l tratezi ca map, e util să știi că `Object.keys` returnează doar cheile *proprii* ale unui obiect, nu și pe cele din prototip. Ca alternativă la operatorul `in`, poți folosi funcția `Object.hasOwn`, care ignoră prototipul obiectului.

```javascript
console.log(Object.hasOwn({x: 1}, "x"));
// → true
console.log(Object.hasOwn({x: 1}, "toString"));
// → false
```

## Polimorfism {#polymorphism}

Când apelezi funcția `String` (care convertește o valoare într-un string) pe un obiect, ea va apela metoda `toString` a acelui obiect, ca să încerce să creeze din el un string cu sens. Am spus că unele dintre prototipurile standard își definesc propria versiune de `toString`, ca să poată crea un string care conține informații mai utile decât `"[object Object]"`. Poți face și tu asta.

```javascript
Rabbit.prototype.toString = function() {
  return `a ${this.type} rabbit`;
};

console.log(String(killerRabbit));
// → a killer rabbit
```

Acesta e un exemplu simplu al unei idei puternice. Când o bucată de cod e scrisă să lucreze cu obiecte care au o anumită interfață (în cazul ăsta, o metodă `toString`), orice fel de obiect care se întâmplă să suporte această interfață poate fi băgat în cod și va putea lucra cu el.

Tehnica aceasta se numește *polimorfism*. Codul polimorf poate lucra cu valori de forme diferite, atâta timp cât ele suportă interfața pe care o așteaptă.

Un exemplu de interfață folosită pe scară largă e cea a obiectelor asemănătoare array-urilor, care au o proprietate `length` ce ține un număr și proprietăți numerotate pentru fiecare dintre elementele lor. Atât array-urile, cât și stringurile suportă această interfață, la fel ca diverse alte obiecte, pe unele dintre ele le vom vedea mai târziu, în capitolele despre browser. Poți apela majoritatea metodelor de array, cum e `Array.prototype.forEach`, pe orice oferă această interfață.

```javascript
Array.prototype.forEach.call({
  length: 2,
  0: "A",
  1: "B"
}, elt => console.log(elt));
// → A
// → B
```

## Getteri, setteri și membri statici {#getters-setters-and-statics}

Interfețele conțin adesea proprietăți simple, nu doar metode. De exemplu, obiectele `Map` au o proprietate `size` care îți spune câte chei sunt păstrate în ele.

Nu e necesar ca un astfel de obiect să calculeze și să păstreze o astfel de proprietate direct în instanță. Chiar și proprietățile accesate direct pot ascunde un apel de metodă. Astfel de metode se numesc *getteri* și se definesc scriind `get` în fața numelui metodei într-o expresie de obiect sau într-o declarație de clasă.

```javascript
let varyingSize = {
  get size() {
    return Math.floor(Math.random() * 100);
  }
};

console.log(varyingSize.size);
// → 73
console.log(varyingSize.size);
// → 49
```

De fiecare dată când cineva citește proprietatea `size` a acestui obiect, e apelată metoda asociată. Poți face ceva asemănător când se scrie într-o proprietate, folosind un *setter*.

```javascript
class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }
  get fahrenheit() {
    return this.celsius * 1.8 + 32;
  }
  set fahrenheit(value) {
    this.celsius = (value - 32) / 1.8;
  }

  static fromFahrenheit(value) {
    return new Temperature((value - 32) / 1.8);
  }
}

let temp = new Temperature(22);
console.log(temp.fahrenheit);
// → 71.6
temp.fahrenheit = 86;
console.log(temp.celsius);
// → 30
```

Clasa `Temperature` îți permite să citești și să scrii temperatura fie în grade Celsius, fie în grade Fahrenheit, dar intern păstrează doar Celsius și face automat conversia din și în Celsius în getterul și setterul `fahrenheit`.

Uneori vrei să atașezi niște proprietăți direct funcției constructor, nu prototipului. Astfel de metode nu vor avea acces la o instanță a clasei, dar pot fi folosite, de exemplu, ca să ofere feluri în plus de a crea instanțe.

Într-o declarație de clasă, metodele sau proprietățile care au scris `static` înaintea numelui sunt păstrate în constructor. De exemplu, clasa `Temperature` îți permite să scrii `Temperature.fromFahrenheit(100)` ca să creezi o temperatură folosind grade Fahrenheit.

```javascript
let boil = Temperature.fromFahrenheit(212);
console.log(boil.celsius);
// → 100
```

## Simboluri {#symbols}

Am spus în [Capitolul 4](data-structures-objects-and-arrays.md#array-loops) că o buclă `for`/`of` poate parcurge mai multe feluri de structuri de date. Acesta e încă un caz de polimorfism. Astfel de bucle așteaptă ca structura de date să expună o anumită interfață, iar array-urile și stringurile o fac. Și putem adăuga această interfață și propriilor noastre obiecte! Dar, înainte s-o facem, trebuie să aruncăm o privire scurtă asupra tipului simbol.

Se poate ca mai multe interfețe să folosească același nume de proprietate pentru lucruri diferite. De exemplu, la obiectele asemănătoare array-urilor, `length` se referă la numărul de elemente din colecție. Dar o interfață de obiect care descrie un traseu de drumeție ar putea folosi `length` ca să dea lungimea traseului în metri. Nu ar fi posibil ca un obiect să respecte ambele interfețe.

Un obiect care încearcă să fie și traseu, și asemănător array-urilor (poate ca să-și enumere punctele de pe drum) e cam tras de păr, iar genul ăsta de problemă nu e chiar atât de des întâlnit în practică. Totuși, pentru lucruri ca protocolul de iterare, cei care au proiectat limbajul au avut nevoie de un tip de proprietate care să nu intre *cu adevărat* în conflict cu niciuna dintre celelalte. Așa că în 2015 au fost adăugate în limbaj *simbolurile*.

Majoritatea proprietăților, inclusiv toate cele pe care le-am văzut până acum, au ca nume stringuri. Dar se pot folosi și simboluri ca nume de proprietăți. Simbolurile sunt valori create cu funcția `Symbol`. Spre deosebire de stringuri, simbolurile nou create sunt unice. Nu poți crea de două ori același simbol.

```javascript
let sym = Symbol("name");
console.log(sym == Symbol("name"));
// → false
Rabbit.prototype[sym] = 55;
console.log(killerRabbit[sym]);
// → 55
```

Stringul pe care i-l dai lui `Symbol` e inclus când convertești simbolul într-un string și poate face mai ușor să recunoști un simbol când, de exemplu, îl afișezi în consolă. Dar dincolo de asta nu are niciun sens. Mai multe simboluri pot avea același nume.

Pentru că sunt și unice, și utilizabile ca nume de proprietăți, simbolurile sunt potrivite pentru a defini interfețe care pot trăi în pace alături de alte proprietăți, oricare ar fi numele acestora.

```javascript
const length = Symbol("length");
Array.prototype[length] = 0;

console.log([1, 2].length);
// → 2
console.log([1, 2][length]);
// → 0
```

Poți include proprietăți simbol în expresii de obiect și în clase punând paranteze drepte în jurul numelui proprietății. Asta face ca expresia dintre paranteze să fie evaluată ca să producă numele proprietății, la fel ca la notația cu paranteze drepte pentru accesarea proprietăților.

```javascript
let myTrip = {
  length: 2,
  0: "Lankwitz",
  1: "Babelsberg",
  [length]: 21500
};
console.log(myTrip[length], myTrip.length);
// → 21500 2
```

## Interfața de iterator {#the-iterator-interface}

Obiectul dat unei bucle `for`/`of` trebuie să fie *iterabil*. Asta înseamnă că are o metodă numită cu simbolul `Symbol.iterator` (o valoare simbol definită de limbaj, păstrată ca proprietate a funcției `Symbol`).

Când e apelată, metoda aceea ar trebui să returneze un obiect care oferă o a doua interfață, *iteratorul*. Acesta e lucrul care iterează propriu-zis. Are o metodă `next` care returnează următorul rezultat. Rezultatul acela ar trebui să fie un obiect cu o proprietate `value`, care dă următoarea valoare, dacă există una, și o proprietate `done`, care ar trebui să fie true când nu mai sunt rezultate și false altfel.

Observă că numele de proprietăți `next`, `value` și `done` sunt stringuri simple, nu simboluri. Doar `Symbol.iterator`, care probabil va fi adăugat la *foarte multe* obiecte diferite, e un simbol propriu-zis.

Putem folosi direct și noi această interfață.

```javascript
let okIterator = "OK"[Symbol.iterator]();
console.log(okIterator.next());
// → {value: "O", done: false}
console.log(okIterator.next());
// → {value: "K", done: false}
console.log(okIterator.next());
// → {value: undefined, done: true}
```

Hai să implementăm o structură de date iterabilă asemănătoare cu lista înlănțuită din exercițiul din [Capitolul 4](data-structures-objects-and-arrays.md). De data asta vom scrie lista ca o clasă.

```javascript
class List {
  constructor(value, rest) {
    this.value = value;
    this.rest = rest;
  }

  get length() {
    return 1 + (this.rest ? this.rest.length : 0);
  }

  static fromArray(array) {
    let result = null;
    for (let i = array.length - 1; i >= 0; i--) {
      result = new this(array[i], result);
    }
    return result;
  }
}
```

Observă că, într-o metodă statică, `this` arată spre constructorul clasei, nu spre o instanță. Când e apelată o metodă statică, nu există nicio instanță prin preajmă.

Parcurgerea unei liste ar trebui să returneze toate elementele listei, de la început până la sfârșit. Vom scrie o clasă separată pentru iterator.

```javascript
class ListIterator {
  constructor(list) {
    this.list = list;
  }

  next() {
    if (this.list == null) {
      return {done: true};
    }
    let value = this.list.value;
    this.list = this.list.rest;
    return {value, done: false};
  }
}
```

Clasa ține evidența progresului parcurgerii listei actualizându-și proprietatea `list`, ca să treacă la următorul obiect din listă de fiecare dată când returnează o valoare, și raportează că a terminat când lista aceea e goală (null).

Hai să facem clasa `List` iterabilă. Pe parcursul acestei cărți, voi folosi din când în când modificarea prototipului după definirea clasei ca să adaug metode claselor, ca bucățile individuale de cod să rămână mici și de sine stătătoare. Într-un program obișnuit, unde nu e nevoie să împarți codul în bucăți mici, ai declara în schimb aceste metode direct în clasă.

```javascript
List.prototype[Symbol.iterator] = function() {
  return new ListIterator(this);
};
```

Acum putem parcurge o listă cu `for`/`of`.

```javascript
let list = List.fromArray([1, 2, 3]);
for (let element of list) {
  console.log(element);
}
// → 1
// → 2
// → 3
```

Sintaxa `...` din notația de array și din apelurile de funcții merge la fel cu orice obiect iterabil. De exemplu, poți folosi `[...value]` ca să creezi un array care conține elementele dintr-un obiect iterabil oarecare.

```javascript
console.log([..."PCI"]);
// → ["P", "C", "I"]
```

## Moștenire {#inheritance}

Imaginează-ți că avem nevoie de un tip de listă foarte asemănător cu clasa `List` pe care am văzut-o înainte, dar, pentru că îi vom cere lungimea tot timpul, nu vrem să trebuiască să-și parcurgă `rest`-ul de fiecare dată. În schimb, vrem să păstrăm lungimea în fiecare instanță, ca să o putem accesa eficient.

Sistemul de prototipuri din JavaScript face posibil să creezi o clasă *nouă*, foarte asemănătoare cu clasa veche, dar cu definiții noi pentru unele dintre proprietățile ei. Prototipul noii clase derivă din prototipul vechi, dar adaugă o definiție nouă pentru, să zicem, getterul `length`.

În termenii programării orientate pe obiecte, asta se numește *moștenire*. Noua clasă moștenește proprietăți și comportament de la clasa veche.

```javascript
class LengthList extends List {
  #length;

  constructor(value, rest) {
    super(value, rest);
    this.#length = super.length;
  }

  get length() {
    return this.#length;
  }
}

console.log(LengthList.fromArray([1, 2, 3]).length);
// → 3
```

Folosirea cuvântului `extends` arată că această clasă nu ar trebui să se bazeze direct pe prototipul implicit `Object`, ci pe o altă clasă. Aceasta se numește *superclasă*. Clasa derivată e *subclasa*.

Ca să inițializeze o instanță `LengthList`, constructorul apelează constructorul superclasei prin cuvântul cheie `super`. Asta e necesar pentru că, dacă noul obiect trebuie să se poarte (în mare) ca un `List`, va avea nevoie de proprietățile de instanță pe care le au listele.

Apoi constructorul păstrează lungimea listei într-o proprietate privată. Dacă am fi scris acolo `this.length`, s-ar fi apelat getterul propriu al clasei, care încă nu merge, pentru că `#length` încă nu a fost completat. Putem folosi `super.something` ca să apelăm metode și getteri de pe prototipul superclasei, lucru adesea util.

Moștenirea ne permite să construim tipuri de date ușor diferite din tipuri de date existente cu relativ puțină muncă. E o parte fundamentală a tradiției orientate pe obiecte, alături de încapsulare și polimorfism. Dar, în timp ce ultimele două sunt acum privite în general ca idei minunate, moștenirea e mai controversată.

În timp ce încapsularea și polimorfismul pot fi folosite ca să *separe* bucăți de cod unele de altele, reducând cât de încurcat e programul în ansamblu, moștenirea leagă în mod fundamental clasele între ele, creând *mai multă* încurcătură. Când moștenești de la o clasă, de obicei trebuie să știi mai multe despre cum funcționează decât atunci când doar o folosești. Moștenirea poate fi o unealtă utilă ca să faci unele tipuri de programe mai concise, dar n-ar trebui să fie prima unealtă după care întinzi mâna și probabil n-ar trebui să cauți activ ocazii de a construi ierarhii de clase (arbori genealogici de clase).

## Operatorul instanceof {#the-instanceof-operator}

Din când în când e util să știi dacă un obiect a fost derivat dintr-o anumită clasă. Pentru asta, JavaScript oferă un operator binar numit `instanceof`.

```javascript
console.log(
  new LengthList(1, null) instanceof LengthList);
// → true
console.log(new LengthList(2, null) instanceof List);
// → true
console.log(new List(3, null) instanceof LengthList);
// → false
console.log([1] instanceof Array);
// → true
```

Operatorul vede prin tipurile moștenite, așa că un `LengthList` e o instanță a lui `List`. Operatorul poate fi aplicat și constructorilor standard, ca `Array`. Aproape orice obiect e o instanță a lui `Object`.

## Rezumat {#summary}

Obiectele fac mai mult decât să-și țină propriile proprietăți. Au prototipuri, care sunt alte obiecte. Se vor purta ca și cum ar avea proprietăți pe care nu le au, atâta timp cât prototipul lor are proprietatea respectivă. Obiectele simple au ca prototip `Object.prototype`.

Constructorii, care sunt funcții ale căror nume încep de obicei cu literă mare, pot fi folosiți cu operatorul `new` ca să creezi obiecte noi. Prototipul noului obiect va fi obiectul găsit în proprietatea `prototype` a constructorului. Poți profita bine de asta punând în prototip proprietățile pe care le au în comun toate valorile unui anumit tip. Există o notație `class` care oferă un fel clar de a defini un constructor și prototipul lui.

Poți defini getteri și setteri ca să apelezi în secret metode de fiecare dată când e accesată o proprietate a unui obiect. Metodele statice sunt metode păstrate în constructorul unei clase, nu în prototipul ei.

Operatorul `instanceof` îți poate spune, dacă îi dai un obiect și un constructor, dacă acel obiect e o instanță a acelui constructor.

Un lucru util pe care îl poți face cu obiectele e să le specifici o interfață și să le spui tuturor că ar trebui să vorbească cu obiectul tău doar prin acea interfață. Restul detaliilor din care e făcut obiectul tău sunt acum *încapsulate*, ascunse în spatele interfeței. Poți folosi proprietăți private ca să ascunzi o parte a obiectului tău de lumea din afară.

Mai multe tipuri pot implementa aceeași interfață. Codul scris să folosească o interfață știe automat să lucreze cu oricâte obiecte diferite care oferă interfața. Asta se numește *polimorfism*.

Când implementezi mai multe clase care diferă doar prin câteva detalii, poate fi de ajutor să scrii noile clase ca *subclase* ale unei clase existente, *moștenind* o parte din comportamentul ei.

## Exerciții {#exercises}

### Un tip vector {#a-vector-type}

Scrie o clasă `Vec` care reprezintă un vector în spațiul bidimensional. Ea primește parametrii `x` și `y` (numere), pe care îi salvează în proprietăți cu același nume.

Dă prototipului lui `Vec` două metode, `plus` și `minus`, care primesc ca parametru un alt vector și returnează un vector nou, care are suma sau diferența valorilor *x* și *y* ale celor doi vectori (`this` și parametrul).

Adaugă prototipului o proprietate getter `length`, care calculează lungimea vectorului, adică distanța punctului (*x*, *y*) față de origine (0, 0).

> [!TIP] Indicii
>
> Uită-te din nou la exemplul cu clasa `Rabbit` dacă nu ești sigur cum arată declarațiile `class`.
>
> Poți adăuga o proprietate getter constructorului punând cuvântul `get` înaintea numelui metodei. Ca să calculezi distanța de la (0, 0) la (x, y), poți folosi teorema lui Pitagora, care spune că pătratul distanței pe care o căutăm e egal cu pătratul coordonatei x plus pătratul coordonatei y. Deci √(x² + y²) e numărul pe care îl vrei. `Math.sqrt` e felul în care calculezi o rădăcină pătrată în JavaScript, iar `x ** 2` poate fi folosit ca să ridici un număr la pătrat.

### Grupuri {#groups}

Mediul standard JavaScript oferă o altă structură de date, numită `Set`. Ca o instanță a lui `Map`, un set ține o colecție de valori. Spre deosebire de `Map`, nu asociază alte valori cu acestea. Doar ține evidența valorilor care fac parte din set. O valoare poate face parte dintr-un set o singură dată. Dacă o adaugi din nou, nu are niciun efect.

Scrie o clasă numită `Group` (pentru că `Set` e deja luat). Ca `Set`, ea are metodele `add`, `delete` și `has`. Constructorul ei creează un grup gol, `add` adaugă o valoare în grup (dar doar dacă nu e deja membru), `delete` își scoate argumentul din grup (dacă era membru), iar `has` returnează o valoare booleană care arată dacă argumentul ei e membru al grupului.

Folosește operatorul `===`, sau ceva echivalent, cum e `indexOf`, ca să afli dacă două valori sunt la fel.

Dă clasei o metodă statică `from`, care primește ca argument un obiect iterabil și creează un grup care conține toate valorile produse parcurgându-l.

> [!TIP] Indicii
>
> Cel mai ușor fel de a face asta e să păstrezi un array cu membrii grupului într-o proprietate de instanță. Metodele `includes` sau `indexOf` pot fi folosite ca să verifici dacă o valoare dată e în array.
>
> Constructorul clasei tale poate seta colecția de membri la un array gol. Când e apelată `add`, ea trebuie să verifice dacă valoarea dată e în array sau, altfel, s-o adauge, eventual folosind `push`.
>
> Să ștergi un element dintr-un array, în `delete`, e mai puțin simplu, dar poți folosi `filter` ca să creezi un array nou fără valoarea respectivă. Nu uita să suprascrii proprietatea care ține membrii cu versiunea nouă, filtrată, a array-ului.
>
> Metoda `from` poate folosi o buclă `for`/`of` ca să scoată valorile din obiectul iterabil și să apeleze `add` ca să le pună într-un grup nou creat.

### Grupuri iterabile {#iterable-groups}

Fă iterabilă clasa `Group` din exercițiul anterior. Uită-te la secțiunea despre interfața de iterator de mai devreme în capitol dacă nu mai știi clar forma exactă a interfeței.

Dacă ai folosit un array ca să reprezinți membrii grupului, nu returna pur și simplu iteratorul creat apelând metoda `Symbol.iterator` pe array. Asta ar merge, dar ar strica rostul exercițiului.

E în regulă dacă iteratorul tău se poartă ciudat când grupul e modificat în timpul iterării.

> [!TIP] Indicii
>
> Probabil merită să definești o clasă nouă, `GroupIterator`. Instanțele iteratorului ar trebui să aibă o proprietate care ține evidența poziției curente în grup. De fiecare dată când e apelată `next`, ea verifică dacă a terminat și, dacă nu, trece de valoarea curentă și o returnează.
>
> Clasa `Group` însăși primește o metodă numită cu `Symbol.iterator`, care, când e apelată, returnează o instanță nouă a clasei iterator pentru acel grup.

[Rulează exemplele online](https://eloquentjavascript.net/06_object.html)
