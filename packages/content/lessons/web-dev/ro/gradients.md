Uită-te la cer la apus: portocaliu lângă orizont, apoi mov, apoi albastru închis. Nicăieri nu e o linie clară. O culoare se transformă încet în următoarea. Asta e un **gradient**, iar CSS-ul poate desena unul fără niciun fișier cu poză.

## `linear-gradient`

Un gradient îl folosești ca pe o poză de fundal:

```css preview
<style>
  .antet {
    padding: 16px;
    color: white;
  }

  /* show */
  .antet {
    background-image: linear-gradient(orange, purple);
  }
  /* /show */
</style>
<div class="antet">
  <h1>Bufnitele de noapte</h1>
</div>
```

Merge de la portocaliu sus la mov jos și le amestecă între ele.

Adaugă întâi o direcție și mai multe culori:

```css preview
<style>
  .antet {
    padding: 16px;
    color: white;
  }

  /* show */
  .antet {
    background-image: linear-gradient(90deg, orange, purple, darkblue);
  }
  /* /show */
</style>
<div class="antet">
  <h1>Bufnitele de noapte</h1>
</div>
```

`90deg` îl rotește, așa că merge de la stânga la dreapta, nu de sus în jos. `0deg` e în sus, `90deg` e spre dreapta, iar `180deg` e în jos. Cu trei culori, merge portocaliu, apoi mov, apoi albastru închis.

## `radial-gradient`

Un gradient radial merge de la mijloc spre margini, în cerc:

```css preview
<style>
  .reflector {
    padding: 40px;
    text-align: center;
    color: darkblue;
  }

  /* show */
  .reflector {
    background-image: radial-gradient(white, darkblue);
  }
  /* /show */
</style>
<div class="reflector">
  <p>Spectacolul de diseara</p>
</div>
```

Alb la mijloc, care devine încet albastru închis la margini, ca un reflector pe o scenă.

## Ușor de citit deasupra

Un gradient își schimbă culoarea de-a lungul cutiei. Așa că textul de pe el are alt fundal la fiecare capăt. Verifică contrastul în punctul cel mai deschis și în cel mai închis, nu doar într-unul.

## Strică-l intenționat

Scrie-l ca `background-color`:

```css preview
<style>
  .antet {
    padding: 16px;
    color: white;
  }

  /* show */
  .antet {
    background-color: linear-gradient(orange, purple);
  }
  /* /show */
</style>
<div class="antet">
  <h1>Bufnitele de noapte</h1>
</div>
```

Nu apare nimic. Un gradient e un fel de **imagine**, așa că stă în `background-image`, niciodată în `background-color`.

---

## Misiune: Antetul tablei

**Ce vei vedea**: celulele de antet ale tabelului zborurilor (Flight, Destination, Departs, Status) stau pe un gradient în culorile tale, iar cuvintele lor se citesc ușor pe el.

Rândul de antet al tabelului zborurilor ar trebui să arate ca partea de sus a unei table cu plecări, cu o lumină blândă.

- Celulele de antet ale tabelului zborurilor au un gradient ca fundal.
- Celulele zborurilor își păstrează fundalul lor, fără gradient.

Alege culori destul de închise ca, de la un capăt la altul, cuvintele deschise să se citească ușor.
