# Tratarea evenimentelor {#handling-events}

> Ai putere asupra minții tale, nu asupra evenimentelor din afară. Înțelege asta și vei găsi putere.
>
> Marcus Aurelius, *Meditations* (Gânduri către sine însuși)

![Ilustrație cu o mașinărie Rube Goldberg alcătuită dintr-o minge, un balansoar, o foarfecă și un ciocan, care se pun în mișcare unul pe altul într-o reacție în lanț ce aprinde un bec.](pictures/chapter_picture_15.jpg)

Unele programe lucrează direct cu ce introduce utilizatorul, cum ar fi acțiunile făcute cu mouse-ul și cu tastatura. Un astfel de input nu e disponibil dinainte, ca o structură de date bine organizată. Vine bucată cu bucată, în timp real, iar programul trebuie să reacționeze la el pe măsură ce se întâmplă.

## Handlere de evenimente {#event-handlers}

Imaginează-ți o interfață în care singurul fel de a afla dacă o tastă de pe tastatură e apăsată e să citești starea ei din acel moment. Ca să poți reacționa la apăsările de taste, ar trebui să citești încontinuu starea tastei, ca s-o prinzi înainte să fie eliberată din nou. Ar fi periculos să faci alte calcule care durează mult, pentru că ai putea rata o apăsare de tastă.

Unele mașini primitive tratează inputul așa. Un pas mai sus e ca hardware-ul sau sistemul de operare să observe apăsarea tastei și s-o pună într-o coadă. Programul poate apoi să verifice din când în când coada, să vadă dacă au apărut evenimente noi, și să reacționeze la ce găsește acolo.

Desigur, programul trebuie să-și amintească să se uite în coadă și să facă asta des, pentru că orice timp scurs între apăsarea tastei și momentul în care programul observă evenimentul va face programul să pară că nu răspunde. Această abordare se numește *polling*. Majoritatea programatorilor preferă s-o evite.

Un mecanism mai bun e ca sistemul să anunțe el însuși codul când are loc un eveniment. Browserele fac asta permițându-ne să înregistrăm funcții ca *handlere* pentru anumite evenimente.

```html
<p>Click this document to activate the handler.</p>
<script>
  window.addEventListener("click", () => {
    console.log("You knocked?");
  });
</script>
```

Variabila `window` se referă la un obiect predefinit, oferit de browser. Ea reprezintă fereastra browserului care conține documentul. Apelul metodei sale `addEventListener` înregistrează al doilea argument, ca să fie apelat de fiecare dată când are loc evenimentul descris de primul argument.

## Evenimente și noduri DOM {#events-and-dom-nodes}

Fiecare handler de eveniment din browser e înregistrat într-un context. În exemplul de mai sus, am apelat `addEventListener` pe obiectul `window` ca să înregistrăm un handler pentru toată fereastra. O astfel de metodă există și pe elementele DOM și pe alte câteva tipuri de obiecte. Ascultătorii de evenimente sunt apelați doar când evenimentul are loc în contextul obiectului pe care sunt înregistrați.

```html
<button>Click me</button>
<p>No handler here.</p>
<script>
  let button = document.querySelector("button");
  button.addEventListener("click", () => {
    console.log("Button clicked.");
  });
</script>
```

Exemplul acesta atașează un handler nodului buton. Click-urile pe buton fac handlerul să ruleze, dar click-urile pe restul documentului, nu.

Dacă îi dai unui nod un atribut `onclick`, efectul e asemănător. Asta merge pentru majoritatea tipurilor de evenimente. Poți atașa un handler prin atributul al cărui nume e numele evenimentului cu `on` în față.

Dar un nod poate avea un singur atribut `onclick`, deci așa poți înregistra un singur handler pe nod. Metoda `addEventListener` îți permite să adaugi oricâte handlere, așa că poți adăuga liniștit handlere chiar dacă elementul are deja alt handler.

Metoda `removeEventListener`, apelată cu argumente asemănătoare cu cele pentru `addEventListener`, șterge un handler.

```html
<button>Act-once button</button>
<script>
  let button = document.querySelector("button");
  function once() {
    console.log("Done.");
    button.removeEventListener("click", once);
  }
  button.addEventListener("click", once);
</script>
```

Funcția dată lui `removeEventListener` trebuie să fie aceeași valoare de tip funcție care a fost dată lui `addEventListener`. Când trebuie să dezînregistrezi un handler, e bine să-i dai funcției handler un nume (`once`, în exemplu), ca să poți da aceeași valoare de tip funcție ambelor metode.

## Obiecte eveniment {#event-objects}

Deși l-am ignorat până acum, funcțiile handler primesc un argument: *obiectul eveniment*. Acest obiect conține informații suplimentare despre eveniment. De exemplu, dacă vrem să știm *ce* buton al mouse-ului a fost apăsat, ne putem uita la proprietatea `button` a obiectului eveniment.

```html
<button>Click me any way you want</button>
<script>
  let button = document.querySelector("button");
  button.addEventListener("mousedown", event => {
    if (event.button == 0) {
      console.log("Left button");
    } else if (event.button == 1) {
      console.log("Middle button");
    } else if (event.button == 2) {
      console.log("Right button");
    }
  });
</script>
```

Informațiile păstrate într-un obiect eveniment diferă în funcție de tipul evenimentului. (Vom discuta despre diferitele tipuri mai târziu în capitol.) Proprietatea `type` a obiectului conține mereu un string care identifică evenimentul (cum ar fi `"click"` sau `"mousedown"`).

## Propagare {#propagation}

Pentru majoritatea tipurilor de evenimente, handlerele înregistrate pe noduri care au copii primesc și evenimentele care au loc în copii. Dacă se dă click pe un buton aflat într-un paragraf, handlerele de pe paragraf vor vedea și ele evenimentul de click.

Dar dacă și paragraful, și butonul au câte un handler, handlerul mai specific, cel de pe buton, are prioritate. Se spune că evenimentul se *propagă* spre exterior, de la nodul unde a avut loc la părintele acelui nod și mai departe, până la rădăcina documentului. La sfârșit, după ce toate handlerele înregistrate pe un anumit nod și-au avut rândul, handlerele înregistrate pe toată fereastra primesc și ele ocazia să reacționeze la eveniment.

Oricând, un handler de eveniment poate apela metoda `stopPropagation` a obiectului eveniment, ca să împiedice handlerele de mai sus să primească evenimentul. Asta poate fi util când, de exemplu, ai un buton în interiorul altui element pe care se poate da click și nu vrei ca click-urile pe buton să declanșeze comportamentul de click al elementului din exterior.

Exemplul următor înregistrează handlere pentru `"mousedown"` atât pe un buton, cât și pe paragraful din jurul lui. Când se dă click cu butonul drept al mouse-ului, handlerul butonului apelează `stopPropagation`, care va împiedica rularea handlerului de pe paragraf. Când se dă click pe buton cu alt buton al mouse-ului, vor rula ambele handlere.

```html
<p>A paragraph with a <button>button</button>.</p>
<script>
  let para = document.querySelector("p");
  let button = document.querySelector("button");
  para.addEventListener("mousedown", () => {
    console.log("Handler for paragraph.");
  });
  button.addEventListener("mousedown", event => {
    console.log("Handler for button.");
    if (event.button == 2) event.stopPropagation();
  });
</script>
```

Majoritatea obiectelor eveniment au o proprietate `target`, care se referă la nodul de unde au pornit. Poți folosi această proprietate ca să te asiguri că nu tratezi din greșeală ceva ce s-a propagat în sus de la un nod pe care nu vrei să-l tratezi.

Proprietatea `target` mai poate fi folosită și ca să arunci o plasă largă pentru un anumit tip de eveniment. De exemplu, dacă ai un nod care conține o listă lungă de butoane, s-ar putea să fie mai comod să înregistrezi un singur handler de click pe nodul din exterior și să-l pui să folosească proprietatea `target` ca să afle dacă s-a dat click pe un buton, în loc să înregistrezi câte un handler pe fiecare buton.

```html
<button>A</button>
<button>B</button>
<button>C</button>
<script>
  document.body.addEventListener("click", event => {
    if (event.target.nodeName == "BUTTON") {
      console.log("Clicked", event.target.textContent);
    }
  });
</script>
```

## Acțiuni implicite {#default-actions}

Multe evenimente au o acțiune implicită. Dacă dai click pe un link, vei fi dus la destinația linkului. Dacă apeși săgeata în jos, browserul va derula pagina în jos. Dacă dai click dreapta, vei primi un meniu contextual. Și așa mai departe.

Pentru majoritatea tipurilor de evenimente, handlerele JavaScript sunt apelate *înainte* să aibă loc comportamentul implicit. Dacă handlerul nu vrea să se întâmple acest comportament obișnuit, de obicei pentru că s-a ocupat deja de tratarea evenimentului, poate apela metoda `preventDefault` a obiectului eveniment.

Asta poate fi folosit ca să-ți faci propriile scurtături de tastatură sau propriul meniu contextual. Poate fi folosit și ca să te amesteci, în mod enervant, în comportamentul la care se așteaptă utilizatorii. De exemplu, iată un link pe care nu-l poți urma:

```html
<a href="https://developer.mozilla.org/">MDN</a>
<script>
  let link = document.querySelector("a");
  link.addEventListener("click", event => {
    console.log("Nope.");
    event.preventDefault();
  });
</script>
```

Încearcă să nu faci asemenea lucruri fără un motiv foarte bun. Oamenilor care îți folosesc pagina le va fi neplăcut când comportamentul la care se așteaptă nu mai merge.

În funcție de browser, unele evenimente nu pot fi interceptate deloc. În Chrome, de exemplu, scurtătura de tastatură care închide tabul curent (Ctrl-W sau Command-W) nu poate fi tratată de JavaScript.

## Evenimente de tastatură {#key-events}

Când e apăsată o tastă de pe tastatură, browserul declanșează un eveniment `"keydown"`. Când e eliberată, primești un eveniment `"keyup"`.

```html
<p>This page turns violet when you hold the V key.</p>
<script>
  window.addEventListener("keydown", event => {
    if (event.key == "v") {
      document.body.style.background = "violet";
    }
  });
  window.addEventListener("keyup", event => {
    if (event.key == "v") {
      document.body.style.background = "";
    }
  });
</script>
```

În ciuda numelui, `"keydown"` se declanșează nu doar când tasta e apăsată fizic. Când o tastă e apăsată și ținută, evenimentul se declanșează din nou de fiecare dată când tasta se *repetă*. Uneori trebuie să fii atent la asta. De exemplu, dacă adaugi un buton în DOM când e apăsată o tastă și îl ștergi din nou când tasta e eliberată, s-ar putea să adaugi din greșeală sute de butoane când tasta e ținută apăsată mai mult timp.

Exemplul de mai sus se uită la proprietatea `key` a obiectului eveniment ca să vadă despre ce tastă e vorba în eveniment. Această proprietate conține un string care, pentru majoritatea tastelor, corespunde cu ce ar scrie apăsarea acelei taste. Pentru tastele speciale, cum e Enter, conține un string care numește tasta (`"Enter"`, în acest caz). Dacă ții apăsat Shift în timp ce apeși o tastă, și asta poate influența numele tastei. `"v"` devine `"V"`, iar `"1"` poate deveni `"!"`, dacă asta produce Shift-1 pe tastatura ta.

Tastele modificatoare, cum sunt Shift, Ctrl, Alt și Meta (Command pe Mac), generează evenimente de tastatură la fel ca tastele obișnuite. Când cauți combinații de taste, poți afla și dacă aceste taste sunt ținute apăsate uitându-te la proprietățile `shiftKey`, `ctrlKey`, `altKey` și `metaKey` ale evenimentelor de tastatură și de mouse.

```html
<p>Press Control-Space to continue.</p>
<script>
  window.addEventListener("keydown", event => {
    if (event.key == " " && event.ctrlKey) {
      console.log("Continuing!");
    }
  });
</script>
```

Nodul DOM de unde pornește un eveniment de tastatură depinde de elementul care are focusul când e apăsată tasta. Majoritatea nodurilor nu pot avea focusul decât dacă le dai un atribut `tabindex`, dar lucruri precum linkurile, butoanele și câmpurile de formular pot. Vom reveni la câmpurile de formular în [Capitolul 18](http-and-forms.md#form-fields). Când nimic anume nu are focusul, `document.body` e nodul țintă al evenimentelor de tastatură.

Când utilizatorul scrie text, e problematic să folosești evenimentele de tastatură ca să afli ce scrie. Unele platforme, mai ales tastatura virtuală de pe telefoanele Android, nu declanșează evenimente de tastatură. Dar chiar și când ai o tastatură de modă veche, unele feluri de a introduce text nu corespund simplu cu apăsările de taste, cum e software-ul de tip *input method editor* (*IME*), folosit de oamenii ale căror sisteme de scriere nu încap pe o tastatură, unde mai multe apăsări de taste se combină ca să creeze caractere.

Ca să observe când s-a scris ceva, elementele în care poți scrie, cum sunt tagurile `<input>` și `<textarea>`, declanșează evenimente `"input"` de fiecare dată când utilizatorul le schimbă conținutul. Ca să afli conținutul scris efectiv, cel mai bine e să-l citești direct din câmpul care are focusul, lucru despre care vorbim în [Capitolul 18](http-and-forms.md#form-fields).

## Evenimente de pointer {#pointer-events}

În prezent, există două feluri larg folosite de a arăta spre lucruri pe un ecran: mouse-urile (inclusiv dispozitivele care se poartă ca un mouse, cum sunt touchpadurile și trackballurile) și ecranele tactile. Acestea produc tipuri diferite de evenimente.

### Click-uri de mouse {#mouse-clicks}

Apăsarea unui buton al mouse-ului declanșează mai multe evenimente. Evenimentele `"mousedown"` și `"mouseup"` seamănă cu `"keydown"` și `"keyup"` și se declanșează când butonul e apăsat și eliberat. Ele au loc pe nodurile DOM aflate chiar sub cursorul mouse-ului când are loc evenimentul.

După evenimentul `"mouseup"`, un eveniment `"click"` se declanșează pe cel mai specific nod care a conținut atât apăsarea, cât și eliberarea butonului. De exemplu, dacă apăs butonul mouse-ului pe un paragraf, apoi mut cursorul pe alt paragraf și eliberez butonul, evenimentul `"click"` va avea loc pe elementul care conține ambele paragrafe.

Dacă două click-uri au loc unul aproape de celălalt, se declanșează și un eveniment `"dblclick"` (dublu click), după al doilea eveniment de click.

Ca să obții informații precise despre locul unde a avut loc un eveniment de mouse, te poți uita la proprietățile lui `clientX` și `clientY`, care conțin coordonatele evenimentului (în pixeli) față de colțul din stânga sus al ferestrei, sau la `pageX` și `pageY`, care sunt față de colțul din stânga sus al întregului document (ceea ce poate fi altceva când fereastra a fost derulată).

Programul următor face o aplicație de desen primitivă. De fiecare dată când dai click pe document, adaugă un punct sub cursorul mouse-ului.

```html
<style>
  body {
    height: 200px;
    background: beige;
  }
  .dot {
    height: 8px; width: 8px;
    border-radius: 4px; /* rounds corners */
    background: teal;
    position: absolute;
  }
</style>
<script>
  window.addEventListener("click", event => {
    let dot = document.createElement("div");
    dot.className = "dot";
    dot.style.left = (event.pageX - 4) + "px";
    dot.style.top = (event.pageY - 4) + "px";
    document.body.appendChild(dot);
  });
</script>
```

Vom crea o aplicație de desen mai puțin primitivă în [Capitolul 19](project-a-pixel-art-editor.md).

### Mișcarea mouse-ului {#mouse-motion}

De fiecare dată când se mișcă cursorul mouse-ului, se declanșează un eveniment `"mousemove"`. Acest eveniment poate fi folosit ca să urmărești poziția mouse-ului. O situație obișnuită în care asta e util e când faci o funcționalitate de tras cu mouse-ul (drag).

Ca exemplu, programul următor afișează o bară și pregătește handlere de evenimente astfel încât, dacă tragi spre stânga sau spre dreapta pe această bară, ea devine mai îngustă sau mai lată:

```html
<p>Drag the bar to change its width:</p>
<div style="background: orange; width: 60px; height: 20px">
</div>
<script>
  let lastX; // Tracks the last observed mouse X position
  let bar = document.querySelector("div");
  bar.addEventListener("mousedown", event => {
    if (event.button == 0) {
      lastX = event.clientX;
      window.addEventListener("mousemove", moved);
      event.preventDefault(); // Prevent selection
    }
  });

  function moved(event) {
    if (event.buttons == 0) {
      window.removeEventListener("mousemove", moved);
    } else {
      let dist = event.clientX - lastX;
      let newWidth = Math.max(10, bar.offsetWidth + dist);
      bar.style.width = newWidth + "px";
      lastX = event.clientX;
    }
  }
</script>
```

Pagina care rezultă arată așa:

![Imagine cu o bară care poate fi trasă cu mouse-ul](pictures/drag-bar.png)

Observă că handlerul pentru `"mousemove"` e înregistrat pe toată fereastra. Chiar dacă mouse-ul iese din bară în timpul redimensionării, cât timp butonul e ținut apăsat, tot vrem să-i actualizăm mărimea.

Trebuie să oprim redimensionarea barei când butonul mouse-ului e eliberat. Pentru asta, putem folosi proprietatea `buttons` (observă pluralul), care ne spune ce butoane sunt ținute apăsate în acel moment. Când e 0, niciun buton nu e apăsat. Când sunt ținute butoane apăsate, valoarea proprietății `buttons` e suma codurilor acelor butoane. Butonul stâng are codul 1, cel drept 2, iar cel din mijloc 4. Cu butoanele stâng și drept ținute apăsate, de exemplu, valoarea lui `buttons` va fi 3.

Observă că ordinea acestor coduri e diferită de cea folosită de `button`, unde butonul din mijloc venea înaintea celui drept. Cum spuneam, consecvența nu e punctul forte al interfeței de programare a browserului.

### Evenimente de atingere {#touch-events}

Stilul de browser grafic pe care îl folosim a fost proiectat cu gândul la interfețe cu mouse, într-o vreme în care ecranele tactile erau rare. Ca să facă webul să „meargă” pe primele telefoane cu ecran tactil, browserele pentru aceste dispozitive s-au prefăcut, într-o anumită măsură, că evenimentele de atingere sunt evenimente de mouse. Dacă atingi ecranul, vei primi evenimentele `"mousedown"`, `"mouseup"` și `"click"`.

Dar această iluzie nu e foarte solidă. Un ecran tactil nu funcționează ca un mouse: nu are mai multe butoane, nu poți urmări degetul când nu e pe ecran (ca să simulezi `"mousemove"`) și permite să fie mai multe degete pe ecran în același timp.

Evenimentele de mouse acoperă interacțiunea prin atingere doar în cazurile simple. Dacă adaugi un handler pentru `"click"` unui buton, utilizatorii cu ecran tactil îl vor putea folosi în continuare. Dar ceva precum bara redimensionabilă din exemplul de mai sus nu merge pe un ecran tactil.

Există tipuri anume de evenimente declanșate de interacțiunea prin atingere. Când un deget începe să atingă ecranul, primești un eveniment `"touchstart"`. Când e mișcat în timp ce atinge ecranul, se declanșează evenimente `"touchmove"`. La sfârșit, când nu mai atinge ecranul, vei vedea un eveniment `"touchend"`.

Pentru că multe ecrane tactile pot detecta mai multe degete în același timp, aceste evenimente nu au un singur set de coordonate asociat. În schimb, obiectele lor eveniment au o proprietate `touches`, care conține un obiect asemănător unui array, cu puncte, fiecare având propriile proprietăți `clientX`, `clientY`, `pageX` și `pageY`.

Ai putea face ceva de genul ăsta ca să afișezi cercuri roșii în jurul fiecărui deget care atinge ecranul:

```html
<style>
  dot { position: absolute; display: block;
        border: 2px solid red; border-radius: 50px;
        height: 100px; width: 100px; }
</style>
<p>Touch this page</p>
<script>
  function update(event) {
    for (let dot; dot = document.querySelector("dot");) {
      dot.remove();
    }
    for (let i = 0; i < event.touches.length; i++) {
      let {pageX, pageY} = event.touches[i];
      let dot = document.createElement("dot");
      dot.style.left = (pageX - 50) + "px";
      dot.style.top = (pageY - 50) + "px";
      document.body.appendChild(dot);
    }
  }
  window.addEventListener("touchstart", update);
  window.addEventListener("touchmove", update);
  window.addEventListener("touchend", update);
</script>
```

Vei vrea des să apelezi `preventDefault` în handlerele evenimentelor de atingere, ca să suprascrii comportamentul implicit al browserului (care poate include derularea paginii când glisezi) și ca să împiedici declanșarea evenimentelor de mouse, pentru care s-ar putea să ai *și* un handler.

## Evenimente de derulare {#scroll-events}

De fiecare dată când un element e derulat (scroll), pe el se declanșează un eveniment `"scroll"`. Asta are diverse folosiri, cum ar fi să știi la ce se uită utilizatorul în acel moment (ca să oprești animațiile din afara ecranului sau ca să trimiți rapoarte de spionaj la cartierul tău general malefic) sau să arăți cât s-a avansat (evidențiind o parte din cuprins sau afișând un număr de pagină).

Exemplul următor desenează o bară de progres deasupra documentului și o actualizează ca să se umple pe măsură ce derulezi în jos:

```html
<style>
  #progress {
    border-bottom: 2px solid blue;
    width: 0;
    position: fixed;
    top: 0; left: 0;
  }
</style>
<div id="progress"></div>
<script>
  // Create some content
  document.body.appendChild(document.createTextNode(
    "supercalifragilisticexpialidocious ".repeat(1000)));

  let bar = document.querySelector("#progress");
  window.addEventListener("scroll", () => {
    let max = document.body.scrollHeight - innerHeight;
    bar.style.width = `${(pageYOffset / max) * 100}%`;
  });
</script>
```

Dacă îi dai unui element `position` cu valoarea `fixed`, se poartă cam ca o poziție `absolute`, dar în plus nu-l lasă să se deruleze odată cu restul documentului. Efectul e că bara noastră de progres rămâne sus. Lățimea ei se schimbă ca să arate progresul curent. Folosim `%`, nu `px`, ca unitate când setăm lățimea, ca elementul să aibă mărimea raportată la lățimea paginii.

Variabila globală `innerHeight` ne dă înălțimea ferestrei, pe care trebuie s-o scădem din înălțimea totală care poate fi derulată. Nu mai poți derula după ce ajungi la capătul documentului. Există și `innerWidth`, pentru lățimea ferestrei. Împărțind `pageYOffset`, poziția curentă de derulare, la poziția maximă de derulare și înmulțind cu 100, obținem procentul pentru bara de progres.

Dacă apelezi `preventDefault` pe un eveniment de derulare, nu împiedici derularea. De fapt, handlerul de eveniment e apelat abia *după* ce are loc derularea.

## Evenimente de focus {#focus-events}

Când un element primește focusul, browserul declanșează pe el un eveniment `"focus"`. Când îl pierde, elementul primește un eveniment `"blur"`.

Spre deosebire de evenimentele discutate mai devreme, aceste două evenimente nu se propagă. Un handler de pe un element părinte nu e anunțat când un element copil primește sau pierde focusul.

Exemplul următor afișează un text de ajutor pentru câmpul de text care are focusul în acel moment:

```html
<p>Name: <input type="text" data-help="Your full name"></p>
<p>Age: <input type="text" data-help="Your age in years"></p>
<p id="help"></p>

<script>
  let help = document.querySelector("#help");
  let fields = document.querySelectorAll("input");
  for (let field of Array.from(fields)) {
    field.addEventListener("focus", event => {
      let text = event.target.getAttribute("data-help");
      help.textContent = text;
    });
    field.addEventListener("blur", event => {
      help.textContent = "";
    });
  }
</script>
```

Captura de ecran de mai jos arată textul de ajutor pentru câmpul de vârstă:

![Captură de ecran cu textul de ajutor sub câmpul de vârstă](pictures/help-field.png)

Obiectul fereastră primește evenimente `"focus"` și `"blur"` când utilizatorul iese din sau intră în tabul sau fereastra browserului în care e afișat documentul.

## Evenimentul de încărcare {#load-event}

Când o pagină termină de încărcat, evenimentul `"load"` se declanșează pe obiectele fereastră și body ale documentului. E folosit des ca să programezi acțiuni de inițializare care au nevoie ca întregul document să fi fost construit. Amintește-ți că conținutul tagurilor `<script>` e rulat imediat ce e întâlnit tagul. Asta poate fi prea devreme, de exemplu când scriptul trebuie să facă ceva cu părți ale documentului care apar după tagul `<script>`.

Elementele precum imaginile și tagurile script care încarcă un fișier extern au și ele un eveniment `"load"`, care arată că fișierele la care se referă au fost încărcate. La fel ca evenimentele legate de focus, evenimentele de încărcare nu se propagă.

Când închizi o pagină sau pleci de pe ea (de exemplu, urmând un link), se declanșează un eveniment `"beforeunload"`. Folosirea principală a acestui eveniment e să-l împiedice pe utilizator să-și piardă din greșeală munca închizând un document. Dacă împiedici comportamentul implicit al acestui eveniment *și* setezi proprietatea `returnValue` a obiectului eveniment la un string, browserul îi va arăta utilizatorului o fereastră de dialog care îl întreabă dacă chiar vrea să plece de pe pagină. Fereastra ar putea include stringul tău, dar pentru că unele site-uri rău intenționate încearcă să folosească aceste ferestre ca să-i încurce pe oameni și să-i facă să rămână pe pagina lor ca să se uite la reclame dubioase de slăbit, majoritatea browserelor nu le mai afișează.

## Evenimentele și bucla de evenimente {#events-and-the-event-loop}

În contextul buclei de evenimente (event loop), discutată în [Capitolul 11](asynchronous-programming.md), handlerele de evenimente din browser se poartă ca alte notificări asincrone. Sunt programate când are loc evenimentul, dar trebuie să aștepte să se termine alte scripturi care rulează înainte să aibă ocazia să ruleze.

Faptul că evenimentele pot fi procesate doar când nu rulează nimic altceva înseamnă că, dacă bucla de evenimente e ocupată cu altă treabă, orice interacțiune cu pagina (care se face prin evenimente) va fi amânată până când există timp s-o proceseze. Așa că, dacă programezi prea multă treabă, fie cu handlere de evenimente care rulează mult, fie cu foarte multe care rulează puțin, pagina va deveni lentă și greoaie de folosit.

Pentru cazurile în care *chiar* vrei să faci ceva care durează mult în fundal, fără să blochezi pagina, browserele oferă ceva numit *web workers*. Un worker e un proces JavaScript care rulează alături de scriptul principal, pe propria lui linie a timpului.

Imaginează-ți că ridicarea unui număr la pătrat e un calcul greu, care durează mult, și că vrem să-l facem într-un thread separat. Am putea scrie un fișier numit `code/squareworker.js` care răspunde la mesaje calculând un pătrat și trimițând înapoi un mesaj.

```javascript
addEventListener("message", event => {
  postMessage(event.data * event.data);
});
```

Ca să evite problemele care apar când mai multe threaduri umblă la aceleași date, workerii nu își împart scope-ul global sau alte date cu mediul scriptului principal. În schimb, trebuie să comunici cu ei trimițând mesaje înainte și înapoi.

Codul acesta pornește un worker care rulează acel script, îi trimite câteva mesaje și afișează răspunsurile.

```javascript
let squareWorker = new Worker("code/squareworker.js");
squareWorker.addEventListener("message", event => {
  console.log("The worker responded:", event.data);
});
squareWorker.postMessage(10);
squareWorker.postMessage(24);
```

Funcția `postMessage` trimite un mesaj, ceea ce va face să se declanșeze un eveniment `"message"` la cel care îl primește. Scriptul care a creat workerul trimite și primește mesaje prin obiectul `Worker`, în timp ce workerul vorbește cu scriptul care l-a creat trimițând mesaje și ascultând direct pe scope-ul lui global. Ca mesaje pot fi trimise doar valori care pot fi reprezentate ca JSON. Cealaltă parte va primi o *copie* a lor, nu valoarea însăși.

## Timere {#timers}

Funcția `setTimeout`, pe care am văzut-o în [Capitolul 11](asynchronous-programming.md), programează altă funcție ca să fie apelată mai târziu, după un anumit număr de milisecunde. Uneori trebuie să anulezi o funcție pe care ai programat-o. Poți face asta păstrând valoarea returnată de `setTimeout` și apelând `clearTimeout` pe ea.

```javascript
let bombTimer = setTimeout(() => {
  console.log("BOOM!");
}, 500);

if (Math.random() < 0.5) { // 50% chance
  console.log("Defused.");
  clearTimeout(bombTimer);
}
```

Funcția `cancelAnimationFrame` funcționează la fel ca `clearTimeout`. Dacă o apelezi pe o valoare returnată de `requestAnimationFrame`, vei anula acel cadru (presupunând că nu a fost deja apelat).

Un set asemănător de funcții, `setInterval` și `clearInterval`, e folosit ca să setezi timere care ar trebui să se repete la fiecare *X* milisecunde.

```javascript
let ticks = 0;
let clock = setInterval(() => {
  console.log("tick", ticks++);
  if (ticks == 10) {
    clearInterval(clock);
    console.log("stop.");
  }
}, 200);
```

## Debouncing {#debouncing}

Unele tipuri de evenimente se pot declanșa rapid, de multe ori la rând, cum sunt evenimentele `"mousemove"` și `"scroll"`. Când tratezi astfel de evenimente, trebuie să ai grijă să nu faci nimic care durează prea mult, altfel handlerul tău va lua atât de mult timp încât interacțiunea cu documentul va începe să pară lentă.

Dacă chiar trebuie să faci ceva serios într-un astfel de handler, poți folosi `setTimeout` ca să te asiguri că nu o faci prea des. De obicei, asta se numește *debouncing* pentru eveniment. Există mai multe abordări ușor diferite pentru asta.

De exemplu, să zicem că vrem să reacționăm când utilizatorul a scris ceva, dar nu vrem s-o facem imediat la fiecare eveniment de input. Când scrie repede, vrem doar să așteptăm până apare o pauză. În loc să facem imediat o acțiune în handlerul de eveniment, setăm un timeout. Ștergem și timeoutul de dinainte (dacă există), astfel încât, când evenimentele au loc aproape unul de altul (mai aproape decât întârzierea timeoutului nostru), timeoutul de la evenimentul de dinainte să fie anulat.

```html
<textarea>Type something here...</textarea>
<script>
  let textarea = document.querySelector("textarea");
  let timeout;
  textarea.addEventListener("input", () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => console.log("Typed!"), 500);
  });
</script>
```

Dacă îi dai lui `clearTimeout` o valoare nedefinită sau îl apelezi pe un timeout care s-a declanșat deja, nu are niciun efect. Așa că nu trebuie să fim atenți când îl apelăm și pur și simplu îl apelăm la fiecare eveniment.

Putem folosi un tipar puțin diferit dacă vrem să distanțăm răspunsurile, astfel încât între ele să treacă măcar o anumită perioadă de timp, dar vrem să le declanșăm *în timpul* unei serii de evenimente, nu doar după aceea. De exemplu, am putea vrea să răspundem la evenimentele `"mousemove"` afișând coordonatele curente ale mouse-ului, dar doar o dată la 250 de milisecunde.

```html
<script>
  let scheduled = null;
  window.addEventListener("mousemove", event => {
    if (!scheduled) {
      setTimeout(() => {
        document.body.textContent =
          `Mouse at ${scheduled.pageX}, ${scheduled.pageY}`;
        scheduled = null;
      }, 250);
    }
    scheduled = event;
  });
</script>
```

## Rezumat {#summary}

Handlerele de evenimente fac posibil să detectăm evenimentele care au loc în pagina noastră web și să reacționăm la ele. Metoda `addEventListener` e folosită ca să înregistrezi un astfel de handler.

Fiecare eveniment are un tip (`"keydown"`, `"focus"` și așa mai departe) care îl identifică. Majoritatea evenimentelor sunt apelate pe un anumit element DOM și apoi se propagă la strămoșii acelui element, permițând handlerelor asociate cu acele elemente să le trateze.

Când e apelat un handler de eveniment, primește un obiect eveniment cu informații suplimentare despre eveniment. Acest obiect are și metode care ne permit să oprim propagarea mai departe (`stopPropagation`) și să împiedicăm tratarea implicită a evenimentului de către browser (`preventDefault`).

Apăsarea unei taste declanșează evenimentele `"keydown"` și `"keyup"`. Apăsarea unui buton al mouse-ului declanșează evenimentele `"mousedown"`, `"mouseup"` și `"click"`. Mișcarea mouse-ului declanșează evenimente `"mousemove"`. Interacțiunea cu un ecran tactil va produce evenimentele `"touchstart"`, `"touchmove"` și `"touchend"`.

Derularea poate fi detectată cu evenimentul `"scroll"`, iar schimbările de focus pot fi detectate cu evenimentele `"focus"` și `"blur"`. Când documentul termină de încărcat, pe fereastră se declanșează un eveniment `"load"`.

## Exerciții {#exercises}

### Balonul {#balloon}

Scrie o pagină care afișează un balon (folosind emoji-ul balon, 🎈). Când apeși săgeata în sus, ar trebui să se umfle (să crească) cu 10 la sută. Când apeși săgeata în jos, ar trebui să se dezumfle (să se micșoreze) cu 10 la sută.

Poți controla mărimea textului (emoji-urile sunt text) setând proprietatea CSS `font-size` (`style.fontSize`) pe elementul lui părinte. Nu uita să incluzi o unitate în valoare, de exemplu pixeli (`10px`).

Numele tastelor săgeată sunt `"ArrowUp"` și `"ArrowDown"`. Ai grijă ca tastele să schimbe doar balonul, fără să deruleze pagina.

După ce merge asta, adaugă o funcționalitate: dacă umfli balonul peste o anumită mărime, „explodează”. În acest caz, a exploda înseamnă că e înlocuit cu un emoji 💥, iar handlerul de eveniment e șters (ca să nu poți umfla sau dezumfla explozia).

> [!TIP] Indicii
>
> Vei vrea să înregistrezi un handler pentru evenimentul `"keydown"` și să te uiți la `event.key` ca să afli dacă a fost apăsată săgeata în sus sau în jos.
>
> Mărimea curentă poate fi păstrată într-o variabilă, ca să poți calcula noua mărime pornind de la ea. Te va ajuta să definești o funcție care actualizează mărimea (atât variabila, cât și stilul balonului din DOM), ca s-o poți apela din handlerul de eveniment și, eventual, o dată la pornire, ca să setezi mărimea inițială.
>
> Poți schimba balonul într-o explozie înlocuind nodul text cu altul (folosind `replaceChild`) sau setând proprietatea `textContent` a nodului lui părinte la un string nou.

### Urma mouse-ului {#mouse-trail}

În primele zile ale JavaScriptului, care au fost perioada de glorie a paginilor personale țipătoare, cu multe imagini animate, oamenii au născocit niște feluri cu adevărat inspirate de a folosi limbajul. Unul dintre ele era *urma mouse-ului* (mouse trail), o serie de elemente care urmau cursorul mouse-ului când îl mișcai pe pagină.

În acest exercițiu, vreau să faci o urmă a mouse-ului. Folosește elemente `<div>` poziționate absolut, cu o mărime și o culoare de fundal fixe (uită-te la [codul](#mouse-clicks) din secțiunea „Click-uri de mouse” pentru un exemplu). Creează o grămadă de astfel de elemente și, când se mișcă mouse-ul, afișează-le în urma cursorului.

Sunt posibile diverse abordări aici. Poți face urma cât de simplă sau cât de complexă vrei. O soluție simplă cu care să începi e să păstrezi un număr fix de elemente pentru urmă și să treci prin ele pe rând, mutându-l pe următorul în poziția curentă a mouse-ului de fiecare dată când are loc un eveniment `"mousemove"`.

> [!TIP] Indicii
>
> Elementele se creează cel mai bine cu o buclă. Adaugă-le în document ca să apară. Ca să le poți accesa mai târziu și să le schimbi poziția, vei vrea să păstrezi elementele într-un array.
>
> Poți trece prin ele pe rând păstrând o variabilă contor și adunându-i 1 de fiecare dată când se declanșează evenimentul `"mousemove"`. Operatorul rest (`% elements.length`) poate fi folosit apoi ca să obții un index valid în array, ca să alegi elementul pe care vrei să-l poziționezi la un anumit eveniment.
>
> Alt efect interesant poți obține modelând un sistem fizic simplu. Folosește evenimentul `"mousemove"` doar ca să actualizezi o pereche de variabile care urmăresc poziția mouse-ului. Apoi folosește `requestAnimationFrame` ca să simulezi cum elementele din urmă sunt atrase spre poziția cursorului mouse-ului. La fiecare pas al animației, actualizează-le poziția pe baza poziției lor față de cursor (și, opțional, a unei viteze păstrate pentru fiecare element). Depinde de tine să găsești un fel bun de a face asta.

### Taburi {#tabs}

Panourile cu taburi sunt des întâlnite în interfețele cu utilizatorul. Ele îți permit să selectezi un panou al interfeței alegând dintre mai multe taburi care „ies în afară” deasupra unui element.

Fă o interfață simplă cu taburi. Scrie o funcție, `asTabs`, care primește un nod DOM și creează o interfață cu taburi care arată elementele copil ale acelui nod. Ar trebui să insereze o listă de elemente `<button>` în partea de sus a nodului, câte unul pentru fiecare element copil, care conțin textul luat din atributul `data-tabname` al copilului. Toți copiii inițiali, în afară de unul, ar trebui ascunși (cu stilul `display` setat la `none`). Nodul vizibil în acel moment poate fi selectat dând click pe butoane.

Când merge asta, extinde funcția ca să stilizeze altfel butonul tabului selectat în acel moment, ca să fie evident ce tab e selectat.

> [!TIP] Indicii
>
> O capcană în care s-ar putea să cazi e că nu poți folosi direct proprietatea `childNodes` a nodului ca o colecție de noduri tab. Pe de o parte, când adaugi butoanele, ele vor deveni și ele noduri copil și vor ajunge în acest obiect, pentru că e o structură de date vie. Pe de altă parte, nodurile text create pentru spațiile albe dintre noduri sunt și ele în `childNodes`, dar nu ar trebui să primească propriile taburi. Poți folosi `children` în loc de `childNodes` ca să ignori nodurile text.
>
> Ai putea începe prin a construi un array de taburi, ca să ai acces ușor la ele. Ca să stilizezi butoanele, ai putea păstra obiecte care conțin atât panoul tabului, cât și butonul lui.
>
> Îți recomand să scrii o funcție separată pentru schimbarea taburilor. Poți fie să păstrezi tabul selectat de dinainte și să schimbi doar stilurile de care e nevoie ca să-l ascunzi pe acela și să-l arăți pe cel nou, fie pur și simplu să actualizezi stilul tuturor taburilor de fiecare dată când e selectat un tab nou.
>
> S-ar putea să vrei să apelezi această funcție imediat, ca interfața să pornească având primul tab vizibil.

[Rulează exemplele online](https://eloquentjavascript.net/15_event.html)
