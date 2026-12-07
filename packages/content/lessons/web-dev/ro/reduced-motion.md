Unii oameni se simt rău când lucrurile se mișcă pe ecran, puțin ca răul de mașină. Pentru ei, o pagină plină de lucruri care alunecă, se rotesc și bat e greu de folosit. Telefoanele și calculatoarele au o setare pentru asta, numită des „reduce motion” (mai puțină mișcare). O pagină poate întreba de ea și se poate liniști.

## `prefers-reduced-motion`

`prefers-reduced-motion` e un media query ca `prefers-color-scheme`. E `reduce` când omul i-a cerut sistemului său mai puțină mișcare:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .inima {
    display: inline-block;
    font-size: 3rem;
  }

  /* show */
  .inima {
    animation: bataie 1s infinite alternate;
  }

  @media (prefers-reduced-motion: reduce) {
    .inima {
      animation: none;
    }
  }
  /* /show */

  @keyframes bataie {
    from {
      transform: scale(1);
    }

    to {
      transform: scale(1.3);
    }
  }
</style>
<p class="inima">❤</p>
```

Pe majoritatea dispozitivelor, inima bate. Pornește „reduce motion” din setările dispozitivului (e des la Accesibilitate) și uită-te din nou: inima stă pe loc. `animation: none` oprește animația.

## Liniștită, nu goală

Mai puțină mișcare nu înseamnă mai puțină pagină. Inima e tot acolo, doar nemișcată. Păstrează:

- tot ce **arată** ceva: o etichetă, o bordură, o schimbare de culoare. Astea se pot schimba în continuare, doar dintr-odată, nu încet.
- nimic din ce se **mișcă**: animații, lucruri care alunecă, urcă sau se rotesc.

Așa că în media query, o animație primește `animation: none`, o tranziție primește `transition: none` (schimbarea tot se întâmplă, dintr-odată), iar un hover care mișcă lucruri primește `transform: none`.

## Strică-l intenționat

Ascunde inima pentru oamenii ăștia, cu `display: none` în media query. Nu se mișcă, dar ei pierd ceva ce au toți ceilalți. Dacă inima ar spune „în direct”, n-ar afla niciodată că video-ul e în direct. Scoate mișcarea, nu lucrul.

Apoi scrie din greșeală `@media (prefers-reduced-motion: no-preference)`, cealaltă valoare. Acum inima se oprește pentru toți cei care **n-au** cerut, și continuă să bată pentru cei care au cerut.

---

## Misiune: Mai puțină mișcare, când se cere

**Ce vei vedea**: cu „reduce motion” pornit, eticheta LIVE e tot acolo, dar nu se mișcă. Un card sub mouse își primește bordura galbenă dintr-odată, fără să urce. Iconițele temelor nu se rotesc.

Vizitatorii care i-au cerut dispozitivului mai puțină mișcare ar trebui să primească un site liniștit.

- Când sistemul cere mai puțină mișcare, eticheta LIVE nu se mai mișcă și tot se vede.
- În același caz, cardurile nu se mișcă cu mouse-ul peste ele și n-au tranziție: își primesc bordura dintr-odată.
- Iconițele butoanelor de temă nu se rotesc cu mouse-ul peste ele.
- Butonul de temă apăsat rămâne mai mare.
- Fără dorința asta, totul se mișcă la fel ca înainte.

Ia mișcarea, nu eticheta.
