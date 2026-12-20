# Flexbox {#flexbox}

Flexbox este un sistem CSS puternic și flexibil pentru așezarea elementelor pe **un singur rând** / de-a lungul unei singure axe. Articolul acesta acoperă doar elementele de bază ale flexbox. Poate vrei să cauți pe cont propriu proprietăți și tehnici mai avansate.

## Activarea flexbox {#activating-flexbox}

Flexbox se activează pentru un grup de elemente aplicând `display: flex;` părintelui *direct* al elementelor care trebuie așezate pe un rând. Un truc bun ca să ții minte că proprietățile flex se aplică părintelui direct:

> Părinții își țin pe linie *propriii* **copii** (în engleză „in line”, joc de cuvinte intenționat). Ei **nu** răspund de nepoți sau de alți descendenți.

Hai să ne uităm la puțin cod. Dacă pornim de la o serie de elemente care au același părinte:

```demo
{
  "html": "<div class=\"parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n}\n\ndiv, ul {\n\tmargin: .5rem;\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n}\n\nul {\n\tbackground-color: khaki;\n}",
  "tab": "css"
}
```

Putem aplica `display: flex;` div-ului părinte, iar copiii lui direcți sunt așezați automat pe o linie orizontală, aliniați la stânga, după valorile implicite din flexbox:

```demo
{
  "html": "<div class=\"parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: flex;\n}\n\ndiv, ul {\n\tmargin: .5rem;\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n}\n\nul {\n\tbackground-color: khaki;\n}",
  "tab": "css"
}
```

*Observă că elementele de listă tot se așază unul peste altul. Asta pentru că nu sunt copii direcți ai div-ului setat pe flex.*

## Direcția flex {#flex-direction}

Cum am spus mai sus, implicit copiii flex sunt așezați pe un rând orizontal, dar putem folosi proprietatea `flex-direction` pe părintele flex ca să schimbăm direcția liniei. Valorile posibile sunt:

- `row`: valoarea implicită, care așază elementele pe o linie orizontală.
- `row-reverse`: inversează ordinea elementelor și le așază pe o linie orizontală.
- `column`: așază elementele pe o linie verticală.
- `column-reverse`: inversează ordinea elementelor și le așază pe o linie verticală.

Direcția stabilită aici se numește **axa principală** (main axis).

![Ilustrație pentru flex-direction](images/flex-direction-illustration.png "Aici, linia cu săgeată arată direcția axei principale.")

Și iată un exemplu asemănător, cu cod:

```demo
{
  "html": "<h2>Row</h2>\n\n<div class=\"row-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Row Reverse</h2>\n\n<div class=\"row-reverse-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Column</h2>\n\n<div class=\"column-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Column Reverse</h2>\n\n<div class=\"column-reverse-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n}\n\n.row-parent {\n\tdisplay: flex;\n\tflex-direction: row; /*This is the default*/\n}\n\n.row-reverse-parent {\n\tdisplay: flex;\n\tflex-direction: row-reverse;\n}\n\n.column-parent {\n\tdisplay: flex;\n\tflex-direction: column;\n}\n\n.column-reverse-parent {\n\tdisplay: flex;\n\tflex-direction: column-reverse;\n}\n\ndiv, ul {\n\tmargin: .5rem;\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n}\n\nul {\n\tbackground-color: khaki;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferitele valori posibile pentru `flex-direction` la selectorul `.row-parent`. Fii atent cum își schimbă copiii direcția și ordinea.

## Justify Content {#justify-content}

Implicit, copiii flex sunt aliniați pe *axa principală* la începutul liniei axei, cam ca niște cuvinte într-o propoziție. Dar asta se poate schimba cu proprietatea `justify-content` pe părintele flex. Valorile posibile sunt:

- `flex-start`: valoarea implicită, care grupează elementele în ordine la începutul liniei axei principale.
- `flex-end`: grupează elementele la capătul axei principale.
- `center`: grupează elementele exact în centru.
- `space-between`: împarte elementele de-a lungul axei principale, iar spațiul rămas e pus în mod egal *între* elemente.
- `space-around`: împarte elementele de-a lungul axei principale, iar spațiul rămas e pus în mod egal *de o parte și de alta* a fiecărui element.
- `space-evenly`: împarte elementele de-a lungul axei principale, iar spațiul rămas e pus în mod egal *în jurul* elementelor.

> Justify-content controlează cum sunt **distanțate** elementele unele de altele în container.

![Ilustrație pentru justify-content](images/justify-content-illustration.png "În această ilustrație, cutia cu fundalul mai închis reprezintă părintele flex.")

Și un exemplu cu cod:

```demo
{
  "html": "<h2>Flex-Start</h2>\n\n<div class=\"flex-start-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Flex-End</h2>\n\n<div class=\"flex-end-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Center</h2>\n\n<div class=\"center-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Space-Between</h2>\n\n<div class=\"space-between-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Space-Around</h2>\n\n<div class=\"space-around-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Space-Evenly</h2>\n\n<div class=\"space-evenly-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n}\n\n.flex-start-parent {\n\tdisplay: flex;\n\tjustify-content: flex-start; /* default */\n}\n\n.flex-end-parent {\n\tdisplay: flex;\n\tjustify-content: flex-end;\n}\n\n.center-parent {\n\tdisplay: flex;\n\tjustify-content: center;\n}\n\n.space-around-parent {\n\tdisplay: flex;\n\tjustify-content: space-around;\n}\n\n.space-between-parent {\n\tdisplay: flex;\n\tjustify-content: space-between;\n}\n\n.space-evenly-parent {\n\tdisplay: flex;\n\tjustify-content: space-evenly;\n}\n\ndiv, ul {\n\tmargin: .5rem;\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n}\n\nul {\n\tbackground-color: khaki;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferitele valori posibile pentru `justify-content` la selectorul `.flex-start-parent`. Fii atent cum sunt redistribuiți copiii de-a lungul axei principale.

### Margin: auto {#margin-auto}

Când `margin: auto` e aplicat pe o latură a unui copil flex, pe axa principală, el împinge acel element și vecinul lui cât mai departe unul de altul. Asta îți dă un control în plus pe axa principală, pe lângă ce permite justify-content. Observă în exemplul următor cum axa principală e definită ca `justify-content: space-between`, dar pentru că elementul din mijloc are `margin-left: auto`, el e împins până la capăt în dreapta și stă chiar lângă ultimul element:

> Pentru că `margin: auto` în flexbox are un efect foarte puternic asupra layoutului, încearcă să-l folosești doar dacă **nicio altă metodă** nu poate obține rezultatul dorit.

```demo
{
  "html": "<div class=\"parent\">\n\n<div>Div 1</div>\n\n<div class=\"example\">Div w/ margin-left</div>\n\n<ul>\n\t<li>List Item 1</li>\n\t<li>List Item 2</li>\n\t<li>List Item 3</li>\n</ul>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n\tdisplay: flex;\n\tjustify-content: space-between;\n}\n\n.example {\n\tmargin-left: auto;\n}\n\ndiv, ul {\n\tmargin: .5rem;\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n}\n\nul {\n\tbackground-color: khaki;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, schimbă `margin-left` în `margin-right` pentru div-ul `.example`. Dacă vrei să mergi mai departe, mută `margin` pe alți selectori și vezi ce se întâmplă.

## Align Items {#align-items}

Implicit, copiii flex sunt întinși astfel încât toți să aibă aceeași mărime pe *axa transversală* (cross axis) (cel puțin cutia care îi conține, așa că un background-color umple tot spațiul acela). Poziția elementului pe axa transversală se controlează cu proprietatea `align-items` pe părintele flex. Valorile posibile sunt:

- `stretch`: valoarea implicită, care mărește elementul ca să umple spațiul liber pe axa transversală.
- `flex-start`: aliniază elementele la începutul liniei axei transversale.
- `flex-end`: aliniază elementele la capătul liniei axei transversale.
- `center`: aliniază elementele în centru pe axa transversală.
- `baseline`: aliniază liniile de bază ale primului rând de text din fiecare element.

> Align-items controlează cum se **aliniază** elementele unele cu altele.

![Ilustrație pentru align-items](images/align-items-illustration.png "În această ilustrație, cutia cu fundalul mai închis reprezintă părintele flex.")

```demo
{
  "html": "<h2>Stretch</h2>\n\n<div class=\"stretch-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Flex-Start</h2>\n\n<div class=\"flex-start-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Flex-End</h2>\n\n<div class=\"flex-end-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Center</h2>\n\n<div class=\"center-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>\n\n<h2>Baseline</h2>\n\n<div class=\"baseline-parent parent\">\n\n\t<div>Div 1</div>\n\n\t<div>Div 2</div>\n\n\t<ul>\n\t\t<li>List Item 1</li>\n\t\t<li>List Item 2</li>\n\t\t<li>List Item 3</li>\n\t</ul>\n\n</div>",
  "css": ".parent {\n\tbackground-color: ghostwhite;\n}\n\n.stretch-parent {\n\tdisplay: flex;\n\talign-items: stretch; /* default */\n}\n\n.flex-start-parent {\n\tdisplay: flex;\n\talign-items: flex-start;\n}\n\n.flex-end-parent {\n\tdisplay: flex;\n\talign-items: flex-end;\n}\n\n.center-parent {\n\tdisplay: flex;\n\talign-items: center;\n}\n\n.baseline-parent {\n\tdisplay: flex;\n\talign-items: baseline;\n}\n\ndiv, ul {\n\tmargin: .5rem;\n\tpadding: .5rem;\n}\n\ndiv div {\n\tbackground-color: cornflowerblue;\n}\n\nul {\n\tbackground-color: khaki;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferitele valori posibile pentru `align-items` la selectorul `.stretch-parent`. Fii atent cum sunt realiniați copiii pe axa transversală.

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0ohsl)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-flexbox)

## Resurse {#resource-links}

- [Flexbox pe MDN](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox)
- [Un ghid complet pentru flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [Un ghid animat pentru flexbox](https://medium.freecodecamp.org/an-animated-guide-to-flexbox-d280cf6afc35)
- [Curs video despre flexbox](https://www.youtube.com/playlist?list=PLu8EoSxDXHP7xj_y6NIAhy0wuCd4uVdid)
- [Tot ce trebuie să știi despre flexbox](https://medium.freecodecamp.org/understanding-flexbox-everything-you-need-to-know-b4013d4dc9af)
- [Solved by Flexbox (demo-uri)](https://philipwalton.github.io/solved-by-flexbox/)
- [Flexbox Froggy (un joc ca să înveți)](https://flexboxfroggy.com/)
