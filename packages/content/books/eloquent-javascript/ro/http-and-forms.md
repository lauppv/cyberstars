# HTTP și formulare {#http-and-forms}

> Ce le era adesea greu oamenilor să înțeleagă la acest design era că nu exista nimic altceva dincolo de URL-uri, HTTP și HTML. Nu exista un calculator central care să „controleze” webul, nicio rețea unică pe care să funcționeze aceste protocoale, nici măcar vreo organizație undeva care să „conducă” Webul. Webul nu era un „lucru” fizic care exista într-un anumit „loc”. Era un „spațiu” în care informația putea exista.
>
> Tim Berners-Lee

![Ilustrație cu un formular web de înregistrare pe un sul de pergament](pictures/chapter_picture_18.jpg)

Hypertext Transfer Protocol, prezentat în [Capitolul 13](javascript-and-the-browser.md#the-web), e mecanismul prin care se cer și se oferă date pe World Wide Web. Capitolul acesta descrie protocolul mai în detaliu și explică felul în care JavaScriptul din browser are acces la el.

## Protocolul {#the-protocol}

Dacă scrii *eloquentjavascript.net/18_http.html* în bara de adrese a browserului, browserul caută întâi adresa serverului asociat cu *eloquentjavascript.net* și încearcă să deschidă o conexiune TCP cu el pe portul 80, portul implicit pentru traficul HTTP. Dacă serverul există și acceptă conexiunea, browserul ar putea trimite ceva de felul acesta:

```http
GET /18_http.html HTTP/1.1
Host: eloquentjavascript.net
User-Agent: Your browser's name
```

Apoi serverul răspunde, prin aceeași conexiune.

```http
HTTP/1.1 200 OK
Content-Length: 87320
Content-Type: text/html
Last-Modified: Fri, 13 Oct 2023 10:05:41 GMT

<!doctype html>
... the rest of the document
```

Browserul ia partea din răspuns de după linia goală, *corpul* lui (a nu se confunda cu tagul HTML `<body>`), și o afișează ca document HTML.

Informația trimisă de client se numește *cerere*. Începe cu linia aceasta:

```http
GET /18_http.html HTTP/1.1
```

Primul cuvânt e *metoda* cererii. `GET` înseamnă că vrem să *obținem* resursa indicată. Alte metode des folosite sunt `DELETE`, ca să ștergi o resursă, `PUT`, ca s-o creezi sau s-o înlocuiești, și `POST`, ca să-i trimiți informații. Observă că serverul nu e obligat să îndeplinească orice cerere primește. Dacă te duci la un site oarecare și îi spui să-și facă `DELETE` la pagina principală, probabil că va refuza.

Partea de după numele metodei e calea *resursei* la care se referă cererea. În cazul cel mai simplu, o resursă e pur și simplu un fișier de pe server, dar protocolul nu cere asta. O resursă poate fi orice poate fi transferat *ca și cum* ar fi un fișier. Multe servere generează răspunsurile pe loc, când sunt cerute. De exemplu, dacă deschizi [*https://github.com/marijnh*](https://github.com/marijnh), serverul caută în baza lui de date un utilizator numit „marijnh” și, dacă găsește unul, va genera o pagină de profil pentru acel utilizator.

După calea resursei, prima linie a cererii pomenește `HTTP/1.1`, ca să arate ce versiune a protocolului HTTP folosește.

În practică, multe site-uri folosesc versiunea 2 a HTTP, care are aceleași concepte ca versiunea 1.1, dar e mult mai complicată, ca să poată fi mai rapidă. Browserele trec automat la versiunea potrivită a protocolului când vorbesc cu un anumit server, iar rezultatul unei cereri e același, oricare ar fi versiunea folosită. Pentru că versiunea 1.1 e mai directă și te poți juca mai ușor cu ea, pe ea o vom folosi ca să ilustrăm protocolul.

Răspunsul serverului începe și el cu o versiune, urmată de starea răspunsului, întâi ca un cod de stare din trei cifre și apoi ca un string pe care îl poate citi un om.

```http
HTTP/1.1 200 OK
```

Codurile de stare care încep cu 2 arată că cererea a reușit. Codurile care încep cu 4 înseamnă că ceva nu era în regulă cu cererea. Cel mai faimos cod de stare HTTP e probabil 404, care înseamnă că resursa nu a putut fi găsită. Codurile care încep cu 5 înseamnă că a apărut o eroare pe server și nu cererea e de vină.

Prima linie a unei cereri sau a unui răspuns poate fi urmată de oricâte *headere*. Acestea sunt linii de forma `name: value` care dau informații în plus despre cerere sau răspuns. Headerele acestea făceau parte din răspunsul din exemplu:

```text
Content-Length: 87320
Content-Type: text/html
Last-Modified: Fri, 13 Oct 2023 10:05:41 GMT
```

Ele ne spun mărimea și tipul documentului din răspuns. În cazul acesta, e un document HTML de 87.320 de octeți. Ne spun și când a fost modificat ultima dată documentul.

Clientul și serverul sunt liberi să decidă ce headere pun în cererile sau răspunsurile lor. Dar unele dintre ele sunt necesare ca lucrurile să funcționeze. De exemplu, fără un header `Content-Type` în răspuns, browserul nu va ști cum să afișeze documentul.

După headere, atât cererile, cât și răspunsurile pot avea o linie goală urmată de un corp, care conține documentul propriu-zis care se trimite. Cererile `GET` și `DELETE` nu trimit date, dar cererile `PUT` și `POST` trimit. Unele tipuri de răspuns, cum ar fi răspunsurile de eroare, nu au nevoie nici ele de corp.

## Browserele și HTTP {#browsers-and-http}

Cum am văzut, un browser face o cerere când introducem un URL în bara lui de adrese. Când pagina HTML care rezultă face referire la alte fișiere, cum ar fi imagini și fișiere JavaScript, le aduce și pe acestea.

Un site moderat de complicat poate include ușor între 10 și 200 de resurse. Ca să le poată aduce repede, browserele fac mai multe cereri `GET` în același timp, în loc să aștepte răspunsurile unul câte unul.

Paginile HTML pot include *formulare*, care îi permit utilizatorului să completeze informații și să le trimită serverului. Acesta e un exemplu de formular:

```html
<form method="GET" action="example/message.html">
  <p>Name: <input type="text" name="name"></p>
  <p>Message:<br><textarea name="message"></textarea></p>
  <p><button type="submit">Send</button></p>
</form>
```

Codul acesta descrie un formular cu două câmpuri: unul mic, care cere un nume, și unul mai mare, în care scrii un mesaj. Când apeși butonul Send, formularul e *trimis*, adică conținutul câmpurilor lui e împachetat într-o cerere HTTP, iar browserul navighează la rezultatul acelei cereri.

Când atributul `method` al elementului `<form>` e `GET` (sau lipsește), informația din formular e adăugată la sfârșitul URL-ului din `action` ca *query string*. Browserul ar putea face o cerere la acest URL:

```text
GET /example/message.html?name=Jean&message=Yes%3F HTTP/1.1
```

Semnul întrebării marchează sfârșitul părții de cale a URL-ului și începutul interogării. E urmat de perechi de nume și valori, care corespund atributului `name` al elementelor câmp din formular și, respectiv, conținutului acelor elemente. Caracterul ampersand (`&`) e folosit ca să despartă perechile.

Mesajul propriu-zis codificat în URL e „Yes?”, dar semnul întrebării e înlocuit cu un cod ciudat. Unele caractere din query string trebuie escapate. Semnul întrebării, reprezentat ca `%3F`, e unul dintre ele. Pare să existe o regulă nescrisă că fiecare format are nevoie de propriul fel de a escapa caracterele. Acesta, numit *codificare URL*, folosește un semn de procent urmat de două cifre hexazecimale (în baza 16) care codifică codul caracterului. În cazul acesta, 3F, adică 63 în notație zecimală, e codul caracterului semnul întrebării. JavaScript oferă funcțiile `encodeURIComponent` și `decodeURIComponent` ca să codifici și să decodifici acest format.

```javascript
console.log(encodeURIComponent("Yes?"));
// → Yes%3F
console.log(decodeURIComponent("Yes%3F"));
// → Yes?
```

Dacă schimbăm la `POST` atributul `method` al formularului HTML din exemplul de mai devreme, cererea HTTP făcută ca să trimită formularul va folosi metoda `POST` și va pune query stringul în corpul cererii, în loc să-l adauge la URL.

```http
POST /example/message.html HTTP/1.1
Content-length: 24
Content-type: application/x-www-form-urlencoded

name=Jean&message=Yes%3F
```

Cererile `GET` ar trebui folosite pentru cereri care nu au efecte secundare, ci doar cer informații. Cererile care schimbă ceva pe server, de exemplu crearea unui cont nou sau postarea unui mesaj, ar trebui exprimate cu alte metode, cum ar fi `POST`. Programele de pe partea clientului, cum e un browser, știu că nu trebuie să facă orbește cereri `POST`, dar fac adesea, de la sine, cereri `GET`, de exemplu ca să aducă dinainte o resursă de care cred că utilizatorul va avea nevoie în curând.

Vom reveni la formulare și la felul în care lucrezi cu ele din JavaScript [mai târziu în capitol](#form-fields).

## Fetch {#fetch}

Interfața prin care JavaScriptul din browser poate face cereri HTTP se numește `fetch`.

```javascript
fetch("example/data.txt").then(response => {
  console.log(response.status);
  // → 200
  console.log(response.headers.get("Content-Type"));
  // → text/plain
});
```

Apelul la `fetch` returnează un promise care se rezolvă cu un obiect `Response` ce conține informații despre răspunsul serverului, cum ar fi codul de stare și headerele. Headerele sunt învelite într-un obiect asemănător cu un `Map`, care nu face diferența între litere mari și mici la cheile lui (numele headerelor), pentru că numele headerelor nu ar trebui să țină cont de asta. Asta înseamnă că `headers.get("Content-Type")` și `headers.get("content-TYPE")` vor returna aceeași valoare.

Observă că promise-ul returnat de `fetch` se rezolvă cu succes chiar dacă serverul a răspuns cu un cod de eroare. Poate fi și respins, dacă apare o eroare de rețea sau dacă serverul căruia îi e adresată cererea nu poate fi găsit.

Primul argument al lui `fetch` e URL-ul care trebuie cerut. Când acel URL nu începe cu numele unui protocol (cum ar fi *http:*), e tratat ca *relativ*, adică e interpretat relativ la documentul curent. Când începe cu o bară oblică (/), înlocuiește calea curentă, adică partea de după numele serverului. Când nu începe așa, partea din calea curentă până la ultima bară oblică, inclusiv aceasta, e pusă în fața URL-ului relativ.

Ca să ajungi la conținutul propriu-zis al unui răspuns, poți folosi metoda lui `text`. Pentru că promise-ul de la început e rezolvat imediat ce s-au primit headerele răspunsului și pentru că citirea corpului răspunsului ar putea dura ceva mai mult, metoda aceasta returnează iar un promise.

```javascript
fetch("example/data.txt")
  .then(resp => resp.text())
  .then(text => console.log(text));
// → This is the content of data.txt
```

O metodă asemănătoare, numită `json`, returnează un promise care se rezolvă cu valoarea pe care o obții când parsezi corpul ca JSON sau care e respins dacă nu e JSON valid.

Implicit, `fetch` folosește metoda `GET` ca să facă cererea și nu include un corp al cererii. O poți configura altfel dându-i ca al doilea argument un obiect cu opțiuni în plus. De exemplu, cererea aceasta încearcă să șteargă `example/data.txt`:

```javascript
fetch("example/data.txt", {method: "DELETE"}).then(resp => {
  console.log(resp.status);
  // → 405
});
```

Codul de stare 405 înseamnă „metodă nepermisă” (method not allowed), felul unui server HTTP de a spune „Mă tem că nu pot face asta”.

Ca să adaugi un corp al cererii la o cerere `PUT` sau `POST`, poți include opțiunea `body`. Ca să setezi headere, există opțiunea `headers`. De exemplu, cererea aceasta include un header `Range`, care îi cere serverului să returneze doar o parte dintr-un document.

```javascript
fetch("example/data.txt", {headers: {Range: "bytes=8-19"}})
  .then(resp => resp.text())
  .then(console.log);
// → the content
```

Browserul adaugă automat câteva headere la cerere, cum ar fi „Host” și cele de care serverul are nevoie ca să-și dea seama de mărimea corpului. Dar e adesea util să-ți adaugi propriile headere, ca să incluzi lucruri cum ar fi informații de autentificare sau ca să-i spui serverului în ce format de fișier ai vrea să primești răspunsul.

## Sandboxing pentru HTTP {#http-sandboxing}

Cererile HTTP făcute din scripturile paginilor web ridică iar probleme de securitate. Persoana care controlează scriptul s-ar putea să nu aibă aceleași interese ca persoana pe al cărei calculator rulează. Mai precis, dacă vizitez *themafia.org*, nu vreau ca scripturile lui să poată face o cerere la *mybank.com*, folosind informații de identificare din browserul meu, cu instrucțiuni să-mi transfere toți banii în altă parte.

Din acest motiv, browserele ne protejează și nu le permit scripturilor să facă cereri HTTP către alte domenii (nume ca *themafia.org* și *mybank.com*).

Asta poate fi o problemă enervantă când construiești sisteme care vor să acceseze mai multe domenii din motive legitime. Din fericire, serverele pot include în răspuns un header ca acesta, ca să-i spună explicit browserului că e în regulă ca cererea să vină de pe alt domeniu:

```text
Access-Control-Allow-Origin: *
```

## Să prețuim HTTP-ul {#appreciating-http}

Când construiești un sistem care are nevoie de comunicare între un program JavaScript care rulează în browser (pe partea clientului) și un program de pe un server (pe partea serverului), există mai multe feluri diferite de a modela această comunicare.

Un model des folosit e cel al *apelurilor de proceduri la distanță* (remote procedure calls). În acest model, comunicarea urmează tiparele apelurilor obișnuite de funcții, doar că funcția rulează de fapt pe altă mașină. Ca s-o apelezi, faci o cerere către server care include numele funcției și argumentele. Răspunsul la acea cerere conține valoarea returnată.

Când gândești în termeni de apeluri de proceduri la distanță, HTTP e doar un vehicul pentru comunicare și, foarte probabil, vei scrie un strat de abstractizare care îl ascunde complet.

O altă abordare e să-ți construiești comunicarea în jurul conceptului de resurse și metode HTTP. În loc de o procedură la distanță numită `addUser`, folosești o cerere `PUT` către `/users/larry`. În loc să codifici proprietățile acelui utilizator în argumentele funcției, definești un format de document JSON (sau folosești un format existent) care reprezintă un utilizator. Corpul cererii `PUT` care creează o resursă nouă e atunci un astfel de document. O resursă e adusă făcând o cerere `GET` la URL-ul resursei (de exemplu, `/users/larry`), care returnează iar documentul ce reprezintă resursa.

A doua abordare face mai ușoară folosirea unora dintre facilitățile oferite de HTTP, cum ar fi suportul pentru cache-uirea resurselor (păstrarea unei copii a resursei la client, pentru acces rapid). Conceptele folosite în HTTP, care sunt bine gândite, pot oferi un set util de principii în jurul cărora să-ți proiectezi interfața serverului.

## Securitate și HTTPS {#security-and-https}

Datele care circulă prin internet tind să urmeze un drum lung și periculos. Ca să ajungă la destinație, trebuie să sară prin tot felul de locuri, de la hotspoturile Wi-Fi din cafenele la rețele controlate de diverse companii și state. În orice punct de pe drum, pot fi inspectate sau chiar modificate.

Dacă e important ca ceva să rămână secret, cum ar fi parola contului tău de email, sau să ajungă la destinație nemodificat, cum ar fi numărul contului în care transferi bani prin site-ul băncii tale, HTTP-ul simplu nu e destul de bun.

Protocolul HTTP securizat, folosit pentru URL-urile care încep cu *https://*, învelește traficul HTTP într-un fel care îl face mai greu de citit și de modificat. Înainte să schimbe date, clientul verifică dacă serverul e cine pretinde că e, cerându-i să dovedească faptul că are un certificat criptografic emis de o autoritate de certificare pe care browserul o recunoaște. Apoi, toate datele care trec prin conexiune sunt criptate într-un fel care ar trebui să împiedice interceptarea și modificarea lor.

Așadar, când funcționează cum trebuie, HTTPS-ul îi împiedică pe alții să se dea drept site-ul cu care încerci să vorbești *și* să-ți spioneze comunicarea. Nu e perfect și au existat diverse incidente în care HTTPS-ul a dat greș din cauza certificatelor falsificate sau furate și a programelor stricate, dar e *mult* mai sigur decât HTTP-ul simplu.

## Câmpurile de formular {#form-fields}

Formularele au fost gândite la început pentru webul de dinainte de JavaScript, ca să le permită site-urilor să trimită într-o cerere HTTP informațiile trimise de utilizator. Acest design presupune că interacțiunea cu serverul se face mereu navigând la o pagină nouă.

Totuși, elementele de formular fac parte din DOM, ca restul paginii, iar elementele DOM care reprezintă câmpuri de formular au o serie de proprietăți și evenimente care nu există la alte elemente. Acestea fac posibil să inspectezi și să controlezi astfel de câmpuri de input din programe JavaScript și să faci lucruri ca adăugarea de funcționalități noi unui formular sau folosirea formularelor și câmpurilor ca piese de construcție într-o aplicație JavaScript.

Un formular web e format din oricâte câmpuri de input grupate într-un tag `<form>`. HTML permite mai multe stiluri de câmpuri, de la simple casete de bifat (checkboxuri) pornit/oprit la meniuri derulante și câmpuri pentru introducerea de text. Cartea asta nu va încerca să discute pe larg toate tipurile de câmpuri, dar vom începe cu o privire de ansamblu.

Multe tipuri de câmpuri folosesc tagul `<input>`. Atributul `type` al acestui tag e folosit ca să alegi stilul câmpului. Iată câteva tipuri de `<input>` des folosite:

|  |  |
| --- | --- |
| `text` | Un câmp de text pe o singură linie |
| `password` | La fel ca `text`, dar ascunde textul tastat |
| `checkbox` | Un comutator pornit/oprit |
| `color` | O culoare |
| `date` | O dată din calendar |
| `radio` | (Parte dintr-un) câmp cu alegere multiplă |
| `file` | Îi permite utilizatorului să aleagă un fișier de pe calculatorul lui |

Câmpurile de formular nu trebuie neapărat să apară într-un tag `<form>`. Le poți pune oriunde într-o pagină. Astfel de câmpuri fără formular nu pot fi trimise (doar un formular întreg poate fi trimis), dar când răspundem la input cu JavaScript, de multe ori oricum nu vrem să ne trimitem câmpurile în mod obișnuit.

```html
<p><input type="text" value="abc"> (text)</p>
<p><input type="password" value="abc"> (password)</p>
<p><input type="checkbox" checked> (checkbox)</p>
<p><input type="color" value="orange"> (color)</p>
<p><input type="date" value="2023-10-13"> (date)</p>
<p><input type="radio" value="A" name="choice">
   <input type="radio" value="B" name="choice" checked>
   <input type="radio" value="C" name="choice"> (radio)</p>
<p><input type="file"> (file)</p>
```

Câmpurile create cu acest cod HTML arată așa:

![Captură de ecran cu diverse tipuri de taguri input](pictures/form_fields.png)

Interfața JavaScript pentru astfel de elemente diferă după tipul elementului.

Câmpurile de text pe mai multe linii au propriul tag, `<textarea>`, mai ales pentru că ar fi incomod să folosești un atribut ca să dai o valoare de început pe mai multe linii. Tagul `<textarea>` cere un tag de închidere `</textarea>` pereche și folosește ca text de început textul dintre cele două, în loc de atributul `value`.

```html
<textarea>
one
two
three
</textarea>
```

În sfârșit, tagul `<select>` e folosit ca să creezi un câmp care îi permite utilizatorului să aleagă dintr-un număr de opțiuni stabilite dinainte.

```html
<select>
  <option>Pancakes</option>
  <option>Pudding</option>
  <option>Ice cream</option>
</select>
```

Un astfel de câmp arată așa:

![Captură de ecran cu un câmp select](pictures/form_select.png)

De fiecare dată când se schimbă valoarea unui câmp de formular, acesta declanșează un eveniment `"change"`.

## Focusul {#focus}

Spre deosebire de majoritatea elementelor din documentele HTML, câmpurile de formular pot primi *focusul tastaturii*. Când dai click pe ele, ajungi la ele cu Tab sau le activezi în alt fel, devin elementul activ în acel moment și cel care primește ce se tastează.

Așadar, poți tasta într-un câmp de text doar când are focusul. Alte câmpuri răspund altfel la evenimentele de tastatură. De exemplu, un meniu `<select>` încearcă să treacă la opțiunea care conține textul tastat de utilizator și răspunde la tastele săgeți mutându-și selecția în sus și în jos.

Putem controla focusul din JavaScript cu metodele `focus` și `blur`. Prima mută focusul pe elementul DOM pe care e apelată, iar a doua scoate focusul. Valoarea din `document.activeElement` corespunde elementului care are focusul în acel moment.

```html
<input type="text">
<script>
  document.querySelector("input").focus();
  console.log(document.activeElement.tagName);
  // → INPUT
  document.querySelector("input").blur();
  console.log(document.activeElement.tagName);
  // → BODY
</script>
```

Pe unele pagini, se așteaptă ca utilizatorul să vrea să lucreze imediat cu un câmp de formular. JavaScriptul poate fi folosit ca să dea focusul acestui câmp când se încarcă documentul, dar HTML oferă și atributul `autofocus`, care are același efect și îi spune totodată browserului ce încercăm să obținem. Asta îi dă browserului posibilitatea să dezactiveze comportamentul când nu e potrivit, de exemplu când utilizatorul a pus focusul pe altceva.

Browserele îi permit utilizatorului să mute focusul prin document apăsând Tab, ca să treacă la următorul element care poate primi focusul, și Shift-Tab, ca să se întoarcă la elementul anterior. Implicit, elementele sunt parcurse în ordinea în care apar în document. Se poate folosi atributul `tabindex` ca să schimbi această ordine. Documentul din exemplul următor va lăsa focusul să sară de la inputul de text la butonul OK, în loc să treacă întâi prin linkul de ajutor:

```html
<input type="text" tabindex=1> <a href=".">(help)</a>
<button onclick="console.log('ok')" tabindex=2>OK</button>
```

Implicit, majoritatea tipurilor de elemente HTML nu pot primi focusul. Poți adăuga un atribut `tabindex` oricărui element ca să-l faci să poată primi focusul. Un `tabindex` de 0 face ca un element să poată primi focusul fără să schimbe ordinea focusului.

## Câmpuri dezactivate {#disabled-fields}

Toate câmpurile de formular pot fi *dezactivate* prin atributul lor `disabled`. E un atribut care poate fi dat fără valoare. Simplul fapt că e prezent dezactivează elementul.

```html
<button>I'm all right</button>
<button disabled>I'm out</button>
```

Câmpurile dezactivate nu pot primi focusul și nu pot fi schimbate, iar browserele le fac să arate gri și șterse.

![Captură de ecran cu un buton dezactivat](pictures/button_disabled.png)

Când un program e în curs de a trata o acțiune pornită de un buton sau de alt control, acțiune care ar putea cere comunicare cu serverul și deci ar putea dura ceva, poate fi o idee bună să dezactivezi controlul până se termină acțiunea. Așa, când utilizatorul își pierde răbdarea și dă iar click pe el, nu își repetă din greșeală acțiunea.

## Formularul ca întreg {#the-form-as-a-whole}

Când un câmp e cuprins într-un element `<form>`, elementul lui DOM va avea o proprietate `form` care trimite înapoi la elementul DOM al formularului. Elementul `<form>`, la rândul lui, are o proprietate numită `elements`, care conține o colecție asemănătoare cu un array cu câmpurile din interiorul lui.

Atributul `name` al unui câmp de formular stabilește felul în care îi va fi identificată valoarea când formularul e trimis. Poate fi folosit și ca nume de proprietate când accesezi proprietatea `elements` a formularului, care se poartă atât ca un obiect asemănător cu un array (accesibil după număr), cât și ca un map (accesibil după nume).

```html
<form action="example/submit.html">
  Name: <input type="text" name="name"><br>
  Password: <input type="password" name="password"><br>
  <button type="submit">Log in</button>
</form>
<script>
  let form = document.querySelector("form");
  console.log(form.elements[1].type);
  // → password
  console.log(form.elements.password.type);
  // → password
  console.log(form.elements.name.form == form);
  // → true
</script>
```

Un buton cu atributul `type` egal cu `submit` va face, când e apăsat, ca formularul să fie trimis. Apăsarea tastei Enter când un câmp de formular are focusul are același efect.

Trimiterea unui formular înseamnă de obicei că browserul navighează la pagina indicată de atributul `action` al formularului, folosind fie o cerere `GET`, fie o cerere `POST`. Dar înainte să se întâmple asta, se declanșează un eveniment `"submit"`. Poți trata acest eveniment cu JavaScript și poți împiedica acest comportament implicit apelând `preventDefault` pe obiectul eveniment.

```html
<form>
  Value: <input type="text" name="value">
  <button type="submit">Save</button>
</form>
<script>
  let form = document.querySelector("form");
  form.addEventListener("submit", event => {
    console.log("Saving value", form.elements.value.value);
    event.preventDefault();
  });
</script>
```

Interceptarea evenimentelor `"submit"` în JavaScript are diverse utilizări. Putem scrie cod care verifică dacă valorile introduse de utilizator au sens și arată imediat un mesaj de eroare în loc să trimită formularul. Sau putem dezactiva complet felul obișnuit de a trimite formularul, ca în exemplu, și putem lăsa programul nostru să se ocupe de input, eventual folosind `fetch` ca să-l trimită unui server fără să reîncarce pagina.

## Câmpuri de text {#text-fields}

Câmpurile create cu taguri `<textarea>` sau cu taguri `<input>` de tip `text` sau `password` au o interfață comună. Elementele lor DOM au o proprietate `value`, care le ține conținutul curent ca valoare string. Dacă dai acestei proprietăți alt string, se schimbă conținutul câmpului.

Proprietățile `selectionStart` și `selectionEnd` ale câmpurilor de text ne dau informații despre cursor și despre selecția din text. Când nu e nimic selectat, cele două proprietăți au același număr, care arată poziția cursorului. De exemplu, 0 indică începutul textului, iar 10 arată că cursorul e după al 10-lea caracter. Când e selectată o parte din câmp, cele două proprietăți vor fi diferite și ne vor da începutul și sfârșitul textului selectat. Ca și în `value`, se poate și scrie în aceste proprietăți.

Imaginează-ți că scrii un articol despre Khasekhemwy, ultimul faraon din Dinastia a II-a, dar ai ceva probleme cu scrierea numelui lui. Codul următor leagă de un tag `<textarea>` un handler de eveniment care, când apeși F2, inserează pentru tine stringul „Khasekhemwy”.

```html
<textarea></textarea>
<script>
  let textarea = document.querySelector("textarea");
  textarea.addEventListener("keydown", event => {
    if (event.key == "F2") {
      replaceSelection(textarea, "Khasekhemwy");
      event.preventDefault();
    }
  });
  function replaceSelection(field, word) {
    let from = field.selectionStart, to = field.selectionEnd;
    field.value = field.value.slice(0, from) + word +
                  field.value.slice(to);
    // Put the cursor after the word
    field.selectionStart = from + word.length;
    field.selectionEnd = from + word.length;
  }
</script>
```

Funcția `replaceSelection` înlocuiește partea selectată în acel moment din conținutul unui câmp de text cu cuvântul dat și apoi mută cursorul după acel cuvânt, ca utilizatorul să poată continua să tasteze.

Evenimentul `"change"` al unui câmp de text nu se declanșează de fiecare dată când se tastează ceva. Se declanșează, în schimb, când câmpul pierde focusul după ce i s-a schimbat conținutul. Ca să răspunzi imediat la schimbările dintr-un câmp de text, ar trebui să înregistrezi un handler pentru evenimentul `"input"`, care se declanșează de fiecare dată când utilizatorul tastează un caracter, șterge text sau umblă în alt fel la conținutul câmpului.

Exemplul următor arată un câmp de text și un contor care afișează lungimea curentă a textului din câmp:

```html
<input type="text"> length: <span id="length">0</span>
<script>
  let text = document.querySelector("input");
  let output = document.querySelector("#length");
  text.addEventListener("input", () => {
    output.textContent = text.value.length;
  });
</script>
```

## Checkboxuri și butoane radio {#checkboxes-and-radio-buttons}

Un câmp checkbox e un comutator cu două stări. Valoarea lui poate fi citită sau schimbată prin proprietatea `checked`, care ține o valoare booleană.

```html
<label>
  <input type="checkbox" id="purple"> Make this page purple
</label>
<script>
  let checkbox = document.querySelector("#purple");
  checkbox.addEventListener("change", () => {
    document.body.style.background =
      checkbox.checked ? "mediumpurple" : "";
  });
</script>
```

Tagul `<label>` asociază o bucată de document cu un câmp de input. Un click oriunde pe etichetă va activa câmpul, adică îi va da focusul și, dacă e un checkbox sau un buton radio, îi va schimba valoarea.

Un buton radio seamănă cu un checkbox, dar e legat implicit de celelalte butoane radio cu același atribut `name`, astfel încât doar unul dintre ele poate fi activ la un moment dat.

```html
Color:
<label>
  <input type="radio" name="color" value="orange"> Orange
</label>
<label>
  <input type="radio" name="color" value="lightgreen"> Green
</label>
<label>
  <input type="radio" name="color" value="lightblue"> Blue
</label>
<script>
  let buttons = document.querySelectorAll("[name=color]");
  for (let button of Array.from(buttons)) {
    button.addEventListener("change", () => {
      document.body.style.background = button.value;
    });
  }
</script>
```

Parantezele pătrate din interogarea CSS dată lui `querySelectorAll` sunt folosite ca să potrivească atribute. Ea selectează elementele al căror atribut `name` e `"color"`.

## Câmpuri select {#select-fields}

Câmpurile select seamănă conceptual cu butoanele radio. Și ele îi permit utilizatorului să aleagă dintr-un set de opțiuni. Dar dacă la butoanele radio aranjarea opțiunilor e sub controlul nostru, aspectul unui tag `<select>` e stabilit de browser.

Câmpurile select au și o variantă mai apropiată de o listă de checkboxuri decât de butoane radio. Când primește atributul `multiple`, un tag `<select>` îi va permite utilizatorului să aleagă oricâte opțiuni, nu doar una singură. Pe când un câmp select obișnuit e desenat ca un control *derulant* (drop-down), care arată opțiunile inactive doar când îl deschizi, un câmp cu `multiple` activat arată mai multe opțiuni deodată și îi permite utilizatorului să le activeze sau să le dezactiveze pe fiecare în parte.

Fiecare tag `<option>` are o valoare. Valoarea aceasta poate fi definită cu un atribut `value`. Când acesta nu e dat, textul din interiorul opțiunii va conta drept valoarea ei. Proprietatea `value` a unui element `<select>` reflectă opțiunea selectată în acel moment. Pentru un câmp `multiple`, totuși, proprietatea aceasta nu înseamnă mare lucru, pentru că va da valoarea doar *uneia* dintre opțiunile selectate.

Tagurile `<option>` ale unui câmp `<select>` pot fi accesate ca un obiect asemănător cu un array prin proprietatea `options` a câmpului. Fiecare opțiune are o proprietate numită `selected`, care arată dacă opțiunea e selectată în acel moment. În proprietatea aceasta se poate și scrie, ca să selectezi sau să deselectezi o opțiune.

Exemplul acesta extrage valorile selectate dintr-un câmp select `multiple` și le folosește ca să compună un număr binar din biți individuali. Ține apăsat Ctrl (sau Command pe un Mac) ca să selectezi mai multe opțiuni.

```html
<select multiple>
  <option value="1">0001</option>
  <option value="2">0010</option>
  <option value="4">0100</option>
  <option value="8">1000</option>
</select> = <span id="output">0</span>
<script>
  let select = document.querySelector("select");
  let output = document.querySelector("#output");
  select.addEventListener("change", () => {
    let number = 0;
    for (let option of Array.from(select.options)) {
      if (option.selected) {
        number += Number(option.value);
      }
    }
    output.textContent = number;
  });
</script>
```

## Câmpuri de fișier {#file-fields}

Câmpurile de fișier au fost gândite la început ca un fel de a încărca, printr-un formular, fișiere de pe calculatorul utilizatorului. În browserele moderne, ele oferă și un fel de a citi astfel de fișiere din programe JavaScript. Câmpul se poartă ca un fel de paznic. Scriptul nu poate pur și simplu să înceapă să citească fișiere private de pe calculatorul utilizatorului, dar dacă utilizatorul alege un fișier într-un astfel de câmp, browserul interpretează acțiunea ca pe o permisiune ca scriptul să citească fișierul.

Un câmp de fișier arată de obicei ca un buton cu o etichetă de felul „choose file” sau „browse”, cu informații despre fișierul ales lângă el.

```html
<input type="file">
<script>
  let input = document.querySelector("input");
  input.addEventListener("change", () => {
    if (input.files.length > 0) {
      let file = input.files[0];
      console.log("You chose", file.name);
      if (file.type) console.log("It has type", file.type);
    }
  });
</script>
```

Proprietatea `files` a unui element câmp de fișier e un obiect asemănător cu un array (încă o dată, nu un array adevărat) care conține fișierele alese în câmp. La început e gol. Motivul pentru care nu există pur și simplu o proprietate `file` e că și câmpurile de fișier suportă un atribut `multiple`, care face posibilă alegerea mai multor fișiere deodată.

Obiectele din `files` au proprietăți precum `name` (numele fișierului), `size` (mărimea fișierului în octeți, care sunt bucăți de câte 8 biți) și `type` (tipul media al fișierului, cum ar fi `text/plain` sau `image/jpeg`).

Ce nu au e o proprietate care să conțină conținutul fișierului. Ca să ajungi la el, e ceva mai complicat. Pentru că citirea unui fișier de pe disc poate dura, interfața e asincronă, ca să nu blocheze fereastra.

```html
<input type="file" multiple>
<script>
  let input = document.querySelector("input");
  input.addEventListener("change", () => {
    for (let file of Array.from(input.files)) {
      let reader = new FileReader();
      reader.addEventListener("load", () => {
        console.log("File", file.name, "starts with",
                    reader.result.slice(0, 20));
      });
      reader.readAsText(file);
    }
  });
</script>
```

Citirea unui fișier se face creând un obiect `FileReader`, înregistrând pentru el un handler pentru evenimentul `"load"` și apelând metoda lui `readAsText`, căreia îi dai fișierul pe care vrem să-l citim. Când se termină încărcarea, proprietatea `result` a cititorului conține conținutul fișierului.

Obiectele `FileReader` declanșează și un eveniment `"error"` când citirea fișierului eșuează din orice motiv. Obiectul eroare în sine va ajunge în proprietatea `error` a cititorului. Interfața aceasta a fost gândită înainte ca promise-urile să facă parte din limbaj. Ai putea s-o învelești într-un promise așa:

```javascript
function readFileText(file) {
  return new Promise((resolve, reject) => {
    let reader = new FileReader();
    reader.addEventListener(
      "load", () => resolve(reader.result));
    reader.addEventListener(
      "error", () => reject(reader.error));
    reader.readAsText(file);
  });
}
```

## Stocarea datelor pe partea clientului {#storing-data-client-side}

Paginile HTML simple, cu puțin JavaScript, pot fi un format grozav pentru „miniaplicații”, mici programe ajutătoare care automatizează treburi de bază. Legând câteva câmpuri de formular cu handlere de evenimente, poți face orice, de la conversia între centimetri și inchi până la calcularea parolelor dintr-o parolă principală și numele unui site.

Când o astfel de aplicație trebuie să țină minte ceva de la o sesiune la alta, nu poți folosi variabile JavaScript. Ele sunt aruncate de fiecare dată când se închide pagina. Ai putea pune la punct un server, să-l conectezi la internet și să lași aplicația să stocheze ceva acolo (vom vedea cum se face asta în [Capitolul 20](nodejs.md)). Dar asta înseamnă multă muncă și complexitate în plus. Uneori e de ajuns să păstrezi datele în browser.

Obiectul `localStorage` poate fi folosit ca să stochezi date într-un fel care rezistă la reîncărcarea paginii. Obiectul acesta îți permite să păstrezi valori string sub anumite nume.

```javascript
localStorage.setItem("username", "marijn");
console.log(localStorage.getItem("username"));
// → marijn
localStorage.removeItem("username");
```

O valoare din `localStorage` rămâne acolo până e suprascrisă sau ștearsă cu `removeItem`, sau până când utilizatorul își șterge datele locale.

Site-urile de pe domenii diferite primesc compartimente de stocare diferite. Asta înseamnă că datele stocate în `localStorage` de un anumit site pot fi, în principiu, citite (și suprascrise) doar de scripturile de pe același site.

Browserele impun o limită pentru mărimea datelor pe care un site le poate stoca în `localStorage`. Restricția aceasta, împreună cu faptul că umplerea hard diskurilor oamenilor cu gunoaie nu prea aduce profit, împiedică facilitatea asta să ocupe prea mult spațiu.

Codul următor face o aplicație rudimentară de notițe. Ține un set de notițe cu nume și îi permite utilizatorului să editeze notițe și să creeze altele noi.

```html
Notes: <select></select> <button>Add</button><br>
<textarea style="width: 100%"></textarea>

<script>
  let list = document.querySelector("select");
  let note = document.querySelector("textarea");

  let state;
  function setState(newState) {
    list.textContent = "";
    for (let name of Object.keys(newState.notes)) {
      let option = document.createElement("option");
      option.textContent = name;
      if (newState.selected == name) option.selected = true;
      list.appendChild(option);
    }
    note.value = newState.notes[newState.selected];

    localStorage.setItem("Notes", JSON.stringify(newState));
    state = newState;
  }
  setState(JSON.parse(localStorage.getItem("Notes")) ?? {
    notes: {"shopping list": "Carrots\nRaisins"},
    selected: "shopping list"
  });

  list.addEventListener("change", () => {
    setState({notes: state.notes, selected: list.value});
  });
  note.addEventListener("change", () => {
    let {selected} = state;
    setState({
      notes: {...state.notes, [selected]: note.value},
      selected
    });
  });
  document.querySelector("button")
    .addEventListener("click", () => {
      let name = prompt("Note name");
      if (name) setState({
        notes: {...state.notes, [name]: ""},
        selected: name
      });
    });
</script>
```

Scriptul își ia starea de început din valoarea `"Notes"` stocată în `localStorage` sau, dacă aceasta lipsește, creează o stare de exemplu care are doar o listă de cumpărături în ea. Citirea din `localStorage` a unui câmp care nu există va da `null`. Dacă îi dai `null` lui `JSON.parse`, va parsa stringul `"null"` și va returna `null`. Așadar, operatorul `??` poate fi folosit ca să dai o valoare implicită într-o situație ca aceasta.

Metoda `setState` are grijă ca DOM-ul să arate o anumită stare și stochează noua stare în `localStorage`. Handlerele de evenimente apelează această funcție ca să treacă la o stare nouă.

Sintaxa `...` din exemplu e folosită ca să creeze un obiect nou care e o clonă a vechiului `state.notes`, dar cu o proprietate adăugată sau suprascrisă. Folosește sintaxa spread ca să adauge întâi proprietățile din obiectul vechi și apoi să seteze o proprietate nouă. Notația cu paranteze pătrate din literalul de obiect e folosită ca să creeze o proprietate al cărei nume se bazează pe o valoare dinamică.

Mai există un obiect, asemănător cu `localStorage`, numit `sessionStorage`. Diferența dintre cele două e că conținutul lui `sessionStorage` e uitat la sfârșitul fiecărei *sesiuni*, ceea ce, pentru majoritatea browserelor, înseamnă de fiecare dată când se închide browserul.

## Rezumat {#summary}

În capitolul acesta am discutat cum funcționează protocolul HTTP. Un *client* trimite o cerere, care conține o metodă (de obicei `GET`) și o cale care identifică o resursă. *Serverul* decide apoi ce să facă cu cererea și răspunde cu un cod de stare și un corp al răspunsului. Atât cererile, cât și răspunsurile pot conține headere care dau informații în plus.

Interfața prin care JavaScriptul din browser poate face cereri HTTP se numește `fetch`. O cerere arată așa:

```javascript
fetch("/18_http.html").then(r => r.text()).then(text => {
  console.log(`The page starts with ${text.slice(0, 15)}`);
});
```

Browserele fac cereri `GET` ca să aducă resursele necesare pentru afișarea unei pagini web. O pagină poate conține și formulare, care permit ca informațiile introduse de utilizator să fie trimise ca cerere pentru o pagină nouă când formularul e trimis.

HTML poate reprezenta diverse tipuri de câmpuri de formular, cum ar fi câmpuri de text, checkboxuri, câmpuri cu alegere multiplă și selectoare de fișiere. Astfel de câmpuri pot fi inspectate și manipulate cu JavaScript. Ele declanșează evenimentul `"change"` când sunt schimbate, declanșează evenimentul `"input"` când se tastează text și primesc evenimentele de tastatură când au focusul tastaturii. Proprietăți ca `value` (pentru câmpurile de text și select) sau `checked` (pentru checkboxuri și butoane radio) sunt folosite ca să citești sau să setezi conținutul câmpului.

Când un formular e trimis, pe el se declanșează un eveniment `"submit"`. Un handler JavaScript poate apela `preventDefault` pe acel eveniment ca să dezactiveze comportamentul implicit al browserului. Elementele câmp de formular pot apărea și în afara unui tag de formular.

Când utilizatorul a ales un fișier din sistemul lui de fișiere local într-un câmp selector de fișiere, interfața `FileReader` poate fi folosită ca să accesezi conținutul acestui fișier dintr-un program JavaScript.

Obiectele `localStorage` și `sessionStorage` pot fi folosite ca să salvezi informații într-un fel care rezistă la reîncărcarea paginii. Primul obiect salvează datele pentru totdeauna (sau până decide utilizatorul să le șteargă), iar al doilea le salvează până se închide browserul.

## Exerciții {#exercises}

### Negocierea conținutului {#content-negotiation}

Unul dintre lucrurile pe care le poate face HTTP se numește *negocierea conținutului* (content negotiation). Headerul de cerere `Accept` e folosit ca să-i spui serverului ce tip de document ar vrea clientul să primească. Multe servere ignoră acest header, dar când un server știe mai multe feluri de a codifica o resursă, se poate uita la acest header și o poate trimite pe cea pe care o preferă clientul.

URL-ul [*https://eloquentjavascript.net/author*](https://eloquentjavascript.net/author) e configurat să răspundă fie cu text simplu, fie cu HTML, fie cu JSON, după ce cere clientul. Aceste formate sunt identificate prin *tipurile media* standardizate `text/plain`, `text/html` și `application/json`.

Trimite cereri ca să aduci toate cele trei formate ale acestei resurse. Folosește proprietatea `headers` din obiectul cu opțiuni dat lui `fetch` ca să setezi headerul numit `Accept` la tipul media dorit.

La final, încearcă să ceri tipul media `application/rainbows+unicorns` și vezi ce cod de stare produce.

> [!TIP] Indicii
>
> Bazează-ți codul pe exemplele cu `fetch` de [mai devreme în capitol](#fetch).
>
> Dacă ceri un tip media inventat, vei primi un răspuns cu codul 406, „Not acceptable” (inacceptabil), care e codul pe care un server ar trebui să-l returneze când nu poate satisface headerul `Accept`.

### Un banc de lucru JavaScript {#a-javascript-workbench}

Construiește o interfață care le permite utilizatorilor să tasteze și să ruleze bucăți de cod JavaScript.

Pune lângă un câmp `<textarea>` un buton care, când e apăsat, folosește constructorul `Function` pe care l-am văzut în [Capitolul 10](modules.md#commonjs-modules) ca să învelească textul într-o funcție și s-o apeleze. Transformă valoarea returnată de funcție, sau orice eroare aruncă ea, într-un string și afișează-l sub câmpul de text.

> [!TIP] Indicii
>
> Folosește `document.querySelector` sau `document.getElementById` ca să ajungi la elementele definite în HTML-ul tău. Un handler pentru evenimentele `"click"` sau `"mousedown"` pe buton poate lua proprietatea `value` a câmpului de text și poate apela `Function` cu ea.
>
> Ai grijă să pui atât apelul la `Function`, cât și apelul la rezultatul lui într-un bloc `try`, ca să poți prinde excepțiile pe care le produce. În cazul acesta, chiar nu știm ce tip de excepție căutăm, așa că prinde tot.
>
> Proprietatea `textContent` a elementului de ieșire poate fi folosită ca să-l umpli cu un mesaj string. Sau, dacă vrei să păstrezi conținutul vechi, creează un nod de text nou cu `document.createTextNode` și adaugă-l la element. Nu uita să adaugi un caracter de linie nouă la sfârșit, ca nu toată ieșirea să apară pe o singură linie.

### Jocul vieții al lui Conway {#conways-game-of-life}

Jocul vieții al lui Conway (Conway’s Game of Life) e o simulare simplă care creează „viață” artificială pe o grilă, în care fiecare celulă e fie vie, fie nu. La fiecare generație (tură), se aplică regulile următoare:

- Orice celulă vie cu mai puțin de doi sau mai mult de trei vecini vii moare.

- Orice celulă vie cu doi sau trei vecini vii trăiește până în generația următoare.

- Orice celulă moartă cu exact trei vecini vii devine o celulă vie.

Un *vecin* e orice celulă alăturată, inclusiv cele alăturate pe diagonală.

Observă că aceste reguli se aplică întregii grile deodată, nu câte un pătrat o dată. Asta înseamnă că numărarea vecinilor se bazează pe situația de la începutul generației, iar schimbările care se întâmplă celulelor vecine în timpul acestei generații nu ar trebui să influențeze noua stare a unei celule.

Implementează acest joc folosind ce structură de date ți se pare potrivită. Folosește `Math.random` ca să umpli la început grila cu un tipar aleator. Afișeaz-o ca o grilă de câmpuri checkbox, cu un buton lângă ea care trece la generația următoare. Când utilizatorul bifează sau debifează checkboxurile, schimbările lui ar trebui incluse când se calculează generația următoare.

> [!TIP] Indicii
>
> Ca să rezolvi problema schimbărilor care au loc, conceptual, în același timp, încearcă să vezi calculul unei generații ca pe o funcție pură, care primește o grilă și produce o grilă nouă ce reprezintă tura următoare.
>
> Matricea poate fi reprezentată cu un singur array de lățime × înălțime elemente, cu valorile stocate rând cu rând, astfel încât, de exemplu, al treilea element din al cincilea rând e stocat (cu indexare de la zero) la poziția 4 × *width* + 2. Poți număra vecinii vii cu două bucle imbricate, care trec prin coordonatele alăturate în ambele dimensiuni. Ai grijă să nu numeri celule din afara câmpului și să ignori celula din centru, ai cărei vecini îi numărăm.
>
> Ca schimbările checkboxurilor să aibă efect în generația următoare, poți proceda în două feluri. Un handler de eveniment ar putea observa aceste schimbări și ar putea actualiza grila curentă ca să le reflecte, sau ai putea genera o grilă nouă din valorile checkboxurilor înainte să calculezi tura următoare.
>
> Dacă alegi să mergi pe handlere de evenimente, s-ar putea să vrei să atașezi atribute care identifică poziția căreia îi corespunde fiecare checkbox, ca să afli ușor ce celulă trebuie schimbată.
>
> Ca să desenezi grila de checkboxuri, poți fie să folosești un element `<table>` (vezi [Capitolul 14](the-document-object-model.md#build-a-table)), fie să le pui pe toate în același element și să pui elemente `<br>` (salt la linie nouă) între rânduri.

[Rulează exemplele online](https://eloquentjavascript.net/18_http.html)
