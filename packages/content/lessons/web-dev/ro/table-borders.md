Desenează o grilă pe hârtie. Apoi desenează câte o cutiuță separată în jurul fiecărui pătrat. Unde se întâlnesc două pătrate, ai două linii una lângă alta, cu un spațiu între ele. Arată dezordonat. O grilă arată bine când pătratele vecine **împart** o singură linie. Tabelele au aceeași problemă.

## Liniile duble

Dă-i fiecărei celule o bordură:

```css preview
<style>
  /* show */
  #scoruri td,
  #scoruri th {
    border: 1px solid gray;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr><th scope="col">Nume</th><th scope="col">Puncte</th></tr>
  <tr><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
```

Virgula dintre cei doi selectori înseamnă „regula asta e pentru amândoi”. Acum fiecare celulă are cutia ei. Unde se întâlnesc două celule, vezi două linii subțiri, cu un mic spațiu între ele.

## `border-collapse: collapse`

Pe tabelul însuși:

```css preview
<style>
  #scoruri td,
  #scoruri th {
    border: 1px solid gray;
  }

  /* show */
  #scoruri {
    border-collapse: collapse;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr><th scope="col">Nume</th><th scope="col">Puncte</th></tr>
  <tr><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
```

Acum celulele vecine își împart bordurile: o singură linie între două celule și niciun spațiu. Tabelul arată ca o grilă curată.

Cealaltă valoare, `separate`, e ce fac tabelele de la sine: fiecare celulă își păstrează bordura ei.

## Doar linii între rânduri

Un tabel arată adesea mai liniștit doar cu o linie sub fiecare rând:

```css preview
<style>
  #scoruri {
    border-collapse: collapse;
  }

  /* show */
  #scoruri td,
  #scoruri th {
    border-bottom: 1px solid #2c4a7a;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr><th scope="col">Nume</th><th scope="col">Puncte</th></tr>
  <tr><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
```

Cu `collapse`, liniile trec drept peste tot rândul, fără goluri la coloane.

## Strică-l intenționat

Pune `border-collapse` pe celule, nu pe tabel:

```css preview
<style>
  #scoruri td,
  #scoruri th {
    border: 1px solid gray;
  }

  /* show */
  #scoruri td {
    border-collapse: collapse;
  }
  /* /show */
</style>
<table id="scoruri">
  <tr><th scope="col">Nume</th><th scope="col">Puncte</th></tr>
  <tr><td>Ana</td><td>12</td></tr>
  <tr><td>Mihai</td><td>9</td></tr>
</table>
```

Nu se schimbă nimic. `border-collapse` e o proprietate a **tabelului**: el decide cum se întâlnesc celulele lui. Pe o celulă nu înseamnă nimic.

---

## Misiune: O grilă curată

**Ce vei vedea**: o linie subțire sub fiecare rând al tabelului zborurilor, dreaptă, fără goluri între celule.

Tabelul zborurilor are nevoie de linii care să ajute ochiul să urmărească fiecare rând.

- Celulele tabelului zborurilor își împart bordurile.
- Fiecare celulă din tabelul zborurilor, antete și date, are o linie jos.
