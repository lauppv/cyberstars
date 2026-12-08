Ecranul mare de deasupra porților dintr-un aeroport arată adesea o poză în spatele cuvintelor: un cer, un oraș, avionul companiei. Poza nu face parte din informație. E un **fundal**, iar CSS-ul poate pune unul în spatele oricărei cutii.

## `background-image`

```css preview
<style>
  /* show */
  .banner {
    background-image: url("img/sky.svg");
    height: 160px;
  }
  /* /show */
</style>
<div class="banner"></div>
<p>Zborurile pleaca de la poarta 4.</p>
```

`url(...)` spune ce poză, cu o cale ca la `src`-ul unui `<img>`. Calea pornește de la **foaia de stil**, nu de la pagină.

Un `div` gol cu clasa asta arată poza ca fundal, înalt de 160 de pixeli. Poza nu trebuie să fie deloc în HTML.

## Mărime și poziție

De la sine, un fundal apare la mărimea lui, începând din colțul din stânga sus. Se repetă ca niște plăci ca să umple cutia. De obicei vrei altceva:

```css preview
<style>
  /* show */
  .banner {
    background-image: url("img/sky.svg");
    background-size: cover;
    background-position: center;
    height: 160px;
  }
  /* /show */
</style>
<div class="banner"></div>
<p>Zborurile pleaca de la poarta 4.</p>
```

- `background-size: cover`: mărește sau micșorează poza până **acoperă** toată cutia, păstrându-și forma. Unele margini pot fi tăiate;
- `background-position: center`: ține mijlocul pozei acolo unde îl poți vedea.

`background-size: contain` e opusul lui `cover`: toată poza încape în cutie, cu spațiu gol în jur dacă e nevoie.

## Poze care înseamnă ceva

Un fundal nu are `alt`, așa că un cititor de ecran îl sare. O poză cu informații, cum ar fi o hartă sau poza cuiva, stă într-un `<img>`. Fundalurile sunt pentru decor.

## Strică-l intenționat

Lasă deoparte înălțimea pe o cutie goală. Are 0 pixeli înălțime, așa că fundalul ei nu are loc să apară. O cutie care are doar un fundal are nevoie de o mărime.

---

## Misiune: Un banner

**Ce vei vedea**: sub introducerea orarului, un banner lat arată poza stației. Poza umple bannerul fără să fie turtită și se vede mijlocul stației.

Pagina orarului primește sus un banner, ca ecranul mare de deasupra porților unui port spațial.

- Imediat după paragraful de introducere, adaugă un `div` gol cu clasa `banner`.
- Fundalul lui e `img/station.svg`.
- Poza acoperă tot bannerul și e centrată.
- Bannerul are între 120 și 240 de pixeli înălțime.

Calea din `url()` pornește de la `style.css`.
