Uită-te la ecranul principal al unui telefon. Aplicațiile stau pe rânduri și coloane: patru de-a latul, apoi următoarele patru sub ele, fiecare exact sub cea de deasupra. Flex pune lucrurile pe o singură linie, iar când trec pe rânduri noi, fiecare rând face ce vrea. Pentru rânduri **și** coloane deodată, CSS are un grid.

## `display: grid`

Un **grid** e o cutie tăiată în coloane și rânduri, ca o foaie de matematică, cu pătrățele. `display: grid` face dintr-o cutie un grid, iar copiii ei sunt **elementele** gridului. `grid-template-columns` spune câte coloane sunt și cât de lată e fiecare:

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

Ce vezi? Trei coloane, fiecare lată de 100 de pixeli, pentru că ai scris trei lățimi. Gridul pune primele trei aplicații pe primul rând, iar următoarele trei pe un al doilea rând, fiecare sub aplicația de deasupra. N-ai spus niciodată câte rânduri: gridul face câte au nevoie elementele.

Scrie o a patra lățime, `100px 100px 100px 100px`, și uită-te: acum sunt patru aplicații pe un rând și două pe al doilea.

## Și aici merge `gap`

Aplicațiile se ating între ele. Știi `gap` de la flex: spațiul dintre elemente. Și un grid îl primește, între coloane **și** între rânduri:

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

Acum fiecare aplicație are 12 pixeli de spațiu pe fiecare parte. Pentru spații diferite între rânduri și între coloane, există `row-gap` și `column-gap`.

## Strică-l intenționat

Pune gridul pe aplicații, nu pe cutia lor:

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
  .aplicatie {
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

Aplicațiile stau una sub alta, ca niște paragrafe obișnuite. Fiecare aplicație e acum propriul ei grid, cu trei coloane pentru singurul ei cuvânt, iar nimic nu așază aplicațiile însele. Ca la flex, gridul se pune pe cutia ai cărei copii îi așezi.

Încă un lucru de încercat: fă îngustă fereastra previzualizării. Trei coloane de 100 de pixeli nu se îngustează, așa că pe un ecran mic ies din cutie. Vei repara asta curând.

---

## Misiune: Stația în cifre

**Ce vei vedea**: sub primul rând al paginii de bord, șase carduri pe două rânduri de câte trei, cu spațiu între ele. De exemplu:

```text
Crew on board    Oxygen     Water
6                98%        1,240 litres

Next launch      Power      Days in orbit
Friday           87%        412
```

Echipajul vrea cifrele stației sus pe pagina de bord: câți oameni sunt la bord, cât oxigen a mai rămas și așa mai departe.

- Sub primul paragraf al paginii de bord, înaintea camerei de pe rampă, o cutie cu clasa `stats` conține șase carduri.
- Fiecare card are clasa `stat`, un titlu și un număr cu clasa `stat-value`.
- Cardurile sunt cele șase din exemplu, în ordinea asta, cu aceleași titluri și numere. Lecțiile de mai încolo se bazează pe ele.
- Fiecare card are propriul fundal, ca să arate ca un card.
- Pe un calculator, cardurile stau pe trei coloane, cu cel puțin 16 pixeli între ele, și pe orizontală, și pe verticală.
- Mai multe carduri fac mai multe rânduri de câte trei.
