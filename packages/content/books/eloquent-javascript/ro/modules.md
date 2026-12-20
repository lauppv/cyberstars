# Module {#modules}

> Scrie cod ușor de șters, nu ușor de extins.
>
> Tef, *programming is terrible* (programarea e groaznică)

![Ilustrație cu o clădire complicată construită din piese modulare](pictures/chapter_picture_10.jpg)

Ideal, un program are o structură clară și simplă. Felul în care funcționează e ușor de explicat, iar fiecare parte are un rol bine definit.

În practică, programele cresc organic. Bucăți de funcționalitate se adaugă pe măsură ce programatorul descoperă nevoi noi. Ca un astfel de program să rămână bine structurat, e nevoie de atenție și muncă continuă. E o muncă ce va da roade abia în viitor, data *viitoare* când cineva lucrează la program, așa că e tentant să o neglijezi și să lași diferitele părți ale programului să se încurce adânc între ele.

Asta aduce două probleme practice. Mai întâi, un sistem încâlcit e greu de înțeles. Dacă orice poate atinge orice altceva, e greu să te uiți la o bucată anume separat. Ești obligat să-ți faci o înțelegere de ansamblu a întregului. Apoi, dacă vrei să folosești o parte din funcționalitatea unui astfel de program în altă situație, s-ar putea să fie mai ușor s-o rescrii decât să încerci s-o descâlcești din contextul ei.

Expresia „big ball of mud” (un bulgăre mare de noroi) e folosită des pentru astfel de programe mari, fără structură. Totul se lipește de tot, iar când încerci să scoți o bucată, întregul se desface și nu reușești decât să faci mizerie.

## Programe modulare {#modular-programs}

*Modulele* sunt o încercare de a evita aceste probleme. Un modul e o bucată de program care spune de ce alte bucăți depinde și ce funcționalitate oferă altor module ca s-o folosească (*interfața* lui).

Interfețele modulelor au multe în comun cu interfețele obiectelor, așa cum le-am văzut în [Capitolul 6](the-secret-life-of-objects.md#abstract-data-types). Ele fac o parte din modul disponibilă lumii din afară și păstrează restul privat.

Dar interfața pe care un modul o oferă altora e doar jumătate din poveste. Un sistem de module bun le cere modulelor să spună și ce cod folosesc *ele* din alte module. Aceste relații se numesc *dependențe*. Dacă modulul A folosește funcționalitate din modulul B, se spune că *depinde* de acel modul. Când ele sunt specificate clar chiar în modul, pot fi folosite ca să afli ce alte module trebuie să fie prezente ca să poți folosi un modul dat și ca să încarci automat dependențele.

Când felurile în care modulele interacționează între ele sunt explicite, un sistem seamănă mai mult cu LEGO, unde piesele se îmbină prin conectori bine definiți, și mai puțin cu noroiul, unde totul se amestecă cu tot.

## Module ES {#es-modules}

Limbajul JavaScript original nu avea niciun concept de modul. Toate scripturile rulau în același scope, iar ca să ajungi la o funcție definită în alt script, te foloseai de variabilele globale create de acel script. Asta încuraja din plin încâlcirea accidentală, greu de observat, a codului și invita probleme precum scripturi fără legătură între ele care încercau să folosească același nume de variabilă.

Din ECMAScript 2015, JavaScript acceptă două tipuri diferite de programe. *Scripturile* se poartă după vechiul fel: variabilele lor sunt definite în scope-ul global și nu au cum să se refere direct la alte scripturi. *Modulele* primesc propriul scope separat și acceptă cuvintele cheie `import` și `export`, care nu sunt disponibile în scripturi, ca să-și declare dependențele și interfața. Acest sistem de module se numește de obicei *module ES* (unde *ES* vine de la ECMAScript).

Un program modular e alcătuit din mai multe astfel de module, legate între ele prin importurile și exporturile lor.

Modulul din exemplul următor face conversia între numele zilelor și numere (așa cum le returnează metoda `getDay` a lui `Date`). Definește o constantă care nu face parte din interfața lui și două funcții care fac parte. Nu are dependențe.

```javascript
const names = ["Sunday", "Monday", "Tuesday", "Wednesday",
               "Thursday", "Friday", "Saturday"];

export function dayName(number) {
  return names[number];
}
export function dayNumber(name) {
  return names.indexOf(name);
}
```

Cuvântul cheie `export` poate fi pus în fața definiției unei funcții, a unei clase sau a unei variabile, ca să arate că acea variabilă face parte din interfața modulului. Asta le permite altor module să folosească acea variabilă importând-o.

```javascript
import {dayName} from "./dayname.js";
let now = new Date();
console.log(`Today is ${dayName(now.getDay())}`);
// → Today is Monday
```

Cuvântul cheie `import`, urmat de o listă de nume de variabile între acolade, face disponibile în modulul curent variabile din alt modul. Modulele sunt identificate prin stringuri între ghilimele.

Felul în care un astfel de nume de modul e transformat într-un program propriu-zis diferă de la o platformă la alta. Browserul le tratează ca adrese web, în timp ce Node.js le transformă în fișiere. Când rulezi un modul, toate celelalte module de care depinde (și modulele de care depind *acelea*) sunt încărcate, iar variabilele exportate sunt puse la dispoziția modulelor care le importă.

Declarațiile de import și export nu pot apărea în interiorul funcțiilor, al buclelor sau al altor blocuri. Ele sunt rezolvate imediat ce modulul se încarcă, indiferent cum se execută codul din modul. Ca să reflecte asta, ele trebuie să apară doar în corpul exterior al modulului.

Așadar, interfața unui modul e formată dintr-o colecție de variabile cu nume, la care au acces celelalte module care depind de el. Variabilele importate pot fi redenumite, ca să primească un nume local nou, folosind `as` după numele lor.

```javascript
import {dayName as nomDeJour} from "./dayname.js";
console.log(nomDeJour(3));
// → Wednesday
```

Un modul poate avea și un export special numit `default`, folosit des pentru modulele care exportă o singură variabilă. Ca să definești un export implicit, scrii `export default` înaintea unei expresii, a unei declarații de funcție sau a unei declarații de clasă.

```javascript
export default ["Winter", "Spring", "Summer", "Autumn"];
```

O astfel de variabilă se importă fără acoladele din jurul numelui importului.

```javascript
import seasonNames from "./seasonname.js";
```

Ca să imporți toate variabilele dintr-un modul deodată, poți folosi `import *`. Dai un nume, iar acel nume va primi un obiect care conține toate exporturile modulului. Asta poate fi util când folosești o mulțime de exporturi diferite.

```javascript
import * as dayName from "./dayname.js";
console.log(dayName.dayName(3));
// → Wednesday
```

## Pachete {#packages}

Unul dintre avantajele de a construi un program din bucăți separate și de a putea rula unele dintre ele singure e că s-ar putea să poți folosi aceeași bucată în programe diferite.

Dar cum pui asta la punct? Să zicem că vreau să folosesc funcția `parseINI` din [Capitolul 9](regular-expressions.md#parsing-an-ini-file) în alt program. Dacă e clar de ce depinde funcția (în cazul ăsta, de nimic), pot pur și simplu să copiez acel modul în proiectul nou și să-l folosesc. Dar apoi, dacă găsesc o greșeală în cod, probabil o voi repara în programul la care lucrez în acel moment și voi uita s-o repar și în celălalt program.

Odată ce începi să duplici cod, vei vedea repede că pierzi timp și energie mutând copii de colo colo și ținându-le la zi. Aici intervin *pachetele*. Un pachet e o bucată de cod care poate fi distribuită (copiată și instalată). Poate conține unul sau mai multe module și are informații despre ce alte pachete depinde. De obicei, un pachet vine și cu documentație care explică ce face, ca oamenii care nu l-au scris să-l poată folosi totuși.

Când se găsește o problemă într-un pachet sau i se adaugă o funcționalitate nouă, pachetul e actualizat. Acum programele care depind de el (care pot fi și ele pachete) pot copia versiunea nouă ca să primească îmbunătățirile aduse codului.

Ca să lucrezi așa, ai nevoie de infrastructură. Avem nevoie de un loc unde să păstrăm și să găsim pachete și de un fel comod de a le instala și actualiza. În lumea JavaScript, această infrastructură e oferită de NPM ([*https://npmjs.com*](https://npmjs.com)).

NPM înseamnă două lucruri: un serviciu online de unde poți descărca (și unde poți încărca) pachete și un program (care vine cu Node.js) care te ajută să le instalezi și să le gestionezi.

În momentul în care scriu, pe NPM sunt disponibile peste trei milioane de pachete diferite. Ca să fim corecți, o mare parte dintre ele sunt gunoi. Dar aproape orice pachet JavaScript util și disponibil public poate fi găsit pe NPM. De exemplu, un parser de fișiere INI, asemănător cu cel pe care l-am construit în [Capitolul 9](regular-expressions.md), e disponibil sub numele de pachet `ini`.

[Capitolul 20](nodejs.md) va arăta cum să instalezi local astfel de pachete folosind programul de linie de comandă `npm`.

Să ai pachete de calitate disponibile pentru descărcare e extrem de valoros. Înseamnă că putem evita adesea să reinventăm un program pe care l-au scris deja 100 de oameni înaintea noastră și că putem obține o implementare solidă, bine testată, din câteva apăsări de taste.

Software-ul e ieftin de copiat, așa că, odată ce cineva l-a scris, distribuirea lui către alți oameni e un proces eficient. Dar să-l scrii de la bun început *e* muncă, iar să le răspunzi oamenilor care au găsit probleme în cod sau care vor să propună funcționalități noi e și mai multă muncă.

Implicit, tu deții drepturile de autor asupra codului pe care îl scrii, iar alți oameni îl pot folosi doar cu permisiunea ta. Dar, pentru că unii oameni sunt pur și simplu drăguți și pentru că publicarea unui software bun te poate face un pic celebru printre programatori, multe pachete sunt publicate sub o licență care le permite explicit altor oameni să le folosească.

Cea mai mare parte a codului de pe NPM are o astfel de licență. Unele licențe îți cer să publici sub aceeași licență și codul pe care îl construiești peste pachet. Altele sunt mai puțin pretențioase și îți cer doar să păstrezi licența alături de cod când îl distribui. Comunitatea JavaScript folosește mai ales al doilea tip de licență. Când folosești pachetele altora, ai grijă să știi ce licențe au.

Acum, în loc să ne scriem propriul parser de fișiere INI, putem folosi unul de pe NPM.

```javascript
import {parse} from "ini";

console.log(parse("x = 10\ny = 20"));
// → {x: "10", y: "20"}
```

## Module CommonJS {#commonjs-modules}

Înainte de 2015, când limbajul JavaScript nu avea un sistem de module inclus, oamenii construiau deja sisteme mari în JavaScript. Ca asta să fie posibil, *aveau nevoie* de module.

Comunitatea și-a proiectat propriile sisteme de module improvizate peste limbaj. Acestea folosesc funcții ca să creeze un scope local pentru module și obiecte obișnuite ca să reprezinte interfețele modulelor.

La început, oamenii își înveleau de mână tot modulul într-o „expresie de funcție apelată imediat” (immediately invoked function expression) ca să creeze scope-ul modulului și își atribuiau obiectele de interfață unei singure variabile globale.

```javascript
const weekDay = function() {
  const names = ["Sunday", "Monday", "Tuesday", "Wednesday",
                 "Thursday", "Friday", "Saturday"];
  return {
    name(number) { return names[number]; },
    number(name) { return names.indexOf(name); }
  };
}();

console.log(weekDay.name(weekDay.number("Sunday")));
// → Sunday
```

Stilul ăsta de module oferă izolare, într-o anumită măsură, dar nu declară dependențe. În schimb, își pune doar interfața în scope-ul global și se așteaptă ca dependențele lui, dacă are, să facă la fel. Asta nu e ideal.

Dacă ne implementăm propriul încărcător de module, putem face mai bine. Cea mai folosită abordare pentru modulele JavaScript adăugate peste limbaj se numește *module CommonJS*. Node.js a folosit acest sistem de module de la început (deși acum știe să încarce și module ES), și e sistemul de module folosit de multe pachete de pe NPM.

Un modul CommonJS arată ca un script obișnuit, dar are acces la două variabile pe care le folosește ca să interacționeze cu alte module. Prima e o funcție numită `require`. Când o apelezi cu numele de modul al dependenței tale, se asigură că modulul e încărcat și îi returnează interfața. A doua e un obiect numit `exports`, care e obiectul de interfață al modulului. La început e gol, iar tu îi adaugi proprietăți ca să definești valorile exportate.

Acest exemplu de modul CommonJS oferă o funcție de formatare a datelor calendaristice. Folosește două pachete de pe NPM: `ordinal`, ca să transforme numere în stringuri precum `"1st"` și `"2nd"`, și `date-names`, ca să obțină numele în engleză ale zilelor săptămânii și ale lunilor. Exportă o singură funcție, `formatDate`, care primește un obiect `Date` și un string șablon.

Stringul șablon poate conține coduri care dictează formatul, cum ar fi `YYYY` pentru anul întreg și `Do` pentru ziua din lună ca număr ordinal. Îi poți da un string ca `"MMMM Do YYYY"` ca să obții un rezultat ca `November 22nd 2017`.

```javascript
const ordinal = require("ordinal");
const {days, months} = require("date-names");

exports.formatDate = function(date, format) {
  return format.replace(/YYYY|M(MMM)?|Do?|dddd/g, tag => {
    if (tag == "YYYY") return date.getFullYear();
    if (tag == "M") return date.getMonth();
    if (tag == "MMMM") return months[date.getMonth()];
    if (tag == "D") return date.getDate();
    if (tag == "Do") return ordinal(date.getDate());
    if (tag == "dddd") return days[date.getDay()];
  });
};
```

Interfața lui `ordinal` e o singură funcție, în timp ce `date-names` exportă un obiect care conține mai multe lucruri. `days` și `months` sunt array-uri de nume. Destructurarea e foarte comodă când creezi variabile pentru interfețele importate.

Modulul își adaugă funcția de interfață în `exports`, ca modulele care depind de el să aibă acces la ea. Am putea folosi modulul așa:

```javascript
const {formatDate} = require("./format-date.js");

console.log(formatDate(new Date(2017, 9, 13),
                       "dddd the Do"));
// → Friday the 13th
```

CommonJS e implementat cu un încărcător de module care, când încarcă un modul, îi învelește codul într-o funcție (dându-i astfel propriul scope local) și îi transmite acelei funcții variabilele `require` și `exports` ca argumente.

Dacă presupunem că avem acces la o funcție `readFile`, care citește un fișier după nume și ne dă conținutul lui, putem defini o formă simplificată a lui `require` așa:

```javascript
function require(name) {
  if (!(name in require.cache)) {
    let code = readFile(name);
    let exports = require.cache[name] = {};
    let wrapper = Function("require, exports", code);
    wrapper(require, exports);
  }
  return require.cache[name];
}
require.cache = Object.create(null);
```

`Function` e o funcție JavaScript inclusă în limbaj care primește o listă de argumente (ca string cu valori separate prin virgulă) și un string care conține corpul funcției și returnează o valoare de tip funcție cu acele argumente și acel corp. E un concept interesant (îi permite unui program să creeze bucăți noi de program din date de tip string), dar și unul periculos, pentru că, dacă cineva îți poate păcăli programul să pună în `Function` un string dat de el, poate face programul să facă orice vrea.

JavaScript-ul standard nu oferă o funcție ca `readFile`, dar diferite medii JavaScript, cum ar fi browserul și Node.js, își oferă propriile feluri de a ajunge la fișiere. Exemplul doar se preface că `readFile` există.

Ca să nu încarce același modul de mai multe ori, `require` ține o rezervă (cache) cu modulele deja încărcate. Când e apelată, verifică întâi dacă modulul cerut a fost încărcat și, dacă nu, îl încarcă. Asta înseamnă să citească codul modulului, să-l învelească într-o funcție și să apeleze funcția.

Definind `require` și `exports` ca parametri ai funcției generate care învelește codul (și transmițând valorile potrivite când o apelează), încărcătorul se asigură că aceste variabile sunt disponibile în scope-ul modulului.

O diferență importantă între acest sistem și modulele ES e că importurile modulelor ES au loc înainte ca scriptul unui modul să înceapă să ruleze, în timp ce `require` e o funcție obișnuită, apelată când modulul rulează deja. Spre deosebire de declarațiile `import`, apelurile `require` *pot* apărea în interiorul funcțiilor, iar numele dependenței poate fi orice expresie care se evaluează la un string, pe când `import` acceptă doar stringuri simple între ghilimele.

Trecerea comunității JavaScript de la stilul CommonJS la modulele ES a fost lentă și cam anevoioasă. Din fericire, am ajuns acum în punctul în care majoritatea pachetelor populare de pe NPM își oferă codul ca module ES, iar Node.js permite modulelor ES să importe din module CommonJS. Deși vei mai da peste cod CommonJS, nu mai există niciun motiv real să scrii programe noi în acest stil.

## Construire și împachetare {#building-and-bundling}

Multe pachete JavaScript nu sunt, tehnic vorbind, scrise în JavaScript. Extensii ale limbajului precum TypeScript, dialectul cu verificare de tipuri pomenit în [Capitolul 8](bugs-and-errors.md#types), sunt folosite pe scară largă. Oamenii încep des să folosească și funcționalități noi plănuite pentru limbaj cu mult înainte ca ele să fie adăugate pe platformele care rulează efectiv JavaScript. Ca asta să fie posibil, își *compilează* codul, traducându-l din dialectul JavaScript ales în JavaScript simplu, de modă veche, sau chiar într-o versiune mai veche de JavaScript, ca browserele să-l poată rula.

Să incluzi într-o pagină web un program modular format din 200 de fișiere diferite aduce propriile probleme. Dacă aducerea unui singur fișier prin rețea durează 50 de milisecunde, încărcarea întregului program durează 10 secunde, sau poate jumătate din atât dacă poți încărca mai multe fișiere deodată. E mult timp pierdut. Pentru că aducerea unui singur fișier mare tinde să fie mai rapidă decât aducerea multor fișiere mici, programatorii web au început să folosească unelte care le combină programele (pe care le-au împărțit cu atâta trudă în module) într-un singur fișier mare înainte să le publice pe web. Astfel de unelte se numesc *bundlere*.

Și putem merge mai departe. În afară de numărul de fișiere, și *mărimea* fișierelor determină cât de repede pot fi transferate prin rețea. Așa că, în comunitatea JavaScript, s-au inventat *minificatoarele* (minifiers). Acestea sunt unelte care iau un program JavaScript și îl micșorează ștergând automat comentariile și spațiile albe, redenumind variabilele și înlocuind bucăți de cod cu cod echivalent care ocupă mai puțin loc.

Nu e neobișnuit ca codul pe care îl găsești într-un pachet NPM sau care rulează pe o pagină web să fi trecut prin *mai multe* etape de transformare: conversia din JavaScript modern în JavaScript istoric, combinarea modulelor într-un singur fișier și minificarea codului. Nu vom intra în detaliile acestor unelte în carte, pentru că sunt foarte multe, iar care dintre ele e populară se schimbă des. Doar fii conștient că există astfel de lucruri și caută-le când ai nevoie de ele.

## Proiectarea modulelor {#module-design}

Structurarea programelor e unul dintre aspectele mai subtile ale programării. Orice bucată de funcționalitate netrivială poate fi organizată în diferite feluri.

Proiectarea bună a programelor e subiectivă. Implică compromisuri și chestiuni de gust. Cel mai bun fel de a învăța ce valoare are o structură bine gândită e să citești sau să lucrezi la multe programe și să observi ce merge și ce nu. Nu presupune că o harababură chinuitoare e „pur și simplu așa cum e”. Poți îmbunătăți structura aproape a orice dacă te gândești mai mult la ea.

Un aspect al proiectării modulelor e ușurința de folosire. Dacă proiectezi ceva menit să fie folosit de mai mulți oameni (sau chiar de tine, peste trei luni, când nu-ți mai amintești detaliile a ce ai făcut), e util ca interfața ta să fie simplă și previzibilă.

Asta poate însemna să urmezi convențiile existente. Un exemplu bun e pachetul `ini`. Acest modul imită obiectul standard `JSON`, oferind funcțiile `parse` și `stringify` (ca să scrie un fișier INI), și, ca `JSON`, face conversia între stringuri și obiecte simple. Interfața e mică și cunoscută, iar după ce ai lucrat o dată cu ea, probabil îți vei aminti cum s-o folosești.

Chiar dacă nu există o funcție standard sau un pachet folosit pe scară largă pe care să-l imiți, îți poți păstra modulele previzibile folosind structuri de date simple și făcând un singur lucru, bine delimitat. De exemplu, multe dintre modulele de parsare a fișierelor INI de pe NPM oferă o funcție care citește direct un astfel de fișier de pe hard disk și îl parsează. Asta face imposibilă folosirea unor astfel de module în browser, unde nu avem acces direct la sistemul de fișiere, și adaugă o complexitate care ar fi fost mai bine rezolvată *compunând* modulul cu o funcție de citire a fișierelor.

Asta arată spre alt aspect util al proiectării modulelor: ușurința cu care ceva poate fi compus cu alt cod. Modulele concentrate pe un singur lucru, care calculează valori, se pot folosi într-o gamă mai largă de programe decât modulele mai mari, care fac acțiuni complicate cu efecte secundare. Un cititor de fișiere INI care insistă să citească fișierul de pe disc e inutil într-o situație în care conținutul fișierului vine din altă sursă.

Tot de aici, obiectele cu stare sunt uneori utile sau chiar necesare, dar dacă ceva se poate face cu o funcție, folosește o funcție. Mai mulți cititori de fișiere INI de pe NPM oferă un stil de interfață care îți cere întâi să creezi un obiect, apoi să încarci fișierul în obiectul tău și, la final, să folosești metode specializate ca să ajungi la rezultate. Genul ăsta de lucru e des întâlnit în tradiția orientată pe obiecte și e groaznic. În loc să faci un singur apel de funcție și să mergi mai departe, trebuie să faci ritualul de a-ți trece obiectul prin diferitele lui stări. Și, pentru că datele sunt acum învelite într-un tip de obiect specializat, tot codul care lucrează cu ele trebuie să știe de acel tip, ceea ce creează interdependențe inutile.

Deseori, definirea unor structuri de date noi nu poate fi evitată. Standardul limbajului oferă doar câteva structuri de bază, iar multe tipuri de date trebuie să fie mai complexe decât un array sau un map. Dar când un array e de ajuns, folosește un array.

Un exemplu de structură de date puțin mai complexă e graful din [Capitolul 7](project-a-robot.md). Nu există un singur fel evident de a reprezenta un graf în JavaScript. În acel capitol, am folosit un obiect ale cărui proprietăți țin array-uri de stringuri: celelalte noduri la care se poate ajunge din acel nod.

Pe NPM există mai multe pachete diferite pentru găsirea drumurilor, dar niciunul nu folosește acest format de graf. De obicei, ele permit ca muchiile grafului să aibă o pondere, adică un cost sau o distanță asociată muchiei. Asta nu e posibil în reprezentarea noastră.

De exemplu, există pachetul `dijkstrajs`. O abordare cunoscută pentru găsirea drumurilor, destul de asemănătoare cu funcția noastră `findRoute`, se numește *algoritmul lui Dijkstra*, după Edsger Dijkstra, care l-a scris primul. Sufixul `js` se adaugă des la numele pachetelor ca să arate că sunt scrise în JavaScript. Pachetul `dijkstrajs` folosește un format de graf asemănător cu al nostru, dar în loc de array-uri folosește obiecte ale căror proprietăți au ca valori numere: ponderile muchiilor.

Dacă am vrea să folosim acel pachet, ar trebui să ne asigurăm că graful nostru e păstrat în formatul pe care îl așteaptă. Toate muchiile primesc aceeași pondere, pentru că modelul nostru simplificat consideră că fiecare drum are același cost (o mutare).

```javascript
const {find_path} = require("dijkstrajs");

let graph = {};
for (let node of Object.keys(roadGraph)) {
  let edges = graph[node] = {};
  for (let dest of roadGraph[node]) {
    edges[dest] = 1;
  }
}

console.log(find_path(graph, "Post Office", "Cabin"));
// → ["Post Office", "Alice's House", "Cabin"]
```

Asta poate fi o piedică în calea compunerii. Când diferite pachete folosesc structuri de date diferite ca să descrie lucruri asemănătoare, combinarea lor e dificilă. De aceea, dacă vrei să proiectezi pentru compunere, află ce structuri de date folosesc alți oameni și, când e posibil, urmează-le exemplul.

Să proiectezi o structură de module potrivită pentru un program poate fi dificil. În faza în care încă explorezi problema, încercând diferite lucruri ca să vezi ce merge, s-ar putea să nu vrei să-ți faci prea multe griji pentru asta, pentru că să ții totul organizat te poate distrage mult. Odată ce ai ceva care pare solid, e un moment bun să faci un pas înapoi și să-l organizezi.

## Rezumat {#summary}

Modulele dau structură programelor mai mari, împărțind codul în bucăți cu interfețe și dependențe clare. Interfața e partea modulului vizibilă pentru alte module, iar dependențele sunt celelalte module pe care le folosește.

Pentru că JavaScript nu a oferit, istoric, un sistem de module, peste el a fost construit sistemul CommonJS. Apoi, la un moment dat, *a primit* un sistem inclus, care acum coexistă cu greu alături de sistemul CommonJS.

Un pachet e o bucată de cod care poate fi distribuită separat. NPM e un depozit de pachete JavaScript. Poți descărca de acolo tot felul de pachete utile (și inutile).

## Exerciții {#exercises}

### Un robot modular {#a-modular-robot}

Acestea sunt variabilele pe care le creează proiectul din [Capitolul 7](project-a-robot.md):

```text
roads
buildGraph
roadGraph
VillageState
runRobot
randomPick
randomRobot
mailRoute
routeRobot
findRoute
goalOrientedRobot
```

Dacă ar fi să scrii acel proiect ca program modular, ce module ai crea? Care modul ar depinde de care alt modul și cum ar arăta interfețele lor?

Care bucăți sunt probabil disponibile gata scrise pe NPM? Ai prefera să folosești un pachet NPM sau să le scrii tu?

> [!TIP] Indicii
>
> Iată ce aș fi făcut eu (dar, din nou, nu există un singur fel *corect* de a proiecta un modul dat):
>
> Codul folosit ca să construiască graful drumurilor stă în modulul `graph.js`. Pentru că aș prefera să folosesc `dijkstrajs` de pe NPM în locul propriului nostru cod de găsire a drumurilor, vom face ca acesta să construiască genul de date de graf pe care îl așteaptă `dijkstrajs`. Modulul exportă o singură funcție, `buildGraph`. Aș face ca `buildGraph` să accepte un array de array-uri cu câte două elemente, în loc de stringuri care conțin cratime, ca modulul să depindă mai puțin de formatul datelor de intrare.
>
> Modulul `roads.js` conține datele brute despre drumuri (array-ul `roads`) și variabila `roadGraph`. Acest modul depinde de `./graph.js` și exportă graful drumurilor.
>
> Clasa `VillageState` stă în modulul `state.js`. Depinde de modulul `./roads.js`, pentru că trebuie să poată verifica dacă un drum dat există. Are nevoie și de `randomPick`. Fiindcă e o funcție de trei linii, am putea s-o punem pur și simplu în modulul `state.js` ca funcție ajutătoare internă. Dar și `randomRobot` are nevoie de ea. Așa că ar trebui fie s-o duplicăm, fie s-o punem într-un modul separat. Cum funcția asta se întâmplă să existe pe NPM în pachetul `random-item`, o soluție rezonabilă e să facem ambele module să depindă de el. Putem adăuga în acest modul și funcția `runRobot`, pentru că e mică și strâns legată de gestionarea stării. Modulul exportă atât clasa `VillageState`, cât și funcția `runRobot`.
>
> În sfârșit, roboții, împreună cu valorile de care depind, cum ar fi `mailRoute`, ar putea merge într-un modul `example-robots.js`, care depinde de `./roads.js` și exportă funcțiile robot. Ca `goalOrientedRobot` să poată găsi drumuri, acest modul depinde și de `dijkstrajs`.
>
> Dând o parte din muncă unor module NPM, codul a devenit un pic mai mic. Fiecare modul face ceva destul de simplu și poate fi citit singur. Împărțirea codului în module sugerează adesea și alte îmbunătățiri ale structurii programului. În cazul ăsta, pare un pic ciudat că `VillageState` și roboții depind de un anumit graf de drumuri. Ar putea fi o idee mai bună ca graful să fie un argument al constructorului stării, iar roboții să-l citească din obiectul stare. Asta reduce dependențele (ceea ce e mereu bine) și face posibilă rularea simulărilor pe hărți diferite (ceea ce e și mai bine).
>
> E o idee bună să folosim module NPM pentru lucruri pe care le-am fi putut scrie singuri? În principiu, da. Pentru lucruri netriviale, cum e funcția de găsire a drumurilor, e probabil să faci greșeli și să pierzi timp dacă le scrii singur. Pentru funcții mici, cum e `random-item`, e destul de ușor să le scrii singur. Dar să le adaugi peste tot unde ai nevoie de ele tinde să-ți aglomereze modulele.
>
> Totuși, nici nu trebuie să subestimezi munca de a *găsi* un pachet NPM potrivit. Și chiar dacă găsești unul, s-ar putea să nu meargă bine sau să-i lipsească vreo funcționalitate de care ai nevoie. Pe deasupra, dacă depinzi de pachete NPM, trebuie să te asiguri că sunt instalate, trebuie să le distribui odată cu programul tău și s-ar putea să trebuiască să le actualizezi periodic.
>
> Deci, din nou, e un compromis, iar tu poți decide într-un fel sau altul, după cât de mult te ajută de fapt un anumit pachet.

### Modulul drumurilor {#roads-module}

Scrie un modul ES, pornind de la exemplul din [Capitolul 7](project-a-robot.md), care conține array-ul de drumuri și exportă structura de date de tip graf care le reprezintă, sub numele `roadGraph`. Depinde de un modul `./graph.js`, care exportă o funcție `buildGraph`, folosită ca să construiască graful. Această funcție așteaptă un array de array-uri cu câte două elemente (punctele de pornire și de sosire ale drumurilor).

> [!TIP] Indicii
>
> Pentru că e un modul ES, trebuie să folosești `import` ca să ajungi la modulul graf. Am spus că acesta exportă o funcție `buildGraph`, pe care o poți scoate din obiectul lui de interfață cu o declarație `const` cu destructurare.
>
> Ca să exporți `roadGraph`, pui cuvântul cheie `export` înaintea definiției lui. Pentru că `buildGraph` primește o structură de date care nu se potrivește exact cu `roads`, împărțirea stringurilor drumurilor trebuie făcută în modulul tău.

### Dependențe circulare {#circular-dependencies}

O dependență circulară e o situație în care modulul A depinde de B, iar B depinde, direct sau indirect, tot de A. Multe sisteme de module pur și simplu interzic asta, pentru că, oricare ar fi ordinea în care alegi să încarci astfel de module, nu te poți asigura că dependențele fiecărui modul au fost încărcate înainte ca el să ruleze.

Modulele CommonJS permit o formă limitată de dependențe ciclice. Atâta timp cât modulele nu folosesc interfața unul altuia decât după ce au terminat de încărcat, dependențele ciclice sunt în regulă.

Funcția `require` dată [mai devreme în acest capitol](#commonjs-modules) acceptă acest tip de ciclu de dependențe. Vezi cum tratează ciclurile?

> [!TIP] Indicii
>
> Trucul e că `require` adaugă obiectul de interfață al unui modul în cache *înainte* să înceapă să încarce modulul. Așa, dacă vreun apel `require` făcut în timp ce modulul rulează încearcă să-l încarce, el e deja cunoscut și va fi returnată interfața curentă, în loc să înceapă din nou încărcarea modulului (ceea ce, până la urmă, ar umple stiva).

[Rulează exemplele online](https://eloquentjavascript.net/10_modules.html)
