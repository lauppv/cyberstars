# Proiect: un editor de pixel art {#project-a-pixel-art-editor}

> Mă uit la multele culori din fața mea. Mă uit la pânza mea goală. Apoi încerc să aștern culorile ca pe niște cuvinte care dau formă poemelor, ca pe niște note care dau formă muzicii.
>
> Joan Miró

![Ilustrație cu un mozaic din plăcuțe negre, lângă care stau borcane cu alte plăcuțe](pictures/chapter_picture_19.jpg)

Materialul din capitolele anterioare îți dă toate elementele de care ai nevoie ca să construiești o aplicație web simplă. În capitolul acesta, exact asta vom face.

Aplicația noastră va fi un program de desenat cu pixeli, care îți permite să modifici o imagine pixel cu pixel, lucrând pe o vedere mărită a ei, afișată ca o grilă de pătrate colorate. Poți folosi programul ca să deschizi fișiere imagine, să mâzgălești pe ele cu mouse-ul sau cu alt dispozitiv de indicare și să le salvezi. Așa va arăta:

![Captură de ecran cu interfața editorului de pixeli: sus o grilă de pixeli colorați, iar dedesubt câteva controale, sub forma unor câmpuri și butoane HTML](pictures/pixel_editor.png)

E grozav să pictezi pe calculator. Nu trebuie să-ți faci griji pentru materiale, îndemânare sau talent. Doar începi să mânjești și vezi unde ajungi.

## Componente {#components}

Interfața aplicației arată sus un element `<canvas>` mare, cu câteva câmpuri de formular sub el. Utilizatorul desenează pe imagine alegând o unealtă dintr-un câmp `<select>` și apoi dând click, atingând sau trăgând peste canvas. Există unelte pentru desenat pixeli unul câte unul sau dreptunghiuri, pentru umplut o zonă și pentru luat o culoare din imagine.

Vom structura interfața editorului ca pe un număr de *componente*, obiecte care răspund de o bucată din DOM și care pot conține în ele alte componente.

Starea aplicației constă din imaginea curentă, unealta aleasă și culoarea aleasă. Vom aranja lucrurile astfel încât starea să stea într-o singură valoare, iar componentele interfeței să-și bazeze mereu aspectul pe starea curentă.

Ca să vezi de ce contează asta, hai să ne gândim la alternativă: să împrăștiem bucăți de stare prin toată interfața. Până la un punct, așa e mai ușor de programat. Putem pur și simplu să punem un câmp de culoare și să-i citim valoarea când avem nevoie să știm culoarea curentă.

Dar apoi adăugăm selectorul de culoare (color picker), o unealtă care te lasă să dai click pe imagine ca să alegi culoarea unui anumit pixel. Ca să arate câmpul de culoare culoarea corectă, unealta asta ar trebui să știe că există câmpul de culoare și să-l actualizeze de fiecare dată când alege o culoare nouă. Dacă vreodată adaugi un alt loc care face culoarea vizibilă (poate cursorul mouse-ului ar putea s-o arate), trebuie să-ți actualizezi și codul care schimbă culoarea, ca să-l țină și pe acela sincronizat.

De fapt, asta creează o problemă în care fiecare parte a interfeței trebuie să știe de toate celelalte părți, ceea ce nu e foarte modular. Pentru aplicații mici, ca cea din capitolul acesta, s-ar putea să nu fie o problemă. Pentru proiecte mai mari, se poate transforma într-un adevărat coșmar.

Ca să evităm din principiu acest coșmar, vom fi stricți în privința *fluxului datelor*. Există o stare, iar interfața e desenată pe baza acelei stări. O componentă a interfeței poate răspunde la acțiunile utilizatorului actualizând starea, iar în acel moment componentele au ocazia să se sincronizeze cu această stare nouă.

În practică, fiecare componentă e construită așa încât, când primește o stare nouă, își anunță și componentele copil, în măsura în care acestea trebuie actualizate. E puțin cam bătaie de cap să pui asta la punct. Să faci asta mai comod e principalul argument de vânzare al multor biblioteci de programare pentru browser. Dar pentru o aplicație mică precum aceasta, ne putem descurca fără o astfel de infrastructură.

Actualizările stării sunt reprezentate ca obiecte, pe care le vom numi *acțiuni*. Componentele pot crea astfel de acțiuni și le pot *trimite* (dispatch), adică le pot da unei funcții centrale care administrează starea. Acea funcție calculează starea următoare, după care componentele interfeței se actualizează la această stare nouă.

Luăm treaba încâlcită de a rula o interfață cu utilizatorul și îi dăm o structură. Deși bucățile legate de DOM sunt tot pline de efecte secundare, ele sunt ținute de o coloană vertebrală simplă ca idee: ciclul de actualizare a stării. Starea determină cum arată DOM-ul, iar singurul fel în care evenimentele DOM pot schimba starea e trimițând acțiuni către stare.

Există *multe* variante ale acestei abordări, fiecare cu avantajele și problemele ei, dar ideea lor centrală e aceeași: schimbările de stare ar trebui să treacă printr-un singur canal bine definit, nu să se întâmple peste tot.

Componentele noastre vor fi clase care respectă o interfață. Constructorul lor primește o stare (care poate fi toată starea aplicației sau o valoare mai mică, dacă nu are nevoie de acces la tot) și o folosește ca să construiască o proprietate `dom`. Acesta e elementul DOM care reprezintă componenta. Majoritatea constructorilor vor primi și alte valori, care nu se vor schimba în timp, cum ar fi funcția pe care o pot folosi ca să trimită o acțiune.

Fiecare componentă are o metodă `syncState`, folosită ca s-o sincronizeze cu o nouă valoare a stării. Metoda primește un argument, starea, care e de același tip ca primul argument al constructorului ei.

## Starea {#the-state}

Starea aplicației va fi un obiect cu proprietățile `picture`, `tool` și `color`. Imaginea e și ea un obiect, care păstrează lățimea, înălțimea și conținutul în pixeli al imaginii. Pixelii sunt păstrați într-un singur array, rând cu rând, de sus în jos.

```javascript
class Picture {
  constructor(width, height, pixels) {
    this.width = width;
    this.height = height;
    this.pixels = pixels;
  }
  static empty(width, height, color) {
    let pixels = new Array(width * height).fill(color);
    return new Picture(width, height, pixels);
  }
  pixel(x, y) {
    return this.pixels[x + y * this.width];
  }
  draw(pixels) {
    let copy = this.pixels.slice();
    for (let {x, y, color} of pixels) {
      copy[x + y * this.width] = color;
    }
    return new Picture(this.width, this.height, copy);
  }
}
```

Vrem să putem trata o imagine ca pe o valoare imutabilă, din motive la care vom reveni mai târziu în capitol. Dar uneori trebuie și să actualizăm o grămadă de pixeli deodată. Ca să putem face asta, clasa are o metodă `draw` care așteaptă un array de pixeli actualizați (obiecte cu proprietățile `x`, `y` și `color`) și creează o imagine nouă, în care acei pixeli sunt suprascriși. Metoda folosește `slice` fără argumente ca să copieze tot array-ul de pixeli. Începutul bucății tăiate e implicit 0, iar sfârșitul e implicit lungimea array-ului.

Metoda `empty` folosește două funcționalități ale array-urilor pe care nu le-am mai văzut. Constructorul `Array` poate fi apelat cu un număr, ca să creeze un array gol de lungimea dată. Metoda `fill` poate fi folosită apoi ca să umple acest array cu o valoare dată. Ele sunt folosite ca să creăm un array în care toți pixelii au aceeași culoare.

Culorile sunt păstrate ca stringuri care conțin coduri de culoare CSS tradiționale, formate dintr-un diez (`#`) urmat de șase cifre hexazecimale (în baza 16): două pentru componenta roșie, două pentru cea verde și două pentru cea albastră. E un fel cam criptic și incomod de a scrie culori, dar e formatul folosit de câmpul de input pentru culori din HTML și poate fi folosit în proprietatea `fillStyle` a unui context de desenare pe canvas, așa că, pentru felul în care vom folosi culorile în acest program, e destul de practic.

Negrul, unde toate componentele sunt zero, se scrie `"#000000"`, iar rozul aprins arată așa: `"#ff00ff"`, unde componentele roșie și albastră au valoarea maximă, 255, scrisă `ff` în cifre hexazecimale (care folosesc literele de la *a* la *f* ca să reprezinte cifrele de la 10 la 15).

Vom permite interfeței să trimită acțiuni sub formă de obiecte ale căror proprietăți suprascriu proprietățile stării anterioare. Câmpul de culoare, când utilizatorul îl schimbă, ar putea trimite un obiect ca `{color: field.value}`, din care această funcție de actualizare poate calcula o stare nouă.

```javascript
function updateState(state, action) {
  return {...state, ...action};
}
```

Acest tipar, în care spread-ul de obiect e folosit ca să adaugi întâi proprietățile unui obiect existent și apoi să suprascrii câteva dintre ele, e des întâlnit în codul JavaScript care folosește obiecte imutabile.

## Construirea DOM-ului {#dom-building}

Unul dintre lucrurile principale pe care le fac componentele interfeței e să creeze structură DOM. Din nou, nu vrem să folosim direct metodele DOM, care sunt foarte vorbărețe, așa că iată o versiune puțin extinsă a funcției `elt`:

```javascript
function elt(type, props, ...children) {
  let dom = document.createElement(type);
  if (props) Object.assign(dom, props);
  for (let child of children) {
    if (typeof child != "string") dom.appendChild(child);
    else dom.appendChild(document.createTextNode(child));
  }
  return dom;
}
```

Principala diferență dintre această versiune și cea pe care am folosit-o în [Capitolul 16](project-a-platform-game.md#drawing) e că atribuie nodurilor DOM *proprietăți*, nu *atribute*. Asta înseamnă că nu o putem folosi ca să setăm atribute oarecare, dar *o putem* folosi ca să setăm proprietăți a căror valoare nu e un string, cum ar fi `onclick`, care poate primi o funcție ca să înregistreze un handler pentru evenimentul de click.

Asta permite acest stil comod de a înregistra handlere de evenimente:

```html
<body>
  <script>
    document.body.appendChild(elt("button", {
      onclick: () => console.log("click")
    }, "The button"));
  </script>
</body>
```

## Canvasul {#the-canvas}

Prima componentă pe care o definim e partea interfeței care afișează imaginea ca o grilă de pătrate colorate. Această componentă răspunde de două lucruri: să arate o imagine și să comunice restului aplicației evenimentele de pointer de pe acea imagine.

Prin urmare, o putem defini ca pe o componentă care știe doar de imaginea curentă, nu de toată starea aplicației. Pentru că nu știe cum funcționează aplicația ca întreg, nu poate trimite direct acțiuni. În schimb, când răspunde la evenimentele de pointer, apelează o funcție callback dată de codul care a creat-o, care se va ocupa de părțile specifice aplicației.

```javascript
const scale = 10;

class PictureCanvas {
  constructor(picture, pointerDown) {
    this.dom = elt("canvas", {
      onmousedown: event => this.mouse(event, pointerDown),
      ontouchstart: event => this.touch(event, pointerDown)
    });
    this.syncState(picture);
  }
  syncState(picture) {
    if (this.picture == picture) return;
    this.picture = picture;
    drawPicture(this.picture, this.dom, scale);
  }
}
```

Desenăm fiecare pixel ca pe un pătrat de 10 pe 10, după cum stabilește constanta `scale`. Ca să evite munca inutilă, componenta ține minte imaginea curentă și redesenează doar când `syncState` primește o imagine nouă.

Funcția care desenează efectiv setează mărimea canvasului pe baza scării și a mărimii imaginii și îl umple cu o serie de pătrate, câte unul pentru fiecare pixel.

```javascript
function drawPicture(picture, canvas, scale) {
  canvas.width = picture.width * scale;
  canvas.height = picture.height * scale;
  let cx = canvas.getContext("2d");

  for (let y = 0; y < picture.height; y++) {
    for (let x = 0; x < picture.width; x++) {
      cx.fillStyle = picture.pixel(x, y);
      cx.fillRect(x * scale, y * scale, scale, scale);
    }
  }
}
```

Când butonul stâng al mouse-ului e apăsat în timp ce mouse-ul e deasupra canvasului cu imaginea, componenta apelează callbackul `pointerDown`, dându-i poziția pixelului pe care s-a dat click, în coordonatele imaginii. Asta va fi folosit ca să implementăm interacțiunea cu mouse-ul pe imagine. Callbackul poate returna o altă funcție callback, care să fie anunțată când pointerul se mută pe alt pixel în timp ce butonul e ținut apăsat.

```javascript
PictureCanvas.prototype.mouse = function(downEvent, onDown) {
  if (downEvent.button != 0) return;
  let pos = pointerPosition(downEvent, this.dom);
  let onMove = onDown(pos);
  if (!onMove) return;
  let move = moveEvent => {
    if (moveEvent.buttons == 0) {
      this.dom.removeEventListener("mousemove", move);
    } else {
      let newPos = pointerPosition(moveEvent, this.dom);
      if (newPos.x == pos.x && newPos.y == pos.y) return;
      pos = newPos;
      onMove(newPos);
    }
  };
  this.dom.addEventListener("mousemove", move);
};

function pointerPosition(pos, domNode) {
  let rect = domNode.getBoundingClientRect();
  return {x: Math.floor((pos.clientX - rect.left) / scale),
          y: Math.floor((pos.clientY - rect.top) / scale)};
}
```

Pentru că știm mărimea pixelilor și putem folosi `getBoundingClientRect` ca să aflăm poziția canvasului pe ecran, putem trece de la coordonatele evenimentului de mouse (`clientX` și `clientY`) la coordonatele imaginii. Acestea sunt mereu rotunjite în jos, ca să se refere la un anumit pixel.

Cu evenimentele de atingere trebuie să facem ceva asemănător, dar folosind alte evenimente și având grijă să apelăm `preventDefault` pe evenimentul `"touchstart"`, ca să împiedicăm deplasarea paginii (panning).

```javascript
PictureCanvas.prototype.touch = function(startEvent,
                                         onDown) {
  let pos = pointerPosition(startEvent.touches[0], this.dom);
  let onMove = onDown(pos);
  startEvent.preventDefault();
  if (!onMove) return;
  let move = moveEvent => {
    let newPos = pointerPosition(moveEvent.touches[0],
                                 this.dom);
    if (newPos.x == pos.x && newPos.y == pos.y) return;
    pos = newPos;
    onMove(newPos);
  };
  let end = () => {
    this.dom.removeEventListener("touchmove", move);
    this.dom.removeEventListener("touchend", end);
  };
  this.dom.addEventListener("touchmove", move);
  this.dom.addEventListener("touchend", end);
};
```

La evenimentele de atingere, `clientX` și `clientY` nu sunt disponibile direct pe obiectul evenimentului, dar putem folosi coordonatele primului obiect de atingere din proprietatea `touches`.

## Aplicația {#the-application}

Ca să putem construi aplicația bucată cu bucată, vom implementa componenta principală ca pe un înveliș în jurul unui canvas cu imaginea și al unui set dinamic de unelte și controale pe care le dăm constructorului ei.

*Controalele* sunt elementele de interfață care apar sub imagine. Ele vor fi date ca un array de constructori de componente.

*Uneltele* fac lucruri precum desenatul pixelilor sau umplerea unei zone. Aplicația arată setul de unelte disponibile ca un câmp `<select>`. Unealta aleasă în acel moment determină ce se întâmplă când utilizatorul interacționează cu imaginea folosind un dispozitiv de indicare. Setul de unelte disponibile e dat ca un obiect care asociază numele ce apar în lista derulantă cu funcțiile care implementează uneltele. Astfel de funcții primesc ca argumente o poziție în imagine, starea curentă a aplicației și o funcție `dispatch`. Ele pot returna o funcție handler de mișcare, care e apelată cu o poziție nouă și cu starea curentă când pointerul se mută pe alt pixel.

```javascript
class PixelEditor {
  constructor(state, config) {
    let {tools, controls, dispatch} = config;
    this.state = state;

    this.canvas = new PictureCanvas(state.picture, pos => {
      let tool = tools[this.state.tool];
      let onMove = tool(pos, this.state, dispatch);
      if (onMove) return pos => onMove(pos, this.state);
    });
    this.controls = controls.map(
      Control => new Control(state, config));
    this.dom = elt("div", {}, this.canvas.dom, elt("br"),
                   ...this.controls.reduce(
                     (a, c) => a.concat(" ", c.dom), []));
  }
  syncState(state) {
    this.state = state;
    this.canvas.syncState(state.picture);
    for (let ctrl of this.controls) ctrl.syncState(state);
  }
}
```

Handlerul de pointer dat lui `PictureCanvas` apelează unealta aleasă în acel moment cu argumentele potrivite și, dacă aceasta returnează un handler de mișcare, îl adaptează ca să primească și starea.

Toate controalele sunt construite și păstrate în `this.controls`, ca să poată fi actualizate când se schimbă starea aplicației. Apelul lui `reduce` pune spații între elementele DOM ale controalelor. Așa nu arată atât de înghesuite.

Primul control e meniul de alegere a uneltei. Creează un element `<select>` cu câte o opțiune pentru fiecare unealtă și înregistrează un handler pentru evenimentul `"change"`, care actualizează starea aplicației când utilizatorul alege altă unealtă.

```javascript
class ToolSelect {
  constructor(state, {tools, dispatch}) {
    this.select = elt("select", {
      onchange: () => dispatch({tool: this.select.value})
    }, ...Object.keys(tools).map(name => elt("option", {
      selected: name == state.tool
    }, name)));
    this.dom = elt("label", null, "🖌 Tool: ", this.select);
  }
  syncState(state) { this.select.value = state.tool; }
}
```

Punând textul etichetei și câmpul într-un element `<label>`, îi spunem browserului că eticheta aparține acelui câmp, ca să poți, de exemplu, să dai click pe etichetă ca să dai focusul câmpului.

Trebuie să putem schimba și culoarea, așa că hai să adăugăm un control pentru asta. Un element HTML `<input>` cu atributul `type` setat la `color` ne dă un câmp de formular specializat în alegerea culorilor. Valoarea unui astfel de câmp e mereu un cod de culoare CSS în formatul `"#RRGGBB"` (componentele roșie, verde și albastră, câte două cifre pentru fiecare culoare). Browserul va arăta o interfață de selectare a culorii când utilizatorul interacționează cu el.

În funcție de browser, selectorul de culoare ar putea arăta așa:

![Captură de ecran cu un câmp de culoare](pictures/color-field.png)

Acest control creează un astfel de câmp și îl leagă astfel încât să rămână sincronizat cu proprietatea `color` a stării aplicației.

```javascript
class ColorSelect {
  constructor(state, {dispatch}) {
    this.input = elt("input", {
      type: "color",
      value: state.color,
      onchange: () => dispatch({color: this.input.value})
    });
    this.dom = elt("label", null, "🎨 Color: ", this.input);
  }
  syncState(state) { this.input.value = state.color; }
}
```

## Unelte de desenat {#drawing-tools}

Înainte să putem desena ceva, trebuie să implementăm uneltele care vor controla ce fac evenimentele de mouse sau de atingere pe canvas.

Cea mai simplă unealtă e unealta de desenat, care schimbă în culoarea aleasă orice pixel pe care dai click sau pe care îl atingi. Ea trimite o acțiune care actualizează imaginea la o versiune în care pixelul indicat primește culoarea aleasă în acel moment.

```javascript
function draw(pos, state, dispatch) {
  function drawPixel({x, y}, state) {
    let drawn = {x, y, color: state.color};
    dispatch({picture: state.picture.draw([drawn])});
  }
  drawPixel(pos, state);
  return drawPixel;
}
```

Funcția apelează imediat funcția `drawPixel`, dar apoi o și returnează, ca să fie apelată din nou pentru pixelii atinși pe parcurs, când utilizatorul trage sau glisează peste imagine.

Ca să desenezi forme mai mari, poate fi util să creezi rapid dreptunghiuri. Unealta `rectangle` desenează un dreptunghi între punctul unde începi să tragi și punctul până la care tragi.

```javascript
function rectangle(start, state, dispatch) {
  function drawRectangle(pos) {
    let xStart = Math.min(start.x, pos.x);
    let yStart = Math.min(start.y, pos.y);
    let xEnd = Math.max(start.x, pos.x);
    let yEnd = Math.max(start.y, pos.y);
    let drawn = [];
    for (let y = yStart; y <= yEnd; y++) {
      for (let x = xStart; x <= xEnd; x++) {
        drawn.push({x, y, color: state.color});
      }
    }
    dispatch({picture: state.picture.draw(drawn)});
  }
  drawRectangle(start);
  return drawRectangle;
}
```

Un detaliu important al acestei implementări e că, în timp ce tragi, dreptunghiul e redesenat pe imagine pornind de la starea *originală*. Așa poți face dreptunghiul mai mare și apoi din nou mai mic în timp ce îl creezi, fără ca dreptunghiurile intermediare să rămână în imaginea finală. Acesta e unul dintre motivele pentru care obiectele imagine imutabile sunt utile. Vom vedea încă un motiv mai târziu.

Umplerea unei zone (flood fill) e ceva mai complicat de implementat. E o unealtă care umple pixelul de sub pointer și toți pixelii alăturați care au aceeași culoare. „Alăturați” înseamnă direct alăturați pe orizontală sau pe verticală, nu pe diagonală. Imaginea aceasta arată setul de pixeli colorați când unealta de umplere e folosită pe pixelul marcat:

![Diagramă cu o grilă de pixeli care arată zona umplută de o operație flood fill](pictures/flood-grid.svg)

Interesant e că felul în care vom face asta seamănă puțin cu codul de găsire a drumului din [Capitolul 7](project-a-robot.md). În timp ce acel cod căuta printr-un graf ca să găsească un traseu, codul acesta caută printr-o grilă ca să găsească toți pixelii „conectați”. Problema de a ține evidența unui set ramificat de trasee posibile e asemănătoare.

```javascript
const around = [{dx: -1, dy: 0}, {dx: 1, dy: 0},
                {dx: 0, dy: -1}, {dx: 0, dy: 1}];

function fill({x, y}, state, dispatch) {
  let targetColor = state.picture.pixel(x, y);
  let drawn = [{x, y, color: state.color}];
  let visited = new Set();
  for (let done = 0; done < drawn.length; done++) {
    for (let {dx, dy} of around) {
      let x = drawn[done].x + dx, y = drawn[done].y + dy;
      if (x >= 0 && x < state.picture.width &&
          y >= 0 && y < state.picture.height &&
          !visited.has(x + "," + y) &&
          state.picture.pixel(x, y) == targetColor) {
        drawn.push({x, y, color: state.color});
        visited.add(x + "," + y);
      }
    }
  }
  dispatch({picture: state.picture.draw(drawn)});
}
```

Array-ul de pixeli desenați e folosit și ca listă de lucru a funcției. Pentru fiecare pixel la care ajungem, trebuie să vedem dacă vreunul dintre pixelii alăturați are aceeași culoare și n-a fost deja pictat. Contorul buclei rămâne în urma lungimii array-ului `drawn` pe măsură ce se adaugă pixeli noi. Toți pixelii din fața lui mai trebuie explorați. Când ajunge din urmă lungimea, nu mai rămâne niciun pixel neexplorat, iar funcția a terminat.

Ultima unealtă e un selector de culoare, care te lasă să arăți spre o culoare din imagine ca s-o folosești drept culoarea curentă de desenat.

```javascript
function pick(pos, state, dispatch) {
  dispatch({color: state.picture.pixel(pos.x, pos.y)});
}
```

## Salvare și încărcare {#saving-and-loading}

După ce ne-am desenat capodopera, vom vrea s-o salvăm pentru mai târziu. Ar trebui să adăugăm un buton pentru descărcarea imaginii curente ca fișier imagine. Acest control oferă acel buton:

```javascript
class SaveButton {
  constructor(state) {
    this.picture = state.picture;
    this.dom = elt("button", {
      onclick: () => this.save()
    }, "💾 Save");
  }
  save() {
    let canvas = elt("canvas");
    drawPicture(this.picture, canvas, 1);
    let link = elt("a", {
      href: canvas.toDataURL(),
      download: "pixelart.png"
    });
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
  syncState(state) { this.picture = state.picture; }
}
```

Componenta ține minte imaginea curentă, ca s-o poată accesa la salvare. Ca să creeze fișierul imagine, folosește un element `<canvas>` pe care desenează imaginea (la o scară de un pixel pe pixel).

Metoda `toDataURL` a unui element canvas creează un URL care folosește schema `data:`. Spre deosebire de URL-urile `http:` și `https:`, URL-urile de tip data conțin în URL toată resursa. De obicei sunt foarte lungi, dar ne permit să creăm linkuri funcționale către imagini oarecare, chiar aici, în browser.

Ca să facem browserul să descarce efectiv imaginea, creăm apoi un element link care trimite la acest URL și are un atribut `download`. Astfel de linkuri, când dai click pe ele, fac browserul să arate o fereastră de salvare a fișierului. Adăugăm acel link în document, simulăm un click pe el și îl scoatem din nou. Poți face multe cu tehnologia browserelor, dar uneori felul de a face un lucru e destul de ciudat.

Și devine și mai rău. Vom vrea să putem și încărca în aplicație fișiere imagine existente. Ca să facem asta, definim din nou o componentă buton.

```javascript
class LoadButton {
  constructor(_, {dispatch}) {
    this.dom = elt("button", {
      onclick: () => startLoad(dispatch)
    }, "📁 Load");
  }
  syncState() {}
}

function startLoad(dispatch) {
  let input = elt("input", {
    type: "file",
    onchange: () => finishLoad(input.files[0], dispatch)
  });
  document.body.appendChild(input);
  input.click();
  input.remove();
}
```

Ca să ajungem la un fișier de pe calculatorul utilizatorului, avem nevoie ca utilizatorul să aleagă fișierul printr-un câmp de input pentru fișiere. Dar nu vrem ca butonul de încărcare să arate ca un câmp de input pentru fișiere, așa că creăm inputul pentru fișiere când se dă click pe buton și apoi ne prefacem că s-a dat click chiar pe acest input.

Când utilizatorul a ales un fișier, putem folosi `FileReader` ca să ajungem la conținutul lui, tot ca URL de tip data. Acel URL poate fi folosit ca să creăm un element `<img>`, dar pentru că nu putem ajunge direct la pixelii unei astfel de imagini, nu putem crea din ea un obiect `Picture`.

```javascript
function finishLoad(file, dispatch) {
  if (file == null) return;
  let reader = new FileReader();
  reader.addEventListener("load", () => {
    let image = elt("img", {
      onload: () => dispatch({
        picture: pictureFromImage(image)
      }),
      src: reader.result
    });
  });
  reader.readAsDataURL(file);
}
```

Ca să ajungem la pixeli, trebuie întâi să desenăm imaginea pe un element `<canvas>`. Contextul canvasului are o metodă `getImageData` care permite unui script să-i citească pixelii. Așa că, odată ce imaginea e pe canvas, o putem accesa și putem construi un obiect `Picture`.

```javascript
function pictureFromImage(image) {
  let width = Math.min(100, image.width);
  let height = Math.min(100, image.height);
  let canvas = elt("canvas", {width, height});
  let cx = canvas.getContext("2d");
  cx.drawImage(image, 0, 0);
  let pixels = [];
  let {data} = cx.getImageData(0, 0, width, height);

  function hex(n) {
    return n.toString(16).padStart(2, "0");
  }
  for (let i = 0; i < data.length; i += 4) {
    let [r, g, b] = data.slice(i, i + 3);
    pixels.push("#" + hex(r) + hex(g) + hex(b));
  }
  return new Picture(width, height, pixels);
}
```

Vom limita mărimea imaginilor la 100 pe 100 de pixeli, pentru că orice e mai mare va arăta *uriaș* pe afișajul nostru și ar putea încetini interfața.

Proprietatea `data` a obiectului returnat de `getImageData` e un array de componente de culoare. Pentru fiecare pixel din dreptunghiul specificat de argumente, conține patru valori care reprezintă componentele roșie, verde, albastră și *alfa* ale culorii pixelului, ca numere între 0 și 255. Partea alfa reprezintă opacitatea. Când e 0, pixelul e complet transparent, iar când e 255, e complet opac. Pentru ce ne trebuie nouă, o putem ignora.

Cele două cifre hexazecimale pentru fiecare componentă, cum le folosim în notația noastră pentru culori, corespund exact intervalului de la 0 la 255. Două cifre în baza 16 pot exprima 16² = 256 de numere diferite. Metodei `toString` a numerelor i se poate da o bază ca argument, așa că `n.toString(16)` va produce o reprezentare ca string în baza 16. Trebuie să ne asigurăm că fiecare număr ocupă două cifre, așa că funcția ajutătoare `hex` apelează `padStart` ca să adauge un 0 în față când e nevoie.

Acum putem încărca și salva! Mai rămâne o singură funcționalitate până terminăm.

## Istoricul de anulare (undo) {#undo-history}

Pentru că jumătate din procesul de editare înseamnă să faci mici greșeli și să le corectezi, o funcționalitate importantă într-un program de desenat e istoricul de anulare (undo).

Ca să putem anula schimbările, trebuie să păstrăm versiunile anterioare ale imaginii. Pentru că imaginile sunt valori imutabile, asta e ușor. Dar e nevoie de un câmp în plus în starea aplicației.

Vom adăuga un array `done`, ca să păstrăm versiunile anterioare ale imaginii. Întreținerea acestei proprietăți cere o funcție de actualizare a stării mai complicată, care adaugă imagini în array.

Totuși, nu vrem să păstrăm *fiecare* schimbare, ci doar schimbările aflate la o anumită distanță în timp una de alta. Ca să putem face asta, vom avea nevoie de o a doua proprietate, `doneAt`, care ține minte momentul în care am păstrat ultima dată o imagine în istoric.

```javascript
function historyUpdateState(state, action) {
  if (action.undo == true) {
    if (state.done.length == 0) return state;
    return {
      ...state,
      picture: state.done[0],
      done: state.done.slice(1),
      doneAt: 0
    };
  } else if (action.picture &&
             state.doneAt < Date.now() - 1000) {
    return {
      ...state,
      ...action,
      done: [state.picture, ...state.done],
      doneAt: Date.now()
    };
  } else {
    return {...state, ...action};
  }
}
```

Când acțiunea e una de anulare, funcția ia cea mai recentă imagine din istoric și o face imaginea curentă. Setează `doneAt` la zero, ca schimbarea următoare să pună sigur imaginea înapoi în istoric, ca să poți reveni la ea încă o dată, dacă vrei.

Altfel, dacă acțiunea conține o imagine nouă și ultima dată când am păstrat ceva a fost acum mai mult de o secundă (1000 de milisecunde), proprietățile `done` și `doneAt` sunt actualizate ca să păstreze imaginea anterioară.

Componenta butonului de anulare nu face mare lucru. Trimite acțiuni de anulare când se dă click pe ea și se dezactivează singură când nu e nimic de anulat.

```javascript
class UndoButton {
  constructor(state, {dispatch}) {
    this.dom = elt("button", {
      onclick: () => dispatch({undo: true}),
      disabled: state.done.length == 0
    }, "⮪ Undo");
  }
  syncState(state) {
    this.dom.disabled = state.done.length == 0;
  }
}
```

## Hai să desenăm {#lets-draw}

Ca să pornim aplicația, trebuie să creăm o stare, un set de unelte, un set de controale și o funcție de trimitere (dispatch). Le putem da constructorului `PixelEditor` ca să creăm componenta principală. Pentru că va trebui să creăm mai multe editoare în exerciții, definim întâi câteva variabile.

```javascript
const startState = {
  tool: "draw",
  color: "#000000",
  picture: Picture.empty(60, 30, "#f0f0f0"),
  done: [],
  doneAt: 0
};

const baseTools = {draw, fill, rectangle, pick};

const baseControls = [
  ToolSelect, ColorSelect, SaveButton, LoadButton, UndoButton
];

function startPixelEditor({state = startState,
                           tools = baseTools,
                           controls = baseControls}) {
  let app = new PixelEditor(state, {
    tools,
    controls,
    dispatch(action) {
      state = historyUpdateState(state, action);
      app.syncState(state);
    }
  });
  return app.dom;
}
```

Când destructurezi un obiect sau un array, poți folosi `=` după numele unei variabile ca să-i dai variabilei o valoare implicită, care e folosită când proprietatea lipsește sau conține `undefined`. Funcția `startPixelEditor` folosește asta ca să accepte ca argument un obiect cu câteva proprietăți opționale. Dacă nu dai o proprietate `tools`, de exemplu, `tools` va primi valoarea `baseTools`.

Așa ajungem să avem un editor adevărat pe ecran:

```html
<div></div>
<script>
  document.querySelector("div")
    .appendChild(startPixelEditor({}));
</script>
```

## De ce e atât de greu? {#why-is-this-so-hard}

Tehnologia browserelor e uimitoare. Oferă un set puternic de piese din care construiești interfețe, feluri de a le stiliza și de a le manipula, și unelte ca să-ți inspectezi și să-ți depanezi aplicațiile. Programele pe care le scrii pentru browser pot rula pe aproape orice calculator și telefon de pe planetă.

În același timp, tehnologia browserelor e ridicolă. Trebuie să înveți o mulțime de trucuri prostești și de detalii obscure ca s-o stăpânești, iar modelul de programare implicit pe care îl oferă e atât de problematic încât majoritatea programatorilor preferă să-l acopere cu mai multe straturi de abstracție decât să lucreze direct cu el.

Deși situația se îmbunătățește clar, asta se întâmplă mai ales prin adăugarea de noi elemente care să rezolve neajunsurile, ceea ce creează și mai multă complexitate. O funcționalitate folosită de un milion de site-uri nu prea poate fi înlocuită. Chiar dacă s-ar putea, ar fi greu de hotărât cu ce să fie înlocuită.

Tehnologia nu există niciodată în vid. Suntem limitați de uneltele noastre și de factorii sociali, economici și istorici care le-au produs. Asta poate fi enervant, dar în general e mai productiv să încerci să înțelegi bine cum funcționează realitatea tehnică *existentă* și de ce e așa cum e, decât să te înfurii pe ea sau să aștepți o altă realitate.

Abstracțiile noi *pot* fi de ajutor. Modelul de componente și convenția pentru fluxul datelor pe care le-am folosit în capitolul acesta sunt o formă rudimentară de așa ceva. Cum am spus, există biblioteci care încearcă să facă programarea interfețelor cu utilizatorul mai plăcută. La momentul în care scriu, [React](https://reactjs.org/) și [Svelte](https://svelte.dev/) sunt alegeri populare, dar există o întreagă mică industrie de astfel de frameworkuri. Dacă te interesează să programezi aplicații web, îți recomand să cercetezi câteva dintre ele, ca să înțelegi cum funcționează și ce avantaje oferă.

## Exerciții {#exercises}

Programul nostru mai poate fi îmbunătățit. Hai să mai adăugăm câteva funcționalități, ca exerciții.

### Scurtături de la tastatură {#keyboard-bindings}

Adaugă aplicației scurtături de la tastatură. Prima literă din numele unei unelte alege unealta, iar Ctrl-Z sau Command-Z face anularea (undo).

Fă asta modificând componenta `PixelEditor`. Adaugă elementului `<div>` care o învelește o proprietate `tabIndex` cu valoarea 0, ca să poată primi focusul tastaturii. Observă că *proprietatea* care corespunde *atributului* `tabindex` se numește `tabIndex`, cu I mare, iar funcția noastră `elt` așteaptă nume de proprietăți. Înregistrează handlerele pentru evenimentele de tastatură direct pe acel element. Asta înseamnă că trebuie să dai click, să atingi sau să ajungi cu tab la aplicație înainte să poți interacționa cu ea de la tastatură.

Ține minte că evenimentele de tastatură au proprietățile `ctrlKey` și `metaKey` (pentru Command pe Mac), pe care le poți folosi ca să vezi dacă acele taste sunt ținute apăsate.

> [!TIP] Indicii
>
> Proprietatea `key` a evenimentelor pentru tastele cu litere va fi chiar litera mică, dacă Shift nu e ținut apăsat. Aici nu ne interesează evenimentele de tastatură cu Shift.
>
> Un handler pentru `"keydown"` își poate inspecta obiectul evenimentului ca să vadă dacă se potrivește cu vreuna dintre scurtături. Poți obține automat lista primelor litere din obiectul `tools`, ca să nu trebuiască să le scrii de mână.
>
> Când evenimentul de tastatură se potrivește cu o scurtătură, apelează `preventDefault` pe el și trimite acțiunea potrivită.

### Desenare eficientă {#efficient-drawing}

În timpul desenării, cea mai mare parte a muncii pe care o face aplicația noastră se întâmplă în `drawPicture`. Crearea unei stări noi și actualizarea restului DOM-ului nu costă prea mult, dar repictarea tuturor pixelilor de pe canvas e destul de multă muncă.

Găsește o cale să faci metoda `syncState` a lui `PictureCanvas` mai rapidă, redesenând doar pixelii care s-au schimbat efectiv.

Ține minte că `drawPicture` e folosit și de butonul de salvare, așa că, dacă îl schimbi, fie te asiguri că schimbările nu strică vechea folosire, fie creezi o versiune nouă, cu alt nume.

Mai ține cont că schimbarea mărimii unui element `<canvas>`, prin setarea proprietăților lui `width` sau `height`, îl golește, făcându-l din nou complet transparent.

> [!TIP] Indicii
>
> Exercițiul acesta e un exemplu bun pentru cum structurile de date imutabile pot face codul *mai rapid*. Pentru că avem și imaginea veche, și pe cea nouă, le putem compara și putem redesena doar pixelii care și-au schimbat culoarea, economisind în majoritatea cazurilor peste 99 la sută din munca de desenare.
>
> Poți fie să scrii o funcție nouă, `updatePicture`, fie să faci ca `drawPicture` să primească un argument în plus, care poate fi undefined sau imaginea anterioară. Pentru fiecare pixel, funcția verifică dacă s-a dat o imagine anterioară care are aceeași culoare în această poziție și sare peste pixel când e așa.
>
> Pentru că canvasul se golește când îi schimbăm mărimea, ar trebui să eviți să atingi proprietățile lui `width` și `height` când imaginea veche și cea nouă au aceeași mărime. Dacă sunt diferite, ceea ce se va întâmpla când s-a încărcat o imagine nouă, poți seta la `null` variabila care ține imaginea veche după ce schimbi mărimea canvasului, pentru că n-ar trebui să sari peste niciun pixel după ce ai schimbat mărimea canvasului.

### Cercuri {#circles}

Definește o unealtă numită `circle`, care desenează un cerc plin când tragi. Centrul cercului e în punctul unde începe gestul de tragere sau de atingere, iar raza lui e dată de distanța pe care ai tras.

> [!TIP] Indicii
>
> Te poți inspira din unealta `rectangle`. Ca la acea unealtă, vei vrea să desenezi în continuare pe imaginea *de pornire*, nu pe imaginea curentă, când se mișcă pointerul.
>
> Ca să-ți dai seama ce pixeli să colorezi, poți folosi teorema lui Pitagora. Întâi află distanța dintre poziția curentă a pointerului și poziția de pornire, luând rădăcina pătrată (`Math.sqrt`) din suma dintre pătratul (`x ** 2`) diferenței coordonatelor x și pătratul diferenței coordonatelor y. Apoi parcurge cu o buclă un pătrat de pixeli în jurul poziției de pornire, ale cărui laturi sunt cel puțin de două ori raza, și colorează-i pe cei care sunt în interiorul razei cercului, folosind din nou formula lui Pitagora ca să afli distanța lor față de centru.
>
> Ai grijă să nu încerci să colorezi pixeli care sunt în afara marginilor imaginii.

### Linii adevărate {#proper-lines}

Acesta e un exercițiu mai avansat decât cele trei de dinainte și îți va cere să proiectezi o soluție pentru o problemă deloc banală. Asigură-te că ai destul timp și răbdare înainte să te apuci de el și nu te descuraja dacă primele încercări nu merg.

În majoritatea browserelor, când alegi unealta `draw` și tragi repede peste imagine, nu obții o linie continuă. În schimb, obții puncte cu goluri între ele, pentru că evenimentele `"mousemove"` sau `"touchmove"` nu s-au declanșat destul de repede cât să atingă fiecare pixel.

Îmbunătățește unealta `draw` ca să deseneze o linie întreagă. Asta înseamnă că trebuie să faci funcția handler de mișcare să țină minte poziția anterioară și s-o unească cu cea curentă.

Ca să faci asta, pentru că pixelii pot fi la orice distanță unul de altul, va trebui să scrii o funcție generală de desenat linii.

O linie între doi pixeli e un lanț conectat de pixeli, cât se poate de drept, care merge de la început la sfârșit. Pixelii alăturați pe diagonală contează drept conectați. O linie înclinată ar trebui să arate ca imaginea din stânga, nu ca cea din dreapta.

![Diagramă cu două linii pixelate: una subțire, care sare peste pixeli pe diagonală, și una groasă, cu toți pixelii conectați pe orizontală sau pe verticală](pictures/line-grid.svg)

În sfârșit, dacă avem cod care desenează o linie între două puncte oarecare, am putea la fel de bine să-l folosim ca să definim și o unealtă `line`, care desenează o linie dreaptă între începutul și sfârșitul unei trageri.

> [!TIP] Indicii
>
> Treaba cu problema desenării unei linii pixelate e că, de fapt, sunt patru probleme asemănătoare, dar puțin diferite. Să desenezi o linie orizontală de la stânga la dreapta e ușor. Parcurgi cu o buclă coordonatele x și colorezi un pixel la fiecare pas. Dacă linia are o pantă mică (sub 45 de grade sau ¼π radiani), poți interpola coordonata y de-a lungul pantei. Tot ai nevoie de câte un pixel pentru fiecare poziție *x*, iar poziția *y* a acelor pixeli e determinată de pantă.
>
> Dar imediat ce panta trece de 45 de grade, trebuie să schimbi felul în care tratezi coordonatele. Acum ai nevoie de câte un pixel pentru fiecare poziție *y*, pentru că linia urcă mai mult decât merge spre stânga. Iar apoi, când treci de 135 de grade, trebuie să te întorci la parcurgerea coordonatelor x, dar de la dreapta la stânga.
>
> De fapt, nu trebuie să scrii patru bucle. Pentru că a desena o linie de la *A* la *B* e același lucru cu a desena o linie de la *B* la *A*, poți inversa pozițiile de început și de sfârșit pentru liniile care merg de la dreapta la stânga și să le tratezi ca mergând de la stânga la dreapta.
>
> Deci ai nevoie de două bucle diferite. Primul lucru pe care ar trebui să-l facă funcția ta de desenat linii e să verifice dacă diferența dintre coordonatele x e mai mare decât diferența dintre coordonatele y. Dacă da, e o linie mai degrabă orizontală, iar dacă nu, una mai degrabă verticală.
>
> Ai grijă să compari valorile *absolute* ale diferențelor pe *x* și pe *y*, pe care le poți obține cu `Math.abs`.
>
> Odată ce știi de-a lungul cărei axe vei merge cu bucla, poți verifica dacă punctul de început are o coordonată mai mare pe acea axă decât punctul de sfârșit și să le inversezi dacă e nevoie. Un fel concis de a inversa valorile a două variabile în JavaScript folosește atribuirea prin destructurare, așa:
>
> ```javascript
> [start, end] = [end, start];
> ```
>
> Apoi poți calcula panta liniei, care determină cât se schimbă coordonata de pe cealaltă axă la fiecare pas pe care îl faci pe axa principală. Cu ea, poți rula o buclă de-a lungul axei principale, ținând evidența poziției corespunzătoare de pe cealaltă axă, și poți desena pixeli la fiecare iterație. Ai grijă să rotunjești coordonatele de pe axa care nu e principală, pentru că probabil vor fi fracționare, iar metoda `draw` nu se descurcă bine cu coordonate fracționare.

[Rulează exemplele online](https://eloquentjavascript.net/19_paint.html)
