Ai văzut două feluri de elemente: blocurile, care iau un rând întreg, și elementele inline, care stau într-un rând. Asta nu e bătut în cuie. Cu o singură proprietate, poți schimba ce fel de cutie e un element.

Gândește-te la faianța de pe peretele unei băi. Fiecare plăcuță e o cutie mică cu mărimea ei. Dar stau una lângă alta, pe rânduri, și trec pe rândul următor când se termină peretele. Ăsta e al treilea fel de cutie.

## `display`

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 12px;
    margin: 4px;
  }

  /* show */
  .membru {
    display: inline-block;
    width: 130px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti si tine scorul fiecarei partide.</p>
</div>
<div class="membru">
  <h3>Ioana Marin</h3>
  <p>Noua anul asta.</p>
</div>
```

Valorile pe care le vei folosi:

- `block`: un rând doar al lui, toată lățimea, ca `<p>` sau `<div>`;
- `inline`: în rând, cât cuvintele lui de lat, ca `<span>`. Lățimea și înălțimea nu merg pe el;
- `inline-block`: stă în rând ca un cuvânt, unul lângă altul cu celelalte, **dar** își păstrează lățimea, înălțimea, padding-ul și margin-urile, ca o plăcuță de faianță;
- `none`: nu apare deloc și nu ocupă niciun loc. Elementul e tot în HTML-ul tău.

## Unul lângă altul

Cu `display: inline-block`, cutiile de membri stau pe un rând, ca plăcuțele. Când rândul e plin, cutia următoare trece pe un rând nou.

În mod obișnuit, se aliniază după partea de jos a textului lor, așa că cutiile de înălțimi diferite arată inegal. `vertical-align: top` le aliniază în schimb după partea de sus:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 12px;
    margin: 4px;
  }

  /* show */
  .membru {
    display: inline-block;
    vertical-align: top;
    width: 130px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti si tine scorul fiecarei partide.</p>
</div>
<div class="membru">
  <h3>Ioana Marin</h3>
  <p>Noua anul asta.</p>
</div>
```

## Strică-l intenționat

Fă cutiile de membri `display: inline`. Acum lățimea lor nu mai merge, padding-ul lor acoperă rândurile din jur și arată ca o grămadă de cuvinte. O cutie care trebuie să-și păstreze mărimea, dar să stea pe un rând, e `inline-block`.

Apoi încearcă `display: none` pe o cutie. A dispărut complet, iar celelalte cutii închid golul.

---

## Misiune: Carduri pe un rând

**Ce vei vedea**: pe un ecran lat, cardurile de pe `crew.html` stau unul lângă altul, pe rânduri, cu părțile de sus aliniate.

Cardurile tale stau unul sub altul, fiecare cu mult spațiu gol în dreapta.

- Primele două carduri stau unul lângă altul.
- Părțile lor de sus sunt aliniate.
