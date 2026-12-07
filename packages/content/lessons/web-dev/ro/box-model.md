Uită-te la o fotografie înrămată pe un perete. E fotografia în sine, apoi o bandă albă de carton în jurul ei, apoi rama, apoi puțin perete gol până la tabloul următor. Orice element de pe o pagină web e construit la fel: o **cutie**, cu straturi în jurul a ce ține.

## Orice element e o cutie

Chiar și când n-o vezi, orice element stă într-un dreptunghi: un titlu, un paragraf, un card. Dă-i unuia un fundal și îi vezi cutia:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  .membru {
    background-color: #1e3a5f;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
```

Tot `div`-ul e albastru, de la o margine la alta. Textul lui stă lipit de margini, fără niciun spațiu.

## `padding`: spațiu în cutie

`padding` e ca acel carton alb din jurul fotografiei. E spațiu **în** cutie, între marginile ei și ce ține:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  .membru {
    background-color: #1e3a5f;
    padding: 16px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
```

Acum sunt 16 pixeli de albastru de jur împrejurul textului, pe fiecare parte. Cutia crește ca să facă loc, iar textul nu mai stă lipit de margini.

Padding-ul are culoarea fundalului cutiei. E parte din cutie, doar că e gol.

În lecțiile următoare vei întâlni celelalte straturi: **border** (rama) și **margin** (peretele gol din jur).

## Strică-l intenționat

Dă-i padding, dar fără fundal:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  .membru {
    padding: 16px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
```

Textul se mută de unde era, dar nu vezi nicio cutie. Spațiul e acolo, dar nu se vede. Padding-ul se vede cel mai bine pe o cutie cu fundal sau cu margine.

---

## Misiune: Carduri adevărate

**Ce vei vedea**: fiecare card de pe `crew.html` e un panou cu culoarea lui. Numele și meseria stau puțin departe de marginile panoului.

Cardurile echipajului tău sunt deocamdată doar text. Fă-le să arate ca niște carduri.

- Orice card are un fundal pe care pagina nu-l are.
- Orice card are cel puțin 12 pixeli de spațiu în el, pe fiecare parte.
