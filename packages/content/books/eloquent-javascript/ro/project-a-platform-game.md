# Proiect: un joc de platforme {#project-a-platform-game}

> Toată realitatea e un joc.
>
> Iain Banks, *The Player of Games* (Jucătorul de jocuri)

![Ilustrație cu un personaj dintr-un joc pe calculator care sare peste lavă într-o lume bidimensională](pictures/chapter_picture_16.jpg)

O mare parte din fascinația mea de la început pentru calculatoare, ca și a multor copii tocilari, a avut legătură cu jocurile pe calculator. Mă atrăgeau micile lumi simulate pe care le puteam manipula și în care se desfășurau (cumva) povești, mai mult, presupun, din cauza felului în care îmi proiectam imaginația în ele decât din cauza posibilităților pe care le ofereau cu adevărat.

Nu-i doresc nimănui o carieră în programarea jocurilor. Ca în industria muzicală, diferența dintre numărul de tineri entuziaști care vor să lucreze în domeniu și cererea reală pentru astfel de oameni creează un mediu destul de nesănătos. Dar să scrii jocuri din plăcere e amuzant.

Acest capitol va trece prin construirea unui mic joc de platforme. Jocurile de platforme (sau jocurile „jump and run”, „sari și fugi”) sunt jocuri în care jucătorul trebuie să miște un personaj printr-o lume, de obicei bidimensională și văzută din lateral, sărind peste lucruri și pe lucruri.

## Jocul {#the-game}

Jocul nostru se va baza în mare pe [Dark Blue](http://www.lessmilk.com/games/10) (*www.lessmilk.com/games/10*), de Thomas Palef. Am ales acest joc pentru că e și distractiv, și minimalist și pentru că poate fi construit fără prea mult cod. Arată așa:

![Captură de ecran din jocul „Dark Blue”, care arată o lume făcută din pătrate colorate. Un pătrat negru reprezintă jucătorul, care stă pe linii albe pe un fundal albastru. Mici monede galbene plutesc în aer, iar unele părți ale fundalului sunt roșii și reprezintă lava.](pictures/darkblue.png)

Pătratul întunecat reprezintă jucătorul, a cărui sarcină e să adune pătratele galbene (monedele) ferindu-se de chestiile roșii (lava). Un nivel e terminat când au fost adunate toate monedele.

Jucătorul se poate plimba cu săgețile stânga și dreapta și poate sări cu săgeata în sus. Săritul e specialitatea acestui personaj. Poate ajunge de câteva ori mai sus decât propria înălțime și își poate schimba direcția în aer. Poate nu e întru totul realist, dar îl ajută pe jucător să simtă că controlează direct avatarul de pe ecran.

Jocul e alcătuit dintr-un fundal static, așezat ca o grilă, peste care sunt suprapuse elementele care se mișcă. Fiecare câmp din grilă e fie gol, fie solid, fie lavă. Elementele care se mișcă sunt jucătorul, monedele și anumite bucăți de lavă. Pozițiile acestor elemente nu sunt legate de grilă. Coordonatele lor pot fi fracționare, ceea ce permite o mișcare lină.

## Tehnologia {#the-technology}

Vom folosi DOM-ul browserului ca să afișăm jocul și vom citi ce introduce utilizatorul tratând evenimentele de tastatură.

Codul legat de ecran și de tastatură e doar o mică parte din munca pe care trebuie s-o facem ca să construim acest joc. Pentru că totul arată ca niște pătrate colorate, desenatul nu e complicat: creăm elemente DOM și folosim stiluri ca să le dăm o culoare de fundal, o mărime și o poziție.

Putem reprezenta fundalul ca un tabel, pentru că e o grilă de pătrate care nu se schimbă. Elementele care se mișcă liber pot fi suprapuse folosind elemente poziționate absolut.

În jocuri și în alte programe care trebuie să animeze grafică și să răspundă la ce introduce utilizatorul fără o întârziere vizibilă, eficiența e importantă. Deși DOM-ul nu a fost proiectat la început pentru grafică de înaltă performanță, de fapt se descurcă mai bine la asta decât te-ai aștepta. Ai văzut câteva animații în [Capitolul 14](the-document-object-model.md#positioning-and-animating). Pe o mașină modernă, un joc simplu ca acesta merge bine, chiar dacă nu ne batem prea mult capul cu optimizarea.

În [capitolul următor](drawing-on-canvas.md), vom explora altă tehnologie a browserului, tagul `<canvas>`, care oferă un fel mai tradițional de a desena grafică, lucrând cu forme și pixeli, nu cu elemente DOM.

## Nivelurile {#levels}

Vom vrea un fel de a descrie nivelurile pe care oamenii să-l poată citi și modifica. Pentru că e în regulă ca totul să pornească de pe o grilă, am putea folosi stringuri mari în care fiecare caracter reprezintă un element, fie o parte din grila de fundal, fie un element care se mișcă.

Planul unui nivel mic ar putea arăta așa:

```javascript
let simpleLevelPlan = `
......................
..#................#..
..#..............=.#..
..#.........o.o....#..
..#.@......#####...#..
..#####............#..
......#++++++++++++#..
......##############..
......................`;
```

Punctele sunt spațiu gol, caracterele diez (`#`) sunt pereți, iar semnele plus sunt lavă. Poziția de start a jucătorului e semnul „coadă de maimuță” (`@`). Fiecare caracter O e o monedă, iar semnul egal (`=`) din partea de sus e un bloc de lavă care se mișcă înainte și înapoi pe orizontală.

Vom accepta încă două feluri de lavă care se mișcă: caracterul bară verticală (`|`) creează bucăți care se mișcă pe verticală, iar `v` arată lava care *picură*, lavă care se mișcă pe verticală, dar nu sare înainte și înapoi, ci doar coboară, întorcându-se dintr-un salt la poziția de start când lovește podeaua.

Un joc întreg e alcătuit din mai multe niveluri pe care jucătorul trebuie să le termine. Un nivel e terminat când au fost adunate toate monedele. Dacă jucătorul atinge lava, nivelul curent e readus la poziția de start, iar jucătorul poate încerca din nou.

## Citirea unui nivel {#reading-a-level}

Clasa următoare păstrează un obiect nivel. Argumentul ei ar trebui să fie stringul care definește nivelul.

```javascript
class Level {
  constructor(plan) {
    let rows = plan.trim().split("\n").map(l => [...l]);
    this.height = rows.length;
    this.width = rows[0].length;
    this.startActors = [];

    this.rows = rows.map((row, y) => {
      return row.map((ch, x) => {
        let type = levelChars[ch];
        if (typeof type != "string") {
          let pos = new Vec(x, y);
          this.startActors.push(type.create(pos, ch));
          type = "empty";
        }
        return type;
      });
    });
  }
}
```

Metoda `trim` e folosită ca să ștergem spațiile albe de la începutul și de la sfârșitul stringului cu planul. Asta îi permite planului nostru de exemplu să înceapă cu un caracter de linie nouă, astfel încât toate liniile să fie direct una sub alta. Restul stringului e împărțit la caracterele de linie nouă, iar fiecare linie e împrăștiată (spread) într-un array, rezultând array-uri de caractere.

Așadar, `rows` conține un array de array-uri de caractere, rândurile planului. Din ele putem afla lățimea și înălțimea nivelului. Dar tot trebuie să separăm elementele care se mișcă de grila de fundal. Elementele care se mișcă le vom numi *actori*. Ei vor fi păstrați într-un array de obiecte. Fundalul va fi un array de array-uri de stringuri, care conțin tipuri de câmpuri precum `"empty"`, `"wall"` sau `"lava"`.

Ca să creăm aceste array-uri, aplicăm `map` pe rânduri și apoi pe conținutul lor. Amintește-ți că `map` îi dă funcției de mapare indexul din array ca al doilea argument, ceea ce ne spune coordonatele x și y ale unui anumit caracter. Pozițiile din joc vor fi păstrate ca perechi de coordonate, colțul din stânga sus fiind 0,0, iar fiecare pătrat de fundal având înălțimea și lățimea de 1 unitate.

Ca să interpreteze caracterele din plan, constructorul `Level` folosește obiectul `levelChars`, care, pentru fiecare caracter folosit în descrierile nivelurilor, conține un string dacă e un tip de fundal și o clasă dacă produce un actor. Când `type` e o clasă de actor, metoda ei statică `create` e folosită ca să creeze un obiect, care e adăugat în `startActors`, iar funcția de mapare returnează `"empty"` pentru acest pătrat de fundal.

Poziția actorului e păstrată ca obiect `Vec`. Acesta e un vector bidimensional, un obiect cu proprietățile `x` și `y`, așa cum am văzut în exercițiile din [Capitolul 6](the-secret-life-of-objects.md#a-vector-type).

Pe măsură ce jocul rulează, actorii vor ajunge în locuri diferite sau chiar vor dispărea complet (cum fac monedele când sunt adunate). Vom folosi o clasă `State` ca să urmărim starea unui joc în desfășurare.

```javascript
class State {
  constructor(level, actors, status) {
    this.level = level;
    this.actors = actors;
    this.status = status;
  }

  static start(level) {
    return new State(level, level.startActors, "playing");
  }

  get player() {
    return this.actors.find(a => a.type == "player");
  }
}
```

Proprietatea `status` se va schimba în `"lost"` sau `"won"` când jocul s-a terminat.

Și aceasta e o structură de date persistentă. Actualizarea stării jocului creează o stare nouă și o lasă neatinsă pe cea veche.

## Actorii {#actors}

Obiectele actor reprezintă poziția și starea curentă a unui anumit element care se mișcă (jucătorul, o monedă sau lava mobilă) din jocul nostru. Toate obiectele actor respectă aceeași interfață. Au proprietățile `size` și `pos`, care conțin mărimea și coordonatele colțului din stânga sus al dreptunghiului care reprezintă acest actor, și o metodă `update`.

Această metodă `update` e folosită ca să le calculeze noua stare și noua poziție după un anumit pas de timp. Ea simulează ce face actorul (se mișcă la apăsarea săgeților, pentru jucător, și sare înainte și înapoi, pentru lavă) și returnează un obiect actor nou, actualizat.

O proprietate `type` conține un string care identifică tipul actorului: `"player"`, `"coin"` sau `"lava"`. Asta e util când desenăm jocul. Aspectul dreptunghiului desenat pentru un actor depinde de tipul lui.

Clasele de actori au o metodă statică `create`, pe care constructorul `Level` o folosește ca să creeze un actor dintr-un caracter din planul nivelului. Ea primește coordonatele caracterului și caracterul însuși, lucru necesar pentru că clasa `Lava` tratează mai multe caractere diferite.

Aceasta e clasa `Vec` pe care o vom folosi pentru valorile noastre bidimensionale, cum sunt poziția și mărimea actorilor.

```javascript
class Vec {
  constructor(x, y) {
    this.x = x; this.y = y;
  }
  plus(other) {
    return new Vec(this.x + other.x, this.y + other.y);
  }
  times(factor) {
    return new Vec(this.x * factor, this.y * factor);
  }
}
```

Metoda `times` scalează un vector cu un anumit număr. Va fi utilă când vom avea nevoie să înmulțim un vector de viteză cu un interval de timp, ca să aflăm distanța parcursă în acel timp.

Diferitele tipuri de actori primesc propriile clase, pentru că se poartă foarte diferit. Hai să definim aceste clase. Ajungem mai târziu la metodele lor `update`.

Clasa jucătorului are o proprietate `speed`, care păstrează viteza lui curentă, ca să simuleze inerția și gravitația.

```javascript
class Player {
  constructor(pos, speed) {
    this.pos = pos;
    this.speed = speed;
  }

  get type() { return "player"; }

  static create(pos) {
    return new Player(pos.plus(new Vec(0, -0.5)),
                      new Vec(0, 0));
  }
}

Player.prototype.size = new Vec(0.8, 1.5);
```

Pentru că un jucător are înălțimea de un pătrat și jumătate, poziția lui inițială e pusă cu o jumătate de pătrat mai sus de poziția unde a apărut caracterul `@`. Așa, partea lui de jos se aliniază cu partea de jos a pătratului în care a apărut.

Proprietatea `size` e aceeași pentru toate instanțele lui `Player`, așa că o păstrăm pe prototip, nu pe instanțele înseși. Am fi putut folosi un getter, ca pentru `type`, dar asta ar crea și ar returna un obiect `Vec` nou de fiecare dată când e citită proprietatea, ceea ce ar fi risipă. (Stringurile, fiind imutabile, nu trebuie create din nou de fiecare dată când sunt evaluate.)

Când construim un actor `Lava`, trebuie să inițializăm obiectul diferit în funcție de caracterul pe care se bazează. Lava dinamică se mișcă cu viteza ei curentă până lovește un obstacol. În acel moment, dacă are o proprietate `reset`, va sări înapoi la poziția de start (picură). Dacă nu are, își va inversa viteza și va continua în cealaltă direcție (ricoșează).

Metoda `create` se uită la caracterul pe care i-l dă constructorul `Level` și creează actorul lavă potrivit.

```javascript
class Lava {
  constructor(pos, speed, reset) {
    this.pos = pos;
    this.speed = speed;
    this.reset = reset;
  }

  get type() { return "lava"; }

  static create(pos, ch) {
    if (ch == "=") {
      return new Lava(pos, new Vec(2, 0));
    } else if (ch == "|") {
      return new Lava(pos, new Vec(0, 2));
    } else if (ch == "v") {
      return new Lava(pos, new Vec(0, 3), pos);
    }
  }
}

Lava.prototype.size = new Vec(1, 1);
```

Actorii `Coin` sunt relativ simpli. În mare, doar stau pe loc. Dar, ca să mai înviorăm puțin jocul, primesc un „tremurat” (wobble), o ușoară mișcare verticală înainte și înapoi. Ca să urmărească asta, un obiect monedă păstrează o poziție de bază și o proprietate `wobble`, care urmărește faza mișcării de du-te-vino. Împreună, ele stabilesc poziția reală a monedei (păstrată în proprietatea `pos`).

```javascript
class Coin {
  constructor(pos, basePos, wobble) {
    this.pos = pos;
    this.basePos = basePos;
    this.wobble = wobble;
  }

  get type() { return "coin"; }

  static create(pos) {
    let basePos = pos.plus(new Vec(0.2, 0.1));
    return new Coin(basePos, basePos,
                    Math.random() * Math.PI * 2);
  }
}

Coin.prototype.size = new Vec(0.6, 0.6);
```

În [Capitolul 14](the-document-object-model.md#positioning-and-animating), am văzut că `Math.sin` ne dă coordonata y a unui punct de pe un cerc. Această coordonată merge înainte și înapoi, ca o undă lină, pe măsură ce ne deplasăm pe cerc, ceea ce face funcția sinus utilă pentru modelarea unei mișcări ondulate.

Ca să evităm o situație în care toate monedele se mișcă în sus și în jos sincron, faza de start a fiecărei monede e aleasă la întâmplare. Perioada undei lui `Math.sin`, lățimea unei unde pe care o produce, e 2π. Înmulțim valoarea returnată de `Math.random` cu acest număr, ca să-i dăm monedei o poziție de start aleatoare pe undă.

Acum putem defini obiectul `levelChars`, care asociază caracterelor din plan fie tipuri din grila de fundal, fie clase de actori.

```javascript
const levelChars = {
  ".": "empty", "#": "wall", "+": "lava",
  "@": Player, "o": Coin,
  "=": Lava, "|": Lava, "v": Lava
};
```

Asta ne dă toate piesele necesare ca să creăm o instanță `Level`.

```javascript
let simpleLevel = new Level(simpleLevelPlan);
console.log(`${simpleLevel.width} by ${simpleLevel.height}`);
// → 22 by 9
```

Ce avem de făcut mai departe e să afișăm astfel de niveluri pe ecran și să modelăm timpul și mișcarea din ele.

## Desenarea {#drawing}

În [capitolul următor](drawing-on-canvas.md#back-to-the-game), vom afișa același joc altfel. Ca să facem asta posibil, punem logica de desenare în spatele unei interfețe și i-o dăm jocului ca argument. Așa, putem folosi același program de joc cu module de afișare noi, diferite.

Un obiect de afișare a jocului desenează un anumit nivel și o anumită stare. Îi dăm jocului constructorul lui, ca să poată fi înlocuit. Clasa de afișare pe care o definim în acest capitol se numește `DOMDisplay`, pentru că folosește elemente DOM ca să arate nivelul.

Vom folosi o foaie de stil ca să setăm culorile reale și alte proprietăți fixe ale elementelor din care e alcătuit jocul. Ar fi posibil și să atribuim direct proprietatea `style` a elementelor când le creăm, dar asta ar duce la programe mai lungi.

Funcția ajutătoare următoare oferă un fel concis de a crea un element și de a-i da câteva atribute și noduri copil:

```javascript
function elt(name, attrs, ...children) {
  let dom = document.createElement(name);
  for (let attr of Object.keys(attrs)) {
    dom.setAttribute(attr, attrs[attr]);
  }
  for (let child of children) {
    dom.appendChild(child);
  }
  return dom;
}
```

O afișare e creată dându-i un element părinte, la care să se adauge, și un obiect nivel.

```javascript
class DOMDisplay {
  constructor(parent, level) {
    this.dom = elt("div", {class: "game"}, drawGrid(level));
    this.actorLayer = null;
    parent.appendChild(this.dom);
  }

  clear() { this.dom.remove(); }
}
```

Grila de fundal a nivelului, care nu se schimbă niciodată, e desenată o singură dată. Actorii sunt redesenați de fiecare dată când afișarea e actualizată cu o anumită stare. Proprietatea `actorLayer` va fi folosită ca să urmărim elementul care conține actorii, ca aceștia să poată fi șterși și înlocuiți ușor.

Coordonatele și mărimile noastre sunt măsurate în unități de grilă, unde o mărime sau o distanță de 1 înseamnă un bloc din grilă. Când setăm mărimi în pixeli, va trebui să scalăm aceste coordonate. Totul în joc ar fi ridicol de mic la un singur pixel pe pătrat. Constanta `scale` dă numărul de pixeli pe care îi ocupă o singură unitate pe ecran.

```javascript
const scale = 20;

function drawGrid(level) {
  return elt("table", {
    class: "background",
    style: `width: ${level.width * scale}px`
  }, ...level.rows.map(row =>
    elt("tr", {style: `height: ${scale}px`},
        ...row.map(type => elt("td", {class: type})))
  ));
}
```

Forma elementului `<table>` corespunde frumos cu structura proprietății `rows` a nivelului. Fiecare rând al grilei devine un rând de tabel (elementul `<tr>`). Stringurile din grilă sunt folosite ca nume de clase pentru elementele celulelor de tabel (`<td>`). Codul folosește operatorul spread (cele trei puncte) ca să-i dea lui `elt` array-uri de noduri copil ca argumente separate.

CSS-ul următor face tabelul să arate ca fundalul pe care îl vrem:

```css
.background    { background: rgb(52, 166, 251);
                 table-layout: fixed;
                 border-spacing: 0;              }
.background td { padding: 0;                     }
.lava          { background: rgb(255, 100, 100); }
.wall          { background: white;              }
```

Unele dintre aceste reguli (`table-layout`, `border-spacing` și `padding`) sunt folosite ca să oprească un comportament implicit pe care nu-l vrem. Nu vrem ca layoutul tabelului să depindă de conținutul celulelor lui și nu vrem spațiu între celulele tabelului sau padding în ele.

Regula `background` setează culoarea de fundal. CSS-ul permite ca culorile să fie date atât prin cuvinte (`white`), cât și într-un format ca `rgb(R, G, B)`, unde componentele roșu, verde și albastru ale culorii sunt separate în trei numere de la 0 la 255. În `rgb(52, 166, 251)`, componenta roșie e 52, cea verde 166, iar cea albastră 251. Pentru că albastrul e componenta cea mai mare, culoarea care rezultă va fi albăstruie. În regula `.lava`, primul număr (roșul) e cel mai mare.

Desenăm fiecare actor creând un element DOM pentru el și setând poziția și mărimea acelui element pe baza proprietăților actorului. Valorile trebuie înmulțite cu `scale` ca să trecem de la unitățile jocului la pixeli.

```javascript
function drawActors(actors) {
  return elt("div", {}, ...actors.map(actor => {
    let rect = elt("div", {class: `actor ${actor.type}`});
    rect.style.width = `${actor.size.x * scale}px`;
    rect.style.height = `${actor.size.y * scale}px`;
    rect.style.left = `${actor.pos.x * scale}px`;
    rect.style.top = `${actor.pos.y * scale}px`;
    return rect;
  }));
}
```

Ca să-i dăm unui element mai multe clase, separăm numele claselor prin spații. În codul CSS următor, clasa `actor` le dă actorilor poziția absolută. Numele tipului lor e folosit ca o clasă în plus, ca să le dea o culoare. Nu trebuie să definim din nou clasa `lava`, pentru că refolosim clasa pentru pătratele de lavă din grilă, pe care am definit-o mai devreme.

```css
.actor  { position: absolute;            }
.coin   { background: rgb(241, 229, 89); }
.player { background: rgb(64, 64, 64);   }
```

Metoda `syncState` e folosită ca să facă afișarea să arate o anumită stare. Mai întâi șterge vechea grafică a actorilor, dacă există, și apoi redesenează actorii în noile lor poziții. Poate fi tentant să încerci să refolosești elementele DOM ale actorilor, dar ca să meargă asta, am avea nevoie de multă evidență în plus, ca să asociem actorii cu elementele DOM și să ne asigurăm că ștergem elementele când dispar actorii lor. Pentru că de obicei vor fi doar câțiva actori în joc, să-i redesenăm pe toți nu costă mult.

```javascript
DOMDisplay.prototype.syncState = function(state) {
  if (this.actorLayer) this.actorLayer.remove();
  this.actorLayer = drawActors(state.actors);
  this.dom.appendChild(this.actorLayer);
  this.dom.className = `game ${state.status}`;
  this.scrollPlayerIntoView(state);
};
```

Adăugând statusul curent al nivelului ca nume de clasă pe elementul care învelește jocul, putem stiliza actorul jucător puțin diferit când jocul e câștigat sau pierdut, adăugând o regulă CSS care are efect doar când jucătorul are un element strămoș cu o anumită clasă.

```css
.lost .player {
  background: rgb(160, 64, 64);
}
.won .player {
  box-shadow: -4px -7px 8px white, 4px -7px 8px white;
}
```

După ce atinge lava, jucătorul se face roșu închis, ca și cum ar fi pârlit. Când a fost adunată ultima monedă, adăugăm două umbre albe estompate, una în stânga sus și una în dreapta sus, ca să creăm un efect de aură albă.

Nu putem presupune că nivelul încape mereu în *viewport*, elementul în care desenăm jocul. De asta avem nevoie de apelul `scrollPlayerIntoView`: el se asigură că, dacă nivelul iese în afara viewportului, derulăm viewportul ca să ne asigurăm că jucătorul e aproape de centrul lui. CSS-ul următor îi dă elementului DOM care învelește jocul o mărime maximă și se asigură că nu se vede nimic din ce iese în afara cutiei elementului. Îi dăm și o poziție relativă, ca actorii din el să fie poziționați față de colțul din stânga sus al nivelului.

```css
.game {
  overflow: hidden;
  max-width: 600px;
  max-height: 450px;
  position: relative;
}
```

În metoda `scrollPlayerIntoView`, găsim poziția jucătorului și actualizăm poziția de derulare a elementului care învelește jocul. Schimbăm poziția de derulare modificând proprietățile `scrollLeft` și `scrollTop` ale acelui element când jucătorul e prea aproape de margine.

```javascript
DOMDisplay.prototype.scrollPlayerIntoView = function(state) {
  let width = this.dom.clientWidth;
  let height = this.dom.clientHeight;
  let margin = width / 3;

  // The viewport
  let left = this.dom.scrollLeft, right = left + width;
  let top = this.dom.scrollTop, bottom = top + height;

  let player = state.player;
  let center = player.pos.plus(player.size.times(0.5))
                         .times(scale);

  if (center.x < left + margin) {
    this.dom.scrollLeft = center.x - margin;
  } else if (center.x > right - margin) {
    this.dom.scrollLeft = center.x + margin - width;
  }
  if (center.y < top + margin) {
    this.dom.scrollTop = center.y - margin;
  } else if (center.y > bottom - margin) {
    this.dom.scrollTop = center.y + margin - height;
  }
};
```

Felul în care e găsit centrul jucătorului arată cum metodele tipului nostru `Vec` permit ca calculele cu obiecte să fie scrise într-un fel relativ ușor de citit. Ca să găsim centrul actorului, adunăm poziția lui (colțul din stânga sus) și jumătate din mărimea lui. Acesta e centrul în coordonatele nivelului, dar noi avem nevoie de el în coordonate de pixeli, așa că apoi înmulțim vectorul rezultat cu scara afișării noastre.

Apoi, o serie de verificări se asigură că poziția jucătorului nu e în afara intervalului permis. Observă că uneori asta va seta coordonate de derulare fără sens, sub zero sau dincolo de zona care poate fi derulată a elementului. E în regulă. DOM-ul le va restrânge la valori acceptabile. Dacă setezi `scrollLeft` la `-10`, va deveni `0`.

Deși ar fi fost puțin mai simplu să încercăm mereu să derulăm astfel încât jucătorul să fie în centrul viewportului, asta creează un efect destul de deranjant. Când sari, imaginea se va muta încontinuu în sus și în jos. E mai plăcut să ai o zonă „neutră” în mijlocul ecranului, în care te poți mișca fără să provoci vreo derulare.

Acum putem afișa micul nostru nivel.

```html
<link rel="stylesheet" href="css/game.css">

<script>
  let simpleLevel = new Level(simpleLevelPlan);
  let display = new DOMDisplay(document.body, simpleLevel);
  display.syncState(State.start(simpleLevel));
</script>
```

![Captură de ecran cu nivelul desenat](pictures/game_simpleLevel.png)

Tagul `<link>`, când e folosit cu `rel="stylesheet"`, e un fel de a încărca un fișier CSS într-o pagină. Fișierul `game.css` conține stilurile necesare pentru jocul nostru.

## Mișcare și coliziuni {#motion-and-collision}

Acum am ajuns în punctul în care putem începe să adăugăm mișcare. Abordarea de bază pe care o au majoritatea jocurilor de felul ăsta e să împartă timpul în pași mici și, la fiecare pas, să mute actorii cu o distanță egală cu viteza lor înmulțită cu mărimea pasului de timp. Vom măsura timpul în secunde, deci vitezele sunt exprimate în unități pe secundă.

Să miști lucrurile e ușor. Partea grea e să te ocupi de interacțiunile dintre elemente. Când jucătorul lovește un perete sau podeaua, n-ar trebui pur și simplu să treacă prin ele. Jocul trebuie să observe când o anumită mișcare face un obiect să lovească alt obiect și să reacționeze cum trebuie. Pentru pereți, mișcarea trebuie oprită. Când lovești o monedă, moneda trebuie adunată. Când atingi lava, jocul ar trebui pierdut.

Să rezolvi asta pentru cazul general e o treabă serioasă. Poți găsi biblioteci, numite de obicei *motoare fizice* (physics engines), care simulează interacțiunea dintre obiecte fizice în două sau trei dimensiuni. În acest capitol vom avea o abordare mai modestă: vom trata doar coliziunile dintre obiecte dreptunghiulare și le vom trata într-un fel destul de simplist.

Înainte să mutăm jucătorul sau un bloc de lavă, testăm dacă mișcarea l-ar duce în interiorul unui perete. Dacă da, pur și simplu anulăm cu totul mișcarea. Reacția la o astfel de coliziune depinde de tipul actorului. Jucătorul se va opri, în timp ce un bloc de lavă va ricoșa.

Această abordare cere ca pașii noștri de timp să fie destul de mici, pentru că va face ca mișcarea să se oprească înainte ca obiectele să se atingă de fapt. Dacă pașii de timp (și deci pașii de mișcare) sunt prea mari, jucătorul ar ajunge să plutească la o distanță vizibilă deasupra solului. Altă abordare, probabil mai bună, dar mai complicată, ar fi să găsim locul exact al coliziunii și să ne mutăm acolo. Noi vom alege abordarea simplă și îi vom ascunde problemele asigurându-ne că animația avansează în pași mici.

Metoda aceasta ne spune dacă un dreptunghi (dat printr-o poziție și o mărime) atinge un element din grilă de tipul dat.

```javascript
Level.prototype.touches = function(pos, size, type) {
  let xStart = Math.floor(pos.x);
  let xEnd = Math.ceil(pos.x + size.x);
  let yStart = Math.floor(pos.y);
  let yEnd = Math.ceil(pos.y + size.y);

  for (let y = yStart; y < yEnd; y++) {
    for (let x = xStart; x < xEnd; x++) {
      let isOutside = x < 0 || x >= this.width ||
                      y < 0 || y >= this.height;
      let here = isOutside ? "wall" : this.rows[y][x];
      if (here == type) return true;
    }
  }
  return false;
};
```

Metoda calculează mulțimea pătratelor din grilă cu care se suprapune corpul, folosind `Math.floor` și `Math.ceil` pe coordonatele lui. Amintește-ți că pătratele din grilă au mărimea de 1 pe 1 unități. Rotunjind laturile unei cutii în sus și în jos, obținem intervalul de pătrate de fundal pe care le atinge cutia.

![Diagramă cu o grilă peste care e suprapus un pătrat negru. Toate pătratele din grilă acoperite parțial de bloc sunt marcate.](pictures/game-grid.svg)

Trecem cu o buclă prin blocul de pătrate din grilă găsit prin rotunjirea coordonatelor și returnăm `true` când găsim un pătrat potrivit. Pătratele din afara nivelului sunt tratate mereu ca `"wall"`, ca să ne asigurăm că jucătorul nu poate părăsi lumea și că nu vom încerca din greșeală să citim în afara limitelor array-ului `rows`.

Metoda `update` a stării folosește `touches` ca să afle dacă jucătorul atinge lava.

```javascript
State.prototype.update = function(time, keys) {
  let actors = this.actors
    .map(actor => actor.update(time, this, keys));
  let newState = new State(this.level, actors, this.status);

  if (newState.status != "playing") return newState;

  let player = newState.player;
  if (this.level.touches(player.pos, player.size, "lava")) {
    return new State(this.level, actors, "lost");
  }

  for (let actor of actors) {
    if (actor != player && overlap(actor, player)) {
      newState = actor.collide(newState);
    }
  }
  return newState;
};
```

Metoda primește un pas de timp și o structură de date care îi spune ce taste sunt ținute apăsate. Primul lucru pe care îl face e să apeleze metoda `update` pe toți actorii, rezultând un array de actori actualizați. Actorii primesc și ei pasul de timp, tastele și starea, ca să-și poată baza actualizarea pe ele. Doar jucătorul va citi de fapt tastele, pentru că e singurul actor controlat de la tastatură.

Dacă jocul s-a terminat deja, nu mai trebuie procesat nimic (jocul nu poate fi câștigat după ce a fost pierdut sau invers). Altfel, metoda testează dacă jucătorul atinge lava din fundal. Dacă da, jocul e pierdut și am terminat. La sfârșit, dacă jocul chiar e încă în desfășurare, verifică dacă vreun alt actor se suprapune cu jucătorul.

Suprapunerea dintre actori e detectată cu funcția `overlap`. Ea primește două obiecte actor și returnează `true` când se ating, adică atunci când se suprapun atât pe axa x, cât și pe axa y.

```javascript
function overlap(actor1, actor2) {
  return actor1.pos.x + actor1.size.x > actor2.pos.x &&
         actor1.pos.x < actor2.pos.x + actor2.size.x &&
         actor1.pos.y + actor1.size.y > actor2.pos.y &&
         actor1.pos.y < actor2.pos.y + actor2.size.y;
}
```

Dacă vreun actor se suprapune, metoda lui `collide` are ocazia să actualizeze starea. Atingerea unui actor lavă setează statusul jocului la `"lost"`. Monedele dispar când le atingi și setează statusul la `"won"` când sunt ultima monedă din nivel.

```javascript
Lava.prototype.collide = function(state) {
  return new State(state.level, state.actors, "lost");
};

Coin.prototype.collide = function(state) {
  let filtered = state.actors.filter(a => a != this);
  let status = state.status;
  if (!filtered.some(a => a.type == "coin")) status = "won";
  return new State(state.level, filtered, status);
};
```

## Actualizarea actorilor {#actor-updates}

Metodele `update` ale obiectelor actor primesc ca argumente pasul de timp, obiectul stare și un obiect `keys`. Cea pentru tipul de actor `Lava` ignoră obiectul `keys`.

```javascript
Lava.prototype.update = function(time, state) {
  let newPos = this.pos.plus(this.speed.times(time));
  if (!state.level.touches(newPos, this.size, "wall")) {
    return new Lava(newPos, this.speed, this.reset);
  } else if (this.reset) {
    return new Lava(this.reset, this.speed, this.reset);
  } else {
    return new Lava(this.pos, this.speed.times(-1));
  }
};
```

Această metodă `update` calculează o poziție nouă adunând la vechea poziție produsul dintre pasul de timp și viteza curentă. Dacă niciun obstacol nu blochează noua poziție, se mută acolo. Dacă există un obstacol, comportamentul depinde de tipul blocului de lavă. Lava care picură are o poziție `reset`, la care sare înapoi când lovește ceva. Lava care ricoșează își inversează viteza înmulțind-o cu `-1`, ca să înceapă să se miște în direcția opusă.

Monedele își folosesc metoda `update` ca să tremure. Ele ignoră coliziunile cu grila, pentru că doar tremură în interiorul propriului pătrat.

```javascript
const wobbleSpeed = 8, wobbleDist = 0.07;

Coin.prototype.update = function(time) {
  let wobble = this.wobble + time * wobbleSpeed;
  let wobblePos = Math.sin(wobble) * wobbleDist;
  return new Coin(this.basePos.plus(new Vec(0, wobblePos)),
                  this.basePos, wobble);
};
```

Proprietatea `wobble` e mărită ca să urmărească timpul și apoi e folosită ca argument pentru `Math.sin`, ca să găsim noua poziție pe undă. Poziția curentă a monedei e apoi calculată din poziția ei de bază și dintr-o deplasare bazată pe această undă.

Rămâne jucătorul însuși. Mișcarea jucătorului e tratată separat pe fiecare axă, pentru că lovirea podelei n-ar trebui să împiedice mișcarea pe orizontală, iar lovirea unui perete n-ar trebui să oprească mișcarea de cădere sau de săritură.

```javascript
const playerXSpeed = 7;
const gravity = 30;
const jumpSpeed = 17;

Player.prototype.update = function(time, state, keys) {
  let xSpeed = 0;
  if (keys.ArrowLeft) xSpeed -= playerXSpeed;
  if (keys.ArrowRight) xSpeed += playerXSpeed;
  let pos = this.pos;
  let movedX = pos.plus(new Vec(xSpeed * time, 0));
  if (!state.level.touches(movedX, this.size, "wall")) {
    pos = movedX;
  }

  let ySpeed = this.speed.y + time * gravity;
  let movedY = pos.plus(new Vec(0, ySpeed * time));
  if (!state.level.touches(movedY, this.size, "wall")) {
    pos = movedY;
  } else if (keys.ArrowUp && ySpeed > 0) {
    ySpeed = -jumpSpeed;
  } else {
    ySpeed = 0;
  }
  return new Player(pos, new Vec(xSpeed, ySpeed));
};
```

Mișcarea pe orizontală e calculată pe baza stării săgeților stânga și dreapta. Când niciun perete nu blochează noua poziție creată de această mișcare, ea e folosită. Altfel, e păstrată poziția veche.

Mișcarea pe verticală funcționează asemănător, dar trebuie să simuleze săritul și gravitația. Viteza verticală a jucătorului (`ySpeed`) e mai întâi accelerată, ca să țină cont de gravitație.

Verificăm din nou pereții. Dacă nu lovim niciunul, e folosită noua poziție. Dacă *există* un perete, sunt două rezultate posibile. Când săgeata în sus e apăsată *și* ne mișcăm în jos (adică lucrul pe care l-am lovit e sub noi), viteza e setată la o valoare negativă relativ mare. Asta îl face pe jucător să sară. Dacă nu e așa, jucătorul doar s-a lovit de ceva, iar viteza e setată la zero.

Forța gravitației, viteza de săritură și celelalte constante din joc au fost stabilite pur și simplu încercând niște numere și văzând care par potrivite. Poți încerca să experimentezi cu ele.

## Urmărirea tastelor {#tracking-keys}

Pentru un joc ca acesta, nu vrem ca tastele să aibă efect o dată la fiecare apăsare. Vrem, în schimb, ca efectul lor (mutarea personajului jucătorului) să rămână activ cât timp sunt ținute apăsate.

Trebuie să pregătim un handler de taste care păstrează starea curentă a săgeților stânga, dreapta și sus. Vom vrea și să apelăm `preventDefault` pentru aceste taste, ca să nu ajungă să deruleze pagina.

Funcția următoare, când primește un array de nume de taste, va returna un obiect care urmărește poziția curentă a acelor taste. Ea înregistrează handlere pentru evenimentele `"keydown"` și `"keyup"` și, când codul tastei din eveniment se află în mulțimea de coduri pe care o urmărește, actualizează obiectul.

```javascript
function trackKeys(keys) {
  let down = Object.create(null);
  function track(event) {
    if (keys.includes(event.key)) {
      down[event.key] = event.type == "keydown";
      event.preventDefault();
    }
  }
  window.addEventListener("keydown", track);
  window.addEventListener("keyup", track);
  return down;
}

const arrowKeys =
  trackKeys(["ArrowLeft", "ArrowRight", "ArrowUp"]);
```

Aceeași funcție handler e folosită pentru ambele tipuri de evenimente. Ea se uită la proprietatea `type` a obiectului eveniment ca să stabilească dacă starea tastei trebuie actualizată la true (`"keydown"`) sau la false (`"keyup"`).

## Rularea jocului {#running-the-game}

Funcția `requestAnimationFrame`, pe care am văzut-o în [Capitolul 14](the-document-object-model.md#positioning-and-animating), oferă un fel bun de a anima un joc. Dar interfața ei e destul de primitivă. Ca s-o folosim, trebuie să ținem minte momentul în care a fost apelată funcția noastră data trecută și să apelăm din nou `requestAnimationFrame` după fiecare cadru.

Hai să definim o funcție ajutătoare care învelește toate astea într-o interfață comodă și ne permite să apelăm pur și simplu `runAnimation`, dându-i o funcție care așteaptă ca argument o diferență de timp și desenează un singur cadru. Când funcția de cadru returnează valoarea `false`, animația se oprește.

```javascript
function runAnimation(frameFunc) {
  let lastTime = null;
  function frame(time) {
    if (lastTime != null) {
      let timeStep = Math.min(time - lastTime, 100) / 1000;
      if (frameFunc(timeStep) === false) return;
    }
    lastTime = time;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
```

Am setat un pas maxim de cadru de 100 de milisecunde (o zecime de secundă). Când tabul sau fereastra browserului cu pagina noastră e ascunsă, apelurile `requestAnimationFrame` vor fi suspendate până când tabul sau fereastra e arătată din nou. În acest caz, diferența dintre `lastTime` și `time` va fi tot timpul în care pagina a fost ascunsă. Să avansăm jocul cu atât într-un singur pas ar arăta caraghios și ar putea avea efecte secundare ciudate, cum ar fi ca jucătorul să cadă prin podea.

Funcția mai transformă și pașii de timp în secunde, care sunt o mărime la care e mai ușor să te gândești decât milisecundele.

Funcția `runLevel` primește un obiect `Level` și un constructor de afișare și returnează un promise. Ea afișează nivelul (în `document.body`) și îl lasă pe utilizator să-l joace. Când nivelul s-a terminat (pierdut sau câștigat), `runLevel` mai așteaptă o secundă (ca să-l lase pe utilizator să vadă ce se întâmplă), apoi golește afișarea, oprește animația și rezolvă promise-ul cu statusul de la sfârșitul jocului.

```javascript
function runLevel(level, Display) {
  let display = new Display(document.body, level);
  let state = State.start(level);
  let ending = 1;
  return new Promise(resolve => {
    runAnimation(time => {
      state = state.update(time, arrowKeys);
      display.syncState(state);
      if (state.status == "playing") {
        return true;
      } else if (ending > 0) {
        ending -= time;
        return true;
      } else {
        display.clear();
        resolve(state.status);
        return false;
      }
    });
  });
}
```

Un joc e o succesiune de niveluri. De fiecare dată când jucătorul moare, nivelul curent e luat de la capăt. Când un nivel e terminat, trecem la nivelul următor. Asta poate fi exprimat prin funcția următoare, care primește un array de planuri de niveluri (stringuri) și un constructor de afișare:

```javascript
async function runGame(plans, Display) {
  for (let level = 0; level < plans.length;) {
    let status = await runLevel(new Level(plans[level]),
                                Display);
    if (status == "won") level++;
  }
  console.log("You've won!");
}
```

Pentru că am făcut `runLevel` să returneze un promise, `runGame` poate fi scrisă folosind o funcție `async`, cum am arătat în [Capitolul 11](asynchronous-programming.md). Ea returnează alt promise, care se rezolvă când jucătorul termină jocul.

Există un set de planuri de niveluri disponibil în variabila `GAME_LEVELS` din [sandboxul acestui capitol](https://eloquentjavascript.net/code#16) ([*https://eloquentjavascript.net/code#16*](https://eloquentjavascript.net/code#16)). Pagina aceasta i le dă lui `runGame`, pornind un joc adevărat.

```html
<link rel="stylesheet" href="css/game.css">

<body>
  <script>
    runGame(GAME_LEVELS, DOMDisplay);
  </script>
</body>
```

## Exerciții {#exercises}

### Game over {#game-over}

În jocurile de platforme e o tradiție ca jucătorul să înceapă cu un număr limitat de *vieți* și să piardă o viață de fiecare dată când moare. Când jucătorul rămâne fără vieți, jocul începe din nou de la început.

Modifică `runGame` ca să aibă vieți. Fă-l pe jucător să înceapă cu trei. Afișează numărul curent de vieți (folosind `console.log`) de fiecare dată când începe un nivel.

### Punerea jocului pe pauză {#pausing-the-game}

Fă posibil ca jocul să fie pus pe pauză (suspendat) și pornit din nou apăsând Esc. Poți face asta modificând funcția `runLevel` astfel încât să pregătească un handler de evenimente de tastatură care întrerupe sau reia animația de fiecare dată când e apăsat Esc.

La prima vedere, s-ar putea ca interfața `runAnimation` să nu pară potrivită pentru asta, dar este, dacă schimbi felul în care o apelează `runLevel`.

Când merge asta, mai poți încerca ceva. Felul în care am înregistrat până acum handlerele de evenimente de tastatură e cam problematic. Obiectul `arrowKeys` e acum o variabilă globală, iar handlerele lui de evenimente rămân pe loc chiar și când nu rulează niciun joc. Ai putea spune că *se scurg* (leak) din sistemul nostru. Extinde `trackKeys` ca să ofere un fel de a-i dezînregistra handlerele, apoi modifică `runLevel` ca să-și înregistreze handlerele când pornește și să le dezînregistreze din nou când se termină.

> [!TIP] Indicii
>
> O animație poate fi întreruptă returnând `false` din funcția dată lui `runAnimation`. Poate fi continuată apelând din nou `runAnimation`.
>
> Așa că trebuie să-i comunicăm funcției date lui `runAnimation` faptul că punem jocul pe pauză. Pentru asta, poți folosi o variabilă la care au acces atât handlerul de eveniment, cât și acea funcție.
>
> Când cauți un fel de a dezînregistra handlerele înregistrate de `trackKeys`, amintește-ți că lui `removeEventListener` trebuie să-i dai *exact* aceeași valoare de tip funcție care a fost dată lui `addEventListener`, ca să poți șterge cu succes un handler. Așadar, valoarea de tip funcție `handler` creată în `trackKeys` trebuie să fie disponibilă codului care dezînregistrează handlerele.
>
> Poți adăuga obiectului returnat de `trackKeys` o proprietate care conține fie acea valoare de tip funcție, fie o metodă care se ocupă direct de dezînregistrare.

### Un monstru {#a-monster}

În jocurile de platforme e o tradiție să existe dușmani pe care îi poți învinge sărind pe ei. Acest exercițiu îți cere să adaugi un astfel de tip de actor în joc.

Vom numi acest actor monstru. Monștrii se mișcă doar pe orizontală. Îi poți face să se miște în direcția jucătorului, să ricoșeze înainte și înapoi ca lava orizontală sau să aibă orice alt tipar de mișcare vrei. Clasa nu trebuie să trateze căderea, dar ar trebui să se asigure că monstrul nu trece prin pereți.

Când un monstru atinge jucătorul, efectul depinde de faptul că jucătorul sare sau nu pe el. Poți aproxima asta verificând dacă partea de jos a jucătorului e aproape de partea de sus a monstrului. Dacă e așa, monstrul dispare. Dacă nu, jocul e pierdut.

> [!TIP] Indicii
>
> Dacă vrei să faci un tip de mișcare care are stare, cum e ricoșatul, ai grijă să păstrezi starea necesară în obiectul actor. Include-o ca argument al constructorului și adaug-o ca proprietate.
>
> Amintește-ți că `update` returnează un obiect *nou*, în loc să-l modifice pe cel vechi.
>
> Când tratezi coliziunea, găsește jucătorul în `state.actors` și compară-i poziția cu poziția monstrului. Ca să obții partea de *jos* a jucătorului, trebuie să-i aduni mărimea verticală la poziția verticală. Crearea unei stări actualizate va semăna fie cu metoda `collide` a lui `Coin` (care șterge actorul), fie cu a lui `Lava` (care schimbă statusul la `"lost"`), în funcție de poziția jucătorului.

[Rulează exemplele online](https://eloquentjavascript.net/16_game.html)
