O rețetă nu spune niciodată „amestecă, amestecă, amestecă, amestecă, amestecă, amestecă, amestecă, amestecă, amestecă, amestecă”. Spune „amestecă de 10 ori”. Să spui de câte ori e mai scurt și nu poți greși numărătoarea. Și CSS poate număra pentru tine.

## Pe drumul lung

Un grid cu cinci coloane egale, scris în întregime:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .loc {
    background-color: #1e3a5f;
    padding: 8px 0;
    margin: 0;
    text-align: center;
  }

  /* show */
  .rand {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
    gap: 8px;
  }
  /* /show */
</style>
<div class="rand">
  <p class="loc">A1</p>
  <p class="loc">A2</p>
  <p class="loc">A3</p>
  <p class="loc">A4</p>
  <p class="loc">A5</p>
</div>
```

Vezi cele cinci locuri de pe un rând de la cinema, fiecare cât o cincime din lățime. Merge, dar numără `1fr`-urile: sunt cinci? Cu douăsprezece coloane, ar trebui să numeri douăsprezece.

## `repeat()`

`repeat()` primește un număr și ce să repete:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .loc {
    background-color: #1e3a5f;
    padding: 8px 0;
    margin: 0;
    text-align: center;
  }

  /* show */
  .rand {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
  }
  /* /show */
</style>
<div class="rand">
  <p class="loc">A1</p>
  <p class="loc">A2</p>
  <p class="loc">A3</p>
  <p class="loc">A4</p>
  <p class="loc">A5</p>
</div>
```

`repeat(5, 1fr)` înseamnă `1fr` de cinci ori. Pagina arată exact la fel: e doar un fel mai scurt de a-l scrie. Schimbă 5 în 3: acum sunt trei locuri pe un rând, iar celelalte două trec pe un rând nou.

## Mai multe mărimi repetate

A doua parte poate conține mai multe mărimi. Se repetă împreună, în ordinea lor:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .loc {
    background-color: #1e3a5f;
    padding: 8px 0;
    margin: 0;
    text-align: center;
  }

  /* show */
  .rand {
    display: grid;
    grid-template-columns: repeat(2, 2fr 1fr);
    gap: 8px;
  }
  /* /show */
</style>
<div class="rand">
  <p class="loc">A1</p>
  <p class="loc">A2</p>
  <p class="loc">A3</p>
  <p class="loc">A4</p>
</div>
```

Asta înseamnă `2fr 1fr 2fr 1fr`: un loc lat, unul îngust, unul lat, unul îngust.

## Strică-l intenționat

Uită virgula: `repeat(5 1fr)`. Browserul nu-l înțelege, așa că aruncă tot rândul. Gridul n-are coloane, iar fiecare loc își ia propriul rând. La fel se întâmplă cu un spațiu între `repeat` și `(`-ul lui. Când un grid revine la o singură coloană, verifică-ți `repeat()`-ul.

---

## Misiune: Săptămâna asta

**Ce vei vedea**: sub carduri, un titlu ca „This week”, apoi șapte cutii pe un singur rând, pe toată lățimea:

```text
Mon   Tue   Wed   Thu   Fri   Sat   Sun
```

Echipajul își plănuiește săptămâna pe pagina de bord. Vrea zilele săptămânii într-o fâșie sub carduri.

- Sub carduri și înaintea panourilor, adaugă un titlu și o listă ordonată cu clasa `week`.
- Lista are cele șapte zile ale săptămânii, începând cu Monday.
- Fiecare zi are propriul fundal.
- Pe un calculator și într-o fereastră lată de 800 de pixeli, cele șapte zile stau pe un singur rând, toate la fel de late, pe toată lățimea listei, cu spațiu între ele.
- Mai multe zile fac mai multe rânduri de câte șapte.

O listă are spațiu în stânga pentru numerele ei: `padding: 0` îl scoate.
