# Selectori CSS {#css-selectors}

Ca să dai stil conținutului HTML cu CSS, acel conținut trebuie mai întâi **selectat**, adică identificat, în codul CSS. CSS are mai multe metode prin care poți selecta diferite tipuri de conținut și diferite combinații de conținut. Capitolul acesta le prezintă pe cele mai des folosite.

## Selectorul de element {#element-selector}

Cel mai direct mod de a selecta HTML este să numești direct un element. Orice element poate fi selectat așa, iar stilurile CSS se aplică **tuturor aparițiilor** acelui element.

De exemplu, în exemplul de mai jos, CSS-ul selectează elementul `p` (paragraf), iar stilul de culoare scris în blocul selectorului se aplică tuturor paragrafelor din pagină:

```demo
{
  "html": "<h1>I am a heading, so the color is not applied to me.</h1>\n\n<p>I am a paragraph, so the color is applied to me.</p>\n\n<p>I am also paragraph, so I get the color too.</p>\n\n<p>Me too. I am another paragraph.</p>",
  "css": "p {\n\tcolor: #6a266e;\n}",
  "tab": "css"
}
```

## Selectorul de clasă {#class-selector}

Uneori nu vrei să selectezi *toate* aparițiile unui anumit element, ci doar una sau câteva anume. În cazul acesta poți folosi **selectorul de clasă**.

Așa cum am văzut în capitolul despre [ID-uri și clase](ids-classes.md) în HTML, clasele sunt nume alese de tine, pe care le poți pune pe unul sau mai multe elemente HTML cu un atribut. Deci un element scris ca `<h3 class="special-heading">Heading Text</h3>` reprezintă un titlu de nivelul trei cu numele de clasă *special-heading*.

În CSS, clasele se selectează scriind un punct (.) urmat de numele clasei. Deci, pentru exemplul din paragraful de mai sus, poți selecta clasa în CSS scriind `.special-heading`. Observă că nu e deloc nevoie să scrii numele *elementului*.

În exemplul de mai jos, doar al doilea paragraf are clasa selectată în CSS, așa că doar el primește culoarea textului.

```demo
{
  "html": "<p>I am  a paragraph with no class, so the color is not applied to me.</p>\n\n<p class=\"special-paragraph\">I am  paragraph with the correct class, so I get the color.</p>\n\n<p class=\"another-paragraph\">I have a different class, so I do not get the color.</p>",
  "css": ".special-paragraph {\n\tcolor: #cf8600;\n}",
  "tab": "css"
}
```

## Combinatorul de descendenți {#decendant-combinator}

HTML este structurat ca o serie de elemente *imbricate* (puse unele în altele), iar pentru a vorbi despre această structură folosim termenii unui arbore genealogic (părinte, copil, frate, descendent și așa mai departe). Uneori, în CSS, trebuie să scrii selectori care se referă la aceste relații. **Combinatorul de descendenți** selectează un element care este copil, nepot sau un descendent mai îndepărtat al unuia sau mai multor selectori anume.

Combinatorii de descendenți se scriu ca o serie de selectori despărțiți prin spații, cu părintele primul. De exemplu, `div h2` selectează orice element `h2` care este *descendent* al unui element `div` (pus în interiorul lui), fie că este copil direct, fie stră-stră-strănepot.

În combinatorii de descendenți care selectează elemente imbricate adânc **nu** e nevoie să incluzi elementele intermediare din arborele genealogic. De exemplu, dacă selectezi un `span` pus într-un `li` pus într-un `ul`, *ai putea* să scrii `ul li span`, dar e mai simplu să scrii `ul span` și să sari peste `li`, dacă nu ai un motiv să fii mai specific.

Încă un lucru important de știut este că **orice tip de selector poate fi folosit** într-o relație de descendență. De exemplu, poți folosi o clasă ca părinte și un element ca descendent: `.product-item h3`, care selectează orice `h3` care este descendent al unui element cu clasa `product-item`.

În exemplul acesta sunt doi combinatori de descendenți: unul care selectează un copil direct și unul care selectează un nepot. Uită-te neapărat și în vizualizarea HTML ca să vezi structura elementelor.

```demo
{
  "html": "<section class=\"parent-section\">\n\n<h3>I am an h3 that is the child of the \"parent-section\" class, so I get a pink background.</h3>\n\n<div>\n\n\t<p>I am paragraph that is a grandchild of the \"parent-section\" class, so I get a blue background.</p>\n\n</div>\n\n</section>",
  "css": ".parent-section h3 {\n\tbackground-color: lightpink;\n}\n\n.parent-section p {\n\tbackground-color: lightblue;\n}",
  "tab": "css"
}
```

## Lista de selectori {#selector-list}

Uneori vrei să aplici aceleași stiluri CSS mai multor elemente diferite deodată. Ai putea, desigur, să scrii aceleași stiluri de mai multe ori, în blocuri de selector diferite, dar o **listă de selectori** îți permite să scrii acele stiluri o singură dată, pentru că poți selecta mai multe elemente în același timp.

Listele de selectori se scriu despărțind fiecare selector prin virgulă. De exemplu, `h1, h2, h3` selectează fiecare `h1`, `h2` și `h3`. Într-o listă de selectori poți folosi orice tip de selector sau de combinator și poți amesteca tipurile de selectori. De exemplu, `blockquote, .featured-paragraph` selectează toate elementele `blockquote` și toate elementele cu clasa `featured-paragraph`.

Când scrii liste care includ combinatorul de descendenți sau alți combinatori, e important să știi că fiecare virgulă o ia complet de la capăt cu selectorul. `section h2, p` **nu** selectează paragrafele dintr-o secțiune. Selectează toate elementele `h2` din interiorul unui element `section` și toate elementele `p` de oriunde. Ca să selectezi toate elementele `h2` dintr-un `section` și toate elementele `p` dintr-un `section`, ar trebui să scrii `section h2, section p`.

Iată câteva exemple de liste de selectori. Uită-te neapărat și în tabul HTML ca să vezi structura elementelor.

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p class=\"fancy\">I am paragraph with a class of \"fancy\".</p>\n\n<section class=\"parent-section\">\n\n\t\t<p>I am paragraph inside a section with a class of \"parent-section\".</p>\n\n\t\t<blockquote>I am blockquote inside a section with a class of \"parent-section\".</blockquote>\n\n</section>",
  "css": "h1, h2, h3, .fancy {\n\tfont-style: italic;\n}\n\n.parent-section p, .parent-section blockquote {\n\tborder-left: 3px solid orange;\n\tmargin-left: 0;\n\tpadding-left: 1rem;\n}",
  "tab": "css"
}
```

## Selectorul de atribut {#attribute-selector}

Pe lângă clase și ID-uri, elementele HTML pot avea multe alte [atribute](html-introduction.md#attributes) (cum ar fi `href` pentru linkuri sau `required` pentru câmpurile de formular), care le dau un înțeles sau o funcție în plus, iar uneori e util să selectezi direct acele atribute în CSS. Ca să scrii selectorul, pui atributul între paranteze pătrate (`[]`). De exemplu, un câmp de formular cu atributul `required` poate fi selectat cu `[required]`.

Pentru atributele care au o valoare, între parantezele pătrate poți pune valoarea între ghilimele, după un semn egal, exact cum se scrie în tagul HTML. Deci, pentru un element HTML ca `<input type="email">`, selectorul CSS se scrie `[type="email"]`.

Uită-te la exemplele de mai jos de selectori de atribut. Uită-te neapărat și în tabul HTML ca să vezi unde și cum sunt puse atributele pe elemente.

```demo
{
  "html": "<label for=\"example-1\">An input with a \"disabled\" attribute:</label>\n<input type=\"text\" id=\"example-1\" disabled>\n\n<label for=\"example-2\">An input with a \"type\" attribute of \"email\":</label>\n<input type=\"email\" id=\"example-2\">",
  "css": "input {\n\tdisplay: block;\n\tmargin: .5rem 0 1.5rem;\n}\n\t\t\t\t\t\n[disabled] {\n\tbackground-color: #c4dcff;\n}\n\n[type=\"email\"] {\n\tborder: 2px solid #0060f7;\n}",
  "tab": "css"
}
```

## Selectori avansați {#advanced-selectors}

Mai mulți alți selectori și combinatori îți dau mai mult control, pentru cazuri mai rare. Tabelul de mai jos explică pe scurt câțiva dintre ei și dă exemple.

| Selector | Înțeles | Exemplu (exemple) |
| --- | --- | --- |
| Selectorul universal | Un asterisc țintește fiecare element dintr-o pagină. Ai grijă când folosești acest selector. | `* { }`<br>Țintește absolut fiecare element din pagină. |
| Combinatorul de copil direct | Potrivește un element care este **copil direct** al altuia. | `li > a { }`<br>Țintește orice element `<a>` care este copil al unui element `<li>` (dar nu și alte elemente `<a>` din pagină). |
| Combinatorul general de frați | Potrivește un element care este un frate ce vine după altul. | `h1 ~ p { }`<br>Țintește orice element `<p>` care vine după un element `<h1>` (dar nu și alte elemente `<p>`). |
| Combinatorul de frate alăturat | Potrivește un element care este fratele **imediat următor** al altuia. | `h1 + p { }`<br>Țintește primul element `<p>` de după orice element `<h1>` (dar nu și alte elemente `<p>`). |
| Pseudo-clase | Un set de modificatori speciali pentru selecții avansate. O [listă completă](https://developer.mozilla.org/en-US/docs/Learn/CSS/Introduction_to_CSS/Pseudo-classes_and_pseudo-elements#Pseudo-classes) găsești pe MDN. | `a:hover { }`<br>Țintește orice link peste care utilizatorul ține cursorul.<br>`li:first-child { }`<br>Țintește orice `<li>` care este primul copil al unui element părinte. |
| Selectorul de ID | Potrivește un element al cărui atribut *id* are valoarea scrisă după semnul diez. Deși le arătăm aici pentru referință, **cel mai bine e să nu folosești deloc ID-uri în CSS.** | `#introduction { }`<br>Țintește elementul al cărui atribut *id* are valoarea *introduction*. |

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-selectors)
