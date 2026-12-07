Comanzi o ramă „de 30 de centimetri lățime”. Vrei să zici că tabloul are 30 cm, iar rama mai adaugă? Sau că totul are 30 cm, cu ramă cu tot, ca să încapă în locul de pe perete? CSS-ul pune aceeași întrebare despre cutii.

## Surpriza

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    margin-bottom: 16px;
  }

  /* show */
  .membru {
    width: 250px;
    padding: 16px;
    border: 2px solid gold;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti.</p>
</div>
```

Cât de lată e o cutie de membru pe pagină? Nu 250 de pixeli. Inspecteaz-o:

```text
250 (width) + 16 + 16 (padding) + 2 + 2 (border) = 286 pixeli
```

În mod obișnuit, `width` e doar **conținutul**. Padding-ul și border-ul vin pe deasupra. Schimbi padding-ul și se schimbă și mărimea reală a cutiei.

## `box-sizing: border-box`

Un singur rând rezolvă asta:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    margin-bottom: 16px;
  }

  /* show */
  .membru {
    box-sizing: border-box;
    width: 250px;
    padding: 16px;
    border: 2px solid gold;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti.</p>
</div>
```

Acum `width` înseamnă **toată cutia**, cu border cu tot: 250 de pixeli pe pagină. Padding-ul și border-ul încap **în** ea, iar conținutul primește ce rămâne: 250 − 32 − 4 = 214 pixeli. Schimbi padding-ul, iar cutia rămâne de 250 de pixeli.

E atât de mult mai ușor încât cele mai multe site-uri îl pun pe fiecare element. Îl vei vedea scris așa: `* { box-sizing: border-box; }`. `*` alege orice element.

## Strică-l intenționat

Scoate `border-box` și uită-te la cutie în Inspect: iar 286. Apoi fă padding-ul de 40 de pixeli: 250 + 80 + 4 = 334. Fără `border-box`, orice schimbare a padding-ului sau a border-ului schimbă mărimea cutiei.

---

## Misiune: Exact 260

**Ce vei vedea**: inspectează un card de pe `crew.html`. Toată cutia, cu border cu tot, are 260 de pixeli lățime.

Cardurile ar trebui să aibă exact 260 de pixeli lățime pe pagină, cu ramă cu tot, oricare le-ar fi padding-ul și border-ul.

- Orice card are 260 de pixeli lățime, cu border și padding cu tot.
