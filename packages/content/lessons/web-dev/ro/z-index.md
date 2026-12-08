Pune câteva foi de hârtie pe un birou, una după alta. Ultima pe care ai pus-o stă deasupra. Dacă vrei prima foaie deasupra, trebuie s-o ridici și s-o pui din nou deasupra.

## Cine e deasupra?

Browserul desenează o pagină la fel. Un element cu un `position` (`relative`, `absolute`, `fixed` sau `sticky`) e desenat peste elementele fără. Iar între două elemente cu position, cel care vine mai târziu în HTML e desenat deasupra.

Aici meniul e sticky, iar fiecare meci e o cutie cu `position: relative`, ca rezultatul lui să poată sta în colțul ei:

```css preview scroll
<style>
  nav {
    position: sticky;
    top: 0;
    background-color: navy;
    padding: 6px;
  }
  nav a {
    color: white;
  }
  .meci {
    position: relative;
    background-color: lightyellow;
    padding: 8px;
    margin: 8px 0;
  }
  .rezultat {
    position: absolute;
    top: 8px;
    right: 8px;
    background-color: seagreen;
    color: white;
    padding: 2px 6px;
  }
</style>
<h1>Juniorii din Cluj</h1>
<nav><a href="echipa.html">Echipa</a> · <a href="meciuri.html">Meciuri</a></nav>
<p class="meci">Cluj 3, Iasi 1 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 2, Arad 2 <span class="rezultat">Egal</span></p>
<p class="meci">Cluj 4, Sibiu 0 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 1, Brasov 0 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 2, Oradea 1 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 0, Galati 1 <span class="rezultat">Infrangere</span></p>
```

Derulează în cadru: meciurile trec peste meniu! Și ele au un position și vin mai târziu în HTML decât meniul.

## `z-index`

`z-index` îi dă unui element cu position un număr. Numărul mai mare e desenat deasupra. Un element cu position și fără `z-index` contează ca 0.

```css preview scroll
<style>
  nav {
    position: sticky;
    top: 0;
    background-color: navy;
    padding: 6px;
  }
  nav a {
    color: white;
  }
  .meci {
    position: relative;
    background-color: lightyellow;
    padding: 8px;
    margin: 8px 0;
  }
  .rezultat {
    position: absolute;
    top: 8px;
    right: 8px;
    background-color: seagreen;
    color: white;
    padding: 2px 6px;
  }
  /* show */
  nav {
    z-index: 1;
  }
  /* /show */
</style>
<h1>Juniorii din Cluj</h1>
<nav><a href="echipa.html">Echipa</a> · <a href="meciuri.html">Meciuri</a></nav>
<p class="meci">Cluj 3, Iasi 1 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 2, Arad 2 <span class="rezultat">Egal</span></p>
<p class="meci">Cluj 4, Sibiu 0 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 1, Brasov 0 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 2, Oradea 1 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 0, Galati 1 <span class="rezultat">Infrangere</span></p>
```

Derulează din nou: acum meciurile trec pe sub meniu. Meniul e la 1, iar meciurile la 0, așa că meniul e deasupra.

`z-index` are nevoie de un element cu position. Pe un paragraf sau un titlu simplu, fără position, nu face nimic.

## Strică-l intenționat

Dă-le meciurilor același număr ca meniului:

```css preview scroll
<style>
  nav {
    position: sticky;
    top: 0;
    background-color: navy;
    padding: 6px;
  }
  nav a {
    color: white;
  }
  .meci {
    position: relative;
    background-color: lightyellow;
    padding: 8px;
    margin: 8px 0;
  }
  .rezultat {
    position: absolute;
    top: 8px;
    right: 8px;
    background-color: seagreen;
    color: white;
    padding: 2px 6px;
  }
  /* show */
  nav {
    z-index: 1;
  }
  .meci {
    z-index: 1;
  }
  /* /show */
</style>
<h1>Juniorii din Cluj</h1>
<nav><a href="echipa.html">Echipa</a> · <a href="meciuri.html">Meciuri</a></nav>
<p class="meci">Cluj 3, Iasi 1 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 2, Arad 2 <span class="rezultat">Egal</span></p>
<p class="meci">Cluj 4, Sibiu 0 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 1, Brasov 0 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 2, Oradea 1 <span class="rezultat">Victorie</span></p>
<p class="meci">Cluj 0, Galati 1 <span class="rezultat">Infrangere</span></p>
```

Meciurile acoperă din nou meniul. Cu același număr e egalitate, iar la egalitate câștigă elementul care vine mai târziu în HTML.

---

## Misiune: Nimic nu acoperă headerul

**Ce vei vedea**: derulează orice pagină a site-ului. Headerul și linkul Back to top rămân deasupra a tot ce se derulează pe sub ele și poți apăsa în continuare fiecare link din ele.

Deschide prima pagină a wiki-ului într-o previzualizare îngustă sau pe un telefon și derulează. Intrările trec peste header! Insignele lor stau în colțurile lor, așa că intrările au un position și vin mai târziu în HTML decât headerul.

- Pe fiecare pagină, nimic din ce se derulează pe sub header nu-l acoperă.
- Nimic nu acoperă nici linkul Back to top, oriunde ar fi el în HTML.
- Testele încearcă `style.css`-ul tău și pe o pagină lungă din wiki, unde linkul vine imediat după header.

Cu același număr, câștigă elementul care vine mai târziu în HTML.
