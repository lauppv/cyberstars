# Modelul cutiei {#the-box-model}

Modelul cutiei (box model) descrie cum se stabilesc cu CSS **dimensiunea** și **spațierea** elementelor block. Aici sunt prezentate principalele proprietăți care stabilesc modelul cutiei pentru un element.

## Lățime și înălțime {#width--height}

Implicit, un element block este la fel de lat ca containerul și la fel de înalt cât conținutul pe care îl are. Hai să ne uităm la un exemplu: un div care conține ceva text. (Îi dăm o culoare de fundal ca să vedem mai ușor cutia.)

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n}",
  "tab": "css"
}
```

Putem aplica o lățime și/sau o înălțime fixă ca să schimbăm dimensiunea cum vrem:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\theight: 20rem;\n\twidth: 80%;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să schimbi valorile proprietăților `width` și `height`.

Totuși, trebuie să avem grijă când setăm o înălțime, pentru că, dacă e prea mult conținut, acesta va ieși în afara containerului:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\theight: 4rem;\n\twidth: 80%;\n}",
  "tab": "css"
}
```

Așa că, în general, e bine ca, în cele mai multe cazuri, înălțimea să se descurce singură.

> O înălțime fixă poate crea probleme dacă textul are nevoie de mai multe rânduri decât încap în ea, așa că cel mai sigur e să lași înălțimea să fie stabilită automat.

### max-width/height și min-width/height {#max-widthheight--min-widthheight}

Aceste proprietăți înrudite îți permit să setezi o lățime sau o înălțime maximă, până la care un element se poate întinde, ori o lățime sau o înălțime minimă, până la care un element se poate micșora. Proprietățile acestea se pot combina ca să lucreze împreună:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tmax-width: 250px;\n\tmin-width: 200px;\n\twidth: 40%;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Încearcă să redimensionezi fereastra de previzualizare a demo-ului: prinde colțul din dreapta jos și trage. Observă cum elementul crește, dar doar până la 250px, și se micșorează, dar doar până la 200px.

## Padding {#padding}

Padding-ul definește spațiul *din interiorul* unui element, dintre marginea cutiei și conținutul elementului. Proprietatea simplă **padding** este o prescurtare pentru **padding-top, padding-right, padding-bottom, padding-left.** (Observă că proprietățile din prescurtare sunt în ordinea acelor de ceasornic, începând de sus.)

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tpadding: 1rem 2rem 10px 20px;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, încearcă să schimbi valorile pentru `padding` pe diferite laturi ale elementului. Observă cum conținutul este împins departe de marginile cutiei.

Există și versiuni și mai scurte ale prescurtării:

- **Trei valori:** sus, stânga și dreapta împreună, jos.
- **Două valori:** sus și jos împreună, stânga și dreapta împreună.
- **O valoare:** toate laturile.

```css
.top-leftright-bottom {
	padding: 1rem 2rem 10px;
}

.topbottom-leftright {
	padding: 1rem 2rem;
}

.topbottomleftright {
	padding: 3rem;
}
```

Poți folosi, desigur, și proprietățile neprescurtate, pentru fiecare latură în parte:

```css
.one-side-only {
	padding-left: 3rem;
}
```

Observă că padding-ul se *adaugă* la dimensiunile pe care cutia le are deja, cu excepția cazului în care cutia își umple deja containerul (ca o cutie pe toată lățimea). În cazul acesta, padding-ul împinge conținutul spre interior ca să-și facă loc.

## Margin {#margin}

Margin-ul definește spațiul *din jurul* unui element, dintre element și vecinii lui. Ca la padding, proprietatea simplă **margin** este o prescurtare pentru **margin-top, margin-right, margin-bottom, margin-left.** Pentru demonstrație avem nevoie de două div-uri.

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>\n\n<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tmargin: 1rem 2rem 10px 20px;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, încearcă să schimbi valorile pentru `margin` pe diferitele laturi. Observă cum, ca răspuns, cutiile se depărtează una de alta și de marginile ferestrei de previzualizare.

Observă că div-urile sunt împinse departe unul de altul și de marginile containerului (body) cu valorile date în margin. Acolo unde e loc (cum e aici pe verticală), margin-ul se adaugă la spațiul pe care cutia îl ocupă deja. Totuși, acolo unde nu e loc (cum e aici pe orizontală, unde body-ul o limitează), margin-ul intră în spațiul pe care îl ocupă cutia.

Se aplică aceleași reguli de prescurtare ca la padding. Proprietățile din prescurtare sunt în ordinea acelor de ceasornic, începând de sus. Există aceleași versiuni cu trei, două și o valoare, și aceleași proprietăți pentru o singură latură.

```css
.top-leftright-bottom {
	margin: 1rem 2rem 10px;
}

.topbottom-leftright {
	margin: 1rem 2rem;
}

.topbottomleftright {
	margin: 3rem;
}

.one-side-only {
	margin-left: 3rem;
}
```

### Centrarea pe orizontală cu margin {#horizontal-centering-with-margin}

Un lucru util la **margin** este că permite centrarea pe orizontală a unui element cu valoarea *auto*, care pur și simplu ocupă spațiul disponibil. De exemplu:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tmargin: 0 auto; /*0 top and bottom, auto left and right*/\n\twidth: 50%;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, încearcă să redimensionezi fereastra de previzualizare: prinde colțul din dreapta jos și trage. Observă cum elementul rămâne mereu centrat pe orizontală.

## Border {#border}

Border-ul, nicio surpriză, se folosește ca să adaugi un contur pe marginea exterioară a unui element. E format din trei proprietăți importante:

- **border-width:** folosește o valoare de mărime ca să seteze grosimea conturului. Obligatorie ca border-ul să funcționeze.
- **border-style:** definește aspectul border-ului. Câteva valori des folosite sunt: *dotted, dashed, solid* și *double.* Obligatorie ca border-ul să funcționeze.
- **border-color:** definește culoarea border-ului. Opțională. Dacă nu e definită nicio culoare, border-ul va avea culoarea textului.

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment.\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tborder-color: green;\n\tborder-style: solid;\n\tborder-width: 2px;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, joacă-te cu diferitele valori pentru `border`. Vezi ce se întâmplă când schimbi culoarea sau lățimea. Pentru stil, încearcă valori ca `dotted` sau `dashed`.

Border-ul se aplică în afara padding-ului:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment.\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tborder-color: green;\n\tborder-style: solid;\n\tborder-width: 2px;\n\tpadding: 2rem;\n}",
  "tab": "css"
}
```

Există și o proprietate **prescurtată** pentru border (pur și simplu **border**). Ordinea valorilor este strictă (și despărțită prin spații): *border-width border-style border-color(opțional)*.

```css
.example-div-border-shorthand {
	border: 2px solid green;
}
```

Există și versiuni pentru **o singură latură** ale tuturor proprietăților border, inclusiv ale prescurtării:

```css
.example-div-border-left {
	border-left-color: green;
	border-left-style: solid;
	border-left-width: 2px;
}

.example-div-border-left-shorthand {
	border-left: 2px solid;
}
```

Ca la padding și margin, border-ul se adaugă la dimensiunea totală a unui element, cu excepția cazului în care nu e loc. Atunci împinge conținutul spre interior ca să-și facă loc.

## Box Sizing {#box-sizing}

Cum am spus în secțiunile de mai sus, implicit, padding-ul și border-ul se *adaugă* la dimensiunea de pornire a unui element. Asta înseamnă că, atunci când dimensiunea unei cutii este definită prin lățime și/sau înălțime, dacă adaugi padding sau border, dimensiunea finală a cutiei va fi mai mare decât cea definită la început. Așa:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tborder: 10px solid;\n\tpadding: 3rem;\n\twidth: 50%;\n}",
  "tab": "css"
}
```

După cum vezi, div-ul este mai lat de 50% din lățimea containerului, pentru că i se adaugă padding-ul și border-ul.

Cu proprietatea **box-sizing** și valoarea **border-box**, putem face ca padding-ul și border-ul să *împingă spre interior* din dimensiunea definită a elementului, în loc să se adauge la ea. Așa îți păstrezi dimensiunile pe care le-ai vrut:

```demo
{
  "html": "<div class=\"example-div\">\"There will call upon you to-night, at a quarter to eight oclock,\" it said, \"a gentleman who desires to consult you upon a matter of the very deepest moment. Your recent services to one of the royal houses of Europe have shown that you are one who may safely be trusted with matters which are of an importance which can hardly be exaggerated..\"</div>",
  "css": ".example-div{\n\tbackground-color: powderblue;\n\tborder: 10px solid;\n\tbox-sizing: border-box;\n\tpadding: 3rem;\n\twidth: 50%;\n}",
  "tab": "css"
}
```

Cu border-box aplicat, cutia are acum exact 50% din container, iar padding-ul și border-ul au fost adăugate *în interiorul* acelui spațiu.

Lucrul acesta este incredibil de util.

## Demo interactiv {#interactive-demo}

> [!TIP] Încearcă
> Mai jos e un mic experiment în care te poți juca cu proprietățile modelului cutiei și poți vedea cum se influențează una pe alta.

```demo
{
  "html": "<div class=\"dominant-example box-model-demo\">\n\n\t<div class=\"controls\">\n\t\t\n\t\t<div class=\"control-group\">\n\t\t\t\n\t\t\t<h3 class=\"outer-div-heading\" id=\"outer-div-controls\">Outer Div Controls</h3>\n\t\t\n\t\t\t<label for=\"outer-div-margin\" id=\"outer-div-margin-amount\">Margin: 10px</label>\n\n\t\t\t<input id=\"outer-div-margin\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"outer-div-padding\" id=\"outer-div-padding-amount\">Padding: 10px</label>\n\n\t\t\t<input id=\"outer-div-padding\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"outer-div-border\" id=\"outer-div-border-amount\">Border-Width: 1px</label>\n\n\t\t\t<input id=\"outer-div-border\" type=\"range\" min=\"1\" max=\"10\" step=\"1\" value=\"1\">\n\t\t\t\n\t\t</div>\n\t\t\n\t\t<div class=\"control-group\">\n\t\t\t\n\t\t\t<h3 class=\"inner-div-1-heading\" id=\"inner-div-1-controls\">Inner Div 1 Controls</h3>\n\t\t\n\t\t\t<label for=\"inner-div-1-margin\" id=\"inner-div-1-margin-amount\">Margin: 10px</label>\n\n\t\t\t<input id=\"inner-div-1-margin\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"inner-div-1-padding\" id=\"inner-div-1-padding-amount\">Padding: 10px</label>\n\n\t\t\t<input id=\"inner-div-1-padding\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"inner-div-1-border\" id=\"inner-div-1-border-amount\">Border-Width: 1px</label>\n\n\t\t\t<input id=\"inner-div-1-border\" type=\"range\" min=\"1\" max=\"10\" step=\"1\" value=\"1\">\n\t\t\t\n\t\t</div>\n\t\t\n\t\t<div class=\"control-group\">\n\t\t\t\n\t\t\t<h3 class=\"inner-div-2-heading\" id=\"inner-div-2-controls\">Inner Div 2 Controls</h3>\n\t\t\n\t\t\t<label for=\"inner-div-2-margin\" id=\"inner-div-2-margin-amount\">Margin: 10px</label>\n\n\t\t\t<input id=\"inner-div-2-margin\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"inner-div-2-padding\" id=\"inner-div-2-padding-amount\">Padding: 10px</label>\n\n\t\t\t<input id=\"inner-div-2-padding\" type=\"range\" min=\"1\" max=\"50\" step=\"1\" value=\"10\">\n\t\t\n\t\t\t<label for=\"inner-div-2-border\" id=\"inner-div-2-border-amount\">Border-Width: 1px</label>\n\n\t\t\t<input id=\"inner-div-2-border\" type=\"range\" min=\"1\" max=\"10\" step=\"1\" value=\"1\">\n\t\t\t\n\t\t</div>\n\t\t\n\t</div>\n\n\t<div id=\"outer-div\">\n\t\t<div id=\"inner-div-1\" class=\"inner-div\">\n\t\t\tInner Div 1\n\t\t</div>\n\t\t<div id=\"inner-div-2\" class=\"inner-div\">\n\t\t\tInner Div 2\n\t\t</div>\n\t</div>\n\n</div>\n\n<script>\n\t\t\tdocument.addEventListener(\"DOMContentLoaded\", () => {\n\t\t\t\tfunction adjuster( select ) {\n\n\t\t\t\t\t// Margin Selectors\n\t\t\t\t\tvar margin = document.getElementById( select + '-margin' ),\n\t\t\t\t\t\tmarginDiv = document.getElementById( select + '-margin-amount' ),\n\t\t\t\t\t\touterDiv = document.getElementById( select );\n\n\t\t\t\t\t// Update Margin\n\t\t\t\t\tmargin.onchange = function() {\n\t\t\t\t\t\tmarginDiv.innerHTML = 'Margin: ' + this.value + 'px';\n\t\t\t\t\t\touterDiv.style.margin = this.value + 'px';\t\n\t\t\t\t\t}\n\n\t\t\t\t\t// Padding Selectors\n\t\t\t\t\tvar padding = document.getElementById( select + '-padding' ),\n\t\t\t\t\t\tpaddingDiv = document.getElementById( select + '-padding-amount' );\n\n\t\t\t\t\t// Update Padding\n\t\t\t\t\tpadding.onchange = function() {\n\t\t\t\t\t\tpaddingDiv.innerHTML = 'Padding: ' + this.value + 'px';\n\t\t\t\t\t\touterDiv.style.padding = this.value + 'px';\n\t\t\t\t\t}\n\n\t\t\t\t\t// Border Selectors\n\t\t\t\t\tvar border = document.getElementById( select + '-border' ),\n\t\t\t\t\t\tborderDiv = document.getElementById( select + '-border-amount' );\n\n\t\t\t\t\t// Update Border\n\t\t\t\t\tborder.onchange = function() {\n\t\t\t\t\t\tborderDiv.innerHTML = 'Border-Width: ' + this.value + 'px';\n\t\t\t\t\t\touterDiv.style.borderWidth = this.value + 'px';\n\t\t\t\t\t}\n\t\t\t\t\t\n\t\t\t\t};\n\n\t\t\t\tadjuster('outer-div');\n\n\t\t\t\tadjuster('inner-div-1');\n\n\t\t\t\tadjuster('inner-div-2');\n\t\t\t});\n\t\t</script>",
  "css": ":root {\n\t--color-blue-dark: #4f6388;\n\t--color-orange: lightsalmon;\n}\n\n.box-model-demo {\n\tbox-shadow: 0 4px 7px rgba( 0, 0, 0, .3 );\n\ttext-align: center;\n}\n\n.box-model-demo label {\n\tdisplay: block;\n}\n\n.box-model-demo #outer-div, .box-model-demo .inner-div {\n\tbackground-color: var(--color-blue-dark);\n\tborder: 1px solid #c3d8ff;\n\tmargin: 10px;\n\tpadding: 10px;\n\ttransition: all .3s;\n}\n\n.box-model-demo .inner-div {\n\tbackground-color: var(--color-orange);\n\tcolor: white;\n\tfont-weight: bold;\n\ttext-shadow: 0 0 3px rgba( 0, 0, 0, .4 );\n}\n\n#inner-div-2 {\n\tbackground-color: rgb(76, 185, 185);\n}\n\n.box-model-demo h3 {\n\tfont-size: 1.2rem;\n\tmargin: .5rem 0 1rem;\n}\n\n.box-model-demo h3:before {\n\tcontent: '◼ ';\n\tfont-size: 1.5rem;\n}\n\n.outer-div-heading:before {\n\tcolor: var(--color-blue-dark);\n}\n\n.inner-div-1-heading:before {\n\tcolor: var(--color-orange);\n}\n\n.inner-div-2-heading:before {\n\tcolor: rgb(76, 185, 185);\n}\n\n.box-model-demo .controls {\n\tpadding-top: 2rem;\n}\n\n.box-model-demo .control-group {\n\tmargin-bottom: 1.5rem;\n}\n\n.box-model-demo input[type=range] {\n\tmax-width: 11rem;\n\twidth: 80%;\n}\n\n@media ( min-width: 550px ){\n\t.box-model-demo .controls {\n\t\tdisplay: flex;\n\t}\n\n\t.box-model-demo .control-group {\n\t\tborder-right: 1px solid #ddd;\n\t\tpadding: 1rem;\n\t\twidth: 33.3%;\n\t}\n\n\t.box-model-demo .control-group:last-child {\n\t\tborder: none;\n\t}\n}\n"
}
```

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0afua)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-box-model)

## Resurse {#resource-links}

- [Tot ce trebuie să știi despre marginile în CSS](https://www.smashingmagazine.com/2019/07/margins-in-css/)
