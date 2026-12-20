# Responsive design {#responsive-design}

Responsive design este o metodă prin care te asiguri că o pagină web arată bine la orice mărime de browser, de la telefoane mici până la monitoare desktop ultra-late. **Media queries** din CSS detectează mărimea browserului utilizatorului și aplică, după caz, stiluri CSS diferite. Cu o serie de media queries și câteva suprascrieri CSS bine gândite, poți crea experiențe foarte diferite pentru mărimi diferite de browser, cu destul de puțin cod în plus.

## Mai întâi mobilul (mobile first) {#mobile-first}

Pentru că un viewport mai mic cere de obicei o pagină mai simplă decât una într-un viewport mare, se consideră o practică bună să începi cu CSS-ul pentru cea mai mică mărime posibilă și să adaugi complexitate cu media queries pentru viewport-uri tot mai mari. Practica aceasta se numește metoda **mobile-first**.

![Un site responsive afișat la mai multe mărimi de ecran](images/responsive-gif.gif "Observă că layoutul cel mai mic e cel mai simplu.")

## Media queries {#media-queries}

Un media query este, practic, o instrucțiune *if* pentru CSS. Practic, îi spune browserului: „Dacă aceste condiții sunt îndeplinite, aplică CSS-ul dinăuntru.” Sau, mai exact pentru exemplul de mai jos: „Dacă fereastra browserului are cel puțin 400px lățime, fă textul paragrafului verde.”

> Termenul **breakpoint** înseamnă mărimea la care se declanșează o schimbare în CSS.

```demo
{
  "html": "<p>Some text in a paragraph</p>",
  "css": "@media ( min-width: 400px ) {\n\n\tp {\n\t\tcolor: green;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, prinde colțul din dreapta jos al demo-ului și trage ca să-l redimensionezi și să vezi cum se comportă. Observă că textul e verde doar când fereastra de previzualizare e mai lată de 400px.

Un media query poate conține mai multe blocuri de declarații pentru selectori diferiți.

```demo
{
  "html": "<h2>A heading</h2>\n\n<p>Some text in a paragraph</p>",
  "css": "@media ( min-width: 400px ) {\n\n\th2 {\n\t\tcolor: blue;\n\t}\n\n\tp {\n\t\tcolor: green;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, observă că un singur media query conține mai multe blocuri de selectori, fiecare cu stilurile lui. Redimensionează demo-ul ca să vezi media query-ul în acțiune.

### Suprascrierea stilurilor existente {#overriding-existing-styles}

Browserul citește orice CSS dintr-un media query ca pe o suprascriere a CSS-ului deja aplicat. Asta înseamnă că orice CSS scris *în afara oricărui media query* se aplică, dacă un media query nu îl suprascrie anume. Și pentru că acel CSS e în afara unui media query, el se aplică începând de la o lățime a browserului de 0px. O altă urmare a acestei logici este că nu e nevoie să repeți într-un media query proprietățile deja aplicate, dacă valoarea lor nu se schimbă.

> E ca Prima lege a lui Newton: proprietățile setate tind să **rămână setate** până când asupra lor acționează un alt **media query**.
>
> **Sau** te poți gândi la indicatoarele de limită de viteză: când vezi unul, poți merge cu viteza aceea **până când** vezi un indicator care îți spune altceva.

```demo
{
  "html": "<p>Some text in a paragraph</p>",
  "css": "p {\n\tcolor: red;\n\tfont-family: sans-serif;\n}\n\n@media ( min-width: 400px ) {\n\n\tp {\n\t\tcolor: green;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Redimensionează demo-ul de mai sus. Observă că textul devine verde la mărimi de peste 400px. Dar observă și că textul rămâne sans-serif la orice mărime, pentru că media query-ul nu l-a schimbat anume. Ce se întâmplă dacă adaugi mai multe stiluri în afara media query-ului? Se aplică și când fereastra e mai lată de 400px?

### Mai multe media queries {#multiple-media-queries}

De obicei, o pagină web are nevoie de mai mult de un media query ca să meargă la toate mărimile posibile de browser, și e obișnuit să folosești o serie de media queries pentru lățimi de browser tot mai mari. În astfel de cazuri, aceeași logică de mai sus se aplică de la un media query la altul: orice CSS aplicat de un media query anterior rămâne aplicat până când un media query nou îl suprascrie anume. De exemplu:

```demo
{
  "html": "<p>Some text in a paragraph</p>",
  "css": "p {\n\tcolor: red;\n\tfont-family: sans-serif;\n}\n\n@media ( min-width: 400px ) {\n\n\tp {\n\t\tcolor: green;\n\t\tfont-size: 1.1rem;\n\t}\n\n}\n\n@media ( min-width: 500px ) {\n\n\tp {\n\t\tfont-size: 1.2rem;\n\t}\n\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Redimensionează demo-ul de mai sus. Fii atent cum se schimbă și culoarea, și mărimea fontului când previzualizarea e mai lată de 400px, și cum mărimea fontului crește și mai mult peste 500px. Observă că textul rămâne sans-serif peste tot și că rămâne verde chiar și peste 500px.

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0ptrj)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-responsive)
