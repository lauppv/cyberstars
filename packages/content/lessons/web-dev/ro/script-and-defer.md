Paginile tale pot arăta lucruri și arată bine. Dar nu pot **face** nimic: niciun buton nu reacționează și nimic nu se schimbă singur. O pagină care face lucruri are nevoie de un al treilea limbaj: **JavaScript**.

Gândește-te la o pagină ca la o scenă de teatru. HTML e scena și actorii. CSS e costumele și luminile. JavaScript e povestea pe care o urmează actorii: ce se întâmplă și când.

## Un fișier de script

JavaScript-ul stă în fișierul lui, care se termină în `.js`, așa cum CSS-ul stă în `.css`. Pagina îl încarcă cu un tag `<script>`:

```html
<body>
  <h1>Clubul de jocuri</h1>
  <p>Bine ai venit!</p>
  <script src="jocuri.js"></script>
</body>
```

- `src` spune ce fișier să ruleze, ca `href` pentru o foaie de stil.
- Spre deosebire de `<link>`, un `<script>` are mereu un tag de închidere, `</script>`, chiar dacă între ele nu e nimic.
- Deocamdată, pune-l chiar la sfârșitul lui `<body>`, după tot restul. O să vezi de ce într-o lecție următoare.

## Un prim rând

Iată un script întreg, lung de un rând:

```js
alert("Bine ai venit in club!");
```

Când se deschide pagina, apare o fereastră mică cu mesajul și un buton OK. `alert` arată o fereastră cu un mesaj. Mesajul stă între `(` și `)`, în ghilimele, iar rândul se termină cu `;`.

De fiecare dată când se încarcă pagina, browserul citește scriptul de sus până jos și face ce spune fiecare rând.

## Strică-l intenționat

Uită ghilimelele:

```js
alert(Bine ai venit in club!);
```

Nicio fereastră. Fără ghilimele, JavaScript crede că `Bine` e un nume pe care ar trebui să-l cunoască. Nu înțelege rândul și se oprește. În lecțiile următoare vei vedea unde îți spune ce a mers prost.

Nici un nume de fișier scris greșit, `src="joc.js"`, nu dă vreo fereastră. Browserul nu găsește niciodată scriptul pe care să-l ruleze.

---

## Misiune: Salut de la lista echipajului

**Ce vei vedea**: când se deschide `crew.html`, o fereastră spune `Crew directory ready`. Apasă OK și pagina e acolo, ca înainte.

Site-ul tău are un fișier nou și gol, `crew.js`. Fă ca lista echipajului să-și salute vizitatorii.

- `crew.html` încarcă `crew.js`, cu un tag `<script>` la sfârșitul lui `<body>`.
- Când se deschide pagina, o fereastră spune `Crew directory ready`.
