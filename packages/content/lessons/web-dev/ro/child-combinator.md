„Copiii familiei Popescu” și „toată lumea din familia Popescu de după ei” nu e același lucru. Al doilea îi cuprinde și pe nepoți și strănepoți. CSS-ul poate vedea diferența asta.

## `>`: doar copiii

Un `>` între doi selectori alege elementele care sunt **copii direcți** ai primului: un nivel mai jos, nu mai adânc.

```css preview
<style>
  /* show */
  .meniu > li {
    margin-bottom: 16px;
  }
  /* /show */
</style>
<ul class="meniu">
  <li>
    Bauturi
    <ul>
      <li>Ceai</li>
      <li>Suc</li>
    </ul>
  </li>
  <li>Gustari</li>
</ul>
```

```html preview
<ul class="meniu">
  <li>
    Bauturi
    <ul>
      <li>Ceai</li>
      <li>Suc</li>
    </ul>
  </li>
  <li>Gustari</li>
</ul>
```

Băuturi și Gustări sunt copiii lui `.meniu`, așa că primesc marginea. Ceai și Suc sunt în lista de la Băuturi, deci sunt **nepoți**. Ei nu o primesc.

Cu un spațiu în loc, `.meniu li` le-ar alege pe toate patru, iar băuturile ar fi și ele departe una de alta.

## Spațiu sau `>`?

- Un spațiu: oriunde înăuntru. De obicei asta vrei.
- `>`: doar un nivel mai jos. Pentru lucruri în lucruri, cum ar fi liste în liste, când nivelul din afară și cel dinăuntru ar trebui să arate diferit.

## Strică-l intenționat

Folosește un spațiu pe meniul cu lista în el:

```css preview
<style>
  /* show */
  .meniu li {
    margin-bottom: 16px;
  }
  /* /show */
</style>
<ul class="meniu">
  <li>
    Bauturi
    <ul>
      <li>Ceai</li>
      <li>Suc</li>
    </ul>
  </li>
  <li>Gustari</li>
</ul>
```

Și Ceai și Suc primesc marginea mare, iar lista dinăuntru nu mai arată ca un grup. Când stilurile ajung într-o listă dintr-o listă, încearcă `>`.

---

## Misiune: Desparte punțile

**Ce vei vedea**: pe `crew.html`, cele trei punți stau separat, cu spațiu sub fiecare. Încăperile din fiecare punte rămân apropiate.

Planul punților e greu de citit: punțile și încăperile lor sunt toate foarte apropiate.

- Fiecare punte din `.decks` are cel puțin 8 pixeli de margine sub ea.
- Încăperile din punți nu au margine sub ele.
