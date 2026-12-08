Gândește-te la o pagină din caietul de științe. Colorezi cuvântul-cheie cu un marker. Scrii apa ca H₂O, cu un 2 mic, jos. Scrii 10² pentru „zece la pătrat”, cu 2 sus. Iar la finalul unui contract sunt mereu câteva rânduri cu litere foarte mici.

HTML are câte un tag pentru fiecare dintre ele.

## `<mark>`: markerul

```html preview
<p>Testul e <mark>vineri</mark>.</p>
```

`<mark>` e textul pe care îl evidențiezi pentru că acum contează, ca un cuvânt pe care l-ai căutat în pagină.

## `<sub>` și `<sup>`: jos și sus

```html preview
<p>Apa este H<sub>2</sub>O.</p>
<p>Un patrat cu latura de 3 cm acopera 3<sup>2</sup> = 9 cm<sup>2</sup>.</p>
```

`<sub>` pune textul puțin mai jos și mai mic, ca la chimie. `<sup>` îl pune puțin mai sus, ca la puteri și unități de măsură.

## `<small>`: literele mici

```html preview
<p>Biletele costa 5 lei. <small>Copiii sub 6 ani intra gratis.</small></p>
```

`<small>` e pentru notițe pe margine: literele mici de jos, un rând cu drepturile de autor, „prețurile se pot schimba”.

Toate patru tag-urile merg în paragraf, în jurul celor câteva litere sau cuvinte la care se referă, ca `<strong>` și `<em>`.

## Strică-l intenționat

Pune toată formula în `<sub>`:

```html preview
<p>Apa este <sub>H2O</sub>.</p>
```

Acum și H, și O sunt jos, iar formula nu mai arată ca a apei. Doar 2 merge în `<sub>`.

---

## Misiune: Notițe de la bord

**Ce vei vedea**: în partea Today on Board, câteva detalii cu text jos, sus, mic și evidențiat. De exemplu:

```text
Water left: 900 litres of H₂O.
Height: 4 × 10⁵ metres above the Earth.
Docking fee: 20 credits a day.        (mai mic)
```

Fișierul tău `index.html` are părțile lui. Adaugă câteva detalii în partea Today on Board.

- Formula apei apare ca H₂O, cu 2 în `<sub>`.
- Un număr e ridicat la o putere, cu puterea în `<sup>`.
- O notiță pe margine e în `<small>`.
- Un cuvânt sau două sunt evidențiate cu `<mark>`.
