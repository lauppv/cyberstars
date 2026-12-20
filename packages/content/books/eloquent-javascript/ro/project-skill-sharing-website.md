# Proiect: un site de schimb de cunoștințe {#project-skill-sharing-website}

> Dacă ai cunoștințe, lasă-i pe alții să-și aprindă lumânările de la ele.
>
> Margaret Fuller

![Ilustrație cu două monocicluri sprijinite de o cutie poștală](pictures/chapter_picture_21.jpg)

O întâlnire de *schimb de cunoștințe* (skill-sharing) e un eveniment unde oameni cu un interes comun se adună și țin mici prezentări informale despre lucruri pe care le știu. La o întâlnire de schimb de cunoștințe despre grădinărit, cineva ar putea explica cum se cultivă țelina. Sau, într-un grup de schimb de cunoștințe despre programare, ai putea trece pe acolo ca să le povestești oamenilor despre Node.js.

În acest ultim capitol-proiect, scopul nostru e să punem la punct un site pentru organizarea prezentărilor ținute la o întâlnire de schimb de cunoștințe. Imaginează-ți un grup mic de oameni care se întâlnesc regulat în biroul unuia dintre membri ca să vorbească despre mersul cu monociclul. Fostul organizator al întâlnirilor s-a mutat în alt oraș și nimeni nu s-a oferit să preia sarcina asta. Vrem un sistem care să-i lase pe participanți să propună și să discute prezentări între ei, fără un organizator activ.

 Codul complet al proiectului poate fi descărcat de la [*https://eloquentjavascript.net/code/skillsharing.zip*](https://eloquentjavascript.net/code/skillsharing.zip).

## Design {#design}

Proiectul are o parte de *server*, scrisă pentru Node.js, și o parte de *client*, scrisă pentru browser. Serverul păstrează datele sistemului și i le dă clientului. Tot el servește și fișierele care implementează partea de client a sistemului.

Serverul ține lista prezentărilor propuse pentru următoarea întâlnire, iar clientul afișează lista aceasta. Fiecare prezentare are numele prezentatorului, un titlu, un rezumat și un array de comentarii asociate cu ea. Clientul le permite utilizatorilor să propună prezentări noi (adăugându-le în listă), să șteargă prezentări și să comenteze la prezentările existente. De fiecare dată când utilizatorul face o astfel de schimbare, clientul face o cerere HTTP ca să-i spună serverului despre ea.

![Captură de ecran cu site-ul de schimb de cunoștințe](pictures/skillsharing.png)

Aplicația va fi construită astfel încât să arate o vedere *live* a prezentărilor propuse în acel moment și a comentariilor lor. Ori de câte ori cineva, oriunde, trimite o prezentare nouă sau adaugă un comentariu, toți cei care au pagina deschisă în browser ar trebui să vadă imediat schimbarea. Asta e o mică provocare. Un server web nu are cum să deschidă o conexiune către un client și nici nu există o metodă bună de a ști ce clienți se uită în acel moment la un anumit site.

O soluție des folosită pentru această problemă se numește *long polling* și se întâmplă să fie unul dintre motivele din spatele designului lui Node.

## Long polling {#long-polling}

Ca să putem anunța imediat un client că s-a schimbat ceva, avem nevoie de o conexiune cu acel client. Pentru că, în mod tradițional, browserele web nu acceptă conexiuni, iar clienții stau adesea în spatele unor routere care oricum ar bloca astfel de conexiuni, nu e practic ca serverul să inițieze conexiunea.

Putem aranja lucrurile astfel încât clientul să deschidă conexiunea și s-o țină deschisă, ca serverul s-o poată folosi ca să trimită informații când are nevoie. Dar o cerere HTTP permite doar un flux simplu de informații: clientul trimite o cerere, serverul vine înapoi cu un singur răspuns și gata. O tehnologie numită *WebSockets* face posibilă deschiderea unor conexiuni pentru schimburi de date oarecare, dar e cam complicat să folosești corect astfel de socketuri.

În capitolul acesta folosim o tehnică mai simplă, long polling, în care clienții îi cer serverului continuu informații noi, prin cereri HTTP obișnuite, iar serverul își amână răspunsul când nu are nimic nou de raportat.

Atâta timp cât clientul are grijă să aibă mereu deschisă o cerere de polling, va primi informațiile de la server la scurt timp după ce acestea devin disponibile. De exemplu, dacă Fatma are aplicația noastră de schimb de cunoștințe deschisă în browser, acel browser va fi făcut o cerere de actualizări și va aștepta un răspuns la acea cerere. Când Iman trimite o prezentare despre Monociclu Extrem la Vale, serverul va observa că Fatma așteaptă actualizări și va trimite un răspuns care conține noua prezentare la cererea ei în așteptare. Browserul Fatmei va primi datele și va actualiza ecranul ca să arate prezentarea.

Ca să nu expire conexiunile (să nu fie întrerupte din lipsă de activitate), tehnicile de long polling setează de obicei un timp maxim pentru fiecare cerere, după care serverul răspunde oricum, chiar dacă nu are nimic de raportat. Clientul poate porni apoi o cerere nouă. Repornirea periodică a cererii face și tehnica mai robustă, pentru că le permite clienților să-și revină după căderi temporare ale conexiunii sau după probleme ale serverului.

Un server aglomerat care folosește long polling poate avea deschise mii de cereri în așteptare, deci mii de conexiuni TCP. Node, care face ușoară gestionarea multor conexiuni fără să creeze un thread de control separat pentru fiecare, se potrivește bine pentru un astfel de sistem.

## Interfața HTTP {#http-interface}

Înainte să începem să proiectăm serverul sau clientul, hai să ne gândim la punctul în care se întâlnesc: interfața HTTP prin care comunică.

Vom folosi JSON ca format pentru corpul cererilor și al răspunsurilor. Ca la serverul de fișiere din [Capitolul 20](nodejs.md#a-file-server), vom încerca să folosim cum trebuie metodele și headerele HTTP. Interfața se învârte în jurul căii `/talks`. Căile care nu încep cu `/talks` vor fi folosite ca să servim fișiere statice, adică HTML-ul și codul JavaScript pentru partea de client a sistemului.

O cerere `GET` la `/talks` returnează un document JSON ca acesta:

```json
[{"title": "Unituning",
  "presenter": "Jamal",
  "summary": "Modifying your cycle for extra style",
  "comments": []}]
```

Crearea unei prezentări noi se face printr-o cerere `PUT` la un URL ca `/talks/Unituning`, unde partea de după a doua bară oblică e titlul prezentării. Corpul cererii `PUT` ar trebui să conțină un obiect JSON care are proprietățile `presenter` și `summary`.

Pentru că titlurile prezentărilor pot conține spații și alte caractere care nu pot apărea în mod normal într-un URL, stringurile cu titlul trebuie codificate cu funcția `encodeURIComponent` când construim un astfel de URL.

```javascript
console.log("/talks/" + encodeURIComponent("How to Idle"));
// → /talks/How%20to%20Idle
```

O cerere de creare a unei prezentări despre stat pe loc (idling) ar putea arăta cam așa:

```http
PUT /talks/How%20to%20Idle HTTP/1.1
Content-Type: application/json
Content-Length: 92

{"presenter": "Maureen",
 "summary": "Standing still on a unicycle"}
```

Astfel de URL-uri acceptă și cereri `GET`, ca să obții reprezentarea JSON a unei prezentări, și cereri `DELETE`, ca să ștergi o prezentare.

Adăugarea unui comentariu la o prezentare se face cu o cerere `POST` la un URL ca `/talks/Unituning/comments`, cu un corp JSON care are proprietățile `author` și `message`.

```http
POST /talks/Unituning/comments HTTP/1.1
Content-Type: application/json
Content-Length: 72

{"author": "Iman",
 "message": "Will you talk about raising a cycle?"}
```

Ca să suporte long polling, cererile `GET` la `/talks` pot include headere în plus, care îi spun serverului să amâne răspunsul dacă nu e disponibilă nicio informație nouă. Vom folosi o pereche de headere gândite în mod normal pentru gestionarea cache-ului: `ETag` și `If-None-Match`.

Serverele pot include un header `ETag` („entity tag”, eticheta entității) într-un răspuns. Valoarea lui e un string care identifică versiunea curentă a resursei. Clienții, când cer mai târziu din nou acea resursă, pot face o *cerere condiționată*, incluzând un header `If-None-Match` a cărui valoare conține același string. Dacă resursa nu s-a schimbat, serverul va răspunde cu codul de stare 304, care înseamnă „not modified” (nemodificat), ca să-i spună clientului că versiunea din cache-ul lui e încă actuală. Când eticheta nu se potrivește, serverul răspunde normal.

Avem nevoie de ceva de felul acesta, în care clientul îi poate spune serverului ce versiune a listei de prezentări are, iar serverul răspunde doar când lista s-a schimbat. Dar, în loc să returneze imediat un răspuns 304, serverul ar trebui să amâne răspunsul și să răspundă doar când e disponibil ceva nou sau când a trecut o anumită perioadă de timp. Ca să deosebim cererile de long polling de cererile condiționate obișnuite, le dăm încă un header, `Prefer: wait=90`, care îi spune serverului că clientul e dispus să aștepte răspunsul până la 90 de secunde.

Serverul va ține un număr de versiune pe care îl actualizează de fiecare dată când se schimbă prezentările și îl va folosi ca valoare pentru `ETag`. Clienții pot face cereri ca aceasta ca să fie anunțați când se schimbă prezentările:

```text
GET /talks HTTP/1.1
If-None-Match: "4"
Prefer: wait=90

(time passes)

HTTP/1.1 200 OK
Content-Type: application/json
ETag: "5"
Content-Length: 295

[...]
```

Protocolul descris aici nu face niciun control al accesului. Oricine poate să comenteze, să modifice prezentări și chiar să le șteargă. (Pentru că internetul e plin de huligani, dacă ai pune online un astfel de sistem fără altă protecție, probabil că nu s-ar termina bine.)

## Serverul {#the-server}

Hai să începem prin a construi partea de server a programului. Codul din această secțiune rulează pe Node.js.

### Rutarea {#routing}

Serverul nostru va folosi `createServer` din Node ca să pornească un server HTTP. În funcția care se ocupă de o cerere nouă, trebuie să facem diferența între diferitele tipuri de cereri pe care le suportăm (stabilite după metodă și cale). Asta se poate face cu un lanț lung de instrucțiuni `if`, dar există o cale mai frumoasă.

Un *router* e o componentă care ajută la trimiterea unei cereri către funcția care se poate ocupa de ea. Poți să-i spui routerului, de exemplu, că cererile `PUT` cu o cale care se potrivește cu expresia regulată `/^\/talks\/([^\/]+)$/` (`/talks/` urmat de titlul unei prezentări) pot fi tratate de o anumită funcție. În plus, routerul poate ajuta la extragerea părților cu sens din cale (în cazul acesta, titlul prezentării), puse între paranteze în expresia regulată, și le poate da funcției handler.

Există o mulțime de pachete bune de router pe NPM, dar aici vom scrie noi unul, ca să ilustrăm principiul.

Acesta e `router.mjs`, pe care îl vom importa mai târziu (cu `import`) în modulul serverului:

```javascript
export class Router {
  constructor() {
    this.routes = [];
  }
  add(method, url, handler) {
    this.routes.push({method, url, handler});
  }
  async resolve(request, context) {
    let {pathname} = new URL(request.url, "http://d");
    for (let {method, url, handler} of this.routes) {
      let match = url.exec(pathname);
      if (!match || request.method != method) continue;
      let parts = match.slice(1).map(decodeURIComponent);
      return handler(context, ...parts, request);
    }
  }
}
```

Modulul exportă clasa `Router`. Un obiect router îți permite să înregistrezi handlere pentru anumite metode și tipare de URL, cu metoda lui `add`. Când o cerere e rezolvată cu metoda `resolve`, routerul apelează handlerul a cărui metodă și al cărui URL se potrivesc cu cererea și returnează rezultatul acestuia.

Funcțiile handler sunt apelate cu valoarea `context` dată lui `resolve`. Vom folosi asta ca să le dăm acces la starea serverului. În plus, ele primesc stringurile potrivite pentru toate grupurile definite în expresia lor regulată, precum și obiectul cererii. Stringurile trebuie decodificate din formatul URL, pentru că URL-ul brut poate conține coduri de felul lui `%20`.

### Servirea fișierelor {#serving-files}

Când o cerere nu se potrivește cu niciunul dintre tipurile de cereri definite în routerul nostru, serverul trebuie s-o interpreteze ca pe o cerere pentru un fișier din directorul `public`. Am putea folosi serverul de fișiere definit în [Capitolul 20](nodejs.md#a-file-server) ca să servim astfel de fișiere, dar nici nu avem nevoie, nici nu vrem să suportăm cereri `PUT` și `DELETE` pe fișiere și ne-ar plăcea să avem funcționalități avansate, cum ar fi suportul pentru cache. Așa că hai să folosim în schimb un server de fișiere statice solid și bine testat de pe NPM.

Eu am ales `serve-static`. Nu e singurul server de acest fel de pe NPM, dar funcționează bine și e potrivit pentru ce ne trebuie. Pachetul `serve-static` exportă o funcție care poate fi apelată cu un director rădăcină ca să producă o funcție handler de cereri. Funcția handler acceptă argumentele `request` și `response` date de serverul din `"node:http"` și un al treilea argument, o funcție pe care o va apela dacă niciun fișier nu se potrivește cu cererea. Vrem ca serverul nostru să verifice întâi cererile de care trebuie să ne ocupăm în mod special, așa cum sunt definite în router, așa că îl învelim într-o altă funcție.

```javascript
import {createServer} from "node:http";
import serveStatic from "serve-static";

function notFound(request, response) {
  response.writeHead(404, "Not found");
  response.end("<h1>Not found</h1>");
}

class SkillShareServer {
  constructor(talks) {
    this.talks = talks;
    this.version = 0;
    this.waiting = [];

    let fileServer = serveStatic("./public");
    this.server = createServer((request, response) => {
      serveFromRouter(this, request, response, () => {
        fileServer(request, response,
                   () => notFound(request, response));
      });
    });
  }
  start(port) {
    this.server.listen(port);
  }
  stop() {
    this.server.close();
  }
}
```

Funcția `serveFromRouter` are aceeași interfață ca `fileServer`: primește argumentele `(request, response, next)`. Putem folosi asta ca să „înlănțuim” mai multe handlere de cereri, lăsându-l pe fiecare fie să se ocupe de cerere, fie să-i paseze responsabilitatea următorului handler. Ultimul handler, `notFound`, răspunde pur și simplu cu o eroare „not found” (negăsit).

Pentru răspunsuri, funcția noastră `serveFromRouter` folosește o convenție asemănătoare cu cea a serverului de fișiere din [capitolul anterior](nodejs.md). Handlerele din router returnează promise-uri care se rezolvă cu obiecte ce descriu răspunsul.

```javascript
import {Router} from "./router.mjs";

const router = new Router();
const defaultHeaders = {"Content-Type": "text/plain"};

async function serveFromRouter(server, request,
                               response, next) {
  let resolved = await router.resolve(request, server)
    .catch(error => {
      if (error.status != null) return error;
      return {body: String(err), status: 500};
    });
  if (!resolved) return next();
  let {body, status = 200, headers = defaultHeaders} =
    await resolved;
  response.writeHead(status, headers);
  response.end(body);
}
```

### Prezentările ca resurse {#talks-as-resources}

Prezentările propuse sunt păstrate în proprietatea `talks` a serverului, un obiect ale cărui nume de proprietăți sunt titlurile prezentărilor. Vom adăuga în router câteva handlere care le expun ca resurse HTTP sub `/talks/<title>`.

Handlerul pentru cererile care fac `GET` la o singură prezentare trebuie să caute prezentarea și să răspundă fie cu datele JSON ale prezentării, fie cu un răspuns de eroare 404.

```javascript
const talkPath = /^\/talks\/([^\/]+)$/;

router.add("GET", talkPath, async (server, title) => {
  if (Object.hasOwn(server.talks, title)) {
    return {body: JSON.stringify(server.talks[title]),
            headers: {"Content-Type": "application/json"}};
  } else {
    return {status: 404, body: `No talk '${title}' found`};
  }
});
```

Ștergerea unei prezentări se face scoțând-o din obiectul `talks`.

```javascript
router.add("DELETE", talkPath, async (server, title) => {
  if (Object.hasOwn(server.talks, title)) {
    delete server.talks[title];
    server.updated();
  }
  return {status: 204};
});
```

Metoda `updated`, pe care o vom defini [mai târziu](#long-polling-support), anunță cererile de long polling aflate în așteptare despre schimbare.

Un handler care trebuie să citească corpul cererilor e handlerul pentru `PUT`, folosit ca să creăm prezentări noi. Trebuie să verifice dacă datele primite au proprietățile `presenter` și `summary` și dacă acestea sunt stringuri. Orice date care vin din afara sistemului ar putea fi fără sens și nu vrem să ne stricăm modelul intern de date sau să crăpăm când vin cereri greșite.

Dacă datele par valide, handlerul pune în obiectul `talks` un obiect care reprezintă noua prezentare, suprascriind poate o prezentare existentă cu același titlu, și apelează din nou `updated`.

Ca să citim corpul din streamul cererii, vom folosi funcția `json` din `"node:stream/consumers"`, care adună datele din stream și apoi le parsează ca JSON. În acest pachet există exporturi asemănătoare, numite `text` (ca să citești conținutul ca string) și `buffer` (ca să-l citești ca date binare). Pentru că `json` e un nume foarte general, importul o redenumește `readJSON`, ca să evităm confuziile.

```javascript
import {json as readJSON} from "node:stream/consumers";

router.add("PUT", talkPath,
           async (server, title, request) => {
  let talk = await readJSON(request);
  if (!talk ||
      typeof talk.presenter != "string" ||
      typeof talk.summary != "string") {
    return {status: 400, body: "Bad talk data"};
  }
  server.talks[title] = {
    title,
    presenter: talk.presenter,
    summary: talk.summary,
    comments: []
  };
  server.updated();
  return {status: 204};
});
```

Adăugarea unui comentariu la o prezentare funcționează în mod asemănător. Folosim `readJSON` ca să luăm conținutul cererii, validăm datele obținute și le păstrăm ca un comentariu dacă par valide.

```javascript
router.add("POST", /^\/talks\/([^\/]+)\/comments$/,
           async (server, title, request) => {
  let comment = await readJSON(request);
  if (!comment ||
      typeof comment.author != "string" ||
      typeof comment.message != "string") {
    return {status: 400, body: "Bad comment data"};
  } else if (Object.hasOwn(server.talks, title)) {
    server.talks[title].comments.push(comment);
    server.updated();
    return {status: 204};
  } else {
    return {status: 404, body: `No talk '${title}' found`};
  }
});
```

Dacă încerci să adaugi un comentariu la o prezentare care nu există, primești o eroare 404.

### Suport pentru long polling {#long-polling-support}

Cel mai interesant aspect al serverului e partea care se ocupă de long polling. Când vine o cerere `GET` pentru `/talks`, poate fi fie o cerere obișnuită, fie o cerere de long polling.

Vor fi mai multe locuri în care trebuie să-i trimitem clientului un array de prezentări, așa că definim întâi o metodă ajutătoare care construiește un astfel de array și include un header `ETag` în răspuns.

```javascript
SkillShareServer.prototype.talkResponse = function() {
  let talks = Object.keys(this.talks)
    .map(title => this.talks[title]);
  return {
    body: JSON.stringify(talks),
    headers: {"Content-Type": "application/json",
              "ETag": `"${this.version}"`,
              "Cache-Control": "no-store"}
  };
};
```

Handlerul în sine trebuie să se uite la headerele cererii ca să vadă dacă sunt prezente headerele `If-None-Match` și `Prefer`. Node păstrează headerele, ale căror nume sunt definite ca nefăcând diferența între litere mari și mici, sub numele lor scrise cu litere mici.

```javascript
router.add("GET", /^\/talks$/, async (server, request) => {
  let tag = /"(.*)"/.exec(request.headers["if-none-match"]);
  let wait = /\bwait=(\d+)/.exec(request.headers["prefer"]);
  if (!tag || tag[1] != server.version) {
    return server.talkResponse();
  } else if (!wait) {
    return {status: 304};
  } else {
    return server.waitForChanges(Number(wait[1]));
  }
});
```

Dacă nu s-a dat nicio etichetă sau s-a dat o etichetă care nu se potrivește cu versiunea curentă a serverului, handlerul răspunde cu lista de prezentări. Dacă cererea e condiționată și prezentările nu s-au schimbat, ne uităm la headerul `Prefer` ca să vedem dacă trebuie să amânăm răspunsul sau să răspundem imediat.

Funcțiile callback pentru cererile amânate sunt păstrate în array-ul `waiting` al serverului, ca să poată fi anunțate când se întâmplă ceva. Metoda `waitForChanges` setează și un timer, imediat, care să răspundă cu starea 304 când cererea a așteptat destul.

```javascript
SkillShareServer.prototype.waitForChanges = function(time) {
  return new Promise(resolve => {
    this.waiting.push(resolve);
    setTimeout(() => {
      if (!this.waiting.includes(resolve)) return;
      this.waiting = this.waiting.filter(r => r != resolve);
      resolve({status: 304});
    }, time * 1000);
  });
};
```

Înregistrarea unei schimbări cu `updated` mărește proprietatea `version` și trezește toate cererile în așteptare.

```javascript
SkillShareServer.prototype.updated = function() {
  this.version++;
  let response = this.talkResponse();
  this.waiting.forEach(resolve => resolve(response));
  this.waiting = [];
};
```

Cu asta am terminat codul serverului. Dacă creăm o instanță de `SkillShareServer` și o pornim pe portul 8000, serverul HTTP rezultat servește fișiere din subdirectorul `public`, alături de o interfață de gestionare a prezentărilor sub URL-ul `/talks`.

```javascript
new SkillShareServer({}).start(8000);
```

## Clientul {#the-client}

Partea de client a site-ului de schimb de cunoștințe e formată din trei fișiere: o pagină HTML mititică, o foaie de stil și un fișier JavaScript.

### HTML {#html}

E o convenție foarte răspândită ca serverele web să încerce să servească un fișier numit `index.html` atunci când se face o cerere direct la o cale care corespunde unui director. Modulul de server de fișiere pe care îl folosim, `serve-static`, suportă această convenție. Când se face o cerere la calea `/`, serverul caută fișierul `./public/index.html` (`./public` fiind rădăcina pe care i-am dat-o) și returnează acel fișier, dacă îl găsește.

Așadar, dacă vrem să apară o pagină când un browser e îndreptat spre serverul nostru, ar trebui s-o punem în `public/index.html`. Acesta e fișierul nostru index:

```html
<!doctype html>
<meta charset="utf-8">
<title>Skill Sharing</title>
<link rel="stylesheet" href="skillsharing.css">

<h1>Skill Sharing</h1>

<script src="skillsharing_client.js"></script>
```

Fișierul definește titlul documentului și include o foaie de stil, care definește câteva stiluri ca, printre altele, să existe ceva spațiu între prezentări. Apoi adaugă un titlu în partea de sus a paginii și încarcă scriptul care conține aplicația de pe partea de client.

### Acțiuni {#actions}

Starea aplicației constă din lista de prezentări și numele utilizatorului, iar noi o vom păstra într-un obiect `{talks, user}`. Nu lăsăm interfața cu utilizatorul să manipuleze direct starea sau să trimită cereri HTTP. În schimb, ea poate emite *acțiuni*, care descriu ce încearcă să facă utilizatorul.

Funcția `handleAction` primește o astfel de acțiune și o pune în practică. Pentru că actualizările noastre de stare sunt atât de simple, schimbările de stare sunt tratate în aceeași funcție.

```javascript
function handleAction(state, action) {
  if (action.type == "setUser") {
    localStorage.setItem("userName", action.user);
    return {...state, user: action.user};
  } else if (action.type == "setTalks") {
    return {...state, talks: action.talks};
  } else if (action.type == "newTalk") {
    fetchOK(talkURL(action.title), {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        presenter: state.user,
        summary: action.summary
      })
    }).catch(reportError);
  } else if (action.type == "deleteTalk") {
    fetchOK(talkURL(action.talk), {method: "DELETE"})
      .catch(reportError);
  } else if (action.type == "newComment") {
    fetchOK(talkURL(action.talk) + "/comments", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        author: state.user,
        message: action.message
      })
    }).catch(reportError);
  }
  return state;
}
```

Vom păstra numele utilizatorului în `localStorage`, ca să poată fi refăcut când se încarcă pagina.

Acțiunile care au nevoie de server fac cereri prin rețea, cu `fetch`, la interfața HTTP descrisă mai devreme. Folosim o funcție înveliș, `fetchOK`, care are grijă ca promise-ul returnat să fie respins când serverul returnează un cod de eroare.

```javascript
function fetchOK(url, options) {
  return fetch(url, options).then(response => {
    if (response.status < 400) return response;
    else throw new Error(response.statusText);
  });
}
```

Funcția ajutătoare aceasta e folosită ca să construim un URL pentru prezentarea cu un anumit titlu.

```javascript
function talkURL(title) {
  return "talks/" + encodeURIComponent(title);
}
```

Când cererea eșuează, nu vrem ca pagina noastră să stea pur și simplu acolo fără să facă nimic și fără nicio explicație. Funcția numită `reportError`, pe care am folosit-o ca handler pentru `catch`, îi arată utilizatorului o fereastră de dialog simplistă, ca să-i spună că ceva n-a mers.

```javascript
function reportError(error) {
  alert(String(error));
}
```

### Randarea componentelor {#rendering-components}

Vom folosi o abordare asemănătoare cu cea din [Capitolul 19](project-a-pixel-art-editor.md), împărțind aplicația în componente. Dar, pentru că unele componente fie nu trebuie actualizate niciodată, fie sunt redesenate mereu complet când sunt actualizate, pe acelea le vom defini nu ca clase, ci ca funcții care returnează direct un nod DOM. De exemplu, iată o componentă care arată câmpul în care utilizatorul își poate scrie numele:

```javascript
function renderUserField(name, dispatch) {
  return elt("label", {}, "Your name: ", elt("input", {
    type: "text",
    value: name,
    onchange(event) {
      dispatch({type: "setUser", user: event.target.value});
    }
  }));
}
```

Funcția `elt` folosită ca să construim elemente DOM e cea pe care am folosit-o în [Capitolul 19](project-a-pixel-art-editor.md).

O funcție asemănătoare e folosită ca să randăm prezentările, care includ o listă de comentarii și un formular pentru adăugarea unui comentariu nou.

```javascript
function renderTalk(talk, dispatch) {
  return elt(
    "section", {className: "talk"},
    elt("h2", null, talk.title, " ", elt("button", {
      type: "button",
      onclick() {
        dispatch({type: "deleteTalk", talk: talk.title});
      }
    }, "Delete")),
    elt("div", null, "by ",
        elt("strong", null, talk.presenter)),
    elt("p", null, talk.summary),
    ...talk.comments.map(renderComment),
    elt("form", {
      onsubmit(event) {
        event.preventDefault();
        let form = event.target;
        dispatch({type: "newComment",
                  talk: talk.title,
                  message: form.elements.comment.value});
        form.reset();
      }
    }, elt("input", {type: "text", name: "comment"}), " ",
       elt("button", {type: "submit"}, "Add comment")));
}
```

Handlerul pentru evenimentul `"submit"` apelează `form.reset` ca să golească conținutul formularului după ce creează o acțiune `"newComment"`.

Când creezi bucăți de DOM moderat de complexe, stilul acesta de programare începe să arate destul de dezordonat. Ca să evite asta, oamenii folosesc adesea un *limbaj de template-uri* (templating language), care îți permite să-ți scrii interfața ca pe un fișier HTML cu câteva marcaje speciale, care arată unde vin elementele dinamice. Sau folosesc *JSX*, un dialect nestandard de JavaScript, care îți permite să scrii în program ceva foarte apropiat de taguri HTML, ca și cum ar fi expresii JavaScript. Ambele abordări folosesc unelte în plus ca să preproceseze codul înainte să poată fi rulat, lucru pe care îl vom evita în capitolul acesta.

Comentariile sunt simplu de randat.

```javascript
function renderComment(comment) {
  return elt("p", {className: "comment"},
             elt("strong", null, comment.author),
             ": ", comment.message);
}
```

În final, formularul pe care utilizatorul îl poate folosi ca să creeze o prezentare nouă e randat așa:

```javascript
function renderTalkForm(dispatch) {
  let title = elt("input", {type: "text"});
  let summary = elt("input", {type: "text"});
  return elt("form", {
    onsubmit(event) {
      event.preventDefault();
      dispatch({type: "newTalk",
                title: title.value,
                summary: summary.value});
      event.target.reset();
    }
  }, elt("h3", null, "Submit a Talk"),
     elt("label", null, "Title: ", title),
     elt("label", null, "Summary: ", summary),
     elt("button", {type: "submit"}, "Submit"));
}
```

### Polling {#polling}

Ca să pornim aplicația, avem nevoie de lista curentă de prezentări. Pentru că încărcarea inițială e strâns legată de procesul de long polling (`ETag`-ul de la încărcare trebuie folosit la polling), vom scrie o funcție care tot întreabă serverul de `/talks` și apelează o funcție callback când e disponibil un set nou de prezentări.

```javascript
async function pollTalks(update) {
  let tag = undefined;
  for (;;) {
    let response;
    try {
      response = await fetchOK("/talks", {
        headers: tag && {"If-None-Match": tag,
                         "Prefer": "wait=90"}
      });
    } catch (e) {
      console.log("Request failed: " + e);
      await new Promise(resolve => setTimeout(resolve, 500));
      continue;
    }
    if (response.status == 304) continue;
    tag = response.headers.get("ETag");
    update(await response.json());
  }
}
```

E o funcție `async`, ca să fie mai ușor de făcut bucla și așteptarea cererii. Rulează o buclă infinită care, la fiecare iterație, ia lista de prezentări, fie normal, fie, dacă nu e prima cerere, cu headerele incluse care o transformă într-o cerere de long polling.

Când o cerere eșuează, funcția așteaptă puțin și apoi încearcă din nou. Așa, dacă îți dispare conexiunea la rețea o vreme și apoi revine, aplicația își poate reveni și poate continua să se actualizeze. Promise-ul rezolvat prin `setTimeout` e un mod de a forța funcția `async` să aștepte.

Când serverul dă înapoi un răspuns 304, înseamnă că o cerere de long polling a expirat, așa că funcția ar trebui doar să pornească imediat următoarea cerere. Dacă răspunsul e un răspuns 200 normal, corpul lui e citit ca JSON și dat funcției callback, iar valoarea headerului `ETag` e păstrată pentru următoarea iterație.

### Aplicația {#the-application}

Componenta următoare leagă toată interfața cu utilizatorul:

```javascript
class SkillShareApp {
  constructor(state, dispatch) {
    this.dispatch = dispatch;
    this.talkDOM = elt("div", {className: "talks"});
    this.dom = elt("div", null,
                   renderUserField(state.user, dispatch),
                   this.talkDOM,
                   renderTalkForm(dispatch));
    this.syncState(state);
  }

  syncState(state) {
    if (state.talks != this.talks) {
      this.talkDOM.textContent = "";
      for (let talk of state.talks) {
        this.talkDOM.appendChild(
          renderTalk(talk, this.dispatch));
      }
      this.talks = state.talks;
    }
  }
}
```

Când se schimbă prezentările, componenta aceasta le redesenează pe toate. E simplu, dar și risipitor. Vom reveni la asta în exerciții.

Putem porni aplicația așa:

```javascript
function runApp() {
  let user = localStorage.getItem("userName") || "Anon";
  let state, app;
  function dispatch(action) {
    state = handleAction(state, action);
    app.syncState(state);
  }

  pollTalks(talks => {
    if (!app) {
      state = {user, talks};
      app = new SkillShareApp(state, dispatch);
      document.body.appendChild(app.dom);
    } else {
      dispatch({type: "setTalks", talks});
    }
  }).catch(reportError);
}

runApp();
```

Dacă pornești serverul și deschizi una lângă alta două ferestre de browser pentru [*http://localhost:8000*](http://localhost:8000/), poți vedea că acțiunile pe care le faci într-o fereastră se văd imediat în cealaltă.

## Exerciții {#exercises}

Exercițiile următoare presupun modificarea sistemului definit în capitolul acesta. Ca să lucrezi la ele, asigură-te că ai descărcat codul ([*https://eloquentjavascript.net/code/skillsharing.zip*](https://eloquentjavascript.net/code/skillsharing.zip)), ai instalat Node ([*https://nodejs.org*](https://nodejs.org)) și ai instalat dependența proiectului cu `npm install`.

### Persistența pe disc {#disk-persistence}

Serverul de schimb de cunoștințe își ține datele doar în memorie. Asta înseamnă că atunci când crapă sau e repornit din orice motiv, toate prezentările și comentariile se pierd.

Extinde serverul astfel încât să salveze pe disc datele despre prezentări și să le reîncarce automat când e repornit. Nu-ți face griji pentru eficiență. Fă cel mai simplu lucru care funcționează.

> [!TIP] Indicii
>
> Cea mai simplă soluție la care mă pot gândi e să codifici tot obiectul `talks` ca JSON și să-l arunci într-un fișier cu `writeFile`. Există deja o metodă (`updated`) care e apelată de fiecare dată când se schimbă datele serverului. Ea poate fi extinsă ca să scrie datele noi pe disc.
>
> Alege un nume de fișier, de exemplu `./talks.json`. Când pornește serverul, poate încerca să citească acel fișier cu `readFile` și, dacă reușește, serverul poate folosi conținutul fișierului ca date de pornire.

### Câmpul de comentariu care se golește {#comment-field-resets}

Redesenarea în bloc a prezentărilor merge destul de bine, pentru că de obicei nu poți face diferența dintre un nod DOM și înlocuitorul lui identic. Dar există excepții. Dacă începi să scrii ceva în câmpul de comentariu al unei prezentări într-o fereastră de browser și apoi, în alta, adaugi un comentariu la acea prezentare, câmpul din prima fereastră va fi redesenat, pierzându-și și conținutul, și focusul.

Când mai mulți oameni adaugă comentarii în același timp, asta ar fi enervant. Poți găsi o cale s-o rezolvi?

> [!TIP] Indicii
>
> Probabil cel mai bun mod de a face asta e să transformi componenta de prezentare într-un obiect, cu o metodă `syncState`, ca să poată fi actualizată pentru a arăta o versiune modificată a prezentării. În funcționarea normală, singurul fel în care se poate schimba o prezentare e prin adăugarea de comentarii noi, așa că metoda `syncState` poate fi relativ simplă.
>
> Partea grea e că, atunci când vine o listă de prezentări schimbată, trebuie să împăcăm lista existentă de componente DOM cu prezentările din lista nouă, ștergând componentele a căror prezentare a fost ștearsă și actualizând componentele a căror prezentare s-a schimbat.
>
> Ca să faci asta, ar putea fi util să ții o structură de date care păstrează componentele de prezentare sub titlurile prezentărilor, ca să-ți dai ușor seama dacă există o componentă pentru o anumită prezentare. Poți apoi să faci o buclă peste noul array de prezentări și, pentru fiecare dintre ele, fie să sincronizezi o componentă existentă, fie să creezi una nouă. Ca să ștergi componentele pentru prezentările șterse, va trebui să faci o buclă și peste componente și să verifici dacă prezentările corespunzătoare mai există.

[Rulează exemplele online](https://eloquentjavascript.net/21_skillsharing.html)
