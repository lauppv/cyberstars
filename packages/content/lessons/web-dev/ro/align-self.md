Într-o poză de clasă, toată lumea stă pe un rând. Un copil stă pe un scaun în față, mai jos decât ceilalți. Copilul ăla face în felul lui. Toți ceilalți rămân cum sunt.

## Un element, în felul lui

Un blog al școlii arată fiecare postare pe un rând: o poză, o propoziție și o etichetă mică **Nou**. Postarea are `display: flex`, dar nu are `align-items`. Așa că fiecare element devine înalt cât rândul, inclusiv eticheta:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .poza {
    background-color: #8ecbff;
    width: 100px;
    height: 100px;
  }

  .text-postare {
    margin: 0;
  }

  .nou {
    background-color: #ffd166;
    color: #0b1d3a;
    padding: 4px 8px;
    border-radius: 6px;
  }

  /* show */
  .postare {
    display: flex;
    gap: 12px;
  }
  /* /show */
</style>
<div class="postare">
  <div class="poza"></div>
  <p class="text-postare">Excursia clasei la lac: trei zile cu barci, ploaie si cantece.</p>
  <span class="nou">Nou</span>
</div>
```

Eticheta e acum o bară galbenă înaltă, cât poza de înaltă. Și propoziția devine înaltă cât rândul, dar nu se vede, pentru că n-are fundal.

## `align-self`

Ține minte: cutia cu `display: flex` e **containerul flex**, iar cutiile din ea sunt **elementele flex** ale lui.

`align-items` se pune pe container. Așază toate elementele de pe rând: sus, la mijloc, jos sau înalte cât rândul (`stretch`). `align-self` se pune pe un singur element și îl așază doar pe el. Pentru elementul ăla, `align-self` e mai puternic decât `align-items`. Primește aceleași valori: `stretch`, `flex-start`, `center` și `flex-end`.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .poza {
    background-color: #8ecbff;
    width: 100px;
    height: 100px;
  }

  .text-postare {
    margin: 0;
  }

  .nou {
    background-color: #ffd166;
    color: #0b1d3a;
    padding: 4px 8px;
    border-radius: 6px;
  }

  /* show */
  .postare {
    display: flex;
    gap: 12px;
  }

  .nou {
    align-self: flex-start;
  }
  /* /show */
</style>
<div class="postare">
  <div class="poza"></div>
  <p class="text-postare">Excursia clasei la lac: trei zile cu barci, ploaie si cantece.</p>
  <span class="nou">Nou</span>
</div>
```

Acum eticheta stă sus și e înaltă doar cât cuvântul ei. Poza și propoziția nu se schimbă. Acum încearcă `center` și `flex-end` pe etichetă și uită-te unde ajunge.

## Strică-l intenționat

Pune `align-self` pe postare, nu pe etichetă:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .poza {
    background-color: #8ecbff;
    width: 100px;
    height: 100px;
  }

  .text-postare {
    margin: 0;
  }

  .nou {
    background-color: #ffd166;
    color: #0b1d3a;
    padding: 4px 8px;
    border-radius: 6px;
  }

  /* show */
  .postare {
    display: flex;
    gap: 12px;
    align-self: flex-start;
  }
  /* /show */
</style>
<div class="postare">
  <div class="poza"></div>
  <p class="text-postare">Excursia clasei la lac: trei zile cu barci, ploaie si cantece.</p>
  <span class="nou">Nou</span>
</div>
```

Eticheta e din nou o bară înaltă. De ce? `align-self` așază un element în containerul lui flex, așa că se pune pe element. Postarea e chiar containerul. Nimic din jurul postării nu are `display: flex`, așa că `align-self` pe postare nu face nimic.

---

## Misiune: Doar cât datele ei

**Ce vei vedea**: pe un calculator, cutia cu date stă lângă articol, ca înainte. Acum are propriul fundal. Începe sus pe rând și se termină imediat după ultima ei dată, fără spațiu gol sub ea. Fiecare articol din wiki cu o cutie cu date o arată așa.

Acum cutia cu date are aceeași problemă ca eticheta. Coboară până unde coboară articolul. Dă-i un fundal și vei vedea spațiul gol de sub datele ei.

Pe ecranul unui calculator:

- Cutia cu date are propria culoare de fundal.
- Articolul și cutia cu date stau în continuare unul lângă altul.
- Cutia cu date începe sus pe rând.
- Cutia cu date se termină imediat după ultima ei dată.
