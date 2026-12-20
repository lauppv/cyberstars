# Grid {#grid}

Grid este un sistem CSS puternic și flexibil pentru așezarea elementelor într-o **grilă bidimensională**. Articolul acesta acoperă doar elementele de bază ale gridului. Poate vrei să cauți pe cont propriu proprietăți și tehnici mai avansate.

## Terminologie {#terminology}

**Părintele grid** (grid parent)\
Elementul care le învelește pe celelalte și căruia trebuie să i se aplice cele mai multe proprietăți grid. El trebuie să fie *părintele direct* al elementelor care vor fi așezate în celulele gridului.

**Copiii grid** (grid children)\
Elementele care sunt *copii direcți* ai părintelui grid. Acestea sunt elementele care vor fi așezate ca să încapă în celulele gridului.

**Celulele gridului** (grid cells)\
*Spațiile* definite de intersecțiile coloanelor și rândurilor gridului, asemănătoare celulelor dintr-un tabel de calcul (spreadsheet). În ele sunt așezați copiii grid.

**Liniile gridului** (grid lines)\
Liniile care definesc *marginile* coloanelor sau rândurilor gridului. Sunt numerotate de la stânga la dreapta, respectiv de sus în jos. Sunt importante ca să poziționezi anumiți copii grid în anumite celule ale gridului.

> Te poți gândi la **părintele grid** ca la o parcare. **Celulele gridului** sunt locurile de parcare, create de **liniile gridului**, care definesc marginile rândurilor și coloanelor parcării. În sfârșit, **copiii grid** sunt mașinile care pot intra în locurile de parcare.

## Activarea gridului {#activating-grid}

La fel ca la flexbox, gridul se activează pentru un grup de elemente aplicând `display: grid;` părintelui *direct* al elementelor care trebuie așezate pe un rând.

> Ține minte că părinții grid influențează doar copiii lor direcți. Ei nu răspund de nepoți sau de alți descendenți.

Hai să ne uităm la puțin cod. Dacă pornim de la o serie de elemente care au același părinte:

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div>Div 2</div>\n\n<div>Div 3</div>\n\n<div>Div 4</div>\n\n<div>Div 5</div>\n\n<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n}\n\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}",
  "tab": "css"
}
```

Aplicăm `display: grid;` div-ului părinte, dar pare că nu se întâmplă nimic:

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div>Div 2</div>\n\n<div>Div 3</div>\n\n<div>Div 4</div>\n\n<div>Div 5</div>\n\n<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: grid;\n}\n\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}",
  "tab": "css"
}
```

Asta pentru că layoutul gridului nu e definit. Gridul a fost activat, dar nu există celule în care să fie puși copiii grid. Pentru asta avem nevoie de proprietățile Grid Template.

## Grid Template {#grid-template}

Proprietățile `grid-template-columns` și `grid-template-rows` ne permit să definim oricâte coloane, respectiv rânduri, în care vor fi puse elementele copii ale gridului.

![Ilustrație pentru grid-template](images/grid-template-illustration.png "Aici, liniile albe arată delimitările dintre celulele gridului.")

Implicit nu există coloane în grid, iar rândurile gridului sunt generate automat, după conținut.

Pentru fiecare dintre aceste proprietăți, poți defini oricâte coloane/rânduri, dând câte o valoare de mărime pentru fiecare. Valorile de mărime se separă prin spațiu. Hai să ne uităm la un exemplu de cod:

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div>Div 2</div>\n\n<div>Div 3</div>\n\n<div>Div 4</div>\n\n<div>Div 5</div>\n\n<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: grid;\n\tgrid-template-columns: 100px 200px 100px; /* 3 values = 3 columns */\n\tgrid-template-rows: 4rem 2rem; /* 2 values = 2 rows */\n}\n\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, vezi ce se întâmplă când schimbi valorile proprietăților grid template. Adaugă sau șterge valori (ține minte că valorile trebuie separate prin spațiu). Ce se întâmplă când amesteci tipuri de unități de măsură?

Rezultatul este că div-urile sunt așezate pe trei coloane (pentru că sunt date trei valori pentru `grid-template-columns`), iar coloanele au 100px, 200px și, respectiv, 300px lățime. Iar div-urile sunt așezate pe două rânduri (pentru că sunt date două valori pentru `grid-template-rows`), iar rândurile au 4rem și, respectiv, 2rem înălțime.

> Numărul de coloane depinde de numărul de mărimi date în valoarea grid-template-column.

### Rânduri automate {#automatic-rows}

E important să repetăm aici că rânduri noi se adaugă automat în grid ori de câte ori există mai mult conținut decât pot cuprinde rândurile definite explicit. (De aceea, uneori e mai bine să nu definești niciun rând explicit și să te bazezi doar pe rândurile automate.) Aceste rânduri automate noi au mărimea după conținutul lor. Hai să vedem ce se întâmplă când definim un singur rând explicit:

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div>Div 2</div>\n\n<div>Div 3</div>\n\n<div>Div 4</div>\n\n<div>Div 5</div>\n\n<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: grid;\n\tgrid-template-columns: 100px 100px; /* 2 values = 2 columns */\n\tgrid-template-rows: 4rem; /* 1 values = 1 row */\n}\n\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, adaugă rânduri noi și observă cum div-urile se redimensionează ca să se potrivească cu valoarea (sau valorile) pe care le dai.

Observă că doar primul rând are mărimea dată de valoarea pentru `grid-template-rows`. Restul div-urilor sunt puse pe rânduri noi, după nevoie, dar acele rânduri primesc automat mărimea potrivită pentru div-uri.

> Numărul de rânduri depinde de cât conținut au copiii grid.

### Unitatea fr {#the-fr-unit}

În exemplele de până acum am folosit unități CSS fixe, care nu cresc și nu se micșorează odată cu containerul. Dacă am vrea să facem gridul fluid, am putea folosi procente, dar procentele pot fi înșelătoare (mai ales combinate cu grid gap, pe care îl vom explora imediat). Din fericire, CSS Grid ne dă noua unitate `fr`. Unitatea `fr` reprezintă o fracțiune din spațiul disponibil.

> Te poți gândi la unitatea `fr` ca la „părțile” dintr-o rețetă. „O parte lapte, două părți făină” înseamnă că, oricât de mare ar fi porția, vor fi mereu trei părți egale în total.

Practic, 100 se împarte la numărul total de fr-uri date, iar rezultatul este procentul de spațiu care îi revine fiecărui fr. Hai să ne uităm la câteva exemple ca să înțelegem:

- `grid-template-columns: 1fr 1fr 1fr 1fr;`. Aici sunt date în total patru fr-uri, deci fiecare fr e 25% din spațiul disponibil (1/4 din 100%).
- `grid-template-columns: 1fr 1fr 2fr;`. Aici sunt tot patru fr-uri în total și fiecare fr e 25% din spațiul disponibil, dar sunt împărțite altfel: a treia coloană primește două fr-uri, adică 50% din spațiul disponibil.
- `grid-template-columns: 1fr 500px 1fr;`. Aici există o coloană definită în pixeli, așa că acel număr de pixeli se scade întâi din spațiul disponibil. Apoi spațiul rămas se împarte egal între cele două fr-uri date. Fiecare primește 50% (1/2 din 100%) din spațiul rămas.

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div>Div 2</div>\n\n<div>Div 3</div>\n\n<div>Div 4</div>\n\n<div>Div 5</div>\n\n<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: grid;\n\tgrid-template-columns: 1fr 2fr 1fr; /* 4 frs total = 25% each */\n}\n\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, schimbă numărul de fr-uri din valori. Adaugă coloane noi cu unități fr. Amestecă și valori în pixeli sau rem pentru o coloană.

### Prescurtarea repeat {#repeat-shorthand}

Când vrei într-un grid template mai multe rânduri sau coloane care au toate aceeași mărime, poți folosi prescurtarea *repeat* ca să scrii cod mai eficient. Cuvântul repeat e urmat imediat de paranteze. În paranteze, prima valoare setează numărul de coloane. A doua valoare, pusă după o virgulă, setează mărimea coloanelor. Arată așa:

```css
grid-template-columns: repeat( /*Number of columns*/, /*Size of columns*/  );
```

Deci `repeat( 3, 5rem )` ar crea trei coloane de câte 5rem. Iar `repeat( 4, 20px )` ar crea patru coloane de câte 20px.

Prescurtarea repeat poate fi amestecată cu valori normale de template, așa că `100px repeat( 2, 8rem )` ar crea o coloană de 100px, urmată de două coloane de câte 8rem.

## Grid gap {#grid-gap}

Deseori vrei spațiu între rândurile și/sau coloanele unui grid. Ai putea aplica margin direct copiilor grid, dar poate deveni greu de gestionat. Ca să fie ușor, CSS grid oferă `grid-column-gap`, `grid-row-gap` și `grid-gap`, care e o prescurtare ce le combină pe primele două. La `grid-gap`, o singură valoare se aplică și rândurilor, și coloanelor.

![Ilustrație pentru grid-gap](images/grid-gap-illustration.png "Aici, liniile albe arată delimitările dintre celulele gridului.")

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div>Div 2</div>\n\n<div>Div 3</div>\n\n<div>Div 4</div>\n\n<div>Div 5</div>\n\n<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: grid;\n\tgrid-column-gap: .5rem;\n\tgrid-row-gap: 1rem;\n\tgrid-template-columns: repeat( 3, 1fr );\n\tgrid-template-rows: 50px 50px;\n}\n\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, schimbă valorile proprietăților grid gap. Șterge `grid-column-gap` și `grid-row-gap` și înlocuiește-le cu `grid-gap` cu o singură valoare. Observă cum acel singur număr e folosit și pentru spațiul dintre rânduri, și pentru cel dintre coloane.

## Justify Items {#justify-items}

Când conținutul unui copil grid nu e destul de mare ca să umple complet lățimea coloanei care îl conține, `justify-items` se folosește ca să ajustezi cum se comportă copilul pe axa orizontală. Valorile posibile sunt:

- `stretch`: valoarea implicită, în care copilul grid e întins ca să umple toată lățimea coloanei.
- `start`: copilul grid e doar atât de lat cât îi trebuie conținutului și e aliniat la stânga în coloană.
- `end`: copilul grid e doar atât de lat cât îi trebuie conținutului și e aliniat la dreapta în coloană.
- `center`: copilul grid e doar atât de lat cât îi trebuie conținutului și e centrat pe orizontală în coloană.

![Ilustrație pentru justify-items](images/justify-items-illustration.png "Aici, blocurile de culoarea somonului reprezintă conținutul copiilor grid.")

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div>Div 2</div>\n\n<div>Div 3</div>\n\n<div>Div 4</div>\n\n<div>Div 5</div>\n\n<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: grid;\n\tgrid-column-gap: .5rem;\n\tgrid-row-gap: 1rem;\n\tgrid-template-columns: repeat( 3, 1fr );\n\tgrid-template-rows: repeat( 3, 5rem );\n\tjustify-items: start;\n}\n\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferitele valori posibile pentru `justify-items`. Poți centra copiii grid în celule? Poți să-i pui în partea dreaptă a celulelor?

## Align Items {#align-items}

Acum, cealaltă direcție. Când conținutul unui copil grid nu e destul de mare ca să umple complet înălțimea rândului care îl conține, `align-items` se folosește ca să ajustezi cum se comportă copilul pe axa verticală. Valorile posibile sunt:

- `stretch`: valoarea implicită, în care copilul grid e întins ca să umple toată înălțimea rândului.
- `start`: copilul grid e doar atât de înalt cât îi trebuie conținutului și e aliniat sus în rând.
- `end`: copilul grid e doar atât de înalt cât îi trebuie conținutului și e aliniat jos în rând.
- `center`: copilul grid e doar atât de înalt cât îi trebuie conținutului și e centrat pe verticală în rând.

![Ilustrație pentru align-items](images/grid-align-items.png "Aici, blocurile de culoarea somonului reprezintă conținutul copiilor grid.")

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div>Div 2</div>\n\n<div>Div 3</div>\n\n<div>Div 4</div>\n\n<div>Div 5</div>\n\n<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\talign-items: end;\n\tbackground-color: ghostwhite;\n\tdisplay: grid;\n\tgrid-column-gap: .5rem;\n\tgrid-row-gap: 1rem;\n\tgrid-template-columns: repeat( 3, 1fr );\n\tgrid-template-rows: repeat( 3, 5rem );\n}\n\t\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, folosește diferitele valori posibile pentru `align-items`. Poți centra pe verticală copiii grid în celule? Poți să-i pui în partea de sus a celulelor?

## Poziționarea copiilor grid {#positioning-grid-children}

Uneori vrem să controlăm unde anume în grid trebuie să stea un anumit copil grid. Uneori vrem ca o singură celulă să se întindă pe mai multe coloane sau rânduri. Sau poate vrem să lăsăm goale unele celule ale gridului. Există foarte multe layouturi sofisticate care se pot obține doar cu un control atât de fin asupra fiecărui copil grid. Pentru asta putem folosi proprietățile `grid-column-start`, `grid-column-end`, `grid-row-start` și `grid-row-end` pe un copil grid.

Ca să folosești aceste proprietăți, trebuie să înțelegi că coloanele și rândurile gridului au linii numerotate pe marginile lor, numite **liniile gridului**. Cel mai bine se explică printr-o ilustrație:

![Ilustrație pentru liniile gridului](images/grid-lines.png "Aici, liniile punctate arată liniile numerotate ale gridului.")

Putem spune unui copil grid să înceapă la o anumită linie a gridului și să se termine la altă linie, pentru fiecare direcție.

```demo
{
  "html": "<div class=\"parent\">\n\n\t<div class=\"div-1\">Div 1</div>\n\n\t<div class=\"div-2\">Div 2</div>\n\n\t<div>Div 3</div>\n\n\t<div>Div 4</div>\n\n\t<div>Div 5</div>\n\n\t<div>Div 6</div>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: grid;\n\tgrid-column-gap: .5rem;\n\tgrid-row-gap: 1rem;\n\tgrid-template-columns: repeat( 3, 1fr );\n\tgrid-template-rows: repeat( 3, 5rem );\n}\n\ndiv {\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n\tborder: 1px solid darkblue;\n}\n\n.div-1 {\n\tgrid-row-start: 1;\n\tgrid-row-end: 3;\n}\n\n.div-2 {\n\tgrid-column-start: 2;\n\tgrid-column-end: 4;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, vezi ce se întâmplă când schimbi valorile proprietăților de start și de sfârșit. Poți face div 1 să înceapă în schimb de la al doilea rând? Poți face div 2 să ocupe doar a treia coloană?

Când poziționezi manual unii copii grid, restul copiilor fac tot ce pot ca să se ajusteze. Din păcate însă, uneori poziționarea manuală a unor copii grid înseamnă că va trebui să-i poziționezi manual și pe ceilalți ca să obții rezultatul dorit.

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0p1ga)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-grid)

## Resurse {#resource-links}

- [Grid pe MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/grid)
- [Un ghid complet pentru grid](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Curs video despre grid](https://www.youtube.com/watch?v=T-slCsOrLcc&list=PLu8EoSxDXHP5CIFvt9-ze3IngcdAc2xKG)
- [Grid prin exemple](https://gridbyexample.com/examples/)
- [Învață CSS Grid](https://learncssgrid.com/)
- [CSS Grid Garden (un joc ca să înveți)](https://cssgridgarden.com/)
- [Uite, mamă, fără media queries: layouturi responsive cu CSS Grid](https://css-tricks.com/look-ma-no-media-queries-responsive-layouts-using-css-grid/)
- [Cum să faci un grid responsive în mod intrinsec](https://evanminto.com/blog/intrinsically-responsive-css-grid-minmax-min/)
- [Framework-uri CSS sau CSS Grid: ce să folosesc în proiectul meu?](https://www.smashingmagazine.com/2018/11/css-frameworks-css-grid/)
