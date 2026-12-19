# Elemente HTML de bază pentru text {#basic-html-text-elements}

La fel cum ai da roluri diferite unor tipuri diferite de text dintr-o carte sau dintr-o revistă, și HTML are o mulțime de **elemente** diferite care arată **rolul** fiecărei bucăți de text: titluri, paragrafe, liste și altele.

## Titluri {#headings}

**Titlurile** (headings) se folosesc ca titluri de secțiuni într-un document HTML. În general, ele trebuie să descrie conținutul care urmează. Sunt șase niveluri de titluri (`h1` - `h6`) și se pot folosi în ierarhie, ca să creezi mai multe niveluri de subsecțiuni în conținut. Titlurile sunt, implicit, elemente block

> E important să alegi titlurile după înțelesul lor în **ierarhia** documentului, nu după mărimea fontului. Mărimea fontului se poate schimba din CSS.

În general, pe o pagină ar trebui să fie un singur `h1`, iar el e titlul paginii.

```demo
{
  "html": "<h1>Level 1 Heading</h1>\n<h2>Level 2 Heading</h2>\n<h3>Level 3 Heading</h3>\n<h4>Level 4 Heading</h4>\n<h5>Level 5 Heading</h5>\n<h6>Level 6 Heading</h6>",
  "css": ""
}
```

E important să ții minte că, deși titlurile au un stil implicit, nu trebuie alese după cum arată. (Asta e treaba CSS-ului.) În schimb, ele arată cât de important e textul, ca titlu sau ca subtitlu.

## Paragraf și small {#paragraph-and-small}

### Paragrafe {#paragraphs}

**Paragrafele** (tagul `p`) se folosesc pentru blocuri de text (exact ca atunci când scrii). Paragrafele sunt, implicit, elemente block.

```demo
{
  "html": "<p>Far out in the uncharted backwaters of the unfashionable end of the western spiral arm of the Galaxy lies a small unregarded yellow sun.</p>",
  "css": ""
}
```

### Small {#small}

`small` reprezintă un text mai puțin important, un comentariu pe margine, drepturile de autor sau informații legale.

```demo
{
  "html": "<small>Distributed under a Creative Commons License.</small>",
  "css": ""
}
```

## Strong și emphasis {#strong-and-emphasis}

### Strong {#strong}

`strong` este un element inline care dă importanță textului. Implicit, și cel mai des, face textul **îngroșat** (bold).

```demo
{
  "html": "<p>Far out in the <strong>uncharted</strong> backwaters of the unfashionable end of the western spiral arm of the Galaxy lies a small unregarded yellow sun.</p>",
  "css": ""
}
```

### Emphasis {#emphasis}

`em` este un element inline care pune accent pe text. Implicit, și cel mai des, face textul *înclinat* (italic).

```demo
{
  "html": "<p>Far out in the <em>uncharted</em> backwaters of the unfashionable end of the western spiral arm of the Galaxy lies a small unregarded yellow sun.</p>",
  "css": ""
}
```

## Liste {#lists}

Sunt două tipuri de liste de bază: **liste neordonate** și **liste ordonate**. Implicit, amândouă sunt elemente block.

Elementul `li` reprezintă un element de listă. Dacă părintele lui este un element `ol` sau `ul`, atunci elementul e un element al listei părintelui, așa cum e definit pentru acele elemente.

Listele se pot pune **una în alta**, ca să creezi o ierarhie de subliste.

### Liste neordonate (ul) {#unordered-lists-ul}

Elementul `ul` reprezintă o listă de elemente în care ordinea lor nu contează, adică o listă în care, dacă schimbi ordinea, înțelesul ei nu se schimbă cu adevărat. Implicit, elementele unei liste neordonate sunt marcate cu o bulină.

```demo
{
  "html": "<ul>\n\t<li>Bananas</li>\n\t<li>Apples\n\t\t<ul>\n\t\t\t<li>Granny Smith</li>\n\t\t\t<li>Braeburn</li>\n\t\t</ul>\n\t</li>\n\t<li>Oranges</li>\n</ul>",
  "css": ""
}
```

### Liste ordonate (ol) {#ordered-lists-ol}

Elementul `ol` reprezintă o listă de elemente puse intenționat într-o anumită ordine, astfel încât, dacă schimbi ordinea, se schimbă înțelesul listei.

```demo
{
  "html": "<ol>\n\t<li>Item 1</li>\n\t<li>Item 2\n\t\t<ol>\n\t\t\t<li>Sub Item 1</li>\n\t\t\t<li>Sub Item 2</li>\n\t\t</ol>\n\t</li>\n\t<li>Item 3</li>\n</ol>",
  "css": ""
}
```

## Elemente care despart {#breaking-elements}

Deși nu sunt text, aceste elemente care se închid singure arată o pauză în curgerea textului sau a informației. De aceea, fiecare are un înțeles foarte precis pentru conținutul în care e pus.

> E important să folosești aceste elemente doar când dau un **înțeles** real documentului. **Nu** sunt făcute pentru decor sau pentru stil.

### Linie orizontală {#horizontal-rule}

Elementul `hr` e un separator care reprezintă o schimbare de temă la nivel de paragraf. Tagul `hr` se închide singur și nu are nevoie de un tag de închidere separat.

Tagul `hr` **nu** trebuie folosit oriunde vrei o linie între bucăți de conținut (pentru asta pui un border din CSS). E important să-l folosești doar acolo unde se schimbă subiectul între elementele textului principal.

```demo
{
  "html": "<p>A first paragraph with a different theme from the second.</p>\n\n<hr>\n\n<p>A second paragraph thematically different from the first.</p>",
  "css": ""
}
```

### Break {#break}

`br` reprezintă o trecere pe rând nou care face parte din conținutul textului. Tagul `br` se închide singur și nu are nevoie de un tag de închidere separat.

Tagul `br` **nu** trebuie folosit ca trecere obișnuită pe rând nou, ci doar în conținut ca poeziile sau adresele poștale, unde trecerile pe rând nou pot fi considerate parte din mesajul textului.

```demo
{
  "html": "<p>You didn't know<br>\nwhat was in the heap. A visitor found<br>\nit to contain beggars. They sell the hollow<br>\nof their hands..</p>",
  "css": ""
}
```

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-text-basic)
