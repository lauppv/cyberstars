# Unități de mărime des folosite {#common-size-units}

CSS oferă multe tipuri de unități pentru dimensiunea elementelor și a textului, fiecare cu punctele ei tari și slabe. Unitățile de aici sunt doar câteva dintre cele mai des folosite; se pot folosi și multe alte unități, mai rare.

## Pixeli {#pixels}

Unitatea `px` este o măsură absolută. Seamănă cu punctele sau picele din designul pentru tipar.

Un pixel este egal cu un punct de pe dispozitivul de afișare. Pe dispozitivele cu rezoluție mică, asta înseamnă chiar un pixel de pe ecran. Pe dispozitivele cu rezoluție mare, cum sunt ecranele Retina sau 4k, pixelul este stabilit astfel încât să fie cam 96 de pixeli pe un inch de ecran.

Implicit, mărimea de bază a textului în browser este `16px`.

Pixelii sunt buni în situațiile în care vrei să stabilești o dimensiune exactă și nu vrei ca elementul să se scaleze odată cu pagina.

## Rem-uri {#rems}

`rem` este o măsură relativă la text: un rem este egal cu mărimea de bază a textului (font-size-ul elementului `html`).

Asta înseamnă că, implicit, `1rem` este egal cu `16px`. La fel, `2rem` înseamnă `32px`.

Dar mărimea lui `1rem` se poate schimba dacă setezi mărimea fontului pe elementul `html`. Deci, dacă ai scrie `html { font-size: 20px}`, `1rem` ar fi atunci egal cu `20px`, iar `2rem` ar fi egal cu `40px`. Flexibilitatea asta îți permite să redimensionezi tot ce e setat în rem-uri schimbând o singură valoare.

> Rem-urile sunt adesea alegerea **cea mai bună și mai puternică**, mai ales pentru text.

Deși rem-urile sunt definite în raport cu textul, le poți folosi pentru dimensiunea oricărei proprietăți.

## Procente {#percentages}

Unitățile `%` sunt unități relative, pe o scară de 100%.

Când le folosești pentru lucruri ca mărimea fontului, procentele sunt relative la mărimea textului din elementul care le conține. Deci, dacă setezi o mărime a fontului de `200%` din textul implicit din body, vei obține o mărime a fontului egală cu `32px`.

Când le folosești pentru lungimi ca lățimea sau margin-ul, procentele sunt relative la elementul care le conține. Deci un `div` care este copil direct al lui `body`, cu lățimea setată la `50%`, ar avea o lățime egală cu jumătate din lățimea curentă a ferestrei browserului.

```css
.example{
	font-size: 90%; /*90% of parent font size*/
	width: 50%; /*50% of parent width*/
}
```

Lungimile în procente sunt foarte bune pentru dimensiuni care se scalează în funcție de mărimea browserului utilizatorului. Sunt foarte utile în designul fluid / responsive.

## Unități de viewport {#viewport-units}

Unitățile de viewport sunt procente din mărimea *ferestrei browserului*. Există două tipuri de valori pentru unitățile de viewport:

`vw` (View Width): relativă la *lățimea* ferestrei browserului.

`vh` (View Height): relativă la *înălțimea* ferestrei browserului.

Deci, în exemplul de mai jos:

```css
.example{
	height: 100vh;
	width: 50vw;
}
```

Elementul ar fi exact la fel de înalt (`100%`) ca fereastra browserului și ar avea `50%` din lățimea ferestrei.

## Em-uri {#ems}

**În cele mai multe cazuri, e mai bine să eviți em-urile și să folosești în schimb rem-uri.** Le pomenim aici pentru că erau des folosite înainte să apară rem-urile.

Ca și rem-ul, `em` este o măsură relativă la text, dar un em este egal cu mărimea curentă a textului (mărimea textului din elementul HTML pe care îl țintești).

Asta înseamnă că, implicit, într-un element `html` cu mărimea de bază, `1em` este egal cu `16px`. La fel, `2em` înseamnă `32px`.

Totuși, em-urile sunt relative la elementul care le conține, așa că dacă setezi mărimea textului unui `ul` la `.5em`, ea va fi `8px`. Dar dacă pui un al doilea `ul` în interiorul altui `ul`, textul din `ul`-ul interior va fi `.5em` din primul, adică `4px`. Dacă ai mai pune încă un `ul` în interiorul acestuia, ai obține o mărime a textului de `2px`. De obicei nu asta vrei și te poate enerva destul de tare.

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-units)

## Resurse {#resource-links}

- [Length: unitățile CSS pe MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/length)
- [Folosește „rem” pentru dimensiuni globale și „em” pentru dimensiuni locale](https://css-tricks.com/rem-global-em-local/)
