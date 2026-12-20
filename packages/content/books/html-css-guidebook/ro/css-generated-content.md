# Conținut generat cu CSS {#css-generated-content}

Cum am învățat, HTML e pentru conținut, iar CSS e pentru stil. Dar uneori vrem să adăugăm conținut decorativ, doar de stil, în scop vizual. Pentru asta putem folosi pseudo-elementele `:before` și `:after` din CSS, împreună cu proprietatea `content`, ca să inserăm conținut înainte sau după un element.

## Pseudo-elemente {#pseudo-elements}

Poate cel mai ușor mod de a înțelege cum funcționează pseudo-elementele este să vezi unul în acțiune:

```demo
{
  "html": "<p class=\"demonstration\">A paragraph that uses the <em>:before</em> pseudo-element</p>",
  "css": ".demonstration:before {\n\tcontent: \"!!!\";\n\tcolor: cornflowerblue;\n\tfont-size: 1.5rem;\n\tmargin-right: .5rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, înlocuiește semnele de exclamare din proprietatea `content` cu altceva. Unde apare noul conținut? Poți schimba selectorul ca să apară conținutul *după* text?

În exemplul de mai sus, folosim selectorul de pseudo-element `:before` pe elementul în fața căruia vrem să adăugăm conținutul. Apoi, orice punem între ghilimele în valoarea proprietății `content` se afișează *înaintea* paragrafului. Celelalte proprietăți CSS din blocul selectorului se aplică conținutului inserat, așa că aici semnele de exclamare ies mai mari și albastre.

E important să știi că un conținut adăugat cu pseudo-elemente nu e adăugat de fapt în document; e acolo doar vizual, la fel cum o imagine de fundal nu e adăugată în conținutul paginii. Asta înseamnă că motoarele de căutare și screen readerele nu pot citi acel conținut.

> E important să ții minte că un conținut din pseudo-elemente **nu poate fi citit de screen readere** sau de alte tehnologii de asistență.

Din aceste motive, și ca să păstrezi *separarea responsabilităților* (separation of concerns) dintre HTML și CSS, nu trebuie să folosești niciodată pseudo-elemente pentru altceva decât conținut decorativ, care nu e esențial.

## Stilizarea conținutului inserat {#styling-inserted-content}

Cum ai văzut, orice CSS scris în blocul selectorului `:before` sau `:after` se aplică conținutului inserat de proprietatea `content`. Posibilitățile sunt practic nelimitate.

De exemplu, poate vrem ca acest conținut inserat să se comporte ca un element block în loc de comportamentul implicit, inline. Tot ce trebuie să facem este să folosim proprietatea `display`, exact cum am face pe orice alt element:

```demo
{
  "html": "<p class=\"demonstration\">A paragraph that uses the <em>:before</em> pseudo-element</p>",
  "css": ".demonstration:before {\n\tcontent: \"☻\";\n\tdisplay: block;\n\tfont-size: 1.5rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, poți schimba culoarea fețișoarei zâmbitoare? Poți s-o aliniezi în centru?

## Poziționare absolută {#absolute-positioning}

Pentru că un conținut inserat se comportă ca un copil al elementului de care e atașat, îl putem poziționa absolut față de suprafața părintelui. (Ca să-ți reamintești această tehnică, uită-te la [copil absolute cu un părinte relative](the-position-property.md#absolute-with-a-relative-parent) din capitolul despre proprietatea `position`.)

Tot ce avem de făcut este să setăm elementul de care e atașat conținutul inserat pe `position: relative`, iar selectorul `:before` sau `:after` pe `position: absolute`. Apoi putem da proprietăților `bottom`, `left`, `right` și/sau `top` valorile pe care le vrem.

```demo
{
  "html": "<div class=\"card\">\n\t\t\t\t\n\t<h2>A basic card</h2>\n\t\n\t<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>\n\n</div>",
  "css": ".card {\n\tbox-shadow: 2px 2px 4px #aaa;\n\tmargin: 1rem;\n\tmax-width: 15rem;\n\tpadding: 1rem 1rem 2rem;\n\tposition: relative;\n}\n\t\t\t\t\n.card:before {\n\tbottom: 1rem;\n\tcolor: red;\n\tcontent: \"♥\";\n\tfont-size: 2rem;\n\tposition: absolute;\n\tright: 1rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, poți muta inima în colțul din dreapta sus al cardului? Ce se întâmplă dacă ștergi `position: relative` de pe div?
