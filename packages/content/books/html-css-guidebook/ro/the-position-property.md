# Proprietatea position {#the-position-property}

Proprietatea `position` din CSS permite poziționarea avansată a elementelor pe o pagină. Nu e o soluție pentru orice și trebuie folosită doar când fluxul documentului (Document Flow, vezi mai jos) implicit nu e de ajuns ca să obții rezultatul dorit.

## Bazele poziționării {#position-basics}

Proprietatea `position` are mai multe valori care fie ajustează, fie înlocuiesc complet poziționarea unui element în fluxul documentului. Valorile pe care le vom explora sunt: `relative`, `absolute` (care se comportă diferit singură față de atunci când e împerecheată cu un element părinte `relative`) și `fixed`. Fiecare dintre aceste valori stabilește un *tip de comportament de poziționare* pe care elementul îl va respecta.

Proprietatea `position` se folosește de obicei împreună cu proprietățile `top`, `bottom`, `right` și `left`, cu care elementul poate fi mutat precis, după comportamentul stabilit de valoarea `position`.

## Fluxul documentului {#document-flow}

Implicit, elementele sunt poziționate pe pagină după ordinea în care sunt scrise în HTML și după comportamentul lor, inline sau block. Poziția fiecărui element influențează poziția elementului (sau elementelor) de după el. Acest comportament implicit de poziționare se numește **fluxul documentului** (Document Flow).

> **Fluxul documentului** descrie felul implicit în care elementele block și inline sunt așezate în pagină și se influențează unele pe altele.

```demo
{
  "html": "<h1>Heading 1 (block)</h1>\n\n<h2>Heading 2 (block)</h2>\n\n<p>Paragraph with some text (block). <strong>Strong (inline).</strong> More paragraph text.</p>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<h3>Heading 3 (block)</h3>\n\n<h2>Heading 2 (block)</h2>",
  "css": ""
}
```

## Relative {#relative}

`position: relative;` păstrează elementul în poziția lui inițială din fluxul documentului, dar permite folosirea proprietăților `top`, `bottom`, `right` și `left` ca să-l muți în diverse direcții față de punctul de pornire al poziției lui inițiale. Spațiul pe care îl ocupa inițial în fluxul documentului rămâne neatins.

În acest exemplu, `h3` (cu fundal albastru, ca să-l recunoști ușor) a fost setat la `relative` și a fost mutat în sus și spre dreapta.

```demo
{
  "html": "<h1>Heading 1 (block)</h1>\n\n<h2>Heading 2 (block)</h2>\n\n<p>Paragraph with some text (block). <strong>Strong (inline).</strong> More paragraph text.</p>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<h3>Heading 3 (block)</h3>\n\n<h2>Heading 2 (block)</h2>",
  "css": "h3 {\n\tbackground-color: powderblue;\n\tbottom: 1.5rem;\n\tposition: relative;\n\tright: -2rem;\n}",
  "tab": "css"
}
```

Observă că în exemplul de mai sus am folosit un număr pozitiv pentru proprietatea `bottom`, ca să împingem elementul *dinspre* partea de jos. Și am folosit o valoare negativă pentru proprietatea `right`, ca să împingem elementul *spre* dreapta. Altfel, am putea obține același rezultat cu `top` și `left`, cu valori opuse:

```demo
{
  "html": "<h1>Heading 1 (block)</h1>\n\n<h2>Heading 2 (block)</h2>\n\n<p>Paragraph with some text (block). <strong>Strong (inline).</strong> More paragraph text.</p>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<h3>Heading 3 (block)</h3>\n\n<h2>Heading 2 (block)</h2>",
  "css": "h3 {\n\tbackground-color: powderblue;\n\tleft: 2rem;\n\tposition: relative;\n\ttop: -1.5rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, schimbă valorile pentru `left` și `top`. Observă cum elementul se repoziționează după valorile tale.

## Absolute {#absolute}

`position: absolute;` scoate elementul *din fluxul documentului*, așa că restul elementelor din pagină se comportă ca și cum n-ar fi fost niciodată acolo. Proprietățile `top`, `bottom`, `right` și `left` pot fi folosite ca să poziționezi elementul **față de pagină în întregul ei.** Observă că elementul se mișcă odată cu pagina când aceasta se derulează.

```demo
{
  "html": "<h1>Heading 1 (block)</h1>\n\n<h2>Heading 2 (block)</h2>\n\n<p>Paragraph with some text (block). <strong>Strong (inline).</strong> More paragraph text.</p>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<h3>Heading 3 (block)</h3>\n\n<h2>Heading 2 (block)</h2>\n\n<p>A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home.</p>",
  "css": "h3 {\n\tbackground-color: powderblue;\n\tmargin-top: 0;\n\tposition: absolute;\n\tright: 1rem;\n\ttop: 1rem;\n}",
  "tab": "css"
}
```

Observă că elementele block cu `position: absolute;` nu se mai întind pe toată lățimea containerului, ci sunt doar atât de late cât să le încapă conținutul. Totuși, putem combina valori pentru proprietățile `top` și `bottom` sau pentru proprietățile `right` și `left`, ca să întindem elementul astfel încât să respecte ambele valori:

```demo
{
  "html": "<h1>Heading 1 (block)</h1>\n\n<h2>Heading 2 (block)</h2>\n\n<p>Paragraph with some text (block). <strong>Strong (inline).</strong> More paragraph text.</p>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<h3>Heading 3 (block)</h3>\n\n<h2>Heading 2 (block)</h2>\n\n<p>A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home.</p>",
  "css": "h3 {\n\tbackground-color: powderblue;\n\tleft: 0;\n\tmargin-top: 0;\n\tposition: absolute;\n\tright: 0;\n\ttop: 0;\n}",
  "tab": "css"
}
```

### Absolute cu un părinte relative {#absolute-with-a-relative-parent}

În mod normal, un element cu `position: absolute;` e poziționat față de pagină în întregul ei. Dar dacă un părinte, un bunic și așa mai departe are `position: relative;`, elementul poziționat absolut e poziționat **față de părintele relative**.

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<h2>Heading 2</h2>\n\n<p>Paragraph with some text. <strong>Strong.</strong> More paragraph text.</p>\n\n<a href=\"#\">Link</a>\n\n<a href=\"#\">Link</a>\n\n<a href=\"#\">Link</a>\n\n<div>\n\n<h2>Heading 2</h2>\n\n<h3>Heading 3</h3>\n\n<p>Paragraph with some text. <strong>Strong.</strong> More paragraph text.</p>\n\n</div>\n\n<p>A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home.</p>",
  "css": "div {\n\tbackground-color: lightcoral;\n\tposition: relative;\n}\n\nh3 {\n\tbackground-color: powderblue;\n\tmargin-top: 0;\n\tposition: absolute;\n\tright: 0;\n\ttop: 0;\n}",
  "tab": "css"
}
```

## Fixed {#fixed}

`position: fixed;` scoate elementul *din fluxul documentului*, așa că restul elementelor din pagină se comportă ca și cum n-ar fi fost niciodată acolo. Proprietățile `top`, `bottom`, `right` și `left` pot fi folosite ca să poziționezi elementul **față de fereastra browserului.** Observă că elementul rămâne fixat pe loc când pagina se derulează.

```demo
{
  "html": "<h1>Heading 1 (block)</h1>\n\n<h2>Heading 2 (block)</h2>\n\n<p>Paragraph with some text (block). <strong>Strong (inline).</strong> More paragraph text.</p>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<a href=\"#\">Link (inline)</a>\n\n<h3>Heading 3 (block)</h3>\n\n<h2>Heading 2 (block)</h2>\n\n<p>A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home.</p>\n\n<p>A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home.</p>\n\n<p>A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home.</p>\n\n<p>A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home. A Paragraph with enough text to make things scroll. Yadda yadda yadda. Whatnot and soforth. Stuff and things. Etcetera etcetera. And so on. Ad infinitum. Until the cows come home.</p>",
  "css": "h3 {\n\tbackground-color: powderblue;\n\tleft: 2rem;\n\tmargin-top: 0;\n\tposition: fixed;\n\tright: 0;\n\ttop: 0;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, derulează zona de previzualizare și observă cum `h3` rămâne pe loc. Poți să-ți dai seama cum să faci ca `h3` să rămână în partea de jos a zonei de previzualizare în loc de partea de sus?

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0p6eh)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-position)
