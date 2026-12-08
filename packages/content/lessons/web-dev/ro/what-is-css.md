Gândește-te la hainele pe care le porți. Ești aceeași persoană în uniforma de școală sau în tricoul de fotbal. Se schimbă doar cum arăți. La fel e și o pagină web. HTML-ul spune **ce** e pe pagină. Un al doilea limbaj hotărăște cum **arată**: culorile, fonturile, spațiul dintre lucruri.

Limbajul ăsta e **CSS**. Pagina stației tale e încă simplă, negru pe alb. E timpul să-i dai puțin stil.

## O primă regulă

CSS-ul îl scrii ca **reguli**. Iată una:

```css preview
<style>
  /* show */
  h1 {
    color: steelblue;
  }
  /* /show */
</style>
<h1>Clubul de jocuri</h1>
<p>Ne intalnim in fiecare vineri dupa ore.</p>
```

Spune: „orice `h1` din pagină are textul albastru-oțel”. Uită-te la pagina de sub ea: cel mai mare titlu e albastru, iar restul paginii nu se schimbă.

**Vezi tot codul** arată toată pagina. Acolo, CSS-ul e sus, într-un tag `<style>`. Asta doar ține exemplul dintr-o bucată. Site-ul tău își ține CSS-ul în propriul fișier, cum vei vedea imediat.

`steelblue` e unul dintre numele de culori pe care le știe CSS-ul. Altele: `red`, `green`, `teal`, `indigo`, `firebrick`. Vei învăța mai multe despre culori într-o lecție viitoare. Deocamdată, oricare dintre ele e bună.

## Un fișier doar al lui

HTML-ul și CSS-ul tău sunt în fișiere diferite. Uită-te la fișierele site-ului tău: e unul nou, `style.css`, gol deocamdată. CSS-ul tău merge acolo.

Pagina trebuie să știe de fișier. I-o spui cu un `<link>` în `<head>`:

```html preview
<!DOCTYPE html>
<html lang="ro">
<!-- show -->
<head>
  <meta charset="UTF-8" />
  <title>Clubul de jocuri</title>
  <link rel="stylesheet" href="style.css" />
</head>
<!-- /show -->
<body>
  <h1>Clubul de jocuri</h1>
  <p>Ne intalnim in fiecare vineri dupa ore.</p>
</body>
</html>
```

- `rel="stylesheet"` spune ce fel de fișier e: o **foaie de stil**, un fișier cu CSS;
- `href` spune unde e fișierul, ca `href`-ul unui link.

La fel ca `<meta>`, `<link>` nu are tag de închidere.

De ce un fișier separat? Mai târziu, site-ul tău va avea mai multe pagini. Toate pot avea link spre același `style.css`, așa că toate arată la fel. Iar când schimbi o culoare în fișierul ăla, se schimbă deodată pe toate paginile.

## Strică-l intenționat

Scrie regula în `style.css`, dar lasă deoparte `<link>`. Nimic nu se schimbă pe pagină. Browserul nu deschide niciodată un fișier spre care nu are link nicio pagină.

Acum pune `<link>` la loc, dar scrie greșit numele fișierului:

```html preview
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8" />
  <title>Clubul de jocuri</title>
<!-- show -->
<link rel="stylesheet" href="styles.css" />
<!-- /show -->
</head>
<body>
  <h1>Clubul de jocuri</h1>
  <p>Ne intalnim in fiecare vineri dupa ore.</p>
</body>
</html>
```

Iar nu se întâmplă nimic, iar browserul nu arată nicio eroare. Când CSS-ul tău pare să nu facă absolut nimic, verifică mai întâi linkul.

---

## Misiune: Primul strat de vopsea

**Ce vei vedea**: pagina arată ca înainte, dar cel mai mare titlu are o culoare, cum ar fi steel blue sau teal.

Fișierul tău `index.html` e gata, iar site-ul tău are un `style.css` gol.

- `<head>`-ul din `index.html` are link spre `style.css`.
- În `style.css`, o regulă îi dă celui mai mare titlu o culoare aleasă de tine.
