# Poze {#images}

Pe lângă text, browserele te lasă să folosești poze în conținutul unei pagini web, **inserând** un fișier cu o poză acolo unde arată codul HTML. Cele mai multe browsere acceptă doar anumite **tipuri de fișiere** pentru poze.

## Formate obișnuite pentru poze {#common-image-formats}

### JPEG {#jpeg}

**JPEG** este un format bitmap comprimat (adică are o dimensiune fixă și o grilă de pixeli). E cel mai bun pentru fotografii și pentru poze cu multe detalii. JPEG nu acceptă transparență.

![Poză JPEG](images/jpeg-example.jpg)

### SVG {#svg}

**SVG** este un format vectorial care dă grafică netedă la orice dimensiune. Acceptă transparență. Pe lângă folosirea în tagul `img`, poate fi și lipit direct, ca cod, în HTML. Asta e foarte util, pentru că așa CSS-ul poate ținti părți separate ale unui SVG, ca să le dea stil sau să le animeze.

> Vectorii sunt singurul tip de poze care pot fi mărite la **orice dimensiune** fără să-și piardă calitatea.

![Poză SVG](images/svg-example.svg)

### PNG {#png}

**PNG** este un format bitmap care acceptă transparență. E cel mai bun pentru poze simple și pentru poze care au nevoie de transparență, acolo unde SVG nu se poate folosi. În zilele noastre, SVG e adesea o alegere mai bună.

![Poză PNG](images/png-example.png)

### GIF {#gif}

**GIF** este un format bitmap cu culori indexate (adică fiecare GIF are doar un număr limitat de culori). Acceptă transparență, dar marginile nu ies netede. În schimb, acceptă animații din cadre. Deși e un format mai slab decât alte formate moderne, încă e folosit, pentru că e comod ca să trimiți animații simple.

![Poză GIF](images/gif-example.gif)

## Elementul img {#the-image-element}

Un `img` este un element care se închide singur și aduce în pagină un fișier cu o poză. Implicit, e un element inline (ceea ce nu e deloc ce te-ai aștepta). E important și că este un tag care se închide singur și nu are nevoie de un tag de închidere separat.

> Fișierele cu poze trebuie **mereu** descărcate și puse în structura ta de fișiere, nu legate cu un link din alt loc de pe internet.

### Atribute obligatorii {#required-attributes}

Valoarea atributului `src` arată fișierul cu poza care trebuie afișată. La fel ca atributul `href` al linkurilor, poate fi un URL relativ sau absolut.

```html
<!--Relative image path-->
<img src="folder/file.jpg">
											
<!--Absolute image path-->
<img src="http://domain.com/file.jpg">
```

Atributul `alt` conține un text care descrie poza. Îl folosesc screen readerele și apare și atunci când linkul spre poză nu merge.

```demo
{
  "html": "<img src=\"images/kitten.jpg\" alt=\"Two tabby kittens\">",
  "css": ""
}
```

### Atribute opționale {#optional-attributes}

Atributele `width` și `height` conțin dimensiunile pozei în pixeli. Deși folosesc pixeli, unitatea nu se scrie. (De exemplu, se scrie width="200", nu width="200px".) Aceste atribute se folosesc mai rar azi, pentru că de obicei dimensiunea pozelor se stabilește din CSS.

Atributul `title` conține un text care apare într-un mic tooltip când ții mouse-ul deasupra pozei. Screen readerele *nu* îl citesc. Se folosește cel mai des ca să dai context în plus sau informații care nu sunt esențiale despre o poză.

```demo
{
  "html": "<img src=\"images/kitten.jpg\" alt=\"Two tabby kittens\" width=\"350\" height=\"234\" title=\"This text shows when you hover!\">",
  "css": ""
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, ține mouse-ul deasupra pozei, ca să vezi cum apare atributul `title`. Încearcă să schimbi textul atributului `title`, apoi ține din nou mouse-ul deasupra pozei, ca să vezi schimbarea în textul care apare.

## SVG inline {#inline-svg}

„SVG inline” înseamnă să lipești cod `svg` direct într-un document HTML. Are multe avantaje, mai ales faptul că poți da stil din CSS fiecărei părți din `svg`. Pentru și mai mult control, poți pune clase și ID-uri pe elementele din interiorul unui `svg`.

```demo
{
  "html": "<svg version=\"1.1\" id=\"kiwi-svg\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\"\twidth=\"300px\" viewBox=\"0 65.326 612 502.174\">\n\n\t<ellipse class=\"ground\" fill=\"coral\" cx=\"283.5\" cy=\"487.5\" rx=\"259\" ry=\"80\"/>\n\t<path class=\"kiwi\" fill=\"cornflowerblue\" d=\"M210.333,65.331C104.367,66.105-12.349,150.637,1.056,276.449c4.303,40.393,18.533,63.704,52.171,79.03\nc36.307,16.544,57.022,54.556,50.406,112.954c-9.935,4.88-17.405,11.031-19.132,20.015c7.531-0.17,14.943-0.312,22.59,4.341\nc20.333,12.375,31.296,27.363,42.979,51.72c1.714,3.572,8.192,2.849,8.312-3.078c0.17-8.467-1.856-17.454-5.226-26.933\nc-2.955-8.313,3.059-7.985,6.917-6.106c6.399,3.115,16.334,9.43,30.39,13.098c5.392,1.407,5.995-3.877,5.224-6.991\nc-1.864-7.522-11.009-10.862-24.519-19.229c-4.82-2.984-0.927-9.736,5.168-8.351l20.234,2.415c3.359,0.763,4.555-6.114,0.882-7.875\nc-14.198-6.804-28.897-10.098-53.864-7.799c-11.617-29.265-29.811-61.617-15.674-81.681c12.639-17.938,31.216-20.74,39.147,43.489\nc-5.002,3.107-11.215,5.031-11.332,13.024c7.201-2.845,11.207-1.399,14.791,0c17.912,6.998,35.462,21.826,52.982,37.309\nc3.739,3.303,8.413-1.718,6.991-6.034c-2.138-6.494-8.053-10.659-14.791-20.016c-3.239-4.495,5.03-7.045,10.886-6.876\nc13.849,0.396,22.886,8.268,35.177,11.218c4.483,1.076,9.741-1.964,6.917-6.917c-3.472-6.085-13.015-9.124-19.18-13.413\nc-4.357-3.029-3.025-7.132,2.697-6.602c3.905,0.361,8.478,2.271,13.908,1.767c9.946-0.925,7.717-7.169-0.883-9.566\nc-19.036-5.304-39.891-6.311-61.665-5.225c-43.837-8.358-31.554-84.887,0-90.363c29.571-5.132,62.966-13.339,99.928-32.156\nc32.668-5.429,64.835-12.446,92.939-33.85c48.106-14.469,111.903,16.113,204.241,149.695c3.926,5.681,15.819,9.94,9.524-6.351\nc-15.893-41.125-68.176-93.328-92.13-132.085c-24.581-39.774-14.34-61.243-39.957-91.247\nc-21.326-24.978-47.502-25.803-77.339-17.365c-23.461,6.634-39.234-7.117-52.98-31.273C318.42,87.525,265.838,64.927,210.333,65.331\nz M445.731,203.01c6.12,0,11.112,4.919,11.112,11.038c0,6.119-4.994,11.111-11.112,11.111s-11.038-4.994-11.038-11.111\nC434.693,207.929,439.613,203.01,445.731,203.01z\"/>\n\n</svg>",
  "css": ""
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, vezi dacă îți dai seama cum să schimbi culoarea păsării. Dar a ovalului care îi face umbra?

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0s74o)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-images)

## Resurse {#resource-links}

- [Ghid pentru folosirea SVG](https://css-tricks.com/using-svg/)

## Unelte {#tool-links}

- [IconSVG: o unealtă pentru pictograme SVG personalizate](https://iconsvg.xyz/)
- [Material Design Icons: fișiere SVG gratuite de descărcat](https://material.io/tools/icons/?style=baseline)
- [Feather Icons: fișiere SVG gratuite de descărcat](https://feathericons.com/)
- [UXWing Icons: fișiere SVG și PNG gratuite de descărcat](https://uxwing.com/)
- [Unsplash \| Fotografii gratuite](https://unsplash.com/)
