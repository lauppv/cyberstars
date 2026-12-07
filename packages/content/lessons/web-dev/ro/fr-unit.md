Trei prieteni împart o pizza. Nimeni nu măsoară bucățile în centimetri: fiecare primește o treime, oricât de mare ar fi pizza. O pizza mare dă bucăți mari, iar una mică dă bucăți mici. Un grid își poate împărți lățimea la fel.

## Coloanele în pixeli nu împart

Coloanele din lecția trecută au o lățime fixă:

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

  /* show */
  .aplicatii {
    display: grid;
    grid-template-columns: 100px 100px 100px;
    gap: 12px;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie">Harti</p>
  <p class="aplicatie">Ceas</p>
  <p class="aplicatie">Notite</p>
  <p class="aplicatie">Jocuri</p>
</div>
```

Pe un ecran lat, aplicațiile rămân mici în stânga, iar restul rândului e gol. Pe unul îngust, ies din cutie. 100 de pixeli sunt 100 de pixeli, oricât spațiu ar fi.

## `fr`: o parte din spațiu

`fr` înseamnă o **fracție**: o parte. `1fr` e o parte din spațiul rămas în grid:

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

  /* show */
  .aplicatii {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie">Harti</p>
  <p class="aplicatie">Ceas</p>
  <p class="aplicatie">Notite</p>
  <p class="aplicatie">Jocuri</p>
</div>
```

Trei părți, așa că fiecare coloană primește o treime din lățime. Gridul scade întâi spațiile dintre ele, apoi taie ce a rămas în trei părți egale. Fă panoul previzualizării mai lat și mai îngust: aplicațiile cresc și se micșorează, iar rândul se termină mereu la marginea din dreapta.

## Părți de mărimi diferite

O coloană poate primi mai multe părți decât alta. `2fr` e de două ori cât `1fr`:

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

  /* show */
  .aplicatii {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 12px;
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie">Harti</p>
  <p class="aplicatie">Ceas</p>
  <p class="aplicatie">Notite</p>
  <p class="aplicatie">Jocuri</p>
</div>
```

Acum sunt patru părți. Prima coloană ia două dintre ele, jumătate din lățime, iar celelalte două coloane iau câte una.

## Strică-l intenționat

Scrie în schimb părțile ca procente: `33% 33% 33%`. Arată aproape bine, dar uită-te la marginea din dreapta: rândul iese puțin în afară. Cele trei coloane iau 99% din lățime, iar cele două spații dintre ele vin peste asta. `fr` împarte doar spațiul lăsat de spațiile dintre coloane, așa că nu iese niciodată în afară.

---

## Misiune: Carduri care umplu rândul

**Ce vei vedea**: aceleași șase carduri pe trei coloane. Dar acum primul card începe de la marginea din stânga a lui `.stats`, iar al treilea se termină la marginea lui din dreapta, oricât de lată ar fi fereastra.

Cardurile tale au lățimi fixe. Pe un calculator, în dreapta cardurilor e o fâșie goală. Într-o fereastră mai mică, a treia coloană iese din cutie.

- Cele trei coloane împart toată lățimea lui `.stats`, la fel pentru fiecare.
- Așa e și pe un calculator, și într-o fereastră lată de 800 de pixeli.
- Cardurile păstrează cel puțin 16 pixeli între ele, și pe orizontală, și pe verticală.
