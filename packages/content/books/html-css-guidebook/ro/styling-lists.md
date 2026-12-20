# Stilizarea listelor {#styling-lists}

Implicit, elementele de listă au fie buline, fie numere, în funcție de tipul listei. Totuși, CSS oferă mai multe tehnici prin care poți personaliza **stilul** și **poziția** markerelor elementelor de listă.

## List Style Type {#list-style-type}

Proprietatea `list-style-type` stabilește ce fel de bulină sau de indicator numeric primește fiecare element de listă. Proprietatea funcționează dacă o aplici listei întregi (`ul` sau `ol`) sau dacă o aplici direct elementelor de listă (`li`). Câteva valori posibile, des folosite:

- `disc`: Valoarea implicită. Un cerc plin.
- `none`: Nu se afișează niciun marker.
- `circle`: Un cerc gol.
- `square`: Un pătrat plin.
- `decimal`: Numere zecimale, numărând de la 1 în sus.
- `decimal-leading-zero`: Numere zecimale cu un zero în față, numărând de la 01 în sus.
- `upper-roman`: Cifre romane mari, numărând de la I în sus.
- `lower-roman`: Cifre romane mici, numărând de la i în sus.
- `upper-latin`: Litere mari ale alfabetului, numărând de la A în sus.
- `lower-latin`: Litere mici ale alfabetului, numărând de la a în sus.

## Liste imbricate {#nested-lists}

Implicit, o listă pusă în interiorul altei liste primește alte buline/numere decât lista părinte. Asta e foarte bine pentru a face vizibilă diferența dintre nivelurile ierarhiei. Ca să creezi stiluri proprii pentru listele imbricate, poți folosi un selector de descendenți. `ul ul` selectează orice listă din interiorul altei liste. Iar `ul ul ul` selectează orice listă imbricată pe cel puțin două niveluri. Și așa mai departe.

```demo
{
  "html": "<ul>\n\n<li>List Item</li>\n\n\t<li>List Item\n\n\t\t<ul>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t</ul>\n\n\t</li>\n\n\t<li>List Item</li>\n\n</ul>\n\n<ol>\n\n\t<li>List Item</li>\n\n\t<li>List Item\n\n\t\t<ol>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t\t<li>Nested List Item</li>\n\n\t\t</ol>\n\n\t</li>\n\n\t<li>List Item</li>\n\n</ol>",
  "css": "ul {\n\tlist-style-type: square;\n}\n\nul ul {\n\tlist-style-type: circle;\n}\n\nol {\n\tlist-style-type: upper-roman;\n}\n\nol ol {\n\tlist-style-type: lower-roman;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferite valori pentru `list-style-type` la diferitele liste. Îți dai seama cum să faci ca doar `ol`-ul imbricat să afișeze numere zecimale?

## Padding-ul implicit {#default-padding}

Implicit, listele au un anumit `padding-left`, care e responsabil pentru indentarea textului. Și, implicit, bulina stă în interiorul zonei de padding. Dacă vrei să elimini sau să ajustezi indentarea, poți pur și simplu să aplici o valoare proprie, de exemplu `padding-left: 0;`

## List Style Position {#list-style-position}

Implicit, bulinele / indicatorii numerici ai elementelor de listă sunt puși în afara layoutului, în stânga alinierii textului. Totuși, poți schimba asta cu proprietatea `list-style-position`. Valoarea implicită este `outside`. Dacă schimbi valoarea în `inside`, bulinele / indicatorii sunt tratați ca parte din text. Probabil se înțelege cel mai bine dintr-un exemplu:

```demo
{
  "html": "<h2>Position Outside (default)</h2>\n\n<ul>\n\n\t<li>“But now,\" says the Once-ler, \"now that you are here, the word of the Lorax seems perfectly clear. Unless someone like you cares a whole awful lot, nothing is going to get better. It is not.”</li>\n\n\t<li>Catch! calls the Once-ler. He lets something fall. It is a Truffula Seed. It is the last one of all! You are in charge of the last of the Truffula Seeds. And Truffula Trees are what everyone needs.</li>\n\n</ul>\n\n<h2>Position Inside</h2>\n\n<ul class=\"inside-list\">\n\n\t<li>“But now,\" says the Once-ler, \"now that you are here, the word of the Lorax seems perfectly clear. Unless someone like you cares a whole awful lot, nothing is going to get better. It is not.”</li>\n\n\t<li>Catch! calls the Once-ler. He lets something fall. It is a Truffula Seed. It is the last one of all! You are in charge of the last of the Truffula Seeds. And Truffula Trees are what everyone needs.</li>\n\n</ul>",
  "css": ".inside-list {\n\tlist-style-position: inside;\n}",
  "tab": "css"
}
```

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-list-styles)

## Resurse {#resource-links}

- [Documentația MDN despre CSS pentru liste](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Lists_and_Counters)
- [Totul despre listele, markerele și contoarele din CSS](https://www.smashingmagazine.com/2019/07/css-lists-markers-counters/)
