# Ghid de stil pentru cod {#code-style-guide}

Un set de reguli, cu păreri ferme, pentru scrierea și formatarea codului tău. **Regula de aur:** mai puțin cod înseamnă cod mai bun.

## Ghid HTML {#html-guide}

- Scrie elementele și atributele numai cu litere mici.
- Folosește trecerile pe rând nou ca să împarți conținutul în bucăți logice și relativ mici.
- Folosește **mereu** clase în loc de ID-uri pentru stilizare. ID-urile ar trebui folosite doar ca ținte pentru linkurile ancoră (sau ca ținte pentru javascript).
- Folosește ghilimele duble pentru valorile atributelor, de exemplu `<p class="some-class">`.
- Ordonează atributele după importanță, cu atributele obligatorii mereu primele.
- Scrie numele claselor și ale ID-urilor numai cu litere mici și în kebab-case, de exemplu `<p class="some-named-class">` în loc de `<p class="somenamedclass">`.
- În numele claselor și ale ID-urilor, preferă cuvintele întregi în locul abrevierilor sau al cuvintelor tăiate, de exemplu `<p class="preview-description">` în loc de `<p class="prev-desc">`.

### Treceri pe rând nou {#line-breaks}

Între elemente ar trebui să treci mereu pe rând nou. Ar trebui să treci pe rând nou și între tagurile de deschidere și de închidere ale unui element părinte și copiii pe care îi conține.

Singura excepție e conținutul inline care apare în mijlocul textului. În cazul ăsta, elementul ar trebui scris pe același rând cu textul.

```html title="Good"
<div>
  <a href="http://imdb.com">IMDB</a>
</div>

<p>Lorem ipsum dolor sit amet, <a href="http://google.com">link</a> ut labore et dolore magna aliqua.</p>
```

```html title="Bad"
<div><a href="http://imdb.com">IMDB</a><div>

<p>Lorem ipsum dolor sit amet,

<a href="http://google.com">link</a>

ut labore et dolore magna aliqua.</p>
```

### Indentare {#indentation}

Indentează elementele față de părinții lor, astfel încât fiecare copil să fie cu un tab mai la dreapta decât părintele lui direct.

> **Indentează** ca să arăți că un element e pus **în interiorul** altui element.

Lățimea tabului ar trebui setată la 4 spații.

```html title="Good"
<div>
	<a href="http://imdb.com">IMDB</a>
</div>
```

```html title="Bad"
<div>
  <a href="http://imdb.com">IMDB</a>
</div>
```

Folosește taburi în loc de spații pentru indentare. Taburile ar trebui setate la o lățime de patru spații.

```html title="Good"
<div>
	<a href="http://imdb.com">IMDB</a>
</div>
```

```html title="Bad"
<div>
  <a href="http://imdb.com">IMDB</a>
</div>
```

### Taguri care se închid singure {#self-closing-tags}

Tagurile care se închid singure ar trebui scrise fără bară oblică la sfârșit.

```html title="Good"
<br>
<hr>
<img src="image.jpg" alt="Image">
```

```html title="Bad"
<br/>
<hr/>
<img src="image.jpg" alt="Image" />
```

## Ghid CSS {#css-guide}

- Pune câte o declarație pe rând într-un bloc de declarații.
- Folosește valori hex scrise cu litere mici și în forma prescurtată, de exemplu #aaa.
- Folosește ghilimele simple sau duble, dar mereu pe aceleași. Preferăm ghilimelele duble, de exemplu content: "".
- Acolo unde se poate, nu pune unități la valorile zero, de exemplu `margin: 0` în loc de `margin: 0px`.
- Pune punct și virgulă și la sfârșitul ultimei declarații dintr-un bloc de declarații.
- Desparte fiecare set de reguli de următorul printr-un rând gol.

### Indentare {#indentation-1}

Folosește taburi în loc de spații pentru indentare. Taburile ar trebui setate la o lățime de patru spații.

Proprietățile ar trebui indentate cu un tab față de selectorul care le conține. Acoladele de închidere ar trebui aliniate cu selectorul.

```css title="Good"
.some-class {
	position: absolute;
}
```

```css title="Bad"
.some-class {
position: absolute;
}
```

### Ordinea proprietăților {#property-order}

Pune proprietățile CSS în ordine alfabetică în fiecare bloc de declarații, ca să le găsești ușor.

```css title="Good"
.some-class {
	border-left: none;
	left: 0;
	position: absolute;
	right: 0;
}
```

```css title="Bad"
.some-class {
	position: absolute;
	left: 0;
	right: 0;
	border-left: none;
}
```

*Un sfat util: ca să pui repede proprietățile în ordine alfabetică în Sublime Text, selectează rândurile pe care vrei să le sortezi și mergi la Edit > Sort Lines sau apasă F5.*

### Spațiere {#spacing}

E de preferat un singur spațiu între selector și acolada de deschidere a blocului de declarații. Ar trebui să existe tot un singur spațiu și între cele două puncte de după numele unei proprietăți și valoarea care urmează.

```css title="Good"
.some-class {
	border-left: none;
	left: 0;
	position: absolute;
	right: 0;
}
```

```css title="Bad"
.some-class{
	border-left:none;
	left:0;
	position:absolute;
	right:0;
}
```

### Numele claselor {#class-names}

Numele claselor ar trebui să descrie rolul sau înțelesul, nu stilul. Evită numele de clase care nu au un înțeles clar.

> Încearcă să scrii nume de clase care sunt **substantive**, nu adjective.

O metodă bună ca să-ți dai seama dacă un nume de clasă e potrivit: imaginează-ți pe cineva care îți citește CSS-ul fără să poată vedea HTML-ul. Ar putea persoana asta să înțeleagă clasa? Dacă nu, încearcă un nume mai descriptiv.

```css title="Good"
.product-listing {}
.site-logo {}
.page-footer-nav {}
```

```css title="Bad"
.green {}
.left-column {}
.grf-2 {}
```

Scrie numele claselor și ale ID-urilor numai cu litere mici și în kebab-case, de exemplu `<p class="some-named-class">` în loc de `<p class="somenamedclass">`.

În numele claselor și ale ID-urilor, preferă cuvintele întregi în locul abrevierilor sau al cuvintelor tăiate, de exemplu `<p class="preview-description">` în loc de `<p class="prev-desc">`.

### Comentarii și organizare {#comments--organization}

Folosește din plin comentariile ca să împarți codul CSS în secțiuni separate. Secțiunile ar trebui să acopere fie tipuri de stiluri globale (de exemplu „Tipografie”), fie componente anume din sistemul tău de design (de exemplu „Cardul unui produs din listă”). Uneori e util să împarți și secțiunile în subsecțiuni.

```css title="Good"
/* ==========================================================================
 Section comment block
========================================================================== */

/** Sub-section comment block **/
```
