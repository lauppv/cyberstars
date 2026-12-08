O aplicație de muzică îți poate arăta cântecele în orice ordine alegi: cele mai noi primele sau preferatul tău primul. Albumul în sine nu se schimbă: cântecele lui își păstrează ordinea. CSS poate face la fel cu elementele unui container flex.

## `order`

Fiecare element al unui container flex are un `order`: un număr. Elementele cu un număr mai mic apar primele. Fără el, fiecare element are `0`, așa că apar în ordinea din HTML. Un număr sub 0, ca `-1`, apare înaintea tuturor:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .stiri p {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 4px 0;
  }

  .ultima-ora {
    color: #ffd166;
  }

  /* show */
  .stiri {
    display: flex;
    flex-direction: column;
  }

  .ultima-ora {
    order: -1;
  }
  /* /show */
</style>
<div class="stiri">
  <p>Vremea: soare toata saptamana</p>
  <p>Sport: echipa a castigat cu 3 : 1</p>
  <p class="ultima-ora">Ultima ora: vineri nu e scoala</p>
</div>
```

În HTML, știrea de ultimă oră vine ultima. Pe ecran, vine prima. Celelalte două își păstrează ordinea.

## Tastatura urmează tot HTML-ul

`order` schimbă doar ce vede ochiul. Un cititor de ecran citește pagina în ordinea din HTML. Și tasta Tab merge de la un link la altul în ordinea din HTML:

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
  .meniu {
    display: flex;
  }

  .acasa {
    order: 1;
  }
  /* /show */
</style>
<nav class="meniu">
  <a href="#" class="acasa">Acasa</a>
  <a href="#">Jocuri</a>
  <a href="#">Magazin</a>
</nav>
```

Pe ecran, Acasa e ultimul link. Dă click în celulă, înaintea linkurilor, și apasă Tab de câteva ori. Focusul merge întâi la Acasa, în dreapta de tot, apoi sare înapoi la Jocuri, în stânga. Cine folosește tastatura se pierde.

Așa că folosește `order` doar acolo unde ordinea din HTML are în continuare sens pentru cineva care nu vede ecranul. Ochiul primește o ordine, iar tastatura și cititorul de ecran primesc cealaltă.

## Strică-l intenționat

Dă-i `order` cutiei cu știri, nu știrii de ultimă oră:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .stiri p {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 4px 0;
  }

  .ultima-ora {
    color: #ffd166;
  }

  /* show */
  .stiri {
    display: flex;
    flex-direction: column;
    order: -1;
  }
  /* /show */
</style>
<div class="stiri">
  <p>Vremea: soare toata saptamana</p>
  <p>Sport: echipa a castigat cu 3 : 1</p>
  <p class="ultima-ora">Ultima ora: vineri nu e scoala</p>
</div>
```

Nu se mișcă nimic. `order` așază un element printre celelalte elemente ale containerului lui, așa că se pune pe elementul care trebuie să se mute.

---

## Misiune: Întâi datele

**Ce vei vedea**: pe un calculator, cutia cu date stă în stânga articolului. Pe un telefon, stă deasupra articolului. În HTML, articolul vine tot primul.

Un cititor grăbit vrea întâi numerele. În HTML-ul tău, articolul vine înaintea cutiei cu date, și e bine așa pentru un cititor de ecran: întâi povestea, apoi lucrurile în plus. Lasă HTML-ul cum e.

- Pe fiecare pagină din wiki, cutia cu date apare înaintea articolului.
- Pe un calculator, e în stânga articolului. Pe un telefon, e deasupra lui.
- În HTML, articolul vine tot înaintea cutiei cu date.
