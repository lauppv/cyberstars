Vitrina unui magazin își arată lucrurile pe un rând lung, de-a lungul străzii. Într-un magazin îngust, aceleași lucruri merg pe rafturi, unul deasupra altuia. E același magazin, cu aceleași lucruri, așezate după spațiul pe care îl are. Un media query îi poate da unei pagini o cu totul altă așezare pentru o fereastră îngustă, nu doar o coloană în minus.

## Alte zone pe o fereastră îngustă

Într-un media query poți schimba orice la un grid: coloanele, zonele, locul în care merge un element. Aici, zonele unei pagini sunt desenate o dată pentru o fereastră lată și o dată pentru una îngustă:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .titlu,
  .meniu,
  .poveste {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  .titlu {
    grid-area: sus;
  }

  .meniu {
    grid-area: lateral;
  }

  .poveste {
    grid-area: poveste;
  }

  /* show */
  .pagina {
    display: grid;
    grid-template-columns: 1fr 2fr;
    grid-template-areas:
      "lateral sus"
      "lateral poveste";
    gap: 12px;
  }

  @media (max-width: 500px) {
    .pagina {
      grid-template-columns: 1fr;
      grid-template-areas:
        "sus"
        "poveste"
        "lateral";
    }
  }
  /* /show */
</style>
<div class="pagina">
  <h1 class="titlu">Pisica de pe barca</h1>
  <p class="meniu">Capitole</p>
  <p class="poveste">A fost odata o pisica ce traia pe o barca.</p>
</div>
```

Pe o fereastră lată, capitolele sunt o coloană în stânga. Pe una îngustă, trec la sfârșit, după poveste, unde nu-i iau cititorului din spațiu.

## Locul unui element pe o fereastră îngustă

Un media query poate schimba și un singur element. Un element peste două coloane e o problemă când gridul are doar una. Gridul îi adaugă o a doua coloană, iar pagina iese în lateral. Așa că pe o fereastră îngustă, elementul revine la o singură celulă:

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

  .aplicatii {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
  }

  /* show */
  .vremea {
    grid-column: span 2;
  }

  @media (max-width: 340px) {
    .vremea {
      grid-column: auto;
    }
  }
  /* /show */
</style>
<div class="aplicatii">
  <p class="aplicatie vremea">Vremea: 18 °C</p>
  <p class="aplicatie">Camera</p>
  <p class="aplicatie">Muzica</p>
  <p class="aplicatie">Harti</p>
</div>
```

`auto` e ce primește un element când nu scrii nimic: o celulă, oriunde l-ar pune gridul. `grid-row: auto` face la fel pentru rânduri.

De ce 340? Două coloane de 150 de pixeli și spațiul dintre ele au nevoie de 312 pixeli, plus marginile paginii: vreo 330. Sub atât, gridul are o singură coloană, iar acolo vremea trebuie să nu mai ceară două. 340 păstrează puțin spațiu în plus.

## Strică-l intenționat

Scoate media query-ul din al doilea exemplu și fă panoul foarte îngust. Gridul are loc pentru o coloană, dar vremea cere două, așa că gridul adaugă a doua. Rândul iese în afară și poți derula pagina în lateral. Când o pagină iese în lateral pe un telefon, caută un element care cere mai multe coloane decât sunt.

---

## Misiune: Pagina de bord pe un telefon

**Ce vei vedea**: pe un telefon, fiecare card stă sub cel dinainte, toate late cât cutia cu carduri. Săptămâna ocupă două rânduri: de luni până joi, apoi de vineri până duminică.

Pe un telefon, cardurile tale au loc doar pentru o coloană, dar cardul Next launch cere tot două, așa că pagina iese în lateral. Cardul echipajului e foarte înalt, iar cele șapte zile ale săptămânii sunt înghesuite pe un rând.

- Când cardurile stau pe o singură coloană (de exemplu, într-o fereastră lată de 560 de pixeli sau mai îngustă), fiecare card e lat cât cutia cu carduri, unul sub altul.
- Atunci cardul echipajului ia un singur rând, ca celelalte.
- În aceleași ferestre, zilele săptămânii stau pe două rânduri, cu patru zile pe primul.
- Nimic nu iese în lateral, nici pe un telefon lat de 375 de pixeli.
- Într-o fereastră lată de 600 de pixeli și pe un calculator, totul rămâne ca înainte.

Calculează lățimea la care cardurile trec pe o singură coloană, ca în lecția trecută: două coloane de 260 de pixeli, un spațiu de 16 și padding-ul paginii.
