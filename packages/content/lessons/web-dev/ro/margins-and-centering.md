Ca să agăți un tablou în mijlocul unui perete, măsori peretele gol din stânga și din dreapta și le faci egale. CSS-ul poate face măsurătoarea asta pentru tine.

## `margin: 0 auto`

Poți centra o cutie mai îngustă decât spațiul ei cu margin-uri `auto` în stânga și în dreapta:

```css preview
<style>
  .anunt {
    background-color: lightyellow;
  }

  /* show */
  .anunt {
    max-width: 200px;
    margin: 0 auto;
  }
  /* /show */
</style>
<p class="anunt">Piscina e inchisa luni.</p>
```

`0 auto` e varianta scurtă cu două valori: `0` pentru sus și jos, `auto` pentru stânga și dreapta. `auto` înseamnă „calculează browserul”. Ia spațiul care rămâne și dă aceeași cantitate fiecărei părți. Așa cutia ajunge la mijloc.

Pe un telefon nu rămâne spațiu. Așa că fiecare `auto` e 0, iar cutia ia pur și simplu toată lățimea.

## Are nevoie de o lățime

Margin-urile `auto` centrează doar o cutie mai **îngustă** decât spațiul ei. Un paragraf fără lățime ia deja toată lățimea. Nu rămâne spațiu de împărțit, așa că nu se mișcă nimic:

```css preview
<style>
  .anunt {
    background-color: lightyellow;
  }

  /* show */
  .anunt {
    margin: 0 auto;
  }
  /* /show */
</style>
<p class="anunt">Piscina e inchisa luni.</p>
```

Așa că merg mereu împreună: un `width` sau un `max-width`, și `margin: 0 auto`.

## Strică-l intenționat

Scrie în schimb `margin: auto 0`:

```css preview
<style>
  .anunt {
    background-color: lightyellow;
  }

  /* show */
  .anunt {
    max-width: 200px;
    margin: auto 0;
  }
  /* /show */
</style>
<p class="anunt">Piscina e inchisa luni.</p>
```

Anunțul e iar în stânga. Acum `auto` e sus și jos, iar stânga și dreapta sunt 0. Cu două valori, prima e pentru sus și jos, iar a doua pentru stânga și dreapta.

---

## Misiune: Tabla cu sarcini la mijloc

**Ce vei vedea**: pe un ecran lat, tabla cu sarcini de pe `crew.html` e la mijlocul paginii, cu același spațiu gol în stânga și în dreapta ei.

Tabla ta cu sarcini se oprește la 600 de pixeli, dar stă în stânga, cu spațiu gol în dreapta.

- Lista de sarcini e centrată pe lățimea paginii.
