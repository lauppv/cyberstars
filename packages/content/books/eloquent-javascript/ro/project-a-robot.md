# Proiect: un robot {#project-a-robot}

> Întrebarea dacă Mașinile Pot Gândi \[...\] e cam la fel de relevantă ca întrebarea dacă Submarinele Pot Înota.
>
> Edsger Dijkstra, *The Threats to Computing Science* (Amenințările la adresa informaticii)

![Ilustrație cu un robot care ține un teanc de colete](pictures/chapter_picture_7.jpg)

În capitolele de tip „proiect”, mă voi opri pentru scurt timp din a te bombarda cu teorie nouă și, în schimb, vom lucra împreună la un program. Teoria e necesară ca să înveți să programezi, dar să citești și să înțelegi programe adevărate e la fel de important.

Proiectul nostru din capitolul acesta e să construim un automat, un mic program care face o treabă într-o lume virtuală. Automatul nostru va fi un robot de livrat poștă, care ridică și lasă colete.

## Meadowfield {#meadowfield}

Satul Meadowfield nu e foarte mare. E format din 11 locuri, cu 14 drumuri între ele. Poate fi descris cu acest array de drumuri:

```javascript
const roads = [
  "Alice's House-Bob's House",   "Alice's House-Cabin",
  "Alice's House-Post Office",   "Bob's House-Town Hall",
  "Daria's House-Ernie's House", "Daria's House-Town Hall",
  "Ernie's House-Grete's House", "Grete's House-Farm",
  "Grete's House-Shop",          "Marketplace-Farm",
  "Marketplace-Post Office",     "Marketplace-Shop",
  "Marketplace-Town Hall",       "Shop-Town Hall"
];
```

![Ilustrație pixel art cu un sat mic cu 11 locuri, marcate cu litere, și drumuri între ele](pictures/village2x.png)

Rețeaua de drumuri din sat formează un *graf*. Un graf e o colecție de puncte (locurile din sat) cu linii între ele (drumurile). Graful acesta va fi lumea prin care se mișcă robotul nostru.

Cu array-ul de stringuri nu prea e ușor de lucrat. Pe noi ne interesează destinațiile la care putem ajunge dintr-un loc dat. Hai să convertim lista de drumuri într-o structură de date care, pentru fiecare loc, ne spune unde se poate ajunge de acolo.

```javascript
function buildGraph(edges) {
  let graph = Object.create(null);
  function addEdge(from, to) {
    if (from in graph) {
      graph[from].push(to);
    } else {
      graph[from] = [to];
    }
  }
  for (let [from, to] of edges.map(r => r.split("-"))) {
    addEdge(from, to);
    addEdge(to, from);
  }
  return graph;
}

const roadGraph = buildGraph(roads);
```

Primind un array de muchii, `buildGraph` creează un obiect map care, pentru fiecare nod, păstrează un array cu nodurile legate de el. Folosește metoda `split` ca să treacă de la stringurile cu drumuri (care au forma `"Start-End"`) la array-uri cu două elemente, care conțin începutul și sfârșitul ca stringuri separate.

## Sarcina {#the-task}

Robotul nostru se va plimba prin sat. Sunt colete în diverse locuri, fiecare adresat unui alt loc. Robotul ridică coletele când dă peste ele și le livrează când ajunge la destinațiile lor.

Automatul trebuie să decidă, în fiecare moment, unde să meargă mai departe. Și-a terminat treaba când toate coletele au fost livrate.

Ca să putem simula acest proces, trebuie să definim o lume virtuală care să-l poată descrie. Modelul acesta ne spune unde e robotul și unde sunt coletele. Când robotul a decis să se mute undeva, trebuie să actualizăm modelul ca să reflecte noua situație.

Dacă gândești în termeni de programare orientată pe obiecte, primul impuls ar putea fi să începi să definești obiecte pentru diversele elemente din lume: o clasă pentru robot, una pentru colet, poate una pentru locuri. Acestea ar putea apoi să țină proprietăți care le descriu starea curentă, cum ar fi teancul de colete dintr-un loc, pe care l-am putea schimba când actualizăm lumea.

Asta e greșit. Cel puțin, de obicei este. Faptul că ceva sună a obiect nu înseamnă automat că ar trebui să fie un obiect în programul tău. Dacă scrii din reflex clase pentru fiecare concept din aplicația ta, de obicei rămâi cu o colecție de obiecte legate între ele, fiecare cu propria stare internă, care se schimbă. Astfel de programe sunt adesea greu de înțeles și, deci, ușor de stricat.

În schimb, hai să reducem starea satului la setul minim de valori care o definesc. Avem locul curent al robotului și colecția de colete nelivrate, fiecare cu un loc curent și o adresă de destinație. Asta e tot.

Și, dacă tot suntem aici, hai să facem în așa fel încât să nu *schimbăm* această stare când se mișcă robotul, ci să calculăm o stare *nouă* pentru situația de după mutare.

```javascript
class VillageState {
  constructor(place, parcels) {
    this.place = place;
    this.parcels = parcels;
  }

  move(destination) {
    if (!roadGraph[this.place].includes(destination)) {
      return this;
    } else {
      let parcels = this.parcels.map(p => {
        if (p.place != this.place) return p;
        return {place: destination, address: p.address};
      }).filter(p => p.place != p.address);
      return new VillageState(destination, parcels);
    }
  }
}
```

Metoda `move` e locul unde se petrece acțiunea. Mai întâi verifică dacă există un drum care pleacă din locul curent spre destinație și, dacă nu, returnează starea veche, pentru că aceasta nu e o mutare validă.

Apoi metoda creează o stare nouă, cu destinația ca loc nou al robotului. Trebuie să creeze și un set nou de colete. Coletele pe care le cară robotul (care sunt în locul curent al robotului) trebuie mutate și ele în noul loc. Iar coletele adresate noului loc trebuie livrate, adică trebuie scoase din setul de colete nelivrate. Apelul lui `map` se ocupă de mutare, iar apelul lui `filter` face livrarea.

Obiectele colet nu sunt schimbate când sunt mutate, ci create din nou. Metoda `move` ne dă o stare nouă a satului, dar o lasă pe cea veche complet neatinsă.

```javascript
let first = new VillageState(
  "Post Office",
  [{place: "Post Office", address: "Alice's House"}]
);
let next = first.move("Alice's House");

console.log(next.place);
// → Alice's House
console.log(next.parcels);
// → []
console.log(first.place);
// → Post Office
```

Mutarea face ca coletul să fie livrat, lucru care se vede în starea următoare. Dar starea inițială descrie în continuare situația în care robotul e la oficiul poștal și coletul e nelivrat.

## Date persistente {#persistent-data}

Structurile de date care nu se schimbă se numesc *imutabile* sau *persistente*. Se poartă mult ca stringurile și numerele, în sensul că sunt ce sunt și rămân așa, în loc să conțină lucruri diferite în momente diferite.

În JavaScript, aproape orice *poate* fi schimbat, așa că lucrul cu valori care ar trebui să fie persistente cere puțină reținere. Există o funcție numită `Object.freeze`, care schimbă un obiect astfel încât scrierea în proprietățile lui să fie ignorată. Ai putea s-o folosești ca să te asiguri că obiectele tale nu sunt schimbate, dacă vrei să fii atent. Înghețarea îi cere totuși calculatorului ceva muncă în plus, iar faptul că actualizările sunt ignorate are cam aceleași șanse să încurce pe cineva ca faptul că ele fac ce nu trebuie. De obicei, eu prefer să le spun pur și simplu oamenilor că un anumit obiect nu trebuie atins și să sper că își vor aminti.

```javascript
let object = Object.freeze({value: 5});
object.value = 10;
console.log(object.value);
// → 5
```

De ce îmi dau atâta osteneală să nu schimb obiectele, când limbajul se așteaptă evident s-o fac? Pentru că asta mă ajută să-mi înțeleg programele. E din nou vorba de gestionarea complexității. Când obiectele din sistemul meu sunt lucruri fixe și stabile, pot analiza operațiile asupra lor separat. Mutarea la casa lui Alice dintr-o stare de pornire dată produce mereu aceeași stare nouă. Când obiectele se schimbă în timp, asta adaugă o dimensiune cu totul nouă de complexitate acestui fel de raționament.

Pentru un sistem mic, ca cel pe care îl construim în capitolul acesta, ne-am descurca cu puțina complexitate în plus. Dar cea mai importantă limită a felului de sisteme pe care le putem construi e cât de mult putem înțelege. Orice face codul tău mai ușor de înțeles face posibil să construiești un sistem mai ambițios.

Din păcate, deși e mai ușor să înțelegi un sistem construit pe structuri de date persistente, să *proiectezi* unul, mai ales când limbajul tău de programare nu te ajută, poate fi puțin mai greu. Vom căuta ocazii să folosim structuri de date persistente în cartea asta, dar vom folosi și unele care se pot schimba.

## Simulare {#simulation}

Un robot de livrări se uită la lume și decide în ce direcție vrea să se miște. Așa că am putea spune că un robot e o funcție care primește un obiect `VillageState` și returnează numele unui loc din apropiere.

Pentru că vrem ca roboții să-și poată aminti lucruri, ca să poată face și duce la capăt planuri, le dăm și memoria lor și îi lăsăm să returneze o memorie nouă. Așa că ce returnează un robot e un obiect care conține atât direcția în care vrea să se miște, cât și o valoare de memorie care îi va fi dată înapoi data viitoare când e apelat.

```javascript
function runRobot(state, robot, memory) {
  for (let turn = 0;; turn++) {
    if (state.parcels.length == 0) {
      console.log(`Done in ${turn} turns`);
      break;
    }
    let action = robot(state, memory);
    state = state.move(action.direction);
    memory = action.memory;
    console.log(`Moved to ${action.direction}`);
  }
}
```

Gândește-te ce trebuie să facă un robot ca să „rezolve” o stare dată. Trebuie să ridice toate coletele, vizitând fiecare loc în care e un colet, și să le livreze, vizitând fiecare loc căruia îi e adresat un colet, dar doar după ce a ridicat coletul.

Care e cea mai proastă strategie care ar putea funcționa? Robotul ar putea pur și simplu să meargă la fiecare tură într-o direcție aleatoare. Asta înseamnă că, foarte probabil, până la urmă va da peste toate coletele și apoi, la un moment dat, va ajunge și în locul unde trebuie livrate.

Iată cum ar putea arăta asta:

```javascript
function randomPick(array) {
  let choice = Math.floor(Math.random() * array.length);
  return array[choice];
}

function randomRobot(state) {
  return {direction: randomPick(roadGraph[state.place])};
}
```

Amintește-ți că `Math.random()` returnează un număr între 0 și 1, dar mereu mai mic decât 1. Dacă înmulțești un astfel de număr cu lungimea unui array și apoi îi aplici `Math.floor`, obții un index aleator pentru array.

Pentru că robotul acesta nu trebuie să-și amintească nimic, își ignoră al doilea argument (amintește-ți că funcțiile JavaScript pot fi apelate cu argumente în plus fără efecte neplăcute) și lasă deoparte proprietatea `memory` din obiectul pe care îl returnează.

Ca să punem la treabă acest robot sofisticat, mai întâi avem nevoie de un fel de a crea o stare nouă cu niște colete. O metodă statică (scrisă aici adăugând direct o proprietate constructorului) e un loc bun pentru această funcționalitate.

```javascript
VillageState.random = function(parcelCount = 5) {
  let parcels = [];
  for (let i = 0; i < parcelCount; i++) {
    let address = randomPick(Object.keys(roadGraph));
    let place;
    do {
      place = randomPick(Object.keys(roadGraph));
    } while (place == address);
    parcels.push({place, address});
  }
  return new VillageState("Post Office", parcels);
};
```

Nu vrem ca vreun colet să fie trimis din același loc căruia îi e adresat. Din acest motiv, bucla `do` tot alege locuri noi când primește unul egal cu adresa.

Hai să pornim o lume virtuală.

```javascript
runRobot(VillageState.random(), randomRobot);
// → Moved to Marketplace
// → Moved to Town Hall
// → …
// → Done in 63 turns
```

Robotului îi trebuie foarte multe ture ca să livreze coletele, pentru că nu prea își face planuri dinainte. Ne vom ocupa de asta în curând.

## Traseul mașinii de poștă {#the-mail-trucks-route}

Ar trebui să ne putem descurca mult mai bine decât robotul aleator. O îmbunătățire ușoară ar fi să ne inspirăm din felul în care funcționează livrarea poștei în lumea reală. Dacă găsim un traseu care trece prin toate locurile din sat, robotul ar putea parcurge acel traseu de două ori, iar atunci sigur a terminat. Iată un astfel de traseu (pornind de la oficiul poștal):

```javascript
const mailRoute = [
  "Alice's House", "Cabin", "Alice's House", "Bob's House",
  "Town Hall", "Daria's House", "Ernie's House",
  "Grete's House", "Shop", "Grete's House", "Farm",
  "Marketplace", "Post Office"
];
```

Ca să implementăm robotul care urmează traseul, va trebui să folosim memoria robotului. Robotul își ține în memorie restul traseului și renunță la primul element la fiecare tură.

```javascript
function routeRobot(state, memory) {
  if (memory.length == 0) {
    memory = mailRoute;
  }
  return {direction: memory[0], memory: memory.slice(1)};
}
```

Robotul acesta e deja mult mai rapid. Îi vor trebui cel mult 26 de ture (de două ori traseul de 13 pași), dar de obicei mai puține.

## Găsirea drumului {#pathfinding}

Totuși, n-aș numi chiar comportament inteligent să urmezi orbește un traseu fix. Robotul ar putea lucra mai eficient dacă și-ar adapta comportamentul la munca propriu-zisă care trebuie făcută.

Ca să facă asta, trebuie să poată merge intenționat spre un anumit colet sau spre locul în care trebuie livrat un colet. Pentru asta, chiar și când ținta e la mai mult de o mutare distanță, va fi nevoie de un fel de funcție care găsește trasee.

Problema găsirii unui traseu printr-un graf e o *problemă de căutare* tipică. Putem spune dacă o soluție dată (un traseu) e validă, dar nu putem calcula direct soluția, cum am putea pentru 2 + 2. În schimb, trebuie să tot creăm soluții posibile până găsim una care merge.

Numărul de trasee posibile printr-un graf e infinit. Dar când căutăm un traseu de la *A* la *B*, ne interesează doar cele care pornesc din *A*. Nu ne pasă nici de traseele care vizitează același loc de două ori. Acelea sigur nu sunt traseul cel mai eficient nicăieri. Așa că asta reduce numărul de trasee pe care trebuie să le ia în calcul căutătorul de trasee.

De fapt, pentru că ne interesează mai ales traseul cel mai *scurt*, vrem să ne asigurăm că ne uităm la traseele scurte înainte să ne uităm la cele mai lungi. O abordare bună ar fi să „creștem” trasee din punctul de pornire, explorând fiecare loc accesibil care nu a fost încă vizitat, până când un traseu ajunge la țintă. Așa, vom explora doar trasee care pot fi interesante și știm că primul traseu pe care îl găsim e cel mai scurt traseu (sau unul dintre cele mai scurte trasee, dacă sunt mai multe).

Iată o funcție care face asta:

```javascript
function findRoute(graph, from, to) {
  let work = [{at: from, route: []}];
  for (let i = 0; i < work.length; i++) {
    let {at, route} = work[i];
    for (let place of graph[at]) {
      if (place == to) return route.concat(place);
      if (!work.some(w => w.at == place)) {
        work.push({at: place, route: route.concat(place)});
      }
    }
  }
}
```

Explorarea trebuie făcută în ordinea potrivită. Locurile la care s-a ajuns primele trebuie explorate primele. Nu putem explora un loc imediat ce ajungem la el, pentru că asta ar însemna că locurile la care se ajunge *de acolo* ar fi și ele explorate imediat și tot așa, chiar dacă s-ar putea să existe alte drumuri, mai scurte, care încă n-au fost explorate.

De aceea, funcția ține o *listă de lucru*. Aceasta e un array de locuri care ar trebui explorate în continuare, împreună cu traseul care ne-a dus acolo. Ea începe doar cu poziția de pornire și un traseu gol.

Căutarea funcționează apoi luând următorul element din listă și explorându-l, adică se uită la toate drumurile care pleacă din locul acela. Dacă unul dintre ele e ținta, se poate returna un traseu terminat. Altfel, dacă nu ne-am mai uitat la locul acesta, se adaugă un element nou în listă. Dacă ne-am mai uitat la el, pentru că ne uităm întâi la traseele scurte, am găsit fie un traseu mai lung până la locul acela, fie unul exact la fel de lung ca cel existent, și nu e nevoie să-l explorăm.

Îți poți imagina asta ca pe o pânză de trasee cunoscute care se întinde din locul de pornire, crescând uniform în toate părțile (dar fără să se încurce vreodată în ea însăși). Imediat ce primul fir ajunge la locul țintă, firul acela e urmărit înapoi până la pornire, ceea ce ne dă traseul.

Codul nostru nu tratează situația în care nu mai sunt elemente în lista de lucru, pentru că știm că graful nostru e *conex*, adică în fiecare loc se poate ajunge din toate celelalte locuri. Vom putea mereu să găsim un traseu între două puncte, iar căutarea nu poate eșua.

```javascript
function goalOrientedRobot({place, parcels}, route) {
  if (route.length == 0) {
    let parcel = parcels[0];
    if (parcel.place != place) {
      route = findRoute(roadGraph, place, parcel.place);
    } else {
      route = findRoute(roadGraph, place, parcel.address);
    }
  }
  return {direction: route[0], memory: route.slice(1)};
}
```

Robotul acesta își folosește valoarea de memorie ca pe o listă de direcții în care să se miște, exact ca robotul care urmează traseul. De fiecare dată când lista e goală, trebuie să-și dea seama ce să facă mai departe. Ia primul colet nelivrat din set și, dacă acel colet nu a fost încă ridicat, trasează un traseu spre el. Dacă coletul *a fost* ridicat, el tot trebuie livrat, așa că robotul creează în schimb un traseu spre adresa de livrare.

De obicei, robotul acesta termină sarcina de a livra 5 colete în aproximativ 16 ture. E puțin mai bine decât `routeRobot`, dar sigur încă nu e optim. Vom continua să-l îmbunătățim în exerciții.

## Exerciții {#exercises}

### Măsurarea unui robot {#measuring-a-robot}

E greu să compari obiectiv roboții doar lăsându-i să rezolve câteva scenarii. Poate un robot s-a nimerit să primească sarcini mai ușoare sau genul de sarcini la care se pricepe, iar celălalt nu.

Scrie o funcție `compareRobots` care primește doi roboți (și memoria lor de pornire). Ea ar trebui să genereze 100 de sarcini și să-i lase pe ambii roboți să rezolve fiecare dintre aceste sarcini. La final, ar trebui să afișeze numărul mediu de pași pe care i-a făcut fiecare robot pe sarcină.

Ca să fie corect, ai grijă să dai fiecare sarcină ambilor roboți, în loc să generezi sarcini diferite pentru fiecare robot.

> [!TIP] Indicii
>
> Va trebui să scrii o variantă a funcției `runRobot` care, în loc să afișeze evenimentele în consolă, returnează numărul de pași pe care i-a făcut robotul ca să termine sarcina.
>
> Funcția ta de măsurare poate apoi, într-o buclă, să genereze stări noi și să numere pașii pe care îi face fiecare robot. Când a generat destule măsurători, poate folosi `console.log` ca să afișeze media pentru fiecare robot, adică numărul total de pași făcuți împărțit la numărul de măsurători.

### Eficiența robotului {#robot-efficiency}

Poți scrie un robot care termină sarcina de livrare mai repede decât `goalOrientedRobot`? Dacă te uiți la comportamentul acelui robot, ce prostii evidente face? Cum ar putea fi îmbunătățite?

Dacă ai rezolvat exercițiul anterior, ai putea folosi funcția ta `compareRobots` ca să verifici dacă ai îmbunătățit robotul.

> [!TIP] Indicii
>
> Principala limitare a lui `goalOrientedRobot` e că ia în calcul doar un colet o dată. Va merge des încoace și încolo prin sat pentru că, întâmplător, coletul la care se uită e în cealaltă parte a hărții, chiar dacă sunt altele mult mai aproape.
>
> O soluție posibilă ar fi să calculezi trasee pentru toate coletele și apoi să-l iei pe cel mai scurt. Rezultate și mai bune poți obține, dacă sunt mai multe trasee la fel de scurte, preferându-le pe cele care merg să ridice un colet în loc să livreze unul.

### Grup persistent {#persistent-group}

Majoritatea structurilor de date oferite într-un mediu JavaScript standard nu sunt foarte potrivite pentru folosirea persistentă. Array-urile au metodele `slice` și `concat`, care ne permit să creăm ușor array-uri noi fără să-l stricăm pe cel vechi. Dar `Set`, de exemplu, nu are metode pentru a crea un set nou cu un element adăugat sau scos.

Scrie o clasă nouă, `PGroup`, asemănătoare cu clasa `Group` din [Capitolul 6](the-secret-life-of-objects.md#groups), care păstrează un set de valori. Ca `Group`, are metodele `add`, `delete` și `has`. Metoda ei `add` ar trebui însă să returneze o instanță `PGroup` *nouă*, cu membrul dat adăugat, și s-o lase neschimbată pe cea veche. La fel, `delete` ar trebui să creeze o instanță nouă fără un membru dat.

Clasa ar trebui să meargă pentru valori de orice tip, nu doar pentru stringuri. *Nu* trebuie să fie eficientă când e folosită cu un număr mare de valori.

Constructorul n-ar trebui să facă parte din interfața clasei (deși sigur vei vrea să-l folosești intern). În schimb, există o instanță goală, `PGroup.empty`, care poate fi folosită ca valoare de pornire.

De ce ai nevoie de o singură valoare `PGroup.empty`, în loc să ai o funcție care creează de fiecare dată un map nou, gol?

> [!TIP] Indicii
>
> Cel mai comod fel de a reprezenta setul de valori membre e tot ca array, pentru că array-urile sunt ușor de copiat.
>
> Când o valoare e adăugată în grup, poți crea un grup nou cu o copie a array-ului original, în care e adăugată valoarea (de exemplu, folosind `concat`). Când o valoare e ștearsă, o filtrezi din array.
>
> Constructorul clasei poate primi un astfel de array ca argument și să-l păstreze ca (singura) proprietate a instanței. Array-ul acesta nu e actualizat niciodată.
>
> Ca să adaugi proprietatea `empty` constructorului, o poți declara ca proprietate statică.
>
> Ai nevoie de o singură instanță `empty`, pentru că toate grupurile goale sunt la fel și instanțele clasei nu se schimbă. Poți crea multe grupuri diferite din acel singur grup gol fără să-l afectezi.

[Rulează exemplele online](https://eloquentjavascript.net/07_robot.html)
