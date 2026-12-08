Pune o ceașcă mică pe o tavă mare. O poți împinge într-un colț sau o poți pune la mijloc. Tava nu se schimbă: doar locul în care stă ceașca pe ea. Celula unui grid e tava, iar elementul ei e ceașca.

## Elementele își umplu celulele

Implicit, un element de grid e lat și înalt cât celula lui. Se vede când un element are fundal:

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
  }

  /* show */
  .aplicatii {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-auto-rows: 80px;
    gap: 12px;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie">Harti</p>
</div>
```

Fiecare aplicație își umple toată celula, înaltă de 80 de pixeli, iar cuvântul ei stă sus în stânga.

## `justify-items`: pe orizontală

`justify-items` spune unde stă fiecare element în celula lui, de la stânga la dreapta: `start`, `center` sau `end`. Un element care nu-și mai umple celula e lat doar cât conținutul lui:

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
  }

  /* show */
  .aplicatii {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-auto-rows: 80px;
    gap: 12px;
    justify-items: center;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie">Harti</p>
</div>
```

Fiecare aplicație e acum o cutie mică la mijlocul celulei ei, pe orizontală. Ia în continuare toată înălțimea.

## `align-items`: sus și jos

`align-items` face la fel de sus în jos. Îl știi de la flex. Într-un grid, mută fiecare element în propria lui celulă:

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
  }

  /* show */
  .aplicatii {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-auto-rows: 80px;
    gap: 12px;
    justify-items: center;
    align-items: center;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie">Harti</p>
</div>
```

Acum fiecare aplicație stă chiar în mijlocul celulei ei. Încearcă `end` pentru amândouă: fiecare aplicație merge în colțul din dreapta jos al celulei ei.

## Și un card poate fi un grid

Un element de grid poate fi propriul lui grid. Atunci `justify-items` pe element îi așază **lui** copiii, în el. Așa poți pune titlul și numărul la mijlocul fiecărui card.

## Strică-l intenționat

Folosește în schimb `text-align: center` pe o aplicație. Cuvântul se mută la mijloc, dar cutia tot își umple toată celula. `text-align` mută textul în cutia lui. `justify-items` mută cutia însăși.

---

## Misiune: Numere la mijloc

**Ce vei vedea**: în fiecare card, titlul și numărul stau la mijloc pe orizontală, fiecare lat doar cât textul lui.

Titlurile și numerele cardurilor stau în stânga. Pe un card înalt, ca al echipajului, e mult spațiu gol sub ele.

- În fiecare card, titlul și numărul stau la mijloc pe orizontală.
- Așa e și pe un calculator, și într-o fereastră lată de 800 de pixeli.
- Gridul de carduri rămâne cum e: cardul echipajului peste două rânduri, cardul Next launch peste două coloane.
