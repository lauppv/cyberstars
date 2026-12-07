Cărțile de pe un raft stau una lângă alta. Cărțile dintr-un teanc de pe birou stau una peste alta. Sunt aceleași cărți, în altă direcție. Și un container flex își poate alinia elementele în ambele feluri.

## `flex-direction`

`flex-direction` spune încotro merg elementele unui container flex:

- `row`: unul lângă altul, de la stânga la dreapta. Asta primești când nu-l scrii.
- `column`: unul sub altul, de sus în jos.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .jucator {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 4px;
  }

  /* show */
  .echipa {
    display: flex;
    flex-direction: column;
  }
  /* /show */
</style>
<div class="echipa">
  <p class="jucator">Ana, portar</p>
  <p class="jucator">Mihai, fundas</p>
  <p class="jucator">Ioana, atacant</p>
</div>
```

Cei trei jucători stau unul sub altul. Schimbă `column` în `row` și stau din nou unul lângă altul.

## De ce o coloană?

Paragrafele stau oricum unul sub altul. Așa că o coloană de paragrafe arată la fel ca fără flex. O coloană contează pentru elementele care ar sta singure unul lângă altul, ca linkurile. Într-o coloană, fiecare ocupă propriul rând:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  a {
    color: #5fd3c6;
    padding: 8px 12px;
  }

  /* show */
  .meniu-magazin {
    display: flex;
    flex-direction: column;
  }
  /* /show */
</style>
<nav class="meniu-magazin">
  <a href="#">Pantofi</a>
  <a href="#">Genti</a>
  <a href="#">Palarii</a>
</nav>
```

Cele trei linkuri ale magazinului stau unul sub altul, ca meniul unei aplicații pe telefon. Scoate `flex-direction: column` și stau unul lângă altul, pe un rând.

## Fiecare container are propria direcție

Un rând poate conține cutii ale căror părți stau una sub alta. `flex-direction` schimbă doar elementele directe ale containerului:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .jucator {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 4px;
  }

  /* show */
  .echipa {
    display: flex;
    flex-direction: row;
  }
  /* /show */
</style>
<div class="echipa">
  <div class="jucator">
    <h3>Ana</h3>
    <p>Portar</p>
  </div>
  <div class="jucator">
    <h3>Mihai</h3>
    <p>Fundas</p>
  </div>
  <div class="jucator">
    <h3>Ioana</h3>
    <p>Atacant</p>
  </div>
</div>
```

Jucătorii stau unul lângă altul: sunt elementele lui `.echipa`. În fiecare jucător, numele e deasupra postului, cum stau mereu un titlu și un paragraf, pentru că `.jucator` nu e un container flex.

## Strică-l intenționat

Fă și din fiecare jucător un container flex:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .jucator {
    background-color: #1e3a5f;
    padding: 4px 12px;
    margin: 4px;
  }

  /* show */
  .echipa,
  .jucator {
    display: flex;
  }
  /* /show */
</style>
<div class="echipa">
  <div class="jucator">
    <h3>Ana</h3>
    <p>Portar</p>
  </div>
  <div class="jucator">
    <h3>Mihai</h3>
    <p>Fundas</p>
  </div>
  <div class="jucator">
    <h3>Ioana</h3>
    <p>Atacant</p>
  </div>
</div>
```

Acum, în fiecare jucător, numele și postul stau unul lângă altul. Un container flex e un rând, dacă nu spui altceva. O cutie ale cărei părți trebuie să rămână una sub alta nu trebuie să fie un container flex. Dacă e unul, dă-i `flex-direction: column`.

---

## Misiune: Carduri pe un rând

**Ce vei vedea**: intrările arată ca trei carduri pe o masă, unul lângă altul. Fiecare card are propriul fundal și își arată titlul, propoziția și linkul unul sub altul.

Pagina ta din wiki își înșiră intrările în `.wiki-list`, una sub alta, fiecare pe toată lățimea paginii.

- Pe `wiki.html`, intrările din `.wiki-list` stau una lângă alta, pe un singur rând.
- Fiecare intrare are propriul fundal, ca să vezi unde se termină cardul ei.
- În fiecare card, titlul, propoziția și linkul rămân unul sub altul.
