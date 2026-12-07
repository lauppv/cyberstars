Uită-te la un orar de școală. Cele mai multe ore ocupă o căsuță, dar o oră dublă de desen ocupă două, de la linia de la 9 la linia de la 11. Nu numeri căsuțele: spui între ce linii merge. Și un grid are linii de felul ăsta.

## Liniile unui grid

Coloanele unui grid stau între linii. Trei coloane au patru linii, numerotate de la stânga. Linia 1 e marginea din stânga, linia 4 e marginea din dreapta, iar liniile 2 și 3 sunt între coloane. Și rândurile au linii, numerotate de sus.

```text
linia 1     linia 2     linia 3     linia 4
  | coloana 1  | coloana 2  | coloana 3  |
```

## `grid-column: 1 / 3`

`grid-column` poate numi două linii: unde începe elementul, un `/` și unde se termină. `grid-row` face la fel pentru rânduri:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .aplicatie {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
    text-align: center;
  }

  .aplicatii {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
  }

  /* show */
  .muzica {
    grid-column: 3 / 4;
    grid-row: 1 / 3;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Harti</p>
  <p class="aplicatie muzica">Muzica: acum canta</p>
  <p class="aplicatie">Ceas</p>
  <p class="aplicatie">Notite</p>
</div>
```

Muzica merge de la linia de coloană 3 la linia 4: a treia coloană. Și de la linia de rând 1 la linia 3: primele două rânduri. E o cutie înaltă în dreapta, iar celelalte aplicații umplu celulele rămase.

## Liniilor nu le pasă de HTML

Mută Muzica la începutul HTML-ului, înainte de Camera:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .aplicatie {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
    text-align: center;
  }

  .aplicatii {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
  }

  /* show */
  .muzica {
    grid-column: 3 / 4;
    grid-row: 1 / 3;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie muzica">Muzica: acum canta</p>
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Harti</p>
  <p class="aplicatie">Ceas</p>
  <p class="aplicatie">Notite</p>
</div>
```

Pe pagină nu se mișcă nimic. Un element așezat după liniile lui merge între liniile alea, oriunde ar fi în HTML. Asta e diferența față de `span`: `span 2` începe unde ar veni oricum elementul, așa că urmează HTML-ul.

`1 / span 2` le amestecă pe cele două: începe la linia 1 și ia două rânduri.

## Strică-l intenționat

Scrie `grid-row: 3 / 1`, cu liniile invers. Browserul îl citește ca `1 / 3`, așa că nimic nu pare greșit. Acum scrie `grid-row: 1 / 1`: elementul începe și se termină pe aceeași linie. Asta nu e deloc spațiu, așa că browserul îi dă doar rândul de după linia 1, iar Muzica e din nou o cutie mică. Numără liniile cu grijă: un element peste două rânduri se termină pe linia de **după** al doilea rând al lui.

---

## Misiune: Echipajul în stânga

**Ce vei vedea**: cardul echipajului ia toată partea stângă a primelor două rânduri:

```text
Crew on board    Oxygen         Water
6
                 Next launch (two columns)
Power            Days in orbit
```

Cardul echipajului e cel la care se uită comandantul primul. Ar trebui să ia toată partea stângă a primelor două rânduri.

- Cardul Crew on board primește id-ul `crew-count`.
- Ia prima coloană, de sus de pe primul rând până jos pe al doilea.
- Așa e și pe un calculator, și într-o fereastră lată de 800 de pixeli.
- Cardul Next launch ia în continuare două coloane, lângă el.
- Rămâne acolo chiar dacă vine mai târziu în HTML.

Două rânduri se termină pe linia de rând 3.
