# JavaScript și browserul {#javascript-and-the-browser}

> Visul din spatele webului e un spațiu comun de informație, în care comunicăm împărtășind informații. Universalitatea lui e esențială: faptul că un link hipertext poate trimite la orice, fie că e personal, local sau global, fie că e o ciornă sau ceva foarte bine șlefuit.
>
> Tim Berners-Lee, *The World Wide Web: A Very Short Personal History* (World Wide Web: o istorie personală foarte scurtă)

![Ilustrație cu o centrală telefonică](pictures/chapter_picture_13.jpg)

Următoarele capitole ale cărții vor vorbi despre browserele web. Fără browsere n-ar exista JavaScript, sau, dacă ar exista, nimeni nu i-ar fi dat vreodată vreo atenție.

Tehnologia webului a fost descentralizată de la început, nu doar tehnic, ci și în felul în care a evoluat. Diverși producători de browsere au adăugat funcționalități noi în moduri improvizate și uneori prost gândite, care apoi, uneori, au fost adoptate și de alții și, în cele din urmă, au fost fixate în standarde.

Asta e și o binecuvântare, și un blestem. Pe de o parte, e un lucru bun ca un sistem să nu fie controlat de o autoritate centrală, ci să fie îmbunătățit de diverse părți care colaborează lejer (sau, din când în când, se dușmănesc pe față). Pe de altă parte, felul haotic în care s-a dezvoltat webul înseamnă că sistemul rezultat nu e chiar un exemplu strălucit de coerență internă. Unele părți ale lui sunt de-a dreptul confuze și prost proiectate.

## Rețelele și internetul {#networks-and-the-internet}

Rețelele de calculatoare există din anii 1950. Dacă pui cabluri între două sau mai multe calculatoare și le lași să-și trimită date înainte și înapoi prin aceste cabluri, poți face tot felul de lucruri minunate.

Dacă legarea a două mașini din aceeași clădire ne permite să facem lucruri minunate, legarea mașinilor de pe toată planeta ar trebui să fie și mai bună. Tehnologia cu care s-a început implementarea acestei viziuni a fost dezvoltată în anii 1980, iar rețeaua rezultată se numește *internet*. Și-a ținut promisiunea.

Un calculator poate folosi rețeaua asta ca să tragă cu biți spre un alt calculator. Ca din această tragere cu biți să iasă o comunicare reală, calculatoarele de la ambele capete trebuie să știe ce ar trebui să reprezinte biții. Înțelesul unui șir oarecare de biți depinde în întregime de felul lucrului pe care încearcă să-l exprime și de mecanismul de codificare folosit.

Un *protocol de rețea* descrie un stil de comunicare printr-o rețea. Există protocoale pentru trimis emailuri, pentru preluat emailuri, pentru partajat fișiere și chiar pentru controlat calculatoare care s-au întâmplat să fie infectate cu software rău intenționat.

*HyperText Transfer Protocol* (HTTP) e un protocol pentru obținerea de resurse cu nume (bucăți de informație, cum ar fi pagini web sau imagini). El cere ca partea care face cererea să înceapă cu o linie ca aceasta, care numește resursa și versiunea protocolului pe care încearcă s-o folosească:

```http
GET /index.html HTTP/1.1
```

Mai sunt multe alte reguli despre felul în care cel care cere poate include mai multe informații în cerere și despre felul în care cealaltă parte, care returnează resursa, își împachetează conținutul. Ne vom uita la HTTP ceva mai în detaliu în [Capitolul 18](http-and-forms.md).

Majoritatea protocoalelor sunt construite peste alte protocoale. HTTP tratează rețeaua ca pe un dispozitiv de tip stream, în care poți pune biți și ei ajung la destinația corectă, în ordinea corectă. Să oferi aceste garanții peste trimiterea primitivă de date pe care ți-o dă rețeaua e deja o problemă destul de delicată.

*Transmission Control Protocol* (TCP) e un protocol care rezolvă problema asta. Toate dispozitivele conectate la internet îl „vorbesc”, iar cea mai mare parte a comunicării de pe internet e construită peste el.

O conexiune TCP funcționează așa: un calculator trebuie să aștepte, sau să *asculte*, ca alte calculatoare să înceapă să-i vorbească. Ca să poată asculta în același timp mai multe feluri de comunicare pe o singură mașină, fiecare ascultător are asociat un număr (numit *port*). Majoritatea protocoalelor spun ce port ar trebui folosit implicit. De exemplu, când vrem să trimitem un email cu protocolul SMTP, se așteaptă ca mașina prin care îl trimitem să asculte pe portul 25.

Un alt calculator poate apoi stabili o conexiune, conectându-se la mașina țintă pe numărul de port corect. Dacă mașina țintă poate fi accesată și ascultă pe acel port, conexiunea e creată cu succes. Calculatorul care ascultă se numește *server*, iar calculatorul care se conectează se numește *client*.

O astfel de conexiune se poartă ca o țeavă cu două sensuri prin care pot curge biți. Mașinile de la ambele capete pot pune date în ea. Odată ce biții au fost transmiși cu succes, pot fi citiți din nou de mașina de la celălalt capăt. E un model comod. Ai putea spune că TCP oferă o abstractizare a rețelei.

## Webul {#the-web}

*World Wide Web* (a nu se confunda cu internetul în ansamblu) e un set de protocoale și formate care ne permit să vizităm pagini web într-un browser. Cuvântul *Web* (pânză) se referă la faptul că astfel de pagini se pot lega ușor unele de altele, legându-se astfel într-o rețea uriașă prin care utilizatorii se pot mișca.

Ca să devii parte din web, tot ce trebuie să faci e să conectezi o mașină la internet și s-o pui să asculte pe portul 80 cu protocolul HTTP, ca alte calculatoare să-i poată cere documente.

Fiecare document de pe web e numit printr-un *uniform resource locator* (URL), care arată cam așa:

```text
  http://eloquentjavascript.net/13_browser.html
 |      |                      |               |
 protocol       server               path
```

Prima parte ne spune că acest URL folosește protocolul HTTP (spre deosebire, de exemplu, de HTTP criptat, care ar fi *https://*). Apoi vine partea care identifică serverul de la care cerem documentul. La sfârșit e un string cu calea, care identifică documentul (sau *resursa*) care ne interesează.

Mașinile conectate la internet primesc o *adresă IP*, un număr care poate fi folosit ca să trimiți mesaje acelei mașini și care arată cam ca `149.210.142.219` sau `2001:4860:4860::8888`. Cum listele de numere mai mult sau mai puțin aleatoare sunt greu de ținut minte și incomod de tastat, poți în schimb să înregistrezi un *nume de domeniu* pentru o adresă sau un set de adrese. Eu am înregistrat *eloquentjavascript.net* ca să trimită la adresa IP a unei mașini pe care o controlez, așa că pot folosi acel nume de domeniu ca să servesc pagini web.

Dacă tastezi acest URL în bara de adrese a browserului, browserul va încerca să obțină și să afișeze documentul de la acel URL. Mai întâi, browserul tău trebuie să afle la ce adresă trimite *eloquentjavascript.net*. Apoi, folosind protocolul HTTP, va face o conexiune la serverul de la acea adresă și va cere resursa */13_browser.html*. Dacă totul merge bine, serverul trimite înapoi un document, pe care browserul tău îl afișează apoi pe ecran.

## HTML {#html}

*HTML*, prescurtarea de la HyperText Markup Language, e formatul de document folosit pentru paginile web. Un document HTML conține text, dar și *taguri* care dau structură textului, descriind lucruri precum linkuri, paragrafe și titluri.

Un document HTML scurt ar putea arăta așa:

```html
<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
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

Așa ar arăta un astfel de document în browser:

![O versiune afișată a exemplului HTML cu pagina personală](pictures/home-page.png)

Tagurile, puse între paranteze unghiulare (`<` și `>`, simbolurile pentru *mai mic decât* și *mai mare decât*), oferă informații despre structura documentului. Restul textului e doar text simplu.

Documentul începe cu `<!doctype html>`, care îi spune browserului să interpreteze pagina ca HTML *modern*, spre deosebire de stilurile învechite folosite în trecut.

Documentele HTML au un cap (head) și un corp (body). Capul conține informații *despre* document, iar corpul conține documentul propriu-zis. În cazul acesta, capul declară că titlul documentului e „My home page” și că folosește codificarea UTF-8, care e un fel de a codifica text Unicode ca date binare. Corpul documentului conține un titlu (`<h1>`, adică „heading 1”, titlul de nivel 1; `<h2>` până la `<h6>` produc subtitluri) și două paragrafe (`<p>`).

Tagurile vin în mai multe forme. Un element, cum ar fi corpul, un paragraf sau un link, e început de un *tag de deschidere* ca `<p>` și încheiat de un *tag de închidere* ca `</p>`. Unele taguri de deschidere, cum e cel pentru link (`<a>`), conțin informații în plus, sub formă de perechi `name="value"`. Acestea se numesc *atribute*. În cazul acesta, destinația linkului e indicată cu `href="http://eloquentjavascript.net"`, unde `href` vine de la „hypertext reference” (referință hipertext).

Unele feluri de taguri nu cuprind nimic și deci nu trebuie închise. Tagul de metadate `<meta charset="utf-8">` e un exemplu.

Ca să putem include paranteze unghiulare în textul unui document, deși ele au un înțeles special în HTML, trebuie introdusă încă o formă de notație specială. O paranteză unghiulară deschisă simplă se scrie `&lt;` („less than”, mai mic decât), iar una închisă se scrie `&gt;` („greater than”, mai mare decât). În HTML, un caracter ampersand (`&`) urmat de un nume sau de un cod de caracter și de punct și virgulă (`;`) se numește *entitate* și va fi înlocuit de caracterul pe care îl codifică.

E asemănător cu felul în care se folosesc backslash-urile în stringurile JavaScript. Cum mecanismul acesta dă și caracterelor ampersand un înțeles special, ele trebuie scrise ca `&amp;`. În valorile atributelor, care sunt puse între ghilimele duble, se poate folosi `&quot;` ca să inserezi un caracter ghilimele literal.

HTML-ul e parsat într-un mod remarcabil de tolerant la erori. Când lipsesc taguri care ar trebui să fie acolo, browserul le adaugă automat. Felul în care se face asta a fost standardizat și te poți baza pe faptul că toate browserele moderne o fac la fel.

Documentul următor va fi tratat exact ca cel de mai sus:

```html
<!doctype html>

<meta charset=utf-8>
<title>My home page</title>

<h1>My home page</h1>
<p>Hello, I am Marijn and this is my home page.
<p>I also wrote a book! Read it
  <a href=http://eloquentjavascript.net>here</a>.
```

Tagurile `<html>`, `<head>` și `<body>` au dispărut complet. Browserul știe că `<meta>` și `<title>` țin de cap și că `<h1>` înseamnă că a început corpul. Mai mult, nu mai închid explicit paragrafele, pentru că deschiderea unui paragraf nou sau sfârșitul documentului le vor închide implicit. Au dispărut și ghilimelele din jurul valorilor atributelor.

Cartea asta va lăsa de obicei deoparte tagurile `<html>`, `<head>` și `<body>` din exemple, ca să fie scurte și fără aglomerație. Totuși, *voi* închide tagurile și voi pune ghilimele în jurul atributelor.

De obicei voi lăsa deoparte și declarațiile doctype și `charset`. Nu lua asta ca pe o încurajare să le scoți din documentele HTML. Browserele fac adesea lucruri ridicole când le uiți. Consideră că doctype-ul și metadatele `charset` sunt prezente implicit în exemple, chiar și când nu apar efectiv în text.

## HTML și JavaScript {#html-and-javascript}

În contextul cărții acesteia, cel mai important tag HTML e `<script>`, care ne permite să includem o bucată de JavaScript într-un document.

```html
<h1>Testing alert</h1>
<script>alert("hello!");</script>
```

Un astfel de script va rula imediat ce browserul dă peste tagul lui `<script>` în timp ce citește HTML-ul. Pagina aceasta va deschide o fereastră de dialog când e deschisă. Funcția `alert` seamănă cu `prompt`, în sensul că deschide o fereastră mică, dar doar arată un mesaj, fără să ceară vreun input.

Să incluzi programe mari direct în documentele HTML e adesea nepractic. Tagului `<script>` i se poate da un atribut `src` ca să ia un fișier script (un fișier text care conține un program JavaScript) de la un URL.

```html
<h1>Testing alert</h1>
<script src="code/hello.js"></script>
```

Fișierul *code/hello.js* inclus aici conține același program, `alert("hello!")`. Când o pagină HTML face referire la alte URL-uri ca părți din ea însăși, cum ar fi un fișier imagine sau un script, browserele web le vor obține imediat și le vor include în pagină.

Un tag script trebuie mereu închis cu `</script>`, chiar dacă trimite la un fișier script și nu conține cod. Dacă uiți asta, restul paginii va fi interpretat ca parte din script.

Poți încărca module ES (vezi [Capitolul 10](modules.md#es-modules)) în browser dând tagului script un atribut `type="module"`. Astfel de module pot depinde de alte module folosind URL-uri relative la ele însele ca nume de module în declarațiile `import`.

Și unele atribute pot conține un program JavaScript. Tagul `<button>` (care apare ca un buton) suportă un atribut `onclick`. Valoarea atributului va fi rulată de fiecare dată când se dă click pe buton.

```html
<button onclick="alert('Boom!');">DO NOT PRESS</button>
```

Observă că a trebuit să folosesc ghilimele simple pentru stringul din atributul `onclick`, pentru că ghilimelele duble sunt deja folosite pentru tot atributul. Aș fi putut folosi și `&quot;` ca să scriu ghilimelele din interior.

## În sandbox {#in-the-sandbox}

Să rulezi programe descărcate de pe internet e potențial periculos. Nu știi mare lucru despre oamenii din spatele majorității site-urilor pe care le vizitezi și nu e obligatoriu să aibă intenții bune. Rularea programelor unor persoane rău intenționate e felul în care ajungi cu calculatorul infectat cu viruși, cu datele furate și cu conturile sparte.

Totuși, farmecul webului e că îl poți naviga fără să ai neapărat încredere în toate paginile pe care le vizitezi. De aceea, browserele limitează sever ce poate face un program JavaScript: nu se poate uita la fișierele de pe calculatorul tău și nu poate modifica nimic care nu ține de pagina web în care a fost inclus.

Izolarea unui mediu de programare în felul acesta se numește *sandboxing*, ideea fiind că programul se joacă inofensiv într-o cutie cu nisip (sandbox). Dar ar trebui să-ți imaginezi că acest fel anume de cutie cu nisip are deasupra o cușcă din bare groase de oțel, ca programele care se joacă în ea să nu poată ieși de fapt.

Partea grea la sandboxing e să le lași programelor destul spațiu cât să fie utile, oprindu-le în același timp să facă ceva periculos. Multe funcționalități utile, cum ar fi comunicarea cu alte servere sau citirea conținutului clipboardului de copy-paste, pot fi folosite și în scopuri problematice, care încalcă intimitatea.

Din când în când, cineva găsește un mod nou de a ocoli limitările unui browser și de a face ceva dăunător, de la scurgerea unor informații private mărunte până la preluarea controlului asupra întregii mașini pe care rulează browserul. Dezvoltatorii de browsere răspund astupând gaura și totul e din nou bine, până când se descoperă următoarea problemă și, sperăm, e făcută publică, în loc să fie exploatată în secret de vreo agenție guvernamentală sau organizație criminală.

## Compatibilitatea și războaiele browserelor {#compatibility-and-the-browser-wars}

În primele etape ale webului, un browser numit Mosaic domina piața. După câțiva ani, balanța s-a înclinat spre Netscape, care, la rândul lui, a fost în mare parte înlocuit de Internet Explorer de la Microsoft. Ori de câte ori un singur browser era dominant, producătorul lui se simțea îndreptățit să inventeze de unul singur funcționalități noi pentru web. Cum majoritatea utilizatorilor foloseau browserul cel mai popular, site-urile pur și simplu începeau să folosească acele funcționalități, fără să le pese de celelalte browsere.

Asta a fost epoca întunecată a compatibilității, numită adesea *războaiele browserelor*. Dezvoltatorii web au rămas nu cu un web unificat, ci cu două sau trei platforme incompatibile. Ca lucrurile să fie și mai rele, browserele folosite pe la 2003 erau toate pline de buguri și, desigur, bugurile erau diferite la fiecare browser. Viața era grea pentru oamenii care scriau pagini web.

Mozilla Firefox, o ramură nonprofit a Netscape, a contestat poziția lui Internet Explorer la sfârșitul anilor 2000. Pentru că Microsoft nu era deosebit de interesat atunci să rămână competitiv, Firefox i-a luat o bună parte din cota de piață. Cam în aceeași perioadă, Google a lansat browserul Chrome, iar browserul Safari de la Apple a câștigat popularitate, ajungându-se la o situație în care existau patru jucători importanți pe piață, în loc de unul.

Noii jucători aveau o atitudine mai serioasă față de standarde și practici de inginerie mai bune, ceea ce ne-a dat mai puține incompatibilități și mai puține buguri. Microsoft, văzându-și cota de piață prăbușindu-se, a cedat și a adoptat aceste atitudini în browserul său Edge, care a înlocuit Internet Explorer. Dacă începi să înveți dezvoltare web azi, consideră-te norocos. Ultimele versiuni ale browserelor importante se poartă destul de uniform și au relativ puține buguri.

Din păcate, cu cota de piață a lui Firefox tot mai mică și cu Edge devenit în 2018 doar un înveliș peste nucleul lui Chrome, uniformitatea asta ar putea lua din nou forma unui singur producător (de data asta, Google) care are destul control asupra pieței browserelor ca să impună restului lumii ideea lui despre cum ar trebui să arate webul.

Oricum ar fi, acest lung lanț de evenimente și accidente istorice a produs platforma web pe care o avem azi. În capitolele următoare vom scrie programe pentru ea.

[Rulează exemplele online](https://eloquentjavascript.net/13_browser.html)
