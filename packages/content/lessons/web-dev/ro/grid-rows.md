Gândește-te la o bibliotecă. Raftul de sus e înalt, pentru cărțile mari cu poze. Rafturile de sub el sunt mai joase, pentru cărțile mici. Tu hotărăști cât de înalt e fiecare raft. Într-un grid, rândurile sunt rafturile.

## Rânduri înalte cât conținutul lor

Până acum ai scris doar coloane. Fiecare rând era înalt cât cel mai înalt element din el:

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
  <p class="aplicatie">Vremea</p>
</div>
```

Fiecare rând e înalt doar cât pentru un rând de text.

## `grid-template-rows`

`grid-template-rows` le dă rândurilor înălțimile, cum `grid-template-columns` le dă coloanelor lățimile. Câte o înălțime pentru fiecare rând, începând de sus:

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
    grid-template-rows: 80px 40px;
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
  <p class="aplicatie">Vremea</p>
</div>
```

Primul rând are 80 de pixeli înălțime, iar al doilea 40. Elementele cresc ca să-și umple rândul: aplicațiile de pe primul rând sunt acum cutii mai înalte.

Dar uită-te la Vremea. Ai scris două înălțimi, iar a șaptea aplicație are nevoie de un al treilea rând. Gridul face singur rândul ăla. Un rând pe care gridul îl face singur e din nou înalt cât conținutul lui.

## `grid-auto-rows`

`grid-auto-rows` e înălțimea rândurilor pe care gridul le face singur, a fiecăruia dintre ele:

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
    grid-template-rows: 80px;
    grid-auto-rows: 40px;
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
  <p class="aplicatie">Vremea</p>
</div>
```

Acum ai scris doar primul rând. Fiecare rând de după el e unul făcut de grid, iar fiecare are 40 de pixeli înălțime. Adaugă mai multe aplicații: fiecare rând nou are tot 40 de pixeli.

## Strică-l intenționat

Scrie o înălțime prea mică: `grid-auto-rows: 10px`. Rândurile primesc doar 10 pixeli, dar cuvintele tot au nevoie de spațiul lor. Textul iese din cutia lui și cade peste rândul următor. Un rând în pixeli nu crește după conținutul lui, așa că dă-i destul.

---

## Misiune: Un prim rând mai înalt

**Ce vei vedea**: cele trei carduri de pe primul rând sunt mai înalte decât celelalte. Fiecare rând de după el are aceeași înălțime, mai mică, și când vin mai multe carduri.

Primul rând al paginii de bord conține cele mai importante cifre. Echipajul vrea să iasă în evidență.

- Cardurile de pe primul rând au 200 de pixeli înălțime.
- Fiecare alt rând are 150 de pixeli înălțime, inclusiv un rând pe care gridul îl face pentru mai multe carduri.
- Rămâne așa și pe un calculator, și într-o fereastră lată de 800 de pixeli.

O proprietate e pentru rândurile pe care le scrii, iar cealaltă pentru rândurile pe care le face gridul.
