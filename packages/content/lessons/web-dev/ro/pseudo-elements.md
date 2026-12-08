Pe etichetele de preț dintr-un magazin, o steluță apare înaintea fiecărei oferte speciale. Nimeni nu scrie steluța pe fiecare preț: o adaugă designul etichetei. Și CSS-ul poate adăuga ceva mic înainte sau după un element, fără să-ți schimbe HTML-ul.

## `::before` și `::after`

Un **pseudo-element** e o bucată pe care CSS-ul o adaugă unui element, ca și cum ar fi acolo. Îl scrii cu două puncte de două ori:

```css preview
<style>
  /* show */
  .oferta::before {
    content: "★ ";
  }
  /* /show */
</style>
<p class="oferta">Doua la pret de unul, vinerea</p>
<p>Magazinul se deschide la noua.</p>
```

```html preview
<p class="oferta">Doua la pret de unul, vinerea</p>
```

`::before` adaugă ceva chiar la început, în element, înaintea textului lui. `::after` îl adaugă chiar la sfârșit.

`content` spune ce să adauge, între ghilimele. Trebuie să-l ai: fără `content`, nu apare nimic.

## Stilizează-l ca pe un element

Bucata adăugată poate avea stilul ei:

```css preview
<style>
  /* show */
  .oferta::before {
    content: "★ ";
    color: gold;
  }
  /* /show */
</style>
<p class="oferta">Doua la pret de unul, vinerea</p>
<p>Magazinul se deschide la noua.</p>
```

Steluța e aurie, iar restul textului își păstrează culoarea.

## Doar pentru decor

Textul adăugat nu e în HTML-ul tău, iar unele cititoare de ecran îl sar. Așa că folosește-l doar pentru decor: un mic semn, o săgeată, o ghilimea. Orice trebuie să citească oamenii stă în HTML.

## Strică-l intenționat

Lasă deoparte `content`:

```css preview
<style>
  /* show */
  .oferta::before {
    color: gold;
  }
  /* /show */
</style>
<p class="oferta">Doua la pret de unul, vinerea</p>
<p>Magazinul se deschide la noua.</p>
```

Nicio steluță și nicio eroare. Un `::before` fără `content` nu există. Chiar și unul gol are nevoie de `content: ""`.

---

## Misiune: Un avion pe tablă

**Ce vei vedea**: caption-ul tabelului zborurilor arată un mic semn de avion înaintea cuvintelor, ca `✈ Departures today`.

Caption-ul ar trebui să arate ca titlul tablei cu plecări dintr-un aeroport.

- Caption-ul tabelului zborurilor are ceva adăugat înaintea lui cu `::before`, în `content`-ul lui.
- Cuvintele caption-ului rămân în HTML, așa cum sunt.
