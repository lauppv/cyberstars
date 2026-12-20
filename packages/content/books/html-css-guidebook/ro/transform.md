# Transform {#transform}

Proprietatea CSS `transform` îți permite să rotești, să scalezi, să înclini sau să muți un element fără să-l scoți din locul lui în [fluxul documentului](the-position-property.md#document-flow). Transformările pot fi foarte bune pentru animații.

## Folosirea de bază {#basic-usage}

Proprietatea `transform` primește o *funcție de transformare* care arată comportamentul dorit, iar funcția de transformare primește la rândul ei propria valoare, între paranteze. Un exemplu o să lămurească lucrurile. Aici se aplică funcția de transformare `rotate()`:

```css
transform: rotate(30deg);
```

*Elementul e rotit cu 30 de grade în sensul acelor de ceasornic.*

Funcții de transformare diferite pot primi unități diferite pentru valorile lor. Așa că, în timp ce funcția `rotate()` primește unități `deg` (grade), funcția `scale()` primește un număr fără unitate, unde `1` înseamnă 100% din scara inițială:

```css
transform: scale(2);
```

*Elementul crește de două ori față de mărimea lui inițială.*

## Funcții de transformare des folosite {#common-transform-functions}

Câteva dintre cele mai folosite funcții de transformare sunt:

**`translateX()`:**\
Mută elementul pe orizontală. Primește orice unitate de mărime (px, rem, em și așa mai departe).

**`translateY()`:**\
Mută elementul pe verticală. Primește orice unitate de mărime (px, rem, em și așa mai departe).

**`translate()`:**\
Prescurtare pentru `translateX` și `translateY`. Cere două valori separate prin virgulă: întâi valoarea X, apoi valoarea Y. Primește orice unitate de mărime (px, rem, em și așa mai departe).

**`scale()`:**\
Face elementul mai mare sau mai mic. Primește un număr fără unitate, unde `1` înseamnă 100% din mărimea inițială.

**`rotate()`:**\
Rotește (întoarce) elementul. Primește unități `deg`, care reprezintă grade de unghi.

**`skewX()`:**\
Deformează elementul pe orizontală. Primește unități `deg`, care reprezintă grade de unghi.

**`skewY()`:**\
Deformează elementul pe verticală. Primește unități `deg`, care reprezintă grade de unghi.

**`skew()`:**\
Prescurtare pentru `skewX` și `skewY`. Cere două valori separate prin virgulă: întâi valoarea X, apoi valoarea Y. Primește unități `deg`, care reprezintă grade de unghi.

### Exemplu de folosire {#example-usage}

```demo
{
  "html": "<h2>No Transform</h2>\n\n<figure>\n\t<div>No Transform</div>\n</figure>\n\n<h2>translateX()</h2>\n\n<figure>\n\t<div class=\"translatex\">translateX()</div>\n</figure>\n\n<h2>translateY()</h2>\n\n<figure>\n\t<div class=\"translatey\">translateY()</div>\n</figure>\n\n<h2>translate()</h2>\n\n<figure>\n\t<div class=\"translate\">translate()</div>\n</figure>\n\n<h2>Scale()</h2>\n\n<figure>\n\t<div class=\"scale\">scale()</div>\n</figure>\n\n<h2>rotate()</h2>\n\n<figure>\n\t<div class=\"rotate\">rotate()</div>\n</figure>\n\n<h2>skewX()</h2>\n\n<figure>\n\t<div class=\"skewx\">skewX()</div>\n</figure>\n\n<h2>skewY()</h2>\n\n<figure>\n\t<div class=\"skewy\">skewY()</div>\n</figure>\n\n<h2>skew()</h2>\n\n<figure>\n\t<div class=\"skew\">skew()</div>\n</figure>",
  "css": "div {\n\tbackground-color: lightsalmon;\n\theight: 5rem;\n\tpadding: .25rem;\n\twidth: 5rem;\n}\n\nfigure {\n\tbackground-color: ghostwhite;\n\tmargin: 2rem 0;\n\tpadding: 1rem;\n}\n\n.translatex {\n\ttransform: translateX(2rem);\n}\n\n.translatey {\n\ttransform: translateY(2rem);\n}\n\n.translate {\n\ttransform: translate(2rem,1rem);\n}\n\n.scale {\n\ttransform: scale(.5);\n}\n\n.rotate {\n\ttransform: rotate(45deg);\n}\n\n.skewx {\n\ttransform: skewX(15deg);\n}\n\n.skewy {\n\ttransform: skewY(20deg);\n}\n\n.skew {\n\ttransform: skew(15deg,20deg);\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, poți face exemplul cu `translateX()` să se miște spre stânga în loc de dreapta? Poți întoarce cu susul în jos textul din exemplul cu `rotate()`?
