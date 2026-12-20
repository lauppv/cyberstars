# Desenarea pe canvas {#drawing-on-canvas}

> Desenul e înșelăciune.
>
> M.C. Escher, *citat de Bruno Ernst în The Magic Mirror of M.C. Escher* (Oglinda magică a lui M.C. Escher)

![Ilustrație cu un braț de robot cu aspect industrial care desenează un oraș pe o foaie de hârtie](pictures/chapter_picture_17.jpg)

Browserele ne dau mai multe feluri de a afișa grafică. Cel mai simplu e să folosești stiluri ca să poziționezi și să colorezi elemente DOM obișnuite. Asta ne poate duce destul de departe, cum a arătat jocul din [capitolul anterior](project-a-platform-game.md). Dacă adăugăm nodurilor imagini de fundal parțial transparente, le putem face să arate exact cum vrem. Se pot chiar roti sau înclina nodurile cu stilul `transform`.

Dar am folosi DOM-ul pentru ceva pentru care nu a fost gândit la început. Unele treburi, cum ar fi să desenezi o linie între două puncte oarecare, sunt extrem de incomode cu elemente HTML obișnuite.

Există două alternative. Prima se bazează pe DOM, dar folosește *Scalable Vector Graphics* (SVG) în loc de HTML. Gândește-te la SVG ca la un dialect de marcare a documentelor care se ocupă de forme, nu de text. Poți include un document SVG direct într-un document HTML sau îl poți include cu un tag `<img>`.

A doua alternativă se numește *canvas*. Un canvas e un singur element DOM care încapsulează o imagine. Oferă o interfață de programare cu care desenezi forme în spațiul ocupat de nod. Diferența principală dintre un canvas și o imagine SVG e că în SVG descrierea originală a formelor se păstrează, așa că ele pot fi mutate sau redimensionate oricând. Un canvas, în schimb, transformă formele în pixeli (puncte colorate pe o rețea) imediat ce sunt desenate și nu ține minte ce reprezintă acești pixeli. Singurul fel de a muta o formă pe un canvas e să ștergi canvasul (sau partea din canvas din jurul formei) și să o redesenezi cu forma într-o poziție nouă.

## SVG {#svg}

Cartea asta nu va intra în detalii despre SVG, dar îți voi explica pe scurt cum funcționează. La [sfârșitul capitolului](#choosing-a-graphics-interface) voi reveni la compromisurile pe care trebuie să le cântărești când decizi ce mecanism de desenare se potrivește unei aplicații.

Acesta e un document HTML cu o imagine SVG simplă în el:

```html
<p>Normal HTML here.</p>
<svg xmlns="http://www.w3.org/2000/svg">
  <circle r="50" cx="50" cy="50" fill="red"/>
  <rect x="120" y="5" width="90" height="90"
        stroke="blue" fill="none"/>
</svg>
```

Atributul `xmlns` mută un element (și copiii lui) într-un alt *namespace XML*. Acest namespace, identificat printr-un URL, spune ce dialect vorbim în acel moment. Tagurile `<circle>` și `<rect>`, care nu există în HTML, au un sens în SVG. Ele desenează forme folosind stilul și poziția date de atributele lor.

Documentul se afișează așa:

![Captură de ecran cu o imagine SVG inclusă într-un document HTML](pictures/svg-demo.png)

Aceste taguri creează elemente DOM, exact ca tagurile HTML, cu care scripturile pot lucra. De exemplu, codul următor colorează elementul `<circle>` în cyan:

```javascript
let circle = document.querySelector("circle");
circle.setAttribute("fill", "cyan");
```

## Elementul canvas {#the-canvas-element}

Grafica de canvas poate fi desenată pe un element `<canvas>`. Îi poți da unui astfel de element atributele `width` și `height` ca să-i stabilești mărimea în pixeli.

Un canvas nou e gol, adică e complet transparent și apare deci ca spațiu gol în document.

Tagul `<canvas>` e gândit să permită mai multe stiluri de desenare. Ca să ajungem la o interfață de desenare propriu-zisă, trebuie mai întâi să creăm un *context*, un obiect ale cărui metode oferă interfața de desenare. În prezent există trei stiluri de desenare bine suportate: `"2d"` pentru grafică bidimensională, `"webgl"` pentru grafică tridimensională prin interfața OpenGL și `"webgpu"`, o alternativă mai modernă și mai flexibilă la WebGL.

Cartea asta nu va vorbi despre WebGL sau WebGPU. Rămânem la două dimensiuni. Dar dacă te interesează grafica tridimensională, chiar te încurajez să te uiți la WebGPU. Oferă o interfață directă către placa grafică și îți permite să randezi eficient chiar și scene complicate, folosind JavaScript.

Creezi un context cu metoda `getContext` a elementului DOM `<canvas>`.

```html
<p>Before canvas.</p>
<canvas width="120" height="60"></canvas>
<p>After canvas.</p>
<script>
  let canvas = document.querySelector("canvas");
  let context = canvas.getContext("2d");
  context.fillStyle = "red";
  context.fillRect(10, 10, 100, 50);
</script>
```

După ce creează obiectul context, exemplul desenează un dreptunghi roșu lat de 100 de pixeli și înalt de 50 de pixeli, cu colțul din stânga sus la coordonatele (10, 10).

![Captură de ecran cu un canvas pe care e un dreptunghi](pictures/canvas_fill.png)

Exact ca în HTML (și în SVG), sistemul de coordonate al canvasului pune (0, 0) în colțul din stânga sus, iar axa y pozitivă merge în jos de acolo. Asta înseamnă că (10, 10) e cu 10 pixeli mai jos și mai la dreapta decât colțul din stânga sus.

## Linii și suprafețe {#lines-and-surfaces}

În interfața canvas, o formă poate fi *umplută*, adică suprafața ei primește o anumită culoare sau un anumit model, sau poate fi *conturată*, adică se desenează o linie de-a lungul marginii ei. SVG folosește aceeași terminologie.

Metoda `fillRect` umple un dreptunghi. Primește întâi coordonatele x și y ale colțului din stânga sus al dreptunghiului, apoi lățimea, apoi înălțimea. O metodă asemănătoare, numită `strokeRect`, desenează conturul unui dreptunghi.

Niciuna dintre metode nu mai primește alți parametri. Culoarea umplerii, grosimea conturului și așa mai departe nu sunt stabilite de un argument al metodei, cum te-ai putea aștepta pe bună dreptate, ci de proprietăți ale obiectului context.

Proprietatea `fillStyle` controlează felul în care sunt umplute formele. Îi poți da un string care descrie o culoare, în notația de culori folosită de CSS.

Proprietatea `strokeStyle` funcționează la fel, dar stabilește culoarea folosită pentru linia de contur. Grosimea acelei linii e stabilită de proprietatea `lineWidth`, care poate conține orice număr pozitiv.

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  cx.strokeStyle = "blue";
  cx.strokeRect(5, 5, 50, 50);
  cx.lineWidth = 5;
  cx.strokeRect(135, 5, 50, 50);
</script>
```

Codul acesta desenează două pătrate albastre, cu o linie mai groasă pentru al doilea.

![Captură de ecran cu două pătrate conturate](pictures/canvas_stroke.png)

Când nu e dat niciun atribut `width` sau `height`, ca în exemplu, un element canvas primește o lățime implicită de 300 de pixeli și o înălțime de 150 de pixeli.

## Trasee {#paths}

Un traseu e o succesiune de linii. Interfața canvas 2D are un fel ciudat de a descrie un astfel de traseu. Totul se face prin efecte secundare. Traseele nu sunt valori pe care le poți păstra și transmite mai departe. În schimb, dacă vrei să faci ceva cu un traseu, faci o serie de apeluri de metode care îi descriu forma.

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  cx.beginPath();
  for (let y = 10; y < 100; y += 10) {
    cx.moveTo(10, y);
    cx.lineTo(90, y);
  }
  cx.stroke();
</script>
```

Exemplul acesta creează un traseu cu mai multe segmente de linie orizontale și apoi îl conturează cu metoda `stroke`. Fiecare segment creat cu `lineTo` pornește din poziția *curentă* a traseului. Poziția aceasta e de obicei capătul ultimului segment, dacă nu a fost apelată `moveTo`. În acel caz, următorul segment ar porni din poziția dată lui `moveTo`.

Traseul descris de programul de mai sus arată așa:

![Captură de ecran cu mai multe linii verticale](pictures/canvas_path.png)

Când umpli un traseu (cu metoda `fill`), fiecare formă e umplută separat. Un traseu poate conține mai multe forme. Fiecare mișcare `moveTo` începe una nouă. Dar traseul trebuie să fie *închis* (adică începutul și sfârșitul lui să fie în aceeași poziție) înainte să poată fi umplut. Dacă traseul nu e deja închis, se adaugă o linie de la capătul lui la început, iar forma cuprinsă de traseul completat e umplută.

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  cx.beginPath();
  cx.moveTo(50, 10);
  cx.lineTo(10, 70);
  cx.lineTo(90, 70);
  cx.fill();
</script>
```

Exemplul acesta desenează un triunghi umplut. Observă că doar două dintre laturile triunghiului sunt desenate explicit. A treia, din colțul din dreapta jos înapoi în vârf, e subînțeleasă și nu ar apărea dacă ai contura traseul.

![Captură de ecran cu un traseu umplut](pictures/canvas_triangle.png)

Ai putea folosi și metoda `closePath` ca să închizi explicit un traseu, adăugând un segment de linie adevărat înapoi la începutul traseului. Segmentul acesta *chiar* se desenează când conturezi traseul.

## Curbe {#curves}

Un traseu poate conține și linii curbe. Din păcate, acestea sunt ceva mai complicat de desenat.

Metoda `quadraticCurveTo` desenează o curbă până la un punct dat. Ca să stabilească cât de curbată e linia, metoda primește un punct de control și un punct de destinație. Imaginează-ți că punctul de control *atrage* linia și îi dă curbura. Linia nu va trece prin punctul de control, dar direcția ei la punctele de început și de sfârșit va fi astfel încât o linie dreaptă în acea direcție ar arăta spre punctul de control. Exemplul următor ilustrează asta:

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  cx.beginPath();
  cx.moveTo(10, 90);
  // control=(60, 10) goal=(90, 90)
  cx.quadraticCurveTo(60, 10, 90, 90);
  cx.lineTo(60, 10);
  cx.closePath();
  cx.stroke();
</script>
```

Produce un traseu care arată așa:

![Captură de ecran cu o curbă pătratică](pictures/canvas_quadraticcurve.png)

Desenăm o curbă pătratică de la stânga la dreapta, cu (60, 10) ca punct de control, apoi desenăm două segmente de linie care trec prin acel punct de control și se întorc la începutul liniei. Rezultatul seamănă puțin cu o insignă din *Star Trek*. Poți vedea efectul punctului de control: liniile care pleacă din colțurile de jos pornesc în direcția punctului de control și apoi se curbează spre ținta lor.

Metoda `bezierCurveTo` desenează un fel asemănător de curbă. În loc de un singur punct de control, metoda aceasta are două, câte unul pentru fiecare capăt al liniei. Iată o schiță asemănătoare care ilustrează cum se poartă o astfel de curbă:

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  cx.beginPath();
  cx.moveTo(10, 90);
  // control1=(10, 10) control2=(90, 10) goal=(50, 90)
  cx.bezierCurveTo(10, 10, 90, 10, 50, 90);
  cx.lineTo(90, 10);
  cx.lineTo(10, 10);
  cx.closePath();
  cx.stroke();
</script>
```

Cele două puncte de control dau direcția la ambele capete ale curbei. Cu cât sunt mai departe de punctul lor corespunzător, cu atât curba se va „umfla” mai mult în acea direcție.

![Captură de ecran cu o curbă Bézier](pictures/canvas_beziercurve.png)

Cu astfel de curbe se lucrează greu. Nu e mereu clar cum găsești punctele de control care dau forma pe care o cauți. Uneori le poți calcula, iar alteori va trebui pur și simplu să găsești o valoare potrivită prin încercări.

Metoda `arc` e un fel de a desena o linie care se curbează de-a lungul marginii unui cerc. Primește o pereche de coordonate pentru centrul arcului, o rază și apoi un unghi de început și un unghi de sfârșit.

Ultimii doi parametri fac posibil să desenezi doar o parte din cerc. Unghiurile se măsoară în radiani, nu în grade. Asta înseamnă că un cerc întreg are un unghi de 2π, adică `2 * Math.PI`, cam 6,28. Unghiul începe să fie numărat din punctul din dreapta centrului cercului și merge de acolo în sensul acelor de ceasornic. Poți folosi un început de 0 și un sfârșit mai mare decât 2π (să zicem 7) ca să desenezi un cerc întreg.

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  cx.beginPath();
  // center=(50, 50) radius=40 angle=0 to 7
  cx.arc(50, 50, 40, 0, 7);
  // center=(150, 50) radius=40 angle=0 to ½π
  cx.arc(150, 50, 40, 0, 0.5 * Math.PI);
  cx.stroke();
</script>
```

Imaginea rezultată conține o linie din dreapta cercului întreg (primul apel la `arc`) până în dreapta sfertului de cerc (al doilea apel).

![Captură de ecran cu un cerc](pictures/canvas_circle.png)

Ca la celelalte metode de desenat trasee, o linie desenată cu `arc` e legată de segmentul anterior al traseului. Poți apela `moveTo` sau poți începe un traseu nou ca să eviți asta.

## Desenarea unei diagrame circulare {#drawing-a-pie-chart}

Imaginează-ți că tocmai te-ai angajat la EconomiCorp, Inc. Prima ta sarcină e să desenezi o diagramă circulară cu rezultatele sondajului lor despre mulțumirea clienților.

Variabila `results` conține un array de obiecte care reprezintă răspunsurile la sondaj.

```javascript
const results = [
  {name: "Satisfied", count: 1043, color: "lightblue"},
  {name: "Neutral", count: 563, color: "lightgreen"},
  {name: "Unsatisfied", count: 510, color: "pink"},
  {name: "No comment", count: 175, color: "silver"}
];
```

Ca să desenăm o diagramă circulară, desenăm mai multe felii, fiecare făcută dintr-un arc și o pereche de linii spre centrul acelui arc. Putem calcula unghiul ocupat de fiecare arc împărțind un cerc întreg (2π) la numărul total de răspunsuri și apoi înmulțind acel număr (unghiul pe răspuns) cu numărul de oameni care au ales o anumită variantă.

```html
<canvas width="200" height="200"></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  let total = results
    .reduce((sum, {count}) => sum + count, 0);
  // Start at the top
  let currentAngle = -0.5 * Math.PI;
  for (let result of results) {
    let sliceAngle = (result.count / total) * 2 * Math.PI;
    cx.beginPath();
    // center=100,100, radius=100
    // from current angle, clockwise by slice's angle
    cx.arc(100, 100, 100,
           currentAngle, currentAngle + sliceAngle);
    currentAngle += sliceAngle;
    cx.lineTo(100, 100);
    cx.fillStyle = result.color;
    cx.fill();
  }
</script>
```

Asta desenează diagrama următoare:

![Captură de ecran cu o diagramă circulară](pictures/canvas_pie_chart.png)

Dar o diagramă care nu ne spune ce înseamnă feliile nu ne ajută prea mult. Avem nevoie de un fel de a desena text pe canvas.

## Text {#text}

Un context de desenare canvas 2D oferă metodele `fillText` și `strokeText`. A doua poate fi utilă ca să conturezi literele, dar de obicei ai nevoie de `fillText`. Ea umple conturul textului dat cu `fillStyle`-ul curent.

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  cx.font = "28px Georgia";
  cx.fillStyle = "fuchsia";
  cx.fillText("I can draw text, too!", 10, 50);
</script>
```

Poți stabili mărimea, stilul și fontul textului cu proprietatea `font`. Exemplul acesta dă doar o mărime a fontului și numele familiei. Se poate adăuga și `italic` sau `bold` la începutul stringului ca să alegi un stil.

Ultimele două argumente ale lui `fillText` și `strokeText` dau poziția la care se desenează fontul. Implicit, ele indică poziția de început a liniei de bază alfabetice a textului, adică linia pe care „stau” literele, fără să socotim părțile care atârnă la litere ca *j* sau *p*. Poți schimba poziția orizontală dând proprietății `textAlign` valoarea `"end"` sau `"center"`, iar poziția verticală dând lui `textBaseline` valoarea `"top"`, `"middle"` sau `"bottom"`.

Vom reveni la diagrama noastră circulară și la problema etichetării feliilor în [exercițiile](#the-pie-chart) de la sfârșitul capitolului.

## Imagini {#images}

În grafica pe calculator se face adesea o distincție între grafica *vectorială* și grafica *bitmap*. Prima e ce am făcut până acum în capitolul acesta: descriem o imagine printr-o descriere logică a formelor. Grafica bitmap, în schimb, nu descrie forme propriu-zise, ci lucrează cu date de pixeli (rețele de puncte colorate).

Metoda `drawImage` ne permite să desenăm date de pixeli pe un canvas. Datele acestea pot veni dintr-un element `<img>` sau din alt canvas. Exemplul următor creează un element `<img>` detașat și încarcă în el un fișier imagine. Dar metoda nu poate începe imediat să deseneze din această imagine, pentru că s-ar putea ca browserul să nu o fi încărcat încă. Ca să rezolvăm asta, înregistrăm un handler pentru evenimentul `"load"` și facem desenarea după ce imaginea s-a încărcat.

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  let img = document.createElement("img");
  img.src = "img/hat.png";
  img.addEventListener("load", () => {
    for (let x = 10; x < 200; x += 30) {
      cx.drawImage(img, x, 10);
    }
  });
</script>
```

Implicit, `drawImage` desenează imaginea la mărimea ei originală. Îi poți da și două argumente în plus ca să stabilești lățimea și înălțimea imaginii desenate, când acestea nu sunt aceleași ca ale imaginii de origine.

Când `drawImage` primește *nouă* argumente, poate fi folosită ca să desenezi doar un fragment dintr-o imagine. Argumentele de la al doilea la al cincilea indică dreptunghiul (x, y, lățime și înălțime) din imaginea sursă care trebuie copiat, iar argumentele de la al șaselea la al nouălea dau dreptunghiul (de pe canvas) în care trebuie copiat.

Asta poate fi folosit ca să pui mai multe *sprite*-uri (elemente de imagine) într-un singur fișier imagine și apoi să desenezi doar partea de care ai nevoie. De exemplu, imaginea aceasta conține un personaj de joc în mai multe poziții:

![Pixel art cu un personaj de joc pe calculator în 10 poziții diferite. Primele 8 formează ciclul animației lui de alergare, a 9-a îl arată pe personaj stând pe loc, iar a 10-a îl arată sărind.](pictures/player_big.png)

Dacă alternăm poziția pe care o desenăm, putem arăta o animație care arată ca un personaj care merge.

Ca să animezi o imagine pe un canvas, metoda `clearRect` e utilă. Seamănă cu `fillRect`, dar în loc să coloreze dreptunghiul, îl face transparent și șterge pixelii desenați înainte.

Știm că fiecare *sprite*, fiecare subimagine, are 24 de pixeli lățime și 30 de pixeli înălțime. Codul următor încarcă imaginea și apoi pornește un interval (un timer care se repetă) care desenează următorul cadru:

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  let img = document.createElement("img");
  img.src = "img/player.png";
  let spriteW = 24, spriteH = 30;
  img.addEventListener("load", () => {
    let cycle = 0;
    setInterval(() => {
      cx.clearRect(0, 0, spriteW, spriteH);
      cx.drawImage(img,
                   // source rectangle
                   cycle * spriteW, 0, spriteW, spriteH,
                   // destination rectangle
                   0,               0, spriteW, spriteH);
      cycle = (cycle + 1) % 8;
    }, 120);
  });
</script>
```

Variabila `cycle` ține minte poziția noastră în animație. La fiecare cadru, e mărită cu unu și apoi adusă înapoi în intervalul de la 0 la 7 cu operatorul rest. Variabila aceasta e apoi folosită ca să calculăm coordonata x pe care o are în imagine sprite-ul pentru poziția curentă.

## Transformări {#transformation}

Ce facem dacă vrem ca personajul nostru să meargă spre stânga în loc de dreapta? Am putea desena, desigur, încă un set de sprite-uri. Dar am putea și să-i cerem canvasului să deseneze imaginea invers.

Dacă apelezi metoda `scale`, tot ce desenezi după ea va fi scalat. Metoda primește doi parametri, unul pentru scara orizontală și unul pentru scara verticală.

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  cx.scale(3, .5);
  cx.beginPath();
  cx.arc(50, 50, 40, 0, 7);
  cx.lineWidth = 3;
  cx.stroke();
</script>
```

Din cauza apelului la `scale`, cercul e desenat de trei ori mai lat și pe jumătate de înalt.

![Captură de ecran cu un cerc scalat](pictures/canvas_scale.png)

Scalarea face ca tot ce ține de imaginea desenată, inclusiv grosimea liniei, să fie întins sau strâns cum s-a cerut. O scalare cu o valoare negativă întoarce imaginea pe dos. Întoarcerea se face în jurul punctului (0, 0), ceea ce înseamnă că întoarce și direcția sistemului de coordonate. Când se aplică o scalare orizontală de -1, o formă desenată la poziția *x* 100 va ajunge unde era înainte poziția -100.

Ca să întoarcem o imagine, nu putem pur și simplu să adăugăm `cx.scale(-1, 1)` înainte de apelul la `drawImage`. Asta ne-ar muta imaginea în afara canvasului, unde nu se vede. Am putea ajusta coordonatele date lui `drawImage` ca să compensăm, desenând imaginea la poziția *x* -50 în loc de 0. O altă soluție, care nu cere codului care desenează să știe de schimbarea de scară, e să ajustăm axa în jurul căreia se face scalarea.

Pe lângă `scale` mai există câteva metode care influențează sistemul de coordonate al unui canvas. Poți roti formele desenate de acolo încolo cu metoda `rotate` și le poți muta cu metoda `translate`. Partea interesantă (și derutantă) e că aceste transformări *se adună*, adică fiecare se face relativ la transformările de dinainte.

Dacă facem de două ori o translație de 10 pixeli pe orizontală, totul va fi desenat cu 20 de pixeli mai la dreapta. Dacă mutăm întâi centrul sistemului de coordonate în (50, 50) și apoi rotim cu 20 de grade (cam 0,1π radiani), rotația se va face *în jurul* punctului (50, 50).

![Diagramă care arată rezultatul adunării transformărilor. Prima diagramă face întâi o translație și apoi o rotație, așa că translația se face normal, iar rotația în jurul țintei translației. A doua diagramă rotește întâi și apoi face translația, așa că rotația se face în jurul originii, iar direcția translației e înclinată de acea rotație.](pictures/transform.svg)

Dar dacă *întâi* rotim cu 20 de grade și *apoi* facem o translație cu (50, 50), translația se va face în sistemul de coordonate rotit și va da deci o altă orientare. Ordinea în care se aplică transformările contează.

Ca să întoarcem o imagine în jurul liniei verticale de la o anumită poziție *x*, putem face așa:

```javascript
function flipHorizontally(context, around) {
  context.translate(around, 0);
  context.scale(-1, 1);
  context.translate(-around, 0);
}
```

Mutăm axa y unde vrem să fie oglinda, aplicăm oglindirea și, la final, mutăm axa y înapoi la locul ei potrivit în universul oglindit. Imaginea următoare explică de ce merge asta:

![Diagramă care arată efectul translației și oglindirii unui triunghi](pictures/mirror.svg)

Ea arată sistemele de coordonate înainte și după oglindirea față de linia din mijloc. Triunghiurile sunt numerotate ca să ilustreze fiecare pas. Dacă desenăm un triunghi la o poziție *x* pozitivă, el ar fi, implicit, în locul unde e triunghiul 1. Un apel la `flipHorizontally` face întâi o translație spre dreapta, care ne duce la triunghiul 2. Apoi scalează, întorcând triunghiul pe dos în poziția 3. Nu acolo ar trebui să fie, dacă ar fi oglindit față de linia dată. Al doilea apel la `translate` repară asta. El „anulează” translația de la început și face ca triunghiul 4 să apară exact unde trebuie.

Acum putem desena un personaj oglindit la poziția (100, 0) întorcând lumea în jurul centrului vertical al personajului.

```html
<canvas></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  let img = document.createElement("img");
  img.src = "img/player.png";
  let spriteW = 24, spriteH = 30;
  img.addEventListener("load", () => {
    flipHorizontally(cx, 100 + spriteW / 2);
    cx.drawImage(img, 0, 0, spriteW, spriteH,
                 100, 0, spriteW, spriteH);
  });
</script>
```

## Salvarea și ștergerea transformărilor {#storing-and-clearing-transformations}

Transformările rămân. Tot ce mai desenăm după personajul oglindit ar fi și el oglindit. Asta ar putea fi incomod.

Poți salva transformarea curentă, poți desena și transforma ce vrei, apoi poți restaura transformarea veche. De obicei, asta e ce trebuie să facă o funcție care are nevoie să transforme temporar sistemul de coordonate. Întâi salvăm transformarea pe care o folosea codul care a apelat funcția. Apoi funcția își face treaba, adăugând alte transformări peste transformarea curentă. La final, revenim la transformarea cu care am început.

Metodele `save` și `restore` ale contextului canvas 2D se ocupă de această gestionare a transformărilor. Conceptual, ele țin o stivă de stări de transformare. Când apelezi `save`, starea curentă e pusă pe stivă, iar când apelezi `restore`, starea din vârful stivei e scoasă și folosită ca transformarea curentă a contextului. Poți apela și `resetTransform` ca să resetezi complet transformarea.

Funcția `branch` din exemplul următor ilustrează ce poți face cu o funcție care schimbă transformarea și apoi apelează o funcție (în cazul acesta, pe ea însăși), care continuă să deseneze cu transformarea dată.

Funcția aceasta desenează o formă ca de copac: desenează o linie, mută centrul sistemului de coordonate la capătul liniei și se apelează pe ea însăși de două ori, întâi rotită spre stânga și apoi rotită spre dreapta. Fiecare apel micșorează lungimea ramurii desenate, iar recursivitatea se oprește când lungimea scade sub 8.

```html
<canvas width="600" height="300"></canvas>
<script>
  let cx = document.querySelector("canvas").getContext("2d");
  function branch(length, angle, scale) {
    cx.fillRect(0, 0, 1, length);
    if (length < 8) return;
    cx.save();
    cx.translate(0, length);
    cx.rotate(-angle);
    branch(length * scale, angle, scale);
    cx.rotate(2 * angle);
    branch(length * scale, angle, scale);
    cx.restore();
  }
  cx.translate(300, 0);
  branch(60, 0.5, 0.8);
</script>
```

Rezultatul e un fractal simplu.

![Captură de ecran cu un fractal](pictures/canvas_tree.png)

Dacă apelurile la `save` și `restore` n-ar fi acolo, al doilea apel recursiv la `branch` ar ajunge cu poziția și rotația create de primul apel. Ar fi legat nu de ramura curentă, ci de ramura cea mai din interior și cea mai din dreapta desenată de primul apel. Forma rezultată ar putea fi și ea interesantă, dar sigur nu e un copac.

## Înapoi la joc {#back-to-the-game}

Acum știm destule despre desenarea pe canvas ca să ne apucăm de un sistem de afișare bazat pe canvas pentru jocul din [capitolul anterior](project-a-platform-game.md). Noul afișaj nu va mai arăta doar cutii colorate. În schimb, vom folosi `drawImage` ca să desenăm imagini care reprezintă elementele jocului.

Definim încă un tip de obiect de afișare, numit `CanvasDisplay`, care are aceeași interfață ca `DOMDisplay` din [Capitolul 16](project-a-platform-game.md#drawing), adică metodele `syncState` și `clear`.

Obiectul acesta ține ceva mai multe informații decât `DOMDisplay`. În loc să folosească poziția de derulare a elementului său DOM, își ține minte propriul viewport, care ne spune la ce parte a nivelului ne uităm acum. În plus, are o proprietate `flipPlayer`, ca jucătorul să rămână întors în direcția în care s-a mișcat ultima dată chiar și când stă pe loc.

```javascript
class CanvasDisplay {
  constructor(parent, level) {
    this.canvas = document.createElement("canvas");
    this.canvas.width = Math.min(600, level.width * scale);
    this.canvas.height = Math.min(450, level.height * scale);
    parent.appendChild(this.canvas);
    this.cx = this.canvas.getContext("2d");

    this.flipPlayer = false;

    this.viewport = {
      left: 0,
      top: 0,
      width: this.canvas.width / scale,
      height: this.canvas.height / scale
    };
  }

  clear() {
    this.canvas.remove();
  }
}
```

Metoda `syncState` calculează întâi un viewport nou și apoi desenează scena jocului la poziția potrivită.

```javascript
CanvasDisplay.prototype.syncState = function(state) {
  this.updateViewport(state);
  this.clearDisplay(state.status);
  this.drawBackground(state.level);
  this.drawActors(state.actors);
};
```

Spre deosebire de `DOMDisplay`, acest stil de afișare *chiar* trebuie să redeseneze fundalul la fiecare actualizare. Pentru că formele de pe un canvas sunt doar pixeli, după ce le desenăm nu există un fel bun de a le muta (sau de a le șterge). Singurul fel de a actualiza afișajul de pe canvas e să-l ștergem și să redesenăm scena. S-ar putea să fi și derulat, iar atunci fundalul trebuie să fie în altă poziție.

Metoda `updateViewport` seamănă cu metoda `scrollPlayerIntoView` a lui `DOMDisplay`. Verifică dacă jucătorul e prea aproape de marginea ecranului și, când se întâmplă asta, mută viewportul.

```javascript
CanvasDisplay.prototype.updateViewport = function(state) {
  let view = this.viewport, margin = view.width / 3;
  let player = state.player;
  let center = player.pos.plus(player.size.times(0.5));

  if (center.x < view.left + margin) {
    view.left = Math.max(center.x - margin, 0);
  } else if (center.x > view.left + view.width - margin) {
    view.left = Math.min(center.x + margin - view.width,
                         state.level.width - view.width);
  }
  if (center.y < view.top + margin) {
    view.top = Math.max(center.y - margin, 0);
  } else if (center.y > view.top + view.height - margin) {
    view.top = Math.min(center.y + margin - view.height,
                        state.level.height - view.height);
  }
};
```

Apelurile la `Math.max` și `Math.min` au grijă ca viewportul să nu ajungă să arate spațiu din afara nivelului. `Math.max(x, 0)` se asigură că numărul rezultat nu e mai mic decât zero. `Math.min`, la fel, garantează că o valoare rămâne sub o limită dată.

Când ștergem afișajul, vom folosi o culoare puțin diferită, după cum jocul e câștigat (mai deschisă) sau pierdut (mai închisă).

```javascript
CanvasDisplay.prototype.clearDisplay = function(status) {
  if (status == "won") {
    this.cx.fillStyle = "rgb(68, 191, 255)";
  } else if (status == "lost") {
    this.cx.fillStyle = "rgb(44, 136, 214)";
  } else {
    this.cx.fillStyle = "rgb(52, 166, 251)";
  }
  this.cx.fillRect(0, 0,
                   this.canvas.width, this.canvas.height);
};
```

Ca să desenăm fundalul, trecem prin dalele vizibile în viewportul curent, folosind același truc ca în metoda `touches` din [capitolul anterior](project-a-platform-game.md#motion-and-collision).

```javascript
let otherSprites = document.createElement("img");
otherSprites.src = "img/sprites.png";

CanvasDisplay.prototype.drawBackground = function(level) {
  let {left, top, width, height} = this.viewport;
  let xStart = Math.floor(left);
  let xEnd = Math.ceil(left + width);
  let yStart = Math.floor(top);
  let yEnd = Math.ceil(top + height);

  for (let y = yStart; y < yEnd; y++) {
    for (let x = xStart; x < xEnd; x++) {
      let tile = level.rows[y][x];
      if (tile == "empty") continue;
      let screenX = (x - left) * scale;
      let screenY = (y - top) * scale;
      let tileX = tile == "lava" ? scale : 0;
      this.cx.drawImage(otherSprites,
                        tileX,         0, scale, scale,
                        screenX, screenY, scale, scale);
    }
  }
};
```

Dalele care nu sunt goale sunt desenate cu `drawImage`. Imaginea `otherSprites` conține imaginile folosite pentru celelalte elemente în afară de jucător. Conține, de la stânga la dreapta, dala de zid, dala de lavă și sprite-ul pentru o monedă.

![Pixel art cu trei sprite-uri: o bucată de zid făcută din pietricele albe, un pătrat de lavă portocalie și o monedă rotundă.](pictures/sprites_big.png)

Dalele de fundal au 20 pe 20 de pixeli, pentru că vom folosi aceeași scară ca în `DOMDisplay`. Așadar, deplasamentul pentru dalele de lavă e 20 (valoarea variabilei `scale`), iar deplasamentul pentru ziduri e 0.

Nu ne mai obosim să așteptăm să se încarce imaginea cu sprite-uri. Dacă apelezi `drawImage` cu o imagine care nu s-a încărcat încă, pur și simplu nu se întâmplă nimic. Așa că s-ar putea să nu desenăm jocul cum trebuie în primele câteva cadre, cât timp imaginea încă se încarcă, dar asta nu e o problemă serioasă. Pentru că actualizăm ecranul mereu, scena corectă va apărea imediat ce se termină încărcarea.

Personajul care merge, arătat mai devreme, va fi folosit ca să-l reprezinte pe jucător. Codul care îl desenează trebuie să aleagă sprite-ul și direcția potrivite după mișcarea curentă a jucătorului. Primele opt sprite-uri conțin o animație de mers. Când jucătorul se mișcă pe o podea, trecem prin ele pe rând după timpul curent. Vrem să schimbăm cadrul la fiecare 60 de milisecunde, așa că împărțim întâi timpul la 60. Când jucătorul stă pe loc, desenăm al nouălea sprite. În timpul săriturilor, pe care le recunoaștem după faptul că viteza verticală nu e zero, folosim al zecelea sprite, cel din dreapta.

Pentru că sprite-urile sunt puțin mai late decât obiectul jucător (24 de pixeli în loc de 16, ca să fie ceva loc pentru picioare și brațe), metoda trebuie să ajusteze coordonata x și lățimea cu o valoare dată (`playerXOverlap`).

```javascript
let playerSprites = document.createElement("img");
playerSprites.src = "img/player.png";
const playerXOverlap = 4;

CanvasDisplay.prototype.drawPlayer = function(player, x, y,
                                              width, height){
  width += playerXOverlap * 2;
  x -= playerXOverlap;
  if (player.speed.x != 0) {
    this.flipPlayer = player.speed.x < 0;
  }

  let tile = 8;
  if (player.speed.y != 0) {
    tile = 9;
  } else if (player.speed.x != 0) {
    tile = Math.floor(Date.now() / 60) % 8;
  }

  this.cx.save();
  if (this.flipPlayer) {
    flipHorizontally(this.cx, x + width / 2);
  }
  let tileX = tile * width;
  this.cx.drawImage(playerSprites, tileX, 0, width, height,
                                   x,     y, width, height);
  this.cx.restore();
};
```

Metoda `drawPlayer` e apelată de `drawActors`, care se ocupă de desenarea tuturor actorilor din joc.

```javascript
CanvasDisplay.prototype.drawActors = function(actors) {
  for (let actor of actors) {
    let width = actor.size.x * scale;
    let height = actor.size.y * scale;
    let x = (actor.pos.x - this.viewport.left) * scale;
    let y = (actor.pos.y - this.viewport.top) * scale;
    if (actor.type == "player") {
      this.drawPlayer(actor, x, y, width, height);
    } else {
      let tileX = (actor.type == "coin" ? 2 : 1) * scale;
      this.cx.drawImage(otherSprites,
                        tileX, 0, width, height,
                        x,     y, width, height);
    }
  }
};
```

Când desenăm ceva care nu e jucătorul, ne uităm la tipul lui ca să găsim deplasamentul sprite-ului potrivit. Dala de lavă se află la deplasamentul 20, iar sprite-ul monedei la 40 (de două ori `scale`).

Trebuie să scădem poziția viewportului când calculăm poziția actorului, pentru că (0, 0) pe canvasul nostru corespunde colțului din stânga sus al viewportului, nu colțului din stânga sus al nivelului. Am fi putut folosi și `translate` pentru asta. Merge în ambele feluri.

Cu asta, noul sistem de afișare e gata. Jocul rezultat arată cam așa:

![Captură de ecran cu jocul afișat pe canvas](pictures/canvas_game.png)

## Alegerea unei interfețe grafice {#choosing-a-graphics-interface}

Când trebuie să generezi grafică în browser, poți alege între HTML simplu, SVG și canvas. Nu există o singură abordare *cea mai bună* care să meargă în toate situațiile. Fiecare variantă are puncte tari și puncte slabe.

HTML-ul simplu are avantajul că e simplu. Se împacă bine și cu textul. Atât SVG, cât și canvas îți permit să desenezi text, dar nu te ajută să poziționezi acel text sau să-l treci pe rândul următor când ocupă mai mult de o linie. Într-o imagine bazată pe HTML e mult mai ușor să incluzi blocuri de text.

SVG poate fi folosit ca să produci grafică clară, care arată bine la orice nivel de zoom. Spre deosebire de HTML, e gândit pentru desenare și e deci mai potrivit pentru asta.

Atât SVG, cât și HTML construiesc o structură de date (DOM-ul) care îți reprezintă imaginea. Asta face posibil să modifici elementele după ce au fost desenate. Dacă trebuie să schimbi în mod repetat o parte mică dintr-o imagine mare, ca răspuns la ce face utilizatorul sau ca parte dintr-o animație, să faci asta pe un canvas poate fi inutil de costisitor. DOM-ul ne permite și să înregistrăm handlere pentru evenimente de mouse pe fiecare element din imagine (chiar și pe formele desenate cu SVG). Asta nu poți face cu canvas.

Dar abordarea canvasului, orientată pe pixeli, poate fi un avantaj când desenezi un număr uriaș de elemente mici. Faptul că nu construiește o structură de date, ci doar desenează iar și iar pe aceeași suprafață de pixeli, îi dă canvasului un cost mai mic pe formă. Există și efecte care sunt practice doar cu un element canvas, cum ar fi randarea unei scene câte un pixel o dată (de exemplu, cu un ray tracer) sau postprocesarea unei imagini cu JavaScript (estomparea sau deformarea ei).

În unele cazuri, s-ar putea să vrei să combini mai multe dintre aceste tehnici. De exemplu, ai putea desena un grafic cu SVG sau canvas, dar să arăți informațiile text poziționând un element HTML deasupra imaginii.

Pentru aplicații puțin pretențioase, chiar nu contează prea mult ce interfață alegi. Afișajul pe care l-am construit pentru jocul nostru în capitolul acesta ar fi putut fi făcut cu oricare dintre aceste trei tehnologii grafice, pentru că nu trebuie să deseneze text, să răspundă la mouse sau să lucreze cu un număr extraordinar de mare de elemente.

## Rezumat {#summary}

În capitolul acesta am discutat tehnici de desenare a graficii în browser, cu accent pe elementul `<canvas>`.

Un nod canvas reprezintă o zonă dintr-un document pe care programul nostru poate desena. Desenarea se face printr-un obiect context de desenare, creat cu metoda `getContext`.

Interfața de desenare 2D ne permite să umplem și să conturăm diverse forme. Proprietatea `fillStyle` a contextului stabilește cum sunt umplute formele. Proprietățile `strokeStyle` și `lineWidth` controlează felul în care sunt desenate liniile.

Dreptunghiurile și bucățile de text pot fi desenate cu un singur apel de metodă. Metodele `fillRect` și `strokeRect` desenează dreptunghiuri, iar metodele `fillText` și `strokeText` desenează text. Ca să creăm forme personalizate, trebuie întâi să construim un traseu.

Apelul la `beginPath` începe un traseu nou. Mai multe alte metode adaugă linii și curbe la traseul curent. De exemplu, `lineTo` poate adăuga o linie dreaptă. Când un traseu e gata, poate fi umplut cu metoda `fill` sau conturat cu metoda `stroke`.

Mutarea pixelilor dintr-o imagine sau din alt canvas pe canvasul nostru se face cu metoda `drawImage`. Implicit, metoda aceasta desenează toată imaginea sursă, dar dacă îi dai mai mulți parametri, poți copia o anumită zonă din imagine. Am folosit asta pentru jocul nostru, copiind poziții individuale ale personajului dintr-o imagine care conținea multe astfel de poziții.

Transformările îți permit să desenezi o formă în mai multe orientări. Un context de desenare 2D are o transformare curentă care poate fi schimbată cu metodele `translate`, `scale` și `rotate`. Acestea vor afecta toate operațiile de desenare de după. O stare de transformare poate fi salvată cu metoda `save` și restaurată cu metoda `restore`.

Când arăți o animație pe un canvas, metoda `clearRect` poate fi folosită ca să ștergi o parte din canvas înainte să o redesenezi.

## Exerciții {#exercises}

### Forme {#shapes}

Scrie un program care desenează pe un canvas formele următoare:

1. Un trapez (un dreptunghi care e mai lat pe o parte)

2. Un romb roșu (un dreptunghi rotit cu 45 de grade, adică ¼π radiani)

3. O linie în zigzag

4. O spirală făcută din 100 de segmente de linie dreaptă

5. O stea galbenă

![Imagine cu formele pe care trebuie să le desenezi](pictures/exercise_shapes.png)

Când desenezi ultimele două forme, s-ar putea să vrei să te uiți la explicația pentru `Math.cos` și `Math.sin` din [Capitolul 14](the-document-object-model.md#positioning-and-animating), care descrie cum obții coordonate pe un cerc cu aceste funcții.

Îți recomand să creezi câte o funcție pentru fiecare formă. Transmite ca parametri poziția și, opțional, alte proprietăți, cum ar fi mărimea sau numărul de vârfuri. Alternativa, să scrii numere direct peste tot prin cod, tinde să facă codul inutil de greu de citit și de modificat.

> [!TIP] Indicii
>
> Trapezul (1) se desenează cel mai ușor cu un traseu. Alege niște coordonate potrivite pentru centru și adaugă fiecare dintre cele patru colțuri în jurul centrului.
>
> Rombul (2) poate fi desenat pe calea directă, cu un traseu, sau pe calea interesantă, cu o transformare `rotate`. Ca să folosești rotația, va trebui să aplici un truc asemănător cu ce am făcut în funcția `flipHorizontally`. Pentru că vrei să rotești în jurul centrului dreptunghiului tău și nu în jurul punctului (0, 0), trebuie întâi să faci `translate` până acolo, apoi să rotești și apoi să faci translația înapoi.
>
> Ai grijă să resetezi transformarea după ce desenezi orice formă care creează una.
>
> La zigzag (3) devine nepractic să scrii un apel nou la `lineTo` pentru fiecare segment de linie. În schimb, ar trebui să folosești o buclă. Poți face ca fiecare iterație să deseneze fie două segmente de linie (spre dreapta și apoi iar spre stânga), fie unul, caz în care trebuie să folosești paritatea (`% 2`) indexului buclei ca să decizi dacă mergi spre stânga sau spre dreapta.
>
> Vei avea nevoie de o buclă și pentru spirală (4). Dacă desenezi o serie de puncte, fiecare punct mutându-se mai departe pe un cerc în jurul centrului spiralei, obții un cerc. Dacă, în timpul buclei, schimbi raza cercului pe care pui punctul curent și faci mai mult de o tură, rezultatul e o spirală.
>
> Steaua (5) din imagine e construită din linii `quadraticCurveTo`. Ai putea desena una și cu linii drepte. Împarte un cerc în opt bucăți pentru o stea cu opt vârfuri, sau în câte bucăți vrei. Desenează linii între aceste puncte, făcându-le să se curbeze spre centrul stelei. Cu `quadraticCurveTo`, poți folosi centrul ca punct de control.

### Diagrama circulară {#the-pie-chart}

[Mai devreme](#drawing-a-pie-chart) în capitol am văzut un program de exemplu care desena o diagramă circulară. Modifică programul astfel încât numele fiecărei categorii să fie afișat lângă felia care o reprezintă. Încearcă să găsești un fel plăcut la vedere de a poziționa automat acest text, care să meargă și pentru alte seturi de date. Poți presupune că categoriile sunt destul de mari cât să lase loc pentru etichetele lor.

S-ar putea să ai iar nevoie de `Math.sin` și `Math.cos`, care sunt descrise în [Capitolul 14](the-document-object-model.md#positioning-and-animating).

> [!TIP] Indicii
>
> Va trebui să apelezi `fillText` și să dai proprietăților `textAlign` și `textBaseline` ale contextului valori astfel încât textul să ajungă unde vrei tu.
>
> Un fel rezonabil de a poziționa etichetele ar fi să pui textul pe linia care pleacă din centrul diagramei și trece prin mijlocul feliei. Nu vrei să pui textul lipit de marginea diagramei, ci să-l muți în afara ei cu un anumit număr de pixeli.
>
> Unghiul acestei linii e `currentAngle + 0.5 * sliceAngle`. Codul următor găsește o poziție pe această linie, la 120 de pixeli de centru:
>
> ```javascript
> let middleAngle = currentAngle + 0.5 * sliceAngle;
> let textX = Math.cos(middleAngle) * 120 + centerX;
> let textY = Math.sin(middleAngle) * 120 + centerY;
> ```
>
> Pentru `textBaseline`, valoarea `"middle"` e probabil potrivită când folosești această abordare. Ce folosești pentru `textAlign` depinde de partea cercului în care ne aflăm. În stânga, ar trebui să fie `"right"`, iar în dreapta, `"left"`, ca textul să fie poziționat departe de diagramă.
>
> Dacă nu știi sigur cum afli în ce parte a cercului se află un anumit unghi, uită-te la explicația pentru `Math.cos` din [Capitolul 14](the-document-object-model.md#positioning-and-animating). Cosinusul unui unghi ne spune cărei coordonate x îi corespunde, iar asta ne spune exact în ce parte a cercului suntem.

### O minge care sare {#a-bouncing-ball}

Folosește tehnica `requestAnimationFrame` pe care am văzut-o în [Capitolul 14](the-document-object-model.md#positioning-and-animating) și în [Capitolul 16](project-a-platform-game.md#running-the-game) ca să desenezi o cutie cu o minge care sare în ea. Mingea se mișcă cu o viteză constantă și ricoșează din pereții cutiei când îi lovește.

> [!TIP] Indicii
>
> O cutie se desenează ușor cu `strokeRect`. Definește o variabilă care să-i țină mărimea, sau două variabile dacă lățimea și înălțimea cutiei tale diferă. Ca să creezi o minge rotundă, începe un traseu și apelează `arc(x, y, radius, 0, 7)`, care creează un arc de la zero până la mai mult de un cerc întreg. Apoi umple traseul.
>
> Ca să modelezi poziția și viteza mingii, poți folosi clasa `Vec` din [Capitolul 16](project-a-platform-game.md#actors). Dă-i o viteză de pornire, de preferat una care să nu fie pur verticală sau orizontală, și la fiecare cadru înmulțește acea viteză cu timpul care a trecut. Când mingea ajunge prea aproape de un perete vertical, inversează componenta *x* a vitezei ei. La fel, inversează componenta *y* când lovește un perete orizontal.
>
> După ce găsești noua poziție și noua viteză a mingii, folosește `clearRect` ca să ștergi scena și redeseneaz-o folosind noua poziție.

### Oglindire calculată dinainte {#precomputed-mirroring}

Un lucru neplăcut la transformări e că încetinesc desenarea imaginilor bitmap. Poziția și mărimea fiecărui pixel trebuie transformate și, deși e posibil ca pe viitor browserele să devină mai istețe cu transformările, în prezent ele cresc în mod măsurabil timpul necesar ca să desenezi un bitmap.

Într-un joc ca al nostru, în care desenăm un singur sprite transformat, asta nu e o problemă. Dar imaginează-ți că trebuie să desenăm sute de personaje sau mii de particule care se rotesc dintr-o explozie.

Gândește-te la un fel de a desena un personaj întors fără să încarci alte fișiere imagine și fără să fie nevoie de apeluri transformate la `drawImage` la fiecare cadru.

> [!TIP] Indicii
>
> Cheia soluției e faptul că putem folosi un element canvas ca imagine sursă pentru `drawImage`. Se poate crea un element `<canvas>` în plus, fără să-l adăugăm în document, și desenăm pe el sprite-urile noastre întoarse, o singură dată. Când desenăm un cadru propriu-zis, doar copiem sprite-urile deja întoarse pe canvasul principal.
>
> E nevoie de puțină grijă, pentru că imaginile nu se încarcă instantaneu. Facem desenarea întoarsă o singură dată și, dacă o facem înainte să se încarce imaginea, nu va desena nimic. Un handler pentru `"load"` pe imagine poate fi folosit ca să desenăm imaginile întoarse pe canvasul în plus. Acest canvas poate fi folosit ca sursă de desenare imediat (va fi pur și simplu gol până desenăm personajul pe el).

[Rulează exemplele online](https://eloquentjavascript.net/17_canvas.html)
