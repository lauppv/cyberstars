Înapoi la fotografia înrămată. În jurul benzii albe de carton vine rama propriu-zisă. Unele rame sunt subțiri și negre, altele groase și aurii, altele făcute din puncte mici. Pe o pagină web, rama aia e **border**-ul cutiei, adică marginea ei.

## `border`

Un border are trei părți: cât de **gros** e, **stilul** lui și **culoarea** lui:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    padding: 16px;
  }

  /* show */
  .membru {
    border: 2px solid gold;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
```

Vezi o linie aurie plină, groasă de 2 pixeli, de jur împrejurul cutiei. Stă chiar în afara padding-ului.

Cele trei părți pot veni în orice ordine, cu un spațiu între ele. Stilurile pe care le vei folosi cel mai des:

- `solid`: o linie simplă;
- `dashed`: liniuțe cu goluri între ele, ca la un cupon de decupat;
- `dotted`: un șir de puncte;
- `double`: două linii subțiri (are nevoie de cel puțin 3 pixeli ca să se vadă).

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .cupon {
    padding: 8px;
  }

  /* show */
  .cupon {
    border: 3px dashed tomato;
  }
  /* /show */
</style>
<p class="cupon">10% reducere la bufet saptamana asta.</p>
```

## Cutia crește

Un border face cutia mai mare. Un card cu un border de 2 pixeli e cu 4 pixeli mai lat decât înainte: câte 2 pe fiecare parte. Vei vedea cum controlezi asta într-o lecție viitoare.

## Strică-l intenționat

Lasă deoparte stilul:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    padding: 16px;
  }

  /* show */
  .membru {
    border: 2px gold;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
```

Niciun border! Fără stil, stilul unui border e `none`. Un border cu stilul `none` nu se vede, oricât de gros ar fi și orice culoare ar avea. Dintre cele trei părți, stilul nu-l poți lăsa deoparte.

---

## Misiune: Carduri înrămate

**Ce vei vedea**: orice card de pe `crew.html` are o linie subțire de jur împrejur, într-o culoare care se potrivește cu fundalul lui.

Cardurile echipajului tău au un fundal și spațiu în ele. Dă-le o ramă.

- Orice card are un border de jur împrejur.
- Stilul border-ului poate fi orice în afară de `none`.
- Border-ul are cel puțin 1 pixel grosime.
