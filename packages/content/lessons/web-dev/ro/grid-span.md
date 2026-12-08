Pe multe telefoane, vremea de pe ecranul principal nu e o iconiță mică, ca aplicațiile. E o cutie mai lată, cât două aplicații una lângă alta, iar aplicațiile îi fac loc. Un element de grid poate face la fel: să ia două coloane, nu una.

## `grid-column: span 2`

`grid-column` spune ce coloane ia un element. `span 2` înseamnă: două coloane, una lângă alta, începând de unde ar începe oricum elementul:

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
  .vremea {
    grid-column: span 2;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie vremea">Vremea: 18 °C</p>
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie">Harti</p>
  <p class="aplicatie">Ceas</p>
</div>
```

Vremea ia primele două coloane de pe primul rând, inclusiv spațiul dintre ele. Camera primește a treia coloană. Celelalte aplicații continuă după ea, câte o celulă fiecare, ca înainte. O **celulă** e o cutie a gridului: o coloană dintr-un rând.

Span-ul nu schimbă coloanele: sunt tot trei. Doar vremea acoperă mai mult de una.

## Un span care nu încape

Mută vremea cu un loc mai jos, după Camera și Muzica. Vrea tot două coloane, dar pe primul rând a mai rămas doar una:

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
  .vremea {
    grid-column: span 2;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie vremea">Vremea: 18 °C</p>
  <p class="aplicatie">Harti</p>
  <p class="aplicatie">Ceas</p>
</div>
```

Vremea trece la începutul rândului următor, unde sunt libere două coloane. Celula pe care n-a putut s-o folosească rămâne goală: o gaură la sfârșitul primului rând. Locul unui element lat în HTML contează.

## Strică-l intenționat

Scrie `span 5` pe vreme, într-un grid cu trei coloane. Gridul nu micșorează elementul. Mai adaugă încă două coloane în dreapta pentru el, iar rândul iese din cutie. Un span nu e niciodată mai mare decât numărul de coloane pe care îl ai.

---

## Misiune: Marea știre

**Ce vei vedea**: pe al doilea rând, cardul Next launch e de două ori mai lat decât celelalte, iar cardul următor stă lângă el:

```text
Crew on board    Oxygen         Water
Next launch (twice as wide)     Power
Days in orbit
```

Următoarea lansare e știrea despre care întreabă toată lumea. Cardul ei ar trebui să fie cel mai lat de pe pagina de bord.

- Cardul Next launch primește id-ul `next-launch`. Lecțiile de mai încolo îl folosesc.
- Pe un calculator și într-o fereastră lată de 800 de pixeli, e lat cât două coloane cu spațiul dintre ele.
- Cardul următor stă lângă el.
- Celelalte carduri păstrează câte o coloană fiecare.
