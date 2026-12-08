Pe un raft cu loc în plus, tu hotărăști unde merg cărțile. Le împingi pe toate la stânga, le pui la mijloc sau le întinzi cu același spațiu între fiecare. Cărțile rămân aceleași. Se mută doar spațiul gol din jurul lor.

## `justify-content`

Într-un container flex, `justify-content` spune unde stau elementele de-a lungul liniei: de la stânga la dreapta, pe un rând. O aplicație de muzică își pune cele trei butoane la mijloc:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .player-muzica {
    display: flex;
    justify-content: center;
  }
  /* /show */
</style>
<div class="player-muzica">
  <button>Inapoi</button>
  <button>Porneste</button>
  <button>Urmatoarea</button>
</div>
```

Butoanele stau împreună la mijlocul rândului, cu același spațiu în stânga și în dreapta lor. Încearcă celelalte valori în loc de `center`:

- `flex-start`: la începutul rândului, în stânga. Asta primești când nu-l scrii.
- `flex-end`: la sfârșitul rândului, în dreapta.
- `space-between`: primul element la început, ultimul la sfârșit și același spațiu între fiecare.
- `space-evenly`: același spațiu peste tot, inclusiv la capete.

## Fără spațiu rămas, nimic nu se mută

`justify-content` mută elementele în spațiul care a rămas. Când elementele umplu tot rândul, n-ai ce muta:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .sfat {
    background-color: #1e3a5f;
    padding: 0 12px;
    margin: 4px;
  }

  /* show */
  .sfaturi {
    display: flex;
    justify-content: center;
  }
  /* /show */
</style>
<div class="sfaturi">
  <p class="sfat">Bea apa inainte de meci si inca o data la pauza.</p>
  <p class="sfat">Ia o a doua pereche de sosete, in caz ca ploua.</p>
</div>
```

Cele două sfaturi sunt lungi, așa că împreună ocupă tot rândul, iar `center` nu schimbă nimic. Acum dă-i fiecărui sfat o lățime:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .sfat {
    background-color: #1e3a5f;
    padding: 0 12px;
    margin: 4px;
  }

  /* show */
  .sfaturi {
    display: flex;
    justify-content: center;
  }

  .sfat {
    width: 120px;
  }
  /* /show */
</style>
<div class="sfaturi">
  <p class="sfat">Bea apa inainte de meci si inca o data la pauza.</p>
  <p class="sfat">Ia o a doua pereche de sosete, in caz ca ploua.</p>
</div>
```

Acum a rămas spațiu, iar cele două sfaturi stau la mijlocul rândului.

## Strică-l intenționat

Dă-le `justify-content` butoanelor, nu părintelui lor:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .player-muzica {
    display: flex;
  }

  button {
    justify-content: center;
  }
  /* /show */
</style>
<div class="player-muzica">
  <button>Inapoi</button>
  <button>Porneste</button>
  <button>Urmatoarea</button>
</div>
```

Butoanele rămân în stânga. `justify-content` așază elementele unui container flex, așa că se pune pe container. Nici `text-align: center` pe container nu ajută: centrează cuvintele din fiecare element, nu elementele.

---

## Misiune: Carduri la mijloc

**Ce vei vedea**: pe un calculator, cele trei carduri sunt mai înguste decât acum. Stau împreună la mijlocul listei, cu același spațiu în stânga și în dreapta lor.

Cardurile tale din wiki umplu tot rândul listei, așa că nu rămâne spațiu în care să le muți.

- Fiecare card de pe `wiki.html` are între 200 și 300 de pixeli lățime.
- Cardurile stau la mijlocul listei, cu tot atâta spațiu în stânga lor cât și în dreapta.
