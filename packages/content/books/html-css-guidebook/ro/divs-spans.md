# Div-uri și span-uri {#divs--spans}

Scopul HTML-ului e să alegi elementul potrivit după **înțelesul** pe care îl are, dar uneori e nevoie de elemente care **nu au niciun înțeles**. Pentru asta avem elementele `<div>` și `<span>`.

## Div sau span {#div-versus-span}

Singura diferență dintre cele două elemente este că `<div>` se poartă, implicit, ca un element **block** (se așază unul sub altul și se întinde pe toată lățimea containerului), în timp ce `<span>` se poartă, implicit, ca **inline** (se poartă ca un cuvânt dintr-o propoziție: se înșiră pe orizontală, de la stânga la dreapta, și trece pe rândul următor când e nevoie).

E potrivit să folosești aceste elemente oricând ai nevoie de un fel de container pentru stil sau pentru alte funcții, dar *niciun alt element HTML nu e potrivit* pentru înțelesul conținutului din el.

> Elementele div și span sunt doar niște **containere** care nu dau **niciun înțeles** conținutului.

De exemplu, doar din motive de stil, poate vrei să folosești un `<span>` ca să colorezi un anumit cuvânt dintr-un logo:

```demo
{
  "html": "<h2>Logo<span>Type</span></h2>",
  "css": "span {\n\tcolor: red;\n}"
}
```

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-divs)
