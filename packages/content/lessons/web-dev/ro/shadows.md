Pune o foaie de hârtie pe un birou, sub o lampă. Face o umbră moale și vezi că stă deasupra biroului. Pe un ecran, o umbră face același lucru: o cutie pare că plutește deasupra paginii.

## `box-shadow`

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 16px;
    margin-bottom: 16px;
    border-radius: 12px;
  }

  /* show */
  .membru {
    box-shadow: 0 4px 12px rgb(0, 0, 0, 0.4);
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

Patru valori, în ordinea asta:

1. `0`: cât se mută umbra spre **dreapta**. 0 înseamnă deloc;
2. `4px`: cât se mută **în jos**. O umbră puțin sub cutie arată ca și cum lumina vine de sus;
3. `12px`: cât de **încețoșată** e. 0 e o margine dură, iar mai mult e mai moale;
4. `rgb(0, 0, 0, 0.4)`: **culoarea** ei. Aici, negru la 40%: o umbră prin care se vede.

Umbra ia forma cutiei, inclusiv colțurile rotunde. Nu ocupă niciodată loc, deci nu împinge nimic.

## Moale și discretă

Cele mai bune umbre abia se observă: mutate puțin, foarte încețoșate, cu o culoare prin care se vede. O umbră neagră și dură, cum e `5px 5px 0 black`, arată ca în desene animate. E distractiv uneori, dar nu pentru un card.

Pe o pagină închisă la culoare, cum e a ta, umbra trebuie să fie mai închisă decât pagina, altfel nu o vezi. Negrul pur la 40-60% merge bine.

## Strică-l intenționat

Dă-i umbrei o culoare deschisă pe pagina închisă: `0 4px 12px rgb(255, 255, 255, 0.4)`. Acum cardurile par că strălucesc, nu că plutesc. Nu e greșit, e doar alt aspect. Apoi fă încețoșarea `0`: sub card stă o copie a lui, cu margini dure. Încearcă câteva valori și găsește-o pe cea care îți place.

---

## Misiune: Carduri care plutesc

**Ce vei vedea**: fiecare card de pe `crew.html` pare că plutește puțin deasupra paginii, cu o umbră moale sub el.

Cardurile tale stau lipite de pagină.

- Fiecare card are o umbră.
