# Node.js {#nodejs}

> Un student a întrebat: „Programatorii de altădată foloseau doar mașini simple și niciun limbaj de programare, și totuși făceau programe frumoase. De ce folosim noi mașini complicate și limbaje de programare?” Fu-Tzu a răspuns: „Constructorii de altădată foloseau doar bețe și lut, și totuși făceau colibe frumoase.”
>
> Maestrul Yuan-Ma, *The Book of Programming*

![Ilustrație cu un stâlp de telefon și un ghem de fire care pleacă în toate direcțiile](pictures/chapter_picture_20.jpg)

Până acum, am folosit limbajul JavaScript într-un singur mediu: browserul. Capitolul acesta și [următorul](project-skill-sharing-website.md) prezintă pe scurt Node.js, un program care îți permite să-ți folosești cunoștințele de JavaScript în afara browserului. Cu el poți construi orice, de la mici unelte în linia de comandă până la servere HTTP care pun în mișcare site-uri dinamice.

Aceste capitole vor să te învețe principalele concepte pe care le folosește Node.js și să-ți dea destule informații ca să scrii programe utile pentru el. Nu încearcă să fie o prezentare completă, sau măcar amănunțită, a platformei.

Dacă vrei să urmărești capitolul și să rulezi codul din el, va trebui să instalezi Node.js, versiunea 18 sau mai nouă. Pentru asta, intră pe [*https://nodejs.org*](https://nodejs.org) și urmează instrucțiunile de instalare pentru sistemul tău de operare. Tot acolo găsești și documentație suplimentară pentru Node.js.

## Context {#background}

Când construiești sisteme care comunică prin rețea, felul în care gestionezi intrarea și ieșirea (adică citirea și scrierea datelor din și către rețea și hard disk) poate face o mare diferență în cât de repede răspunde sistemul utilizatorului sau cererilor din rețea.

În astfel de programe, programarea asincronă e adesea de ajutor. Îi permite programului să trimită și să primească date de la și către mai multe dispozitive în același timp, fără o gestionare complicată a threadurilor și a sincronizării.

Node a fost gândit de la început ca să facă programarea asincronă ușoară și comodă. JavaScriptul se potrivește bine unui sistem ca Node. E unul dintre puținele limbaje de programare care nu au un mod încorporat de a face intrare și ieșire. Așa că JavaScriptul a putut fi potrivit pe abordarea destul de excentrică a lui Node pentru programarea cu rețeaua și cu sistemul de fișiere, fără să ajungă la două interfețe care nu se împacă între ele. În 2009, când Node era proiectat, oamenii programau deja cu callbackuri în browser, așa că comunitatea din jurul limbajului era obișnuită cu un stil de programare asincron.

## Comanda node {#the-node-command}

Când Node.js e instalat pe un sistem, el îți dă un program numit `node`, care se folosește ca să rulezi fișiere JavaScript. Să zicem că ai un fișier `hello.js` care conține codul acesta:

```javascript
let message = "Hello world";
console.log(message);
```

Poți apoi rula `node` din linia de comandă așa, ca să execuți programul:

```text
$ node hello.js
Hello world
```

Metoda `console.log` face în Node ceva asemănător cu ce face în browser. Afișează o bucată de text. Dar în Node textul ajunge în streamul de ieșire standard al procesului, nu în consola JavaScript a unui browser. Când rulezi `node` din linia de comandă, asta înseamnă că vezi valorile afișate în terminal.

Dacă rulezi `node` fără să-i dai un fișier, îți oferă un prompt la care poți scrie cod JavaScript și vezi imediat rezultatul.

```text
$ node
> 1 + 1
2
> [-1, -2, -3].map(Math.abs)
[1, 2, 3]
> process.exit(0)
$
```

Variabila `process`, la fel ca variabila `console`, e disponibilă global în Node. Oferă diverse moduri de a inspecta și de a manipula programul curent. Metoda `exit` încheie procesul și poate primi un cod de ieșire, care îi spune programului care a pornit `node` (în cazul ăsta, shellul din linia de comandă) dacă programul s-a terminat cu succes (codul zero) sau a dat de o eroare (orice alt cod).

Ca să afli argumentele din linia de comandă date scriptului tău, poți citi `process.argv`, care e un array de stringuri. Observă că el include și numele comenzii `node` și numele scriptului tău, așa că argumentele propriu-zise încep de la indexul 2. Dacă `showargv.js` conține instrucțiunea `console.log(process.argv)`, l-ai putea rula așa:

```text
$ node showargv.js one --and two
["node", "/tmp/showargv.js", "one", "--and", "two"]
```

Toate variabilele globale standard din JavaScript, precum `Array`, `Math` și `JSON`, există și în mediul Node. Funcționalitățile legate de browser, precum `document` sau `prompt`, nu există.

## Module {#modules}

Pe lângă variabilele pe care le-am pomenit, precum `console` și `process`, Node pune puține variabile în plus în scope-ul global. Dacă vrei să ajungi la funcționalitățile încorporate, trebuie să i le ceri sistemului de module.

Node a început prin a folosi sistemul de module CommonJS, bazat pe funcția `require`, pe care l-am văzut în [Capitolul 10](modules.md#commonjs-modules). Îl folosește în continuare implicit când încarci un fișier `.js`.

Dar astăzi Node suportă și sistemul mai modern de module ES. Când numele fișierului unui script se termină în `.mjs`, el e considerat un astfel de modul și poți folosi în el `import` și `export` (dar nu `require`). În capitolul acesta vom folosi module ES.

Când importă un modul (fie cu `require`, fie cu `import`), Node trebuie să transforme stringul primit într-un fișier real pe care îl poate încărca. Numele care încep cu `/`, `./` sau `../` sunt tratate ca fișiere, relativ la calea modulului curent. Aici, `.` înseamnă directorul curent, `../` un director mai sus, iar `/` rădăcina sistemului de fișiere. Dacă ceri `"./graph.mjs"` din fișierul `/tmp/robot/robot.mjs`, Node va încerca să încarce fișierul `/tmp/robot/graph.mjs`.

Când imporți un string care nu arată ca o cale relativă sau absolută, se presupune că se referă fie la un modul încorporat, fie la un modul instalat într-un director `node_modules`. De exemplu, un import din `"node:fs"` îți va da modulul încorporat al lui Node pentru sistemul de fișiere. Un import din `"robot"` ar putea încerca să încarce biblioteca găsită în `node_modules/robot/`. Astfel de biblioteci se instalează de obicei cu NPM, la care ne întoarcem imediat.

Hai să facem un mic proiect format din două fișiere. Primul, numit `main.mjs`, definește un script care poate fi apelat din linia de comandă ca să inverseze un string.

```javascript
import {reverse} from "./reverse.mjs";

// Index 2 holds the first actual command line argument
let argument = process.argv[2];

console.log(reverse(argument));
```

Fișierul `reverse.mjs` definește o bibliotecă pentru inversarea stringurilor, care poate fi folosită atât de această unealtă în linia de comandă, cât și de alte scripturi care au nevoie direct de o funcție care inversează stringuri.

```javascript
export function reverse(string) {
  return Array.from(string).reverse().join("");
}
```

Amintește-ți că `export` se folosește ca să declari că o variabilă face parte din interfața modulului. Asta îi permite lui `main.mjs` să importe și să folosească funcția.

Acum ne putem apela unealta așa:

```text
$ node main.mjs JavaScript
tpircSavaJ
```

## Instalarea cu NPM {#installing-with-npm}

NPM, prezentat în [Capitolul 10](modules.md#packages), e un depozit online de module JavaScript, multe dintre ele scrise special pentru Node. Când instalezi Node pe calculator, primești și comanda `npm`, cu care poți lucra cu acest depozit.

Principala utilizare a NPM e descărcarea pachetelor. Am văzut pachetul `ini` în [Capitolul 10](modules.md#packages). Putem folosi NPM ca să aducem și să instalăm acel pachet pe calculatorul nostru.

```text
$ npm install ini
added 1 package in 723ms

$ node
> const {parse} = require("ini");
> parse("x = 1\ny = 2");
{ x: '1', y: '2' }
```

După ce rulezi `npm install`, NPM va fi creat un director numit `node_modules`. În acel director va fi un director `ini` care conține biblioteca. Îl poți deschide și te poți uita la cod. Când importăm `"ini"`, această bibliotecă e încărcată și putem apela proprietatea ei `parse` ca să parsăm un fișier de configurare.

Implicit, NPM instalează pachetele în directorul curent, nu într-un loc central. Dacă ești obișnuit cu alți manageri de pachete, asta poate părea neobișnuit, dar are avantaje. Îi dă fiecărei aplicații control deplin asupra pachetelor pe care le instalează și face mai ușor de gestionat versiunile și de făcut curat când ștergi o aplicație.

### Fișierele de pachet {#package-files}

După ce rulezi `npm install` ca să instalezi un pachet, vei găsi în directorul curent nu doar un director `node_modules`, ci și un fișier numit `package.json`. E recomandat să ai un astfel de fișier pentru fiecare proiect. Îl poți crea de mână sau poți rula `npm init`. Fișierul conține informații despre proiect, precum numele și versiunea lui, și îi enumeră dependențele.

Simularea robotului din [Capitolul 7](project-a-robot.md), așa cum a fost împărțită în module în exercițiul din [Capitolul 10](modules.md#a-modular-robot), ar putea avea un fișier `package.json` ca acesta:

```json
{
  "author": "Marijn Haverbeke",
  "name": "eloquent-javascript-robot",
  "description": "Simulation of a package-delivery robot",
  "version": "1.0.0",
  "main": "run.mjs",
  "dependencies": {
    "dijkstrajs": "^1.0.1",
    "random-item": "^1.0.0"
  },
  "license": "ISC"
}
```

Când rulezi `npm install` fără să numești un pachet de instalat, NPM va instala dependențele enumerate în `package.json`. Când instalezi un anumit pachet care nu e deja trecut ca dependență, NPM îl va adăuga în `package.json`.

### Versiuni {#versions}

Un fișier `package.json` enumeră atât versiunea programului însuși, cât și versiunile dependențelor lui. Versiunile sunt un fel de a face față faptului că pachetele evoluează separat, iar codul scris să meargă cu un pachet așa cum era la un moment dat s-ar putea să nu meargă cu o versiune ulterioară, modificată, a pachetului.

NPM cere ca pachetele lui să urmeze o schemă numită *versionare semantică* (semantic versioning), care codifică în numărul versiunii câteva informații despre care versiuni sunt *compatibile* (nu strică interfața veche). O versiune semantică e formată din trei numere separate prin puncte, precum `2.3.0`. De fiecare dată când se adaugă funcționalități noi, numărul din mijloc trebuie mărit. De fiecare dată când se strică compatibilitatea, așa încât codul existent care folosește pachetul s-ar putea să nu meargă cu versiunea nouă, primul număr trebuie mărit.

Un caracter caret (`^`) în fața numărului de versiune al unei dependențe din `package.json` arată că poate fi instalată orice versiune compatibilă cu numărul dat. De exemplu, `"^2.3.0"` ar însemna că e permisă orice versiune mai mare sau egală cu 2.3.0 și mai mică decât 3.0.0.

Comanda `npm` se folosește și ca să publici pachete noi sau versiuni noi ale unor pachete. Dacă rulezi `npm publish` într-un director care are un fișier `package.json`, ea va publica în registru un pachet cu numele și versiunea trecute în fișierul JSON. Oricine poate publica pachete pe NPM, dar doar sub un nume de pachet care nu e încă folosit, pentru că n-ar fi bine ca niște oameni oarecare să poată actualiza pachetele existente.

Cartea aceasta nu va intra mai departe în detaliile folosirii NPM. Vezi [*https://npmjs.com*](https://npmjs.com) pentru mai multă documentație și pentru un mod de a căuta pachete.

## Modulul pentru sistemul de fișiere {#the-filesystem-module}

Unul dintre cele mai folosite module încorporate din Node e modulul `node:fs`, de la *filesystem* (sistemul de fișiere). Exportă funcții pentru lucrul cu fișiere și directoare.

De exemplu, funcția numită `readFile` citește un fișier și apoi apelează un callback cu conținutul fișierului.

```javascript
import {readFile} from "node:fs";
readFile("file.txt", "utf8", (error, text) => {
  if (error) throw error;
  console.log("The file contains:", text);
});
```

Al doilea argument al lui `readFile` arată *codificarea caracterelor* (character encoding) folosită ca să decodeze fișierul într-un string. Textul poate fi codificat în date binare în mai multe feluri, dar majoritatea sistemelor moderne folosesc UTF-8. Dacă n-ai motive să crezi că e folosită altă codificare, dă `"utf8"` când citești un fișier text. Dacă nu dai o codificare, Node va presupune că te interesează datele binare și îți va da un obiect `Buffer` în loc de un string. Acesta e un obiect asemănător cu un array, care conține numere ce reprezintă octeții (bucăți de date de 8 biți) din fișiere.

```javascript
import {readFile} from "node:fs";
readFile("file.txt", (error, buffer) => {
  if (error) throw error;
  console.log("The file contained", buffer.length, "bytes.",
              "The first byte is:", buffer[0]);
});
```

O funcție asemănătoare, `writeFile`, se folosește ca să scrii un fișier pe disc.

```javascript
import {writeFile} from "node:fs";
writeFile("graffiti.txt", "Node was here", err => {
  if (err) console.log(`Failed to write file: ${err}`);
  else console.log("File written.");
});
```

Aici n-a fost nevoie să specificăm codificarea. `writeFile` va presupune că, atunci când primește de scris un string și nu un obiect `Buffer`, trebuie să-l scrie ca text folosind codificarea implicită a caracterelor, care e UTF-8.

Modulul `node:fs` conține multe alte funcții utile: `readdir` îți dă fișierele dintr-un director ca array de stringuri, `stat` aduce informații despre un fișier, `rename` redenumește un fișier, `unlink` șterge unul și așa mai departe. Vezi documentația de la [*https://nodejs.org*](https://nodejs.org) pentru detalii.

Cele mai multe dintre ele primesc ca ultim parametru o funcție callback, pe care o apelează fie cu o eroare (primul argument), fie cu un rezultat reușit (al doilea). Cum am văzut în [Capitolul 11](asynchronous-programming.md), stilul ăsta de programare are dezavantaje, cel mai mare fiind că tratarea erorilor devine lungă și ușor de greșit.

Modulul `node:fs/promises` exportă cam aceleași funcții ca vechiul modul `node:fs`, dar folosește promise-uri în loc de funcții callback.

```javascript
import {readFile} from "node:fs/promises";
readFile("file.txt", "utf8")
  .then(text => console.log("The file contains:", text));
```

Uneori nu ai nevoie de asincronicitate și doar te încurcă. Multe dintre funcțiile din `node:fs` au și o variantă sincronă, care are același nume cu `Sync` adăugat la final. De exemplu, versiunea sincronă a lui `readFile` se numește `readFileSync`.

```javascript
import {readFileSync} from "node:fs";
console.log("The file contains:",
            readFileSync("file.txt", "utf8"));
```

Observă că, în timp ce se execută o astfel de operație sincronă, programul tău e oprit de tot. Dacă ar trebui să răspundă utilizatorului sau altor mașini din rețea, blocajul într-o acțiune sincronă poate produce întârzieri enervante.

## Modulul HTTP {#the-http-module}

Alt modul central se numește `node:http`. El oferă funcționalitatea necesară ca să rulezi un server HTTP.

Atât îți trebuie ca să pornești un server HTTP:

```javascript
import {createServer} from "node:http";
let server = createServer((request, response) => {
  response.writeHead(200, {"Content-Type": "text/html"});
  response.write(`
    <h1>Hello!</h1>
    <p>You asked for <code>${request.url}</code></p>`);
  response.end();
});
server.listen(8000);
console.log("Listening! (port 8000)");
```

Dacă rulezi acest script pe calculatorul tău, poți deschide în browser [*http://localhost:8000/hello*](http://localhost:8000/hello) ca să faci o cerere la serverul tău. Acesta îți va răspunde cu o mică pagină HTML.

Funcția dată ca argument lui `createServer` e apelată de fiecare dată când un client se conectează la server. Variabilele `request` și `response` sunt obiecte care reprezintă datele care intră și cele care ies. Primul conține informații despre cerere, cum ar fi proprietatea `url`, care ne spune la ce URL s-a făcut cererea.

Când deschizi pagina aceea în browser, el trimite o cerere chiar calculatorului tău. Asta face ca funcția serverului să ruleze și să trimită înapoi un răspuns, pe care îl poți vedea apoi în browser.

Ca să-i trimiți ceva clientului, apelezi metode ale obiectului `response`. Prima, `writeHead`, scrie headerele răspunsului (vezi [Capitolul 18](http-and-forms.md#the-protocol)). Îi dai codul de stare (aici 200, pentru „OK”) și un obiect care conține valorile headerelor. Exemplul setează headerul `Content-Type` ca să-i spună clientului că îi trimitem înapoi un document HTML.

Apoi, corpul propriu-zis al răspunsului (documentul însuși) e trimis cu `response.write`. Ai voie să apelezi metoda asta de mai multe ori dacă vrei să trimiți răspunsul bucată cu bucată, de exemplu ca să trimiți date clientului pe măsură ce devin disponibile. La final, `response.end` semnalează sfârșitul răspunsului.

Apelul lui `server.listen` face serverul să înceapă să aștepte conexiuni pe portul 8000. De asta trebuie să te conectezi la *localhost:8000* ca să vorbești cu acest server, și nu doar la *localhost*, care ar folosi portul implicit, 80.

Când rulezi acest script, procesul doar stă acolo și așteaptă. Când un script ascultă evenimente (în cazul ăsta, conexiuni de rețea), `node` nu se oprește singur când ajunge la sfârșitul scriptului. Ca să-l închizi, apasă Ctrl-C.

Un server web adevărat face de obicei mai mult decât cel din exemplu. Se uită la metoda cererii (proprietatea `method`) ca să vadă ce acțiune încearcă să facă clientul și se uită la URL-ul cererii ca să afle asupra cărei resurse se face acțiunea. Vom vedea un server mai avansat [mai târziu în capitolul acesta](#a-file-server).

Modulul `node:http` oferă și o funcție `request` cu care poți face cereri HTTP. Totuși, e mult mai greoi de folosit decât `fetch`, pe care l-am văzut în [Capitolul 18](http-and-forms.md). Din fericire, `fetch` e disponibil și în Node, ca variabilă globală. Dacă nu vrei să faci ceva foarte specific, cum ar fi să procesezi documentul de răspuns bucată cu bucată, pe măsură ce datele vin prin rețea, îți recomand să rămâi la `fetch`.

## Streamuri {#streams}

Obiectul de răspuns în care putea scrie serverul HTTP e un exemplu de obiect *stream în care se poate scrie* (writable stream), un concept foarte folosit în Node. Astfel de obiecte au o metodă `write`, căreia îi poți da un string sau un obiect `Buffer` ca să scrii ceva în stream. Metoda lor `end` închide streamul și poate primi, opțional, o valoare pe care s-o scrie în stream înainte să-l închidă. Ambele metode pot primi și un callback ca argument în plus, pe care îl apelează când scrierea sau închiderea s-a terminat.

Poți crea un stream în care se poate scrie și care arată spre un fișier cu funcția `createWriteStream` din modulul `node:fs`. Apoi poți folosi metoda `write` a obiectului rezultat ca să scrii fișierul bucată cu bucată, nu dintr-o dată, ca la `writeFile`.

*Streamurile din care se poate citi* (readable streams) sunt puțin mai complicate. Argumentul `request` al callbackului serverului HTTP e un stream din care se poate citi. Citirea dintr-un stream se face cu handlere de evenimente, nu cu metode.

Obiectele care emit evenimente în Node au o metodă numită `on`, asemănătoare cu metoda `addEventListener` din browser. Îi dai un nume de eveniment și apoi o funcție, iar ea înregistrează funcția ca să fie apelată ori de câte ori are loc evenimentul dat.

Streamurile din care se poate citi au evenimentele `"data"` și `"end"`. Primul se declanșează de fiecare dată când vin date, iar al doilea e apelat când streamul ajunge la sfârșit. Modelul ăsta se potrivește cel mai bine pentru date *transmise în flux* (streaming), care pot fi procesate imediat, chiar dacă documentul întreg nu e încă disponibil. Un fișier poate fi citit ca stream din care se poate citi cu funcția `createReadStream` din `node:fs`.

Codul acesta creează un server care citește corpurile cererilor și le trimite înapoi clientului, pe măsură ce vin, ca text scris numai cu majuscule:

```javascript
import {createServer} from "node:http";
createServer((request, response) => {
  response.writeHead(200, {"Content-Type": "text/plain"});
  request.on("data", chunk =>
    response.write(chunk.toString().toUpperCase()));
  request.on("end", () => response.end());
}).listen(8000);
```

Valoarea `chunk` dată handlerului de date va fi un `Buffer` binar. Îl putem transforma într-un string decodându-l ca caractere codificate UTF-8, cu metoda lui `toString`.

Bucata de cod următoare, rulată cât timp serverul cu majuscule e pornit, va trimite o cerere la acel server și va afișa răspunsul primit:

```javascript
fetch("http://localhost:8000/", {
  method: "POST",
  body: "Hello server"
}).then(resp => resp.text()).then(console.log);
// → HELLO SERVER
```

## Un server de fișiere {#a-file-server}

Hai să combinăm ce am aflat de curând despre serverele HTTP și despre lucrul cu sistemul de fișiere ca să facem o punte între ele: un server HTTP care permite accesul de la distanță la un sistem de fișiere. Un astfel de server are tot felul de utilizări. Le permite aplicațiilor web să stocheze și să partajeze date sau poate da unui grup de oameni acces comun la o grămadă de fișiere.

Când tratăm fișierele ca resurse HTTP, metodele HTTP `GET`, `PUT` și `DELETE` pot fi folosite ca să citim, să scriem și, respectiv, să ștergem fișierele. Vom interpreta calea din cerere ca fiind calea fișierului la care se referă cererea.

Probabil nu vrem să partajăm tot sistemul de fișiere, așa că vom interpreta aceste căi ca pornind din directorul de lucru al serverului, adică directorul din care a fost pornit. Dacă aș rula serverul din `/tmp/public/` (sau `C:\tmp\public\` pe Windows), atunci o cerere pentru `/file.txt` ar trebui să se refere la `/tmp/public/file.txt` (sau `C:\tmp\public\file.txt`).

Vom construi programul bucată cu bucată, folosind un obiect numit `methods` ca să păstrăm funcțiile care tratează diferitele metode HTTP. Handlerele de metode sunt funcții `async` care primesc obiectul cererii ca argument și returnează un promise care se rezolvă într-un obiect ce descrie răspunsul.

```javascript
import {createServer} from "node:http";

const methods = Object.create(null);

createServer((request, response) => {
  let handler = methods[request.method] || notAllowed;
  handler(request).catch(error => {
    if (error.status != null) return error;
    return {body: String(error), status: 500};
  }).then(({body, status = 200, type = "text/plain"}) => {
    response.writeHead(status, {"Content-Type": type});
    if (body?.pipe) body.pipe(response);
    else response.end(body);
  });
}).listen(8000);

async function notAllowed(request) {
  return {
    status: 405,
    body: `Method ${request.method} not allowed.`
  };
}
```

Asta pornește un server care doar returnează răspunsuri de eroare 405, codul folosit ca să arate că serverul refuză să trateze o anumită metodă.

Când promise-ul unui handler de cerere e respins, apelul `catch` transformă eroarea într-un obiect de răspuns, dacă nu e deja unul, ca serverul să poată trimite înapoi un răspuns de eroare care să-l anunțe pe client că n-a reușit să trateze cererea.

Câmpul `status` din descrierea răspunsului poate lipsi, caz în care e implicit 200 (OK). Tipul conținutului, din proprietatea `type`, poate și el să lipsească, caz în care se presupune că răspunsul e text simplu.

Când valoarea lui `body` e un stream din care se poate citi, ea va avea o metodă `pipe`, cu care putem trimite tot conținutul dintr-un stream din care se poate citi într-un stream în care se poate scrie. Dacă nu, se presupune că e fie `null` (fără corp), fie un string, fie un buffer, și e dată direct metodei `end` a răspunsului.

Ca să afle ce cale de fișier corespunde URL-ului unei cereri, funcția `urlPath` folosește clasa încorporată `URL` (care există și în browser) ca să parseze URL-ul. Acest constructor așteaptă un URL complet, nu doar partea care începe cu bara oblică pe care o primim din `request.url`, așa că îi dăm un nume de domeniu fals, ca să completeze golul. Funcția extrage din el calea (pathname), care va fi ceva de felul `"/file.txt"`, o decodează ca să scape de codurile de escape de genul `%20` și o rezolvă relativ la directorul de lucru al programului.

```javascript
import {resolve, sep} from "node:path";

const baseDirectory = process.cwd();

function urlPath(url) {
  let {pathname} = new URL(url, "http://d");
  let path = resolve(decodeURIComponent(pathname).slice(1));
  if (path != baseDirectory &&
      !path.startsWith(baseDirectory + sep)) {
    throw {status: 403, body: "Forbidden"};
  }
  return path;
}
```

Imediat ce faci un program să accepte cereri din rețea, trebuie să începi să-ți faci griji pentru securitate. În cazul ăsta, dacă nu suntem atenți, e probabil să ne expunem din greșeală tot sistemul de fișiere în rețea.

Căile de fișiere sunt stringuri în Node. Ca să legi un astfel de string de un fișier real, e nevoie de destul de multă interpretare. Căile pot include, de exemplu, `../` ca să se refere la un director părinte. O sursă evidentă de probleme ar fi cererile pentru căi ca `/../secret_file`.

Ca să evite astfel de probleme, `urlPath` folosește funcția `resolve` din modulul `node:path`, care rezolvă căile relative. Apoi verifică dacă rezultatul e *sub* directorul de lucru. Funcția `process.cwd` (unde `cwd` vine de la *current working directory*, directorul de lucru curent) poate fi folosită ca să afli acest director de lucru. Variabila `sep` din pachetul `node:path` e separatorul de căi al sistemului, un backslash pe Windows și o bară oblică pe majoritatea celorlalte sisteme. Când calea nu începe cu directorul de bază, funcția aruncă un obiect de răspuns de eroare, cu codul de stare HTTP care arată că accesul la resursă e interzis.

Vom face ca metoda `GET` să returneze o listă de fișiere când citim un director și conținutul fișierului când citim un fișier obișnuit.

O întrebare delicată e ce fel de header `Content-Type` ar trebui să setăm când returnăm conținutul unui fișier. Pentru că fișierele astea ar putea fi orice, serverul nostru nu poate returna pur și simplu același tip de conținut pentru toate. NPM ne poate ajuta din nou aici. Pachetul `mime-types` (indicatorii de tip de conținut precum `text/plain` se mai numesc și *tipuri MIME*) știe tipul corect pentru un număr mare de extensii de fișiere.

Comanda `npm` următoare, rulată în directorul în care stă scriptul serverului, instalează o anumită versiune a lui `mime`:

```text
$ npm install mime-types@2.1.0
```

Când un fișier cerut nu există, codul de stare HTTP corect de returnat e 404. Vom folosi funcția `stat`, care caută informații despre un fișier, ca să aflăm atât dacă fișierul există, cât și dacă e un director.

```javascript
import {createReadStream} from "node:fs";
import {stat, readdir} from "node:fs/promises";
import {lookup} from "mime-types";

methods.GET = async function(request) {
  let path = urlPath(request.url);
  let stats;
  try {
    stats = await stat(path);
  } catch (error) {
    if (error.code != "ENOENT") throw error;
    else return {status: 404, body: "File not found"};
  }
  if (stats.isDirectory()) {
    return {body: (await readdir(path)).join("\n")};
  } else {
    return {body: createReadStream(path),
            type: lookup(path)};
  }
};
```

Pentru că trebuie să acceseze discul și deci ar putea dura ceva, `stat` e asincronă. Pentru că folosim promise-uri și nu stilul cu callbackuri, trebuie importată din `node:fs/promises`, nu direct din `node:fs`.

Când fișierul nu există, `stat` va arunca un obiect eroare cu o proprietate `code` egală cu `"ENOENT"`. Aceste coduri cam obscure, inspirate din Unix, sunt felul în care recunoști tipurile de erori în Node.

Obiectul `stats` returnat de `stat` ne spune mai multe lucruri despre un fișier, cum ar fi dimensiunea (proprietatea `size`) și data modificării (proprietatea `mtime`). Aici ne interesează dacă e un director sau un fișier obișnuit, lucru pe care ni-l spune metoda `isDirectory`.

Folosim `readdir` ca să citim array-ul de fișiere dintr-un director și să-l returnăm clientului. Pentru fișierele obișnuite, creăm un stream din care se poate citi cu `createReadStream` și îl returnăm ca corp, împreună cu tipul de conținut pe care ni-l dă pachetul `mime` pentru numele fișierului.

Codul care tratează cererile `DELETE` e puțin mai simplu.

```javascript
import {rmdir, unlink} from "node:fs/promises";

methods.DELETE = async function(request) {
  let path = urlPath(request.url);
  let stats;
  try {
    stats = await stat(path);
  } catch (error) {
    if (error.code != "ENOENT") throw error;
    else return {status: 204};
  }
  if (stats.isDirectory()) await rmdir(path);
  else await unlink(path);
  return {status: 204};
};
```

Când un răspuns HTTP nu conține date, se poate folosi codul de stare 204 („no content”, fără conținut) ca să se arate asta. Pentru că răspunsul la o ștergere nu trebuie să transmită nicio informație în afară de faptul că operația a reușit sau nu, e un lucru rezonabil de returnat aici.

Poate te întrebi de ce încercarea de a șterge un fișier care nu există returnează un cod de stare de succes și nu o eroare. Când fișierul de șters nu e acolo, ai putea spune că scopul cererii e deja atins. Standardul HTTP ne încurajează să facem cererile *idempotente*, adică să facem ca aceeași cerere trimisă de mai multe ori să producă același rezultat ca atunci când e trimisă o singură dată. Într-un fel, dacă încerci să ștergi ceva care a dispărut deja, efectul pe care voiai să-l obții a fost atins. Lucrul acela nu mai e acolo.

Acesta e handlerul pentru cererile `PUT`:

```javascript
import {createWriteStream} from "node:fs";

function pipeStream(from, to) {
  return new Promise((resolve, reject) => {
    from.on("error", reject);
    to.on("error", reject);
    to.on("finish", resolve);
    from.pipe(to);
  });
}

methods.PUT = async function(request) {
  let path = urlPath(request.url);
  await pipeStream(request, createWriteStream(path));
  return {status: 204};
};
```

De data asta nu trebuie să verificăm dacă fișierul există. Dacă există, pur și simplu îl suprascriem. Folosim din nou `pipe` ca să mutăm date dintr-un stream din care se poate citi într-unul în care se poate scrie, în cazul ăsta din cerere în fișier. Dar, pentru că `pipe` nu e scrisă să returneze un promise, trebuie să scriem un înveliș, `pipeStream`, care creează un promise în jurul rezultatului apelului lui `pipe`.

Când ceva merge prost la deschiderea fișierului, `createWriteStream` va returna totuși un stream, dar acel stream va declanșa un eveniment `"error"`. Și streamul din cerere poate eșua, de exemplu dacă pică rețeaua. Așa că legăm evenimentele `"error"` ale ambelor streamuri ca să respingă promise-ul. Când `pipe` a terminat, închide streamul de ieșire, ceea ce îl face să declanșeze un eveniment `"finish"`. Ăsta e momentul în care putem rezolva cu succes promise-ul (fără să returnăm nimic).

Scriptul complet al serverului e disponibil la [*https://eloquentjavascript.net/code/file_server.mjs*](https://eloquentjavascript.net/code/file_server.mjs). Îl poți descărca și, după ce îi instalezi dependențele, îl poți rula cu Node ca să pornești propriul tău server de fișiere. Și, bineînțeles, îl poți modifica și extinde ca să rezolvi exercițiile din capitolul acesta sau ca să experimentezi.

Unealta de linie de comandă `curl`, disponibilă pe scară largă pe sistemele de tip Unix (precum macOS și Linux), poate fi folosită ca să faci cereri HTTP. Sesiunea următoare ne testează pe scurt serverul. Opțiunea `-X` se folosește ca să setezi metoda cererii, iar `-d` ca să incluzi un corp al cererii.

```text
$ curl http://localhost:8000/file.txt
File not found
$ curl -X PUT -d CONTENT http://localhost:8000/file.txt
$ curl http://localhost:8000/file.txt
CONTENT
$ curl -X DELETE http://localhost:8000/file.txt
$ curl http://localhost:8000/file.txt
File not found
```

Prima cerere pentru `file.txt` eșuează, pentru că fișierul nu există încă. Cererea `PUT` creează fișierul și, iată, următoarea cerere îl obține cu succes. După ce îl ștergem cu o cerere `DELETE`, fișierul lipsește din nou.

## Rezumat {#summary}

Node e un sistem mic și drăguț, care ne permite să rulăm JavaScript în afara browserului. A fost gândit inițial pentru sarcini de rețea, ca să joace rolul unui nod (node) într-o rețea, dar se potrivește pentru tot felul de sarcini de scripting. Dacă îți place să scrii JavaScript, s-ar putea să-ți placă să automatizezi sarcini cu Node.

NPM oferă pachete pentru tot ce-ți poate trece prin cap (și pentru destule lucruri la care probabil nu te-ai gândi niciodată) și îți permite să aduci și să instalezi acele pachete cu programul `npm`. Node vine cu o serie de module încorporate, printre care modulul `node:fs`, pentru lucrul cu sistemul de fișiere, și modulul `node:http`, pentru rularea serverelor HTTP.

Toată intrarea și ieșirea în Node se fac asincron, dacă nu folosești explicit varianta sincronă a unei funcții, precum `readFileSync`. Inițial, Node folosea callbackuri pentru funcționalitatea asincronă, dar pachetul `node:fs/promises` oferă o interfață bazată pe promise-uri pentru sistemul de fișiere.

## Exerciții {#exercises}

### Unealtă de căutare {#search-tool}

Pe sistemele Unix există o unealtă în linia de comandă numită `grep`, care poate fi folosită ca să cauți rapid o expresie regulată în fișiere.

Scrie un script Node care poate fi rulat din linia de comandă și se poartă oarecum ca `grep`. Tratează primul argument din linia de comandă ca expresie regulată și orice alte argumente ca fișiere în care să caute. Afișează numele fiecărui fișier al cărui conținut se potrivește cu expresia regulată.

Când merge, extinde-l astfel încât, atunci când unul dintre argumente e un director, să caute prin toate fișierele din acel director și din subdirectoarele lui.

Folosește funcțiile asincrone sau sincrone pentru sistemul de fișiere, cum crezi tu de cuviință. Dacă aranjezi lucrurile astfel încât mai multe acțiuni asincrone să fie cerute în același timp, s-ar putea să meargă puțin mai repede, dar nu cu mult, pentru că majoritatea sistemelor de fișiere pot citi doar un singur lucru odată.

> [!TIP] Indicii
>
> Primul tău argument din linia de comandă, expresia regulată, se găsește în `process.argv[2]`. Fișierele de intrare vin după el. Poți folosi constructorul `RegExp` ca să treci de la un string la un obiect expresie regulată.
>
> E mai direct să faci asta sincron, cu `readFileSync`, dar dacă folosești `node:fs/promises` ca să obții funcții care returnează promise-uri și scrii o funcție `async`, codul arată asemănător.
>
> Ca să afli dacă ceva e un director, poți folosi din nou `stat` (sau `statSync`) și metoda `isDirectory` a obiectului stats.
>
> Explorarea unui director e un proces care se ramifică. O poți face fie cu o funcție recursivă, fie ținând un array de lucru (fișierele care mai trebuie explorate). Ca să găsești fișierele dintr-un director, poți apela `readdir` sau `readdirSync`. Observă scrierea ciudată cu majuscule. Numele funcțiilor lui Node pentru sistemul de fișiere sunt bazate, cu aproximație, pe funcțiile standard din Unix, precum `readdir`, care sunt scrise numai cu litere mici, dar apoi adaugă `Sync` cu literă mare.
>
> Ca să treci de la un nume de fișier citit cu `readdir` la o cale completă, trebuie să-l combini cu numele directorului, fie punând între ele `sep` din `node:path`, fie folosind funcția `join` din același pachet.

### Crearea directoarelor {#directory-creation}

Deși metoda `DELETE` din serverul nostru de fișiere poate șterge directoare (cu `rmdir`), serverul nu oferă deocamdată niciun mod de a *crea* un director.

Adaugă suport pentru metoda `MKCOL` („make collection”, creează o colecție), care ar trebui să creeze un director apelând `mkdir` din modulul `node:fs`. `MKCOL` nu e o metodă HTTP foarte folosită, dar există chiar în acest scop în standardul *WebDAV*, care definește un set de convenții peste HTTP care îl fac potrivit pentru crearea de documente.

> [!TIP] Indicii
>
> Poți folosi funcția care implementează metoda `DELETE` ca model pentru metoda `MKCOL`. Când nu se găsește niciun fișier, încearcă să creezi un director cu `mkdir`. Când la acea cale există deja un director, poți returna un răspuns 204, ca cererile de creare a directoarelor să fie idempotente. Dacă aici există un fișier care nu e director, returnează un cod de eroare. Codul 400 („bad request”, cerere greșită) ar fi potrivit.

### Un spațiu public pe web {#a-public-space-on-the-web}

Pentru că serverul de fișiere servește orice fel de fișier și pune chiar și headerul `Content-Type` corect, îl poți folosi ca să servești un site. Având în vedere că serverul ăsta îi lasă pe toți să șteargă și să înlocuiască fișiere, ar ieși un fel interesant de site: unul care poate fi modificat, îmbunătățit și vandalizat de oricine își face timp să trimită cererea HTTP potrivită.

Scrie o pagină HTML simplă care include un fișier JavaScript simplu. Pune fișierele într-un director servit de serverul de fișiere și deschide-le în browser.

Apoi, ca exercițiu avansat sau chiar ca proiect de weekend, combină tot ce ai învățat din cartea asta ca să construiești o interfață mai prietenoasă pentru modificarea site-ului, din *interiorul* site-ului.

Folosește un formular HTML ca să editezi conținutul fișierelor din care e făcut site-ul, permițându-i utilizatorului să le actualizeze pe server prin cereri HTTP, așa cum e descris în [Capitolul 18](http-and-forms.md).

Începe prin a face editabil un singur fișier. Apoi fă astfel încât utilizatorul să poată alege ce fișier editează. Folosește faptul că serverul nostru de fișiere returnează liste de fișiere când citești un director.

Nu lucra direct în codul expus de serverul de fișiere, pentru că, dacă greșești, e probabil să strici fișierele de acolo. În schimb, păstrează-ți lucrul în afara directorului accesibil public și copiază-l acolo când testezi.

> [!TIP] Indicii
>
> Poți crea un element `<textarea>` care să țină conținutul fișierului editat. O cerere `GET`, făcută cu `fetch`, poate aduce conținutul curent al fișierului. Poți folosi URL-uri relative ca *index.html*, în loc de [*http://localhost:8000/index.html*](http://localhost:8000/index.html), ca să te referi la fișiere de pe același server cu scriptul care rulează.
>
> Apoi, când utilizatorul dă click pe un buton (poți folosi un element `<form>` și evenimentul `"submit"`), fă o cerere `PUT` la același URL, cu conținutul lui `<textarea>` drept corp al cererii, ca să salvezi fișierul.
>
> Poți adăuga apoi un element `<select>` care conține toate fișierele din directorul de sus al serverului, adăugând elemente `<option>` care conțin liniile returnate de o cerere `GET` la URL-ul `/`. Când utilizatorul alege alt fișier (un eveniment `"change"` pe câmp), scriptul trebuie să aducă și să afișeze acel fișier. Când salvezi un fișier, folosește numele fișierului selectat în acel moment.

[Rulează exemplele online](https://eloquentjavascript.net/20_node.html)
