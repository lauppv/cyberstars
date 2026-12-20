# Proprietatea display {#the-display-property}

Proprietatea **display** stabilește comportamentul de bază al unui element în layout. Cele mai multe elemente au implicit valoarea `block` sau `inline`.

## Block {#block}

Comportamentul block face ca elementele să se așeze unul sub altul. Gândește-te la o gravitație cu susul în jos: elementele cad spre partea de sus a paginii și aterizează sub cel dinaintea lor. În plus, se întind pe orizontală ca să umple tot spațiul liber din container.

*Observă că în acest exemplu s-a adăugat spațiu între div-uri, ca să se vadă mai ușor.*

```demo
{
  "html": "<div>A div</div>\n<div>A div</div>\n<div>A div</div>",
  "css": "div {\n\tbackground-color: lightblue;\n\theight: 2rem;\n\tmargin-bottom: .2rem;\n}",
  "tab": "html"
}
```

Titlurile, paragrafele, div-urile și multe alte elemente se comportă implicit ca block.

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<p>A paragraph of text.</p>\n\n<h2>Heading 2</h2>\n\n<div>Some text in a div.</div>",
  "css": "",
  "tab": "html"
}
```

Observă că, deși niciunul dintre elementele din exemplul de mai sus nu are destul text ca să umple tot spațiul orizontal liber, fiecare e înconjurat de o cutie invizibilă care se întinde până la marginea din dreapta a containerului. Putem face cutia aceasta vizibilă adăugând o culoare de fundal.

*Observă că în acest exemplu spațiul dintre elemente vine din marginile implicite pe care browserul le dă acestor elemente.*

```demo
{
  "html": "<h1>Heading 1</h1>\n\n<p>A paragraph of text.</p>\n\n<h2>Heading 2</h2>\n\n<div>Some text in a div.</div>",
  "css": "h1, h2, p, div {\n\tbackground-color: lightblue;\n}",
  "tab": "css"
}
```

## Inline {#inline}

Comportamentul inline face ca elementele să fie așezate pe o linie orizontală, de la stânga la dreapta, exact ca niște cuvinte într-un paragraf. Și, exact ca textul, trec pe un rând nou când nu mai au loc.

```demo
{
  "html": "<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>\n<span>span</span>",
  "css": "html{\n\tline-height: 1.6;\n}\n\nspan {\n\tbackground-color: lightcoral;\n\tpadding: 0 2rem;\n}",
  "tab": "css"
}
```

Elementele inline se comportă ca niște cuvinte și când sunt puse *în interiorul* unui text, cum e elementul `strong` din exemplul următor:

```demo
{
  "html": "<p>This is a paragraph of example text that wraps to multiple lines, and the <strong>strong</strong> tag is placed within the body of text. Notice how it does not break the flow of the text, but flows naturally within it.</p>",
  "css": "",
  "tab": "html"
}
```

## Inline-block {#inline-block}

Dăm de probleme când încercăm să aplicăm padding, margin sau border pe verticală (sus și jos) elementelor **inline**. Ca să păstreze poziția textului pe rând, aceste proprietăți nu schimbă poziția elementului:

```demo
{
  "html": "<p>This is a long paragraph of example text that wraps to multiple lines, and the <strong>strong</strong> tag has padding, margin, and border applied. Notice how they work as expected on the horizontal axis, but do not cause the element to reposition on the vertical axis, which in turn causes weird overlapping.</p>",
  "css": "strong {\n\tbackground-color: lightcoral;\n\tborder: 2px solid lightgreen;\n\tmargin: 1rem;\n\tpadding: 1rem;\n}",
  "tab": "css"
}
```

Am putea folosi `display: block;`, dar atunci elementul s-ar întinde pe orizontală pe toată lățimea containerului:

```demo
{
  "html": "<p>This is a long paragraph of example text that wraps to multiple lines, and the <strong>strong</strong> tag has padding, margin, and border applied, and is set to display: block. Notice how it now stretches horizontally across the container, pushing the neighboring content to the top and bottom.</p>",
  "css": "strong {\n\tbackground-color: lightcoral;\n\tborder: 2px solid lightgreen;\n\tdisplay: block;\n\tmargin: 1rem;\n\tpadding: 1rem;\n}",
  "tab": "css"
}
```

Așa că putem folosi în schimb varianta hibridă `display: inline-block;`, care păstrează lățimea limitată și stă pe o linie orizontală ca textul, dar ține cont de padding, margin și border pe verticală:

```demo
{
  "html": "<p>This is a long paragraph of example text that wraps to multiple lines, and the <strong>strong</strong> tag has padding, margin, and border applied, and is set to display: inline-block. Notice how it keeps its basic width and positioning but now respects vertical padding, margin, and border.</p>",
  "css": "strong {\n\tbackground-color: lightcoral;\n\tborder: 2px solid lightgreen;\n\tdisplay: inline-block;\n\tmargin: 1rem;\n\tpadding: 1rem;\n}",
  "tab": "css"
}
```

Exemplul de mai sus probabil nu e un caz des întâlnit pentru `inline-block`, dar acesta poate fi util din tot felul de motive, de exemplu când stilizezi linkuri ca să arate ca niște butoane:

```demo
{
  "html": "<a href=\"#\">Link</a> <a href=\"#\">Another</a> <a href=\"#\">Third</a> <a href=\"#\">Fourth</a> <a href=\"#\">Fifth</a> <a href=\"#\">Sixth</a> <a href=\"#\">Seventh</a> <a href=\"#\">Eighth</a>",
  "css": "a {\n\tbackground-color: lightcoral;\n\tborder-radius: .5rem;\n\tbox-shadow: 2px 2px #444;\n\tdisplay: inline-block;\n\tmargin: .5rem;\n\tpadding: 1rem 2rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, ce se întâmplă dacă schimbi valoarea `display` în `inline`? Dar dacă o schimbi în `block`? E o demonstrație bună a diferențelor dintre ele.

## None {#none}

Uneori vrem să scoatem de tot un element de pe pagină, vizual, inclusiv orice efect ar avea asupra restului layoutului paginii. De exemplu, o fereastră modală ascunsă până când utilizatorul face ceva ca s-o afișeze, sau conținutul unui acordeon închis, sau conținutul unui meniu derulant când nu e folosit. Pentru asta putem folosi `display: none;`, care face ca elementul să se comporte ca și cum n-ar exista deloc.

```demo
{
  "html": "<div>There is a hidden paragraph <em>after</em> me in the HTML</div>\n\n<p>I am a paragraph that is hidden.</p>\n\n<div>There is a hidden paragraph <em>before</em> me in the HTML</div>",
  "css": "p {\n\tdisplay: none;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, schimbă valoarea proprietății `display` în `block`. Observă cum apare elementul ascuns. Schimb-o înapoi în `none` și observă cum dispare din nou, iar layoutul închide golul unde era.

## Alte valori pentru display {#other-display-values}

Proprietatea `display` mai are și alte valori posibile, printre care `display: flex;` și `display: grid;`, dar acestea au un cu totul alt scop și sunt explicate în capitolele despre Flexbox și, respectiv, CSS Grid.

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0ogll)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-display)
