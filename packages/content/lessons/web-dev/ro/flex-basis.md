Înainte ca niște prieteni să împartă ce a rămas dintr-o pizza, fiecare începe cu o felie. Întâi toată lumea primește același început, apoi restul se împarte. Într-un container flex, fiecare element poate avea și el o mărime de la care pornește.

## `flex-basis`

`flex-basis` e mărimea de la care pornește un element de-a lungul liniei, înainte ca spațiul rămas să fie împărțit cu `flex-grow`. Pe un rând, e o lățime de pornire. Un magazin își arată produsele așa:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .produs {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  /* show */
  .magazin {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .produs {
    flex-basis: 120px;
    flex-grow: 1;
  }
  /* /show */
</style>
<div class="magazin">
  <p class="produs">Sapca rosie</p>
  <p class="produs">Fular albastru</p>
  <p class="produs">Manusi verzi</p>
  <p class="produs">Sosete groase</p>
  <p class="produs">Pelerina de ploaie</p>
</div>
```

Fiecare produs pornește de la 120 de pixeli și câte încap merg pe un rând. Apoi cresc ca să împartă spațiul rămas, așa că fiecare rând e plin. Fă panoul previzualizării mai îngust: încap mai puține produse pe un rând, iar fiecare crește puțin mai mult.

## De la ce pornește un element fără el

Fără `flex-basis`, un element pornește de la `width`-ul lui. Fără nici lățime, pornește de la conținutul lui: tot textul pe un singur rând. Un text lung pe un singur rând e foarte lat:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .articol,
  .scor {
    background-color: #1e3a5f;
    padding: 0 12px;
  }

  /* show */
  .stiri {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .articol {
    flex-grow: 1;
  }
  /* /show */
</style>
<div class="stiri">
  <p class="articol">Echipa noastra a castigat finala de sambata, dupa un meci greu, pe ploaie. Toata scoala a venit sa se uite, iar antrenorul spune ca a fost cel mai bun sezon din ultimii zece ani.</p>
  <p class="scor">Finala: 3 : 1</p>
</div>
```

Articolul pornește cât de lat e tot textul lui pe un singur rând. Asta e mai lat decât rândul, așa că lângă el nu mai rămâne loc pentru scor, iar scorul trece pe rândul următor. Acum dă-i articolului o mărime de pornire:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .articol,
  .scor {
    background-color: #1e3a5f;
    padding: 0 12px;
  }

  /* show */
  .stiri {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .articol {
    flex-grow: 1;
    flex-basis: 200px;
  }
  /* /show */
</style>
<div class="stiri">
  <p class="articol">Echipa noastra a castigat finala de sambata, dupa un meci greu, pe ploaie. Toata scoala a venit sa se uite, iar antrenorul spune ca a fost cel mai bun sezon din ultimii zece ani.</p>
  <p class="scor">Finala: 3 : 1</p>
</div>
```

Articolul pornește de la 200 de pixeli, așa că scorul încape lângă el, iar articolul crește ca să ia restul rândului. Într-un panou îngust, unde 200 de pixeli și scorul nu încap împreună, scorul tot trece sub articol.

## Strică-l intenționat

Dă-i fiecărui produs o mărime de pornire mai lată decât rândul:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .produs {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  /* show */
  .magazin {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .produs {
    flex-basis: 2000px;
    flex-grow: 1;
  }
  /* /show */
</style>
<div class="magazin">
  <p class="produs">Sapca rosie</p>
  <p class="produs">Fular albastru</p>
  <p class="produs">Manusi verzi</p>
  <p class="produs">Sosete groase</p>
  <p class="produs">Pelerina de ploaie</p>
</div>
```

Fiecare produs își ia propriul rând: niciunul nu încape lângă altul. O mărime de pornire trebuie să fie destul de mică încât două elemente să încapă pe un rând, acolo unde le vrei unul lângă altul.

---

## Misiune: Datele lângă articol

**Ce vei vedea**: pe un calculator, cutia cu date stă lângă articol, în dreapta lui. Articolul ia restul rândului. Pe un telefon, cutia cu date trece sub articol, ca acum.

Pe paginile tale din wiki, cutia cu date stă sub articolul lung, iar cititorii derulează până jos ca s-o găsească.

- `<main>`-ul fiecărei pagini din wiki (sera, ecluza, uneltele) are clasa `wiki-page`.
- Pe un calculator, cutia cu date stă în dreapta articolului.
- Cutia cu date are între 200 și 300 de pixeli lățime.
- Articolul ia restul rândului.
- Pe un telefon, cutia cu date trece sub articol și nimic nu iese în lateral.

Fără o mărime de pornire, articolul pornește cât de lat e cel mai lung paragraf al lui pe un singur rând.
